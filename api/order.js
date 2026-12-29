// Serverless function (Vercel) — saves a submitted order into data/orders.json
// via the GitHub Contents API, the same storage mechanism every other admin
// feature on this site already uses. The write-access GitHub token lives only
// in this server-side environment variable (GITHUB_TOKEN) — it is never sent
// to or readable by the browser, unlike the admin's own token which the
// (forced redeploy so a newly-added GITHUB_TOKEN env var actually takes effect, round 4)
// shopkeeper pastes in themselves.
//
// Requires a Vercel project environment variable:
//   GITHUB_TOKEN = a fine-grained GitHub token scoped to this repo only,
//   with Contents: Read and write.

const OWNER = 'nachatshop3-maker';
const REPO = 'zellora';
const BRANCH = 'main';
const ORDERS_PATH = 'data/orders.json';

async function ghRequest(path, options) {
  const res = await fetch('https://api.github.com' + path, {
    ...options,
    headers: {
      Authorization: 'Bearer ' + process.env.GITHUB_TOKEN,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(options && options.headers),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const err = new Error('GitHub API error ' + res.status + ': ' + text);
    err.status = res.status;
    throw err;
  }
  return res.json();
}

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

// (forced redeploy round 2, after re-saving SHEETS_WEBHOOK_URL/SHEETS_API_KEY in Vercel)
// Best-effort mirror of the order into a Google Sheet (set up separately by
// the shopkeeper, see /mnt/project-files/zellora-orders-sheet/Code.gs — not
// part of this repo since it has no secrets of its own to protect, just a
// convenience view). Never blocks or fails the order if this is unset,
// slow, or down: orders.json via the GitHub API remains the source of truth.
// Returns a short status string (never the webhook URL or API key) so the
// caller can surface, in the API response, whether the mirror is configured
// and whether Apps Script accepted the row — useful for diagnosing the
// setup from outside without needing server log access.
async function mirrorToSheet(order) {
  if (!process.env.SHEETS_WEBHOOK_URL || !process.env.SHEETS_API_KEY) {
    return 'skipped: no env';
  }
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const resp = await fetch(process.env.SHEETS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, apiKey: process.env.SHEETS_API_KEY }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    const text = await resp.text().catch(() => '');
    let parsed = null;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      // not JSON, fall through
    }
    if (!resp.ok) {
      return 'error: HTTP ' + resp.status + (text ? ' - ' + text.slice(0, 200) : '');
    }
    if (parsed && parsed.success === true) {
      return 'ok';
    }
    // Anything other than an explicit {success:true} counts as a failure —
    // covers {success:false, message}, a non-JSON body (e.g. Google's HTML
    // sign-in/error page for a misconfigured deployment), or a JSON body
    // with no success field at all.
    return 'error: ' + (parsed && parsed.message ? parsed.message : 'Unexpected response: ' + text.slice(0, 200));
  } catch (err) {
    console.error('Sheets mirror failed (order still saved to GitHub):', err.message);
    return 'error: ' + err.message;
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (!process.env.GITHUB_TOKEN) {
    return res.status(500).json({
      error:
        "Le serveur n'est pas configuré pour enregistrer les commandes (jeton GitHub manquant). Contactez-nous directement via WhatsApp pour cette commande.",
    });
  }

  const body = req.body || {};
  const { name, phone, city, address, items, subtotal, deliveryFee, total } = body;

  if (!isNonEmptyString(name) || !isNonEmptyString(phone) || !isNonEmptyString(city) || !isNonEmptyString(address)) {
    return res.status(400).json({ error: 'Nom, téléphone, ville et adresse sont requis.' });
  }
  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: 'Le panier est vide.' });
  }

  const order = {
    id: 'cmd-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7),
    created_at: new Date().toISOString(),
    status: 'nouveau',
    name: name.trim(),
    phone: phone.trim(),
    city: city.trim(),
    address: address.trim(),
    items: items.map((it) => ({
      slug: String(it.slug || ''),
      name_fr: String(it.name_fr || ''),
      dims: String(it.dims || ''),
      qty: Number(it.qty) || 1,
      price: Number(it.price) || 0,
    })),
    subtotal: Number(subtotal) || 0,
    delivery_fee: deliveryFee == null ? null : Number(deliveryFee),
    total: Number(total) || 0,
  };

  try {
    let sha = null;
    let orders = [];
    try {
      const file = await ghRequest('/repos/' + OWNER + '/' + REPO + '/contents/' + ORDERS_PATH + '?ref=' + BRANCH);
      sha = file.sha;
      orders = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
    } catch (err) {
      if (err.status !== 404) throw err;
    }
    orders.push(order);
    const content = Buffer.from(JSON.stringify(orders, null, 2) + '\n', 'utf8').toString('base64');
    const putBody = {
      message: 'New order: ' + order.name + ' (' + order.id + ')',
      content,
      branch: BRANCH,
    };
    if (sha) putBody.sha = sha;
    await ghRequest('/repos/' + OWNER + '/' + REPO + '/contents/' + ORDERS_PATH, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(putBody),
    });
    const sheets = await mirrorToSheet(order);
    return res.status(200).json({ ok: true, order_id: order.id, sheets });
  } catch (err) {
    if (err.status === 409) {
      // Someone else's order committed at the exact same moment — retry once.
      try {
        const file = await ghRequest('/repos/' + OWNER + '/' + REPO + '/contents/' + ORDERS_PATH + '?ref=' + BRANCH);
        const orders = JSON.parse(Buffer.from(file.content, 'base64').toString('utf8'));
        orders.push(order);
        const content = Buffer.from(JSON.stringify(orders, null, 2) + '\n', 'utf8').toString('base64');
        await ghRequest('/repos/' + OWNER + '/' + REPO + '/contents/' + ORDERS_PATH, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: 'New order: ' + order.name + ' (' + order.id + ')', content, branch: BRANCH, sha: file.sha }),
        });
        const sheets = await mirrorToSheet(order);
        return res.status(200).json({ ok: true, order_id: order.id, sheets });
      } catch (err2) {
        return res.status(500).json({ error: "Échec de l'enregistrement, réessayez." });
      }
    }
    return res.status(500).json({ error: "Échec de l'enregistrement de la commande : " + err.message });
  }
};

/* ZELLORA — shared interactivity: icons, language/RTL, cart, wishlist, search, filters, FAQ. */
(function(){
"use strict";

/* ---------------- icon sprite (injected once, used everywhere via <use href="#i-name">) ---------------- */
const ICON_DEFS = `<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden">
<defs>
<symbol id="i-canape" viewBox="0 0 24 24"><rect x="3" y="9" width="18" height="7" rx="2.3"/><path d="M9 9v7M15 9v7M5 16v2.3M19 16v2.3"/></symbol>
<symbol id="i-table" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="2.2" rx="1"/><path d="M5 8.4v10M19 8.4v10"/></symbol>
<symbol id="i-lit" viewBox="0 0 24 24"><rect x="2" y="11" width="20" height="7" rx="1.5"/><path d="M2 14.5h20"/><rect x="4" y="8" width="5.5" height="4" rx="1"/><path d="M3 18v2.3M21 18v2.3"/></symbol>
<symbol id="i-lampe" viewBox="0 0 24 24"><path d="M8.5 6h7L14 11h-4z"/><path d="M12 11v7M9 21h6"/></symbol>
<symbol id="i-vase" viewBox="0 0 24 24"><path d="M9 4h6M10 4l-1.3 4L7 10v6a5 5 0 0 0 10 0v-6l-1.7-2L14 4"/></symbol>
<symbol id="i-tapis" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6.5" y="8.5" width="11" height="7" rx="1"/></symbol>
<symbol id="i-miroir" viewBox="0 0 24 24"><path d="M7 20V10a5 5 0 0 1 10 0v10z"/><path d="M10 20h4M12 20v2.3"/></symbol>
<symbol id="i-porte" viewBox="0 0 24 24"><path d="M6 21V9a6 6 0 0 1 12 0v12"/><path d="M3 21h18"/></symbol>
<symbol id="i-mesures" viewBox="0 0 24 24"><rect x="2" y="9" width="20" height="6" rx="1"/><path d="M6 9v2.3M10 9v3M14 9v2.3M18 9v3"/></symbol>
<symbol id="i-maison" viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21s-7-4.35-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.65-9.5 9-9.5 9z"/></symbol>
<symbol id="i-bag" viewBox="0 0 24 24"><path d="M6 7h12l1 13H5z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></symbol>
<symbol id="i-chevron" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></symbol>
<symbol id="i-whatsapp" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2z"/><path d="M8.5 8.6c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .6.4l.8 1.8c.1.3 0 .5-.2.7l-.5.5c-.1.2-.1.3 0 .5.4.7 1.7 2 2.9 2.5.2.1.4 0 .5-.1l.6-.7c.2-.2.4-.3.6-.2l1.6.8c.2.1.3.3.3.5 0 1-.7 1.9-1.6 2.1-2.8.6-6.3-1.8-7.2-5-.2-.6-.1-1.1.1-1.3z"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-minus" viewBox="0 0 24 24"><path d="M5 12h14"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M7 7l1 13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-13"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M14 21v-7.5h2.5l.5-3H14V8.3c0-.9.3-1.5 1.6-1.5H17V4.2A20 20 0 0 0 14.7 4C12.4 4 11 5.4 11 8v2.5H8.5v3H11V21"/></symbol>
<symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M14 3v10.6a3 3 0 1 1-2.6-3V8a5.6 5.6 0 0 0 2.6 10.6A5.6 5.6 0 0 0 19.6 13V9.3a7 7 0 0 0 3.4 1V7a4.5 4.5 0 0 1-4.5-4z"/></symbol>
<symbol id="i-youtube" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M10.5 9.5l5 2.5-5 2.5z" fill="currentColor" stroke="none"/></symbol>
<symbol id="i-zoom-in" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M19 19l-4-4M10.5 7.5v6M7.5 10.5h6"/></symbol>
<symbol id="i-zoom-out" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M19 19l-4-4M7.5 10.5h6"/></symbol>
<symbol id="i-share" viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.3"/><circle cx="6" cy="12" r="2.3"/><circle cx="18" cy="19" r="2.3"/><path d="M8.1 10.8l7.8-4.6M8.1 13.2l7.8 4.6"/></symbol>
<symbol id="i-compare" viewBox="0 0 24 24"><rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/><path d="M7 9v2M17 9v2"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="1.5"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></symbol>
</defs></svg>`;

function icon(name,cls){ return `<svg class="icon ${cls||''}"><use href="#i-${name}"></use></svg>`; }

/* ---------------- language / RTL ---------------- */
function getLang(){ return localStorage.getItem('zl-lang') || 'fr'; }
function applyLang(lang){
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-lang-label]').forEach(function(btn){
    btn.textContent = lang === 'ar' ? 'FR' : 'العربية';
  });
}
function setLang(lang){ localStorage.setItem('zl-lang', lang); applyLang(lang); }
function toggleLang(){ setLang(getLang()==='ar' ? 'fr' : 'ar'); }

/* ---------------- price / small helpers ---------------- */
function formatPrice(n){ return '<bdi>' + n.toLocaleString('fr-FR').replace(/\u202F|\u00A0/g,' ') + ' DH</bdi>'; }
function formatPricePlain(n){ return n.toLocaleString('fr-FR').replace(/\u202F|\u00A0/g,' ') + ' DH'; }
function qs(sel,root){ return (root||document).querySelector(sel); }
function qsa(sel,root){ return Array.prototype.slice.call((root||document).querySelectorAll(sel)); }

/* ---------------- cart ---------------- */
function getCart(){ try{ return JSON.parse(localStorage.getItem('zl-cart')||'[]'); }catch(e){ return []; } }
function saveCart(c){ localStorage.setItem('zl-cart', JSON.stringify(c)); updateBadges(); }
function addToCart(slug, qty){
  qty = qty || 1;
  const cart = getCart();
  const line = cart.find(function(l){ return l.slug===slug; });
  if(line){ line.qty += qty; } else { cart.push({slug:slug, qty:qty}); }
  saveCart(cart);
  showToast(getLang()==='ar' ? 'أُضيف إلى السلة' : 'Ajouté au panier');
  renderCartDrawer();
}
function removeFromCart(slug){ saveCart(getCart().filter(function(l){ return l.slug!==slug; })); renderCartDrawer(); }
function clearCart(){ saveCart([]); renderCartDrawer(); }
function setQty(slug, qty){
  const cart = getCart();
  const line = cart.find(function(l){ return l.slug===slug; });
  if(!line) return;
  line.qty = Math.max(1, qty);
  saveCart(cart); renderCartDrawer();
}
function cartCount(){
  return getCart().reduce(function(n,l){
    // Before the catalog loads, ZELLORA_PRODUCTS is still empty — count raw
    // quantities so the badge isn't wrongly 0 on first paint. Once it has
    // loaded, only count lines that still resolve to a real product, so a
    // product removed from the catalog doesn't inflate the badge forever.
    if(ZELLORA_PRODUCTS.length === 0) return n + l.qty;
    return zGetProduct(l.slug) ? n + l.qty : n;
  }, 0);
}
function cartSubtotal(){
  return getCart().reduce(function(sum,l){ const p=zGetProduct(l.slug); return sum + (p?p.price*l.qty:0); },0);
}

/* ---------------- wishlist ---------------- */
function getWishlist(){ try{ return JSON.parse(localStorage.getItem('zl-wishlist')||'[]'); }catch(e){ return []; } }
function saveWishlist(w){ localStorage.setItem('zl-wishlist', JSON.stringify(w)); updateBadges(); }
function isWished(slug){ return getWishlist().indexOf(slug) > -1; }
function toggleWishlist(slug){
  let w = getWishlist();
  if(w.indexOf(slug) > -1){ w = w.filter(function(s){ return s!==slug; }); }
  else { w.push(slug); }
  saveWishlist(w);
  qsa('[data-wish="'+slug+'"]').forEach(function(btn){ btn.setAttribute('aria-pressed', isWished(slug)); });
  renderWishlistDrawer();
}

/* ---------------- compare (product page only, max 4) ---------------- */
const ZL_COMPARE_MAX = 4;
function getCompare(){ try{ return JSON.parse(localStorage.getItem('zl-compare')||'[]'); }catch(e){ return []; } }
function saveCompare(c){ localStorage.setItem('zl-compare', JSON.stringify(c)); renderCompareBar(); }
function isCompared(slug){ return getCompare().indexOf(slug) > -1; }
function toggleCompare(slug){
  let c = getCompare();
  if(c.indexOf(slug) > -1){ c = c.filter(function(s){ return s!==slug; }); }
  else {
    if(c.length >= ZL_COMPARE_MAX) c.shift();
    c.push(slug);
  }
  saveCompare(c);
  qsa('[data-compare-toggle="'+slug+'"]').forEach(function(btn){
    const on = isCompared(slug);
    btn.setAttribute('aria-pressed', on);
    const label = btn.querySelector('[data-compare-label]');
    if(label) label.textContent = on ? 'Comparé' : 'Comparer';
  });
}
function renderCompareBar(){
  let bar = qs('#zl-compare-bar');
  const list = getCompare().map(zGetProduct).filter(Boolean);
  if(!list.length){ if(bar) bar.remove(); return; }
  if(!bar){
    bar = document.createElement('div');
    bar.id = 'zl-compare-bar';
    bar.className = 'compare-bar';
    document.body.appendChild(bar);
  }
  bar.innerHTML = `
    <div class="compare-bar-items">
      ${list.map(function(p){
        return `<div class="compare-bar-item">
          ${p.image?`<img src="${p.image}" alt="${p.name_fr}">`:icon(p.icon,'icon-sm')}
          <button data-compare-remove="${p.slug}" aria-label="Retirer">${icon('close','icon-sm')}</button>
        </div>`;
      }).join('')}
    </div>
    <div class="compare-bar-actions">
      <button class="btn btn-outline" data-compare-clear><span class="i18n-fr">Vider</span><span class="i18n-ar">إفراغ</span></button>
      <button class="btn btn-primary" data-compare-open ${list.length<2?'disabled':''}><span class="i18n-fr">Comparer (${list.length})</span><span class="i18n-ar">قارن (${list.length})</span></button>
    </div>`;
  qsa('[data-compare-remove]', bar).forEach(function(b){ b.addEventListener('click', function(){ toggleCompare(b.getAttribute('data-compare-remove')); }); });
  qs('[data-compare-clear]', bar).addEventListener('click', function(){ saveCompare([]); closeCompareModal(); });
  qs('[data-compare-open]', bar).addEventListener('click', openCompareModal);
}
function compareSpecRows(){
  return [
    { label_fr:'Matière', label_ar:'الخامة', get:function(p){ return p.material_fr; } },
    { label_fr:'Dimensions', label_ar:'الأبعاد', get:function(p){ return p.dims||''; } },
    { label_fr:'Entretien', label_ar:'العناية', get:function(p){ return p.care_fr; } },
    { label_fr:'Origine', label_ar:'المصدر', get:function(p){ return p.origin_fr; } },
    { label_fr:'Prix', label_ar:'الثمن', get:function(p){ return formatPrice(p.price); } }
  ];
}
function openCompareModal(){
  const list = getCompare().map(zGetProduct).filter(Boolean);
  if(list.length < 2) return;
  let modal = qs('#zl-compare-modal');
  if(!modal){
    modal = document.createElement('div');
    modal.id = 'zl-compare-modal';
    modal.className = 'compare-modal';
    document.body.appendChild(modal);
  }
  modal.innerHTML = `
    <div class="compare-modal-backdrop" data-compare-close></div>
    <div class="compare-modal-panel" role="dialog" aria-modal="true" aria-label="Comparer les produits">
      <button class="lightbox-close" data-compare-close aria-label="Fermer">${icon('close')}</button>
      <div class="compare-modal-scroll">
        <table class="compare-table">
          <tr><th scope="col"></th>${list.map(function(p){
            return `<th scope="col" class="compare-col-head"><a href="produit.html?slug=${p.slug}">${p.image?`<img src="${p.image}" alt="${p.name_fr}">`:icon(p.icon,'icon-lg')}</a><p><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></p></th>`;
          }).join('')}</tr>
          ${compareSpecRows().map(function(row){
            return `<tr><th scope="row" class="i18n-fr">${row.label_fr}</th><th scope="row" class="i18n-ar">${row.label_ar}</th>${list.map(function(p){ return `<td>${row.get(p)}</td>`; }).join('')}</tr>`;
          }).join('')}
        </table>
      </div>
    </div>`;
  qsa('[data-compare-close]', modal).forEach(function(b){ b.addEventListener('click', closeCompareModal); });
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeCompareModal(){
  const modal = qs('#zl-compare-modal');
  if(modal) modal.hidden = true;
  document.body.style.overflow = '';
}

function updateBadges(){
  qsa('[data-badge="cart"]').forEach(function(b){ var n=cartCount(); b.textContent=n; b.hidden = n===0; });
  qsa('[data-badge="wishlist"]').forEach(function(b){ var n=getWishlist().length; b.textContent=n; b.hidden = n===0; });
}

/* ---------------- toast ---------------- */
let toastTimer;
function showToast(msg){
  let t = qs('#zl-toast');
  if(!t){ t = document.createElement('div'); t.id='zl-toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.innerHTML = icon('check') + '<span>'+msg+'</span>';
  t.classList.add('is-open');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('is-open'); }, 2200);
}

/* A product photo that 404s (moved/renamed/deleted file) would otherwise
   just show the browser's broken-image icon forever. `error` doesn't
   bubble, so this listens in the capture phase and swaps it for the same
   icon placeholder used when no photo is set at all. */
function initImageFallback(){
  document.addEventListener('error', function(e){
    const img = e.target;
    if(!img || img.tagName !== 'IMG') return;
    const wrap = img.closest('.ph-shot.has-photo, .z-ph.has-photo, .z-product-image');
    if(!wrap || wrap.dataset.fallbackApplied) return;
    wrap.dataset.fallbackApplied = '1';
    const iconName = wrap.getAttribute('data-fallback-icon');
    const tone = wrap.getAttribute('data-fallback-tone') || 'a';
    wrap.classList.remove('has-photo');
    wrap.classList.add('tone-'+tone);
    img.remove();
    const cap = wrap.querySelector('.photo-caption, .z-photo-cap');
    if(cap) cap.remove();
    if(!iconName) return;
    wrap.insertAdjacentHTML('afterbegin', wrap.classList.contains('z-product-image')
      ? '<div class="z-ph">'+icon(iconName, 'icon-lg')+'</div>'
      : icon(iconName, 'icon-lg'));
  }, true);
}

/* ---------------- product card rendering ---------------- */
function productPhotoHTML(p, extraCls, iconCls, eager){
  const ribbon = p.badge_fr ? `<span class="corner-badge">${p.badge_fr}</span>` : '';
  const newTag = p.is_new ? `<span class="corner-badge corner-badge-new i18n-fr">Nouveauté</span><span class="corner-badge corner-badge-new i18n-ar">جديد</span>` : '';
  if(p.image){
    const loadAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    return `<div class="ph-shot has-photo ${extraCls||''}" data-fallback-icon="${p.icon}" data-fallback-tone="${p.tone||'a'}">
      ${newTag}${ribbon}
      <img src="${p.image}" alt="${p.name_fr}" width="1200" height="600" ${loadAttr}>
      <span class="photo-caption i18n-fr">Photo d'illustration</span>
      <span class="photo-caption i18n-ar">صورة توضيحية</span>
    </div>`;
  }
  return `<div class="ph-shot tone-${p.tone||'a'} ${extraCls||''}">${newTag}${ribbon}${icon(p.icon, iconCls||'icon-lg')}</div>`;
}
function priceBlockHTML(p, size){
  const hasOld = p.old_price != null && p.old_price > p.price;
  const pct = hasOld ? Math.round((1 - p.price/p.old_price)*100) : null;
  const stockPill = p.in_stock === true
    ? `<span class="stock-pill is-in i18n-fr">En stock</span><span class="stock-pill is-in i18n-ar">متوفر</span>`
    : (p.in_stock === false ? `<span class="stock-pill is-out i18n-fr">Rupture de stock</span><span class="stock-pill is-out i18n-ar">غير متوفر</span>` : '');
  const lowStockPill = (p.low_stock === true && p.in_stock !== false)
    ? `<span class="stock-pill is-low i18n-fr">Stock limité</span><span class="stock-pill is-low i18n-ar">كمية محدودة</span>` : '';
  const badgesRow = (pct!=null || stockPill || lowStockPill) ? `<div class="p-badges-row">${pct!=null ? `<span class="discount-badge">-${pct}%</span>` : ''}${stockPill}${lowStockPill}</div>` : '';
  const savingsRow = (size==='size-lg' && hasOld)
    ? `<p class="p-savings i18n-fr">Économisez ${formatPrice(p.old_price-p.price)}</p><p class="p-savings i18n-ar">وفّر ${formatPrice(p.old_price-p.price)}</p>`
    : '';
  return `<div class="p-price-wrap ${size||''}">
    ${badgesRow}
    <div class="p-price-row">
      <span class="p-price">${formatPrice(p.price)}</span>
      ${hasOld ? `<span class="p-price-old">${formatPrice(p.old_price)}</span>` : ''}
    </div>
    ${savingsRow}
  </div>`;
}
function productCardHTML(p, eager){
  const wished = isWished(p.slug);
  return `<article class="product-card">
    <a class="card-link-wrap" href="produit.html?slug=${p.slug}">
      ${productPhotoHTML(p, null, null, eager)}
    </a>
    <button class="wish-toggle" data-wish="${p.slug}" aria-pressed="${wished}" aria-label="Liste d'envies">${icon('heart')}</button>
    <a class="p-link" href="produit.html?slug=${p.slug}">
      <div class="p-row">
        <span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span>
      </div>
      <div class="p-meta i18n-fr">${zRoom(p.room)?zRoom(p.room).name_fr:''} · ${p.dims||''}</div>
      <div class="p-meta i18n-ar">${zRoom(p.room)?zRoom(p.room).name_ar:''}</div>
    </a>
    <div class="p-row">
      ${priceBlockHTML(p)}
    </div>
  </article>`;
}
function renderGrid(container, products){
  if(typeof container === 'string') container = qs(container);
  if(!container) return;
  if(!products.length){
    container.innerHTML = `<p class="empty-state i18n-fr">Aucun produit pour cette sélection.</p><p class="empty-state i18n-ar">لا توجد منتجات لهذا الاختيار.</p>`;
    return;
  }
  container.innerHTML = products.map(function(p, i){ return productCardHTML(p, i < 4); }).join('');
}

/* ---------------- cart / wishlist drawer ---------------- */
function ensureDrawer(){
  if(qs('#zl-drawer')) return;
  const overlay = document.createElement('div'); overlay.className='drawer-overlay'; overlay.id='zl-overlay';
  const drawer = document.createElement('div'); drawer.className='drawer'; drawer.id='zl-drawer'; drawer.setAttribute('role','dialog'); drawer.setAttribute('aria-modal','true'); drawer.setAttribute('aria-label','Panier et liste d\'envies');
  drawer.innerHTML = `
    <div class="drawer-tabs">
      <button class="drawer-tab" data-tab="wishlist" aria-selected="true">
        <span class="i18n-fr">Envies</span><span class="i18n-ar">المفضلة</span>
      </button>
      <button class="icon-btn" id="zl-drawer-close" style="margin-inline-start:auto" aria-label="Fermer">${icon('close')}</button>
    </div>
    <div class="drawer-body" id="zl-drawer-body"></div>
    <div class="drawer-foot" id="zl-drawer-foot"></div>`;
  document.body.appendChild(overlay); document.body.appendChild(drawer);
  overlay.addEventListener('click', closeDrawer);
  qs('#zl-drawer-close').addEventListener('click', closeDrawer);
  qsa('.drawer-tab', drawer).forEach(function(tab){
    tab.addEventListener('click', function(){
      qsa('.drawer-tab').forEach(function(t){ t.setAttribute('aria-selected', t===tab); });
      currentDrawerTab = tab.getAttribute('data-tab');
      currentDrawerTab==='cart' ? renderCartDrawer() : renderWishlistDrawer();
    });
  });
  drawer.addEventListener('click', function(e){
    const rm = e.target.closest('[data-remove]'); if(rm){ removeFromCart(rm.getAttribute('data-remove')); return; }
    const inc = e.target.closest('[data-inc]'); if(inc){ const cart=getCart(); const l=cart.find(x=>x.slug===inc.getAttribute('data-inc')); if(l) setQty(l.slug,l.qty+1); return; }
    const dec = e.target.closest('[data-dec]'); if(dec){ const cart=getCart(); const l=cart.find(x=>x.slug===dec.getAttribute('data-dec')); if(l) setQty(l.slug,l.qty-1); return; }
    const addW = e.target.closest('[data-add-from-wish]'); if(addW){ addToCart(addW.getAttribute('data-add-from-wish'),1); return; }
    const unwish = e.target.closest('[data-unwish]'); if(unwish){ toggleWishlist(unwish.getAttribute('data-unwish')); return; }
  });
}
let currentDrawerTab = 'cart';
function openDrawer(tab){
  ensureDrawer();
  currentDrawerTab = tab || 'cart';
  qsa('.drawer-tab').forEach(function(t){ t.setAttribute('aria-selected', t.getAttribute('data-tab')===currentDrawerTab); });
  currentDrawerTab==='cart' ? renderCartDrawer() : renderWishlistDrawer();
  qs('#zl-overlay').classList.add('is-open');
  qs('#zl-drawer').classList.add('is-open');
}
function closeDrawer(){
  const o=qs('#zl-overlay'), d=qs('#zl-drawer');
  if(o) o.classList.remove('is-open'); if(d) d.classList.remove('is-open');
}
function renderCartDrawer(){
  if(!qs('#zl-drawer-body')) return;
  const cart = getCart();
  const body = qs('#zl-drawer-body'); const foot = qs('#zl-drawer-foot');
  if(!cart.length){
    body.innerHTML = `<p class="empty-state"><span class="i18n-fr">Votre panier est vide.</span><span class="i18n-ar">سلتك فارغة.</span></p>`;
    foot.innerHTML = `<a class="btn btn-outline btn-block" href="index.html"><span class="i18n-fr">Continuer mes achats</span><span class="i18n-ar">متابعة التسوق</span></a>`;
    return;
  }
  body.innerHTML = cart.map(function(l){
    const p = zGetProduct(l.slug); if(!p) return '';
    return `<div class="line-item">
      <div class="ph-shot tone-${p.tone||'a'}">${icon(p.icon)}</div>
      <div class="li-info">
        <span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span>
        ${priceBlockHTML(p)}
        <div class="p-row">
          <div class="qty-stepper">
            <button data-dec="${p.slug}" aria-label="Moins">${icon('minus','icon-sm')}</button>
            <span>${l.qty}</span>
            <button data-inc="${p.slug}" aria-label="Plus">${icon('plus','icon-sm')}</button>
          </div>
          <button class="icon-btn" data-remove="${p.slug}" aria-label="Retirer">${icon('trash','icon-sm')}</button>
        </div>
      </div>
    </div>`;
  }).join('');
  foot.innerHTML = `
    <div class="subtotal-row"><span class="i18n-fr">Sous-total</span><span class="i18n-ar">المجموع الفرعي</span><span>${formatPrice(cartSubtotal())}</span></div>
    <a class="btn btn-whatsapp btn-block" target="_blank" rel="noopener" href="${whatsappCartLink()}">${icon('whatsapp')}
      <span class="i18n-fr">Finaliser via WhatsApp</span><span class="i18n-ar">إتمام الطلب عبر واتساب</span>
    </a>
    <a class="btn btn-outline btn-block" href="panier.html"><span class="i18n-fr">Voir le panier</span><span class="i18n-ar">عرض السلة</span></a>`;
}
function renderWishlistDrawer(){
  if(!qs('#zl-drawer-body')) return;
  const w = getWishlist(); const body = qs('#zl-drawer-body'); const foot = qs('#zl-drawer-foot');
  foot.innerHTML = '';
  if(!w.length){
    body.innerHTML = `<p class="empty-state"><span class="i18n-fr">Aucune envie pour le moment.</span><span class="i18n-ar">لا توجد عناصر مفضلة بعد.</span></p>`;
    return;
  }
  body.innerHTML = w.map(function(slug){
    const p = zGetProduct(slug); if(!p) return '';
    return `<div class="line-item">
      <div class="ph-shot tone-${p.tone||'a'}">${icon(p.icon)}</div>
      <div class="li-info">
        <span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span>
        ${priceBlockHTML(p)}
        <div class="p-row">
          <button class="btn btn-sm btn-outline" data-add-from-wish="${p.slug}"><span class="i18n-fr">Ajouter</span><span class="i18n-ar">إضافة</span></button>
          <button class="icon-btn" data-unwish="${p.slug}" aria-label="Retirer">${icon('trash','icon-sm')}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ---------------- WhatsApp helpers ---------------- */
function waLink(message){ return 'https://wa.me/'+ZELLORA_CONTACT.whatsapp+'?text='+encodeURIComponent(message); }
function whatsappCartLink(){
  const lang = getLang();
  const cart = getCart();
  const lines = cart.map(function(l){
    const p = zGetProduct(l.slug); if(!p) return '';
    const name = lang==='ar' ? p.name_ar : p.name_fr;
    return '• '+name+' x'+l.qty+' — '+formatPricePlain(p.price*l.qty);
  }).filter(Boolean);
  const head = lang==='ar' ? 'مرحباً، أرغب في طلب هذه القطع من زيلورا:' : 'Bonjour, je souhaite commander ces pièces ZELLORA :';
  const tail = lang==='ar' ? 'المجموع: ' : 'Total : ';
  return waLink(head+'\n'+lines.join('\n')+'\n'+tail+formatPricePlain(cartSubtotal()));
}
function whatsappProductLink(p){
  const lang = getLang();
  const name = lang==='ar' ? p.name_ar : p.name_fr;
  const msg = lang==='ar' ? ('مرحباً، أنا مهتم بـ "'+name+'" ('+formatPricePlain(p.price)+').') : ('Bonjour, je suis intéressé(e) par "'+name+'" ('+formatPricePlain(p.price)+').');
  return waLink(msg);
}

/* ---------------- order form (name/phone/ville/adresse → saved order + optional WhatsApp) ----------------
   Shared by the cart page (full cart) and the product page (single item, quick order modal).
   Submits to /api/order, a serverless function that commits the order into data/orders.json via the
   GitHub Contents API — same storage mechanism as every other admin-managed file on this site. If that
   function isn't configured yet (no GITHUB_TOKEN set in Vercel) or the request fails for any reason, the
   customer is never stuck: a WhatsApp fallback link with the exact same order details is always offered. */
function orderFormHTML(opts){
  const split = opts && opts.split;
  return `<form class="order-form${split?' is-split':''}" data-order-form novalidate>
    <div class="admin-form-grid" style="margin:0">
      <label class="full"><span class="i18n-fr">Nom complet</span><span class="i18n-ar">الاسم الكامل</span>
        <input type="text" required data-of="name" autocomplete="name"></label>
      <label><span class="i18n-fr">Téléphone</span><span class="i18n-ar">الهاتف</span>
        <input type="tel" required data-of="phone" autocomplete="tel" placeholder="06 00 00 00 00"></label>
      <label><span class="i18n-fr">Ville</span><span class="i18n-ar">المدينة</span>
        <input type="text" required data-of="city" list="zl-of-cities" autocomplete="address-level2"></label>
      <datalist id="zl-of-cities"></datalist>
      <label class="full"><span class="i18n-fr">Adresse</span><span class="i18n-ar">العنوان</span>
        <textarea required data-of="address" autocomplete="street-address"></textarea></label>
    </div>
    <div class="order-summary">
      <h3 class="order-summary-title i18n-fr">Détail de la commande</h3>
      <h3 class="order-summary-title i18n-ar">تفاصيل الطلب</h3>
      <div class="order-summary-items" data-of="items"></div>
      <div class="subtotal-row"><span class="i18n-fr">Sous-total</span><span class="i18n-ar">المجموع الفرعي</span><span data-of="subtotal"></span></div>
      <div class="subtotal-row"><span class="i18n-fr">Livraison</span><span class="i18n-ar">التوصيل</span><span data-of="delivery"></span></div>
      <div class="subtotal-row total"><span class="i18n-fr">Total</span><span class="i18n-ar">المجموع الكلي</span><span data-of="total"></span></div>
    </div>
    <p class="admin-status" data-of="status"></p>
    <div class="order-form-actions">
      <button type="submit" class="btn btn-primary btn-block" data-of="submit">${icon('bag','icon-sm')} <span class="i18n-fr">Commander</span><span class="i18n-ar">اطلب الآن</span></button>
      <a class="btn btn-whatsapp btn-block" target="_blank" rel="noopener" data-of="wa-fallback" hidden>${icon('whatsapp','icon-sm')} <span class="i18n-fr">Envoyer via WhatsApp</span><span class="i18n-ar">إرسال عبر واتساب</span></a>
    </div>
  </form>`;
}

function initOrderForm(root, getItems, onSuccess){
  const form = qs('[data-order-form]', root);
  if(!form) return;
  const field = function(name){ return qs('[data-of="'+name+'"]', form); };
  let deliveryZones = [];
  ZELLORA_DELIVERY_READY.then(function(zones){
    deliveryZones = zones;
    const list = qs('#zl-of-cities', form);
    if(list) list.innerHTML = zones.map(function(z){ return '<option value="'+z.city_fr+'">'; }).join('');
    updateSummary();
  });
  function matchedZone(){
    const city = (field('city').value || '').trim().toLowerCase();
    if(!city) return null;
    return deliveryZones.find(function(z){ return z.city_fr.trim().toLowerCase() === city; }) || null;
  }
  function updateSummary(){
    const items = getItems();
    const subtotal = items.reduce(function(s,it){ return s + it.price*it.qty; }, 0);
    const zone = matchedZone();
    const lang = getLang();
    const itemsBox = field('items');
    if(itemsBox) itemsBox.innerHTML = items.map(function(it){
      const p = zGetProduct(it.slug);
      const name = p ? (lang==='ar' ? p.name_ar : p.name_fr) : it.name_fr;
      const dims = it.dims || (p && p.dims) || '';
      return '<div class="order-summary-line"><div><span>'+name+' × '+it.qty+'</span>'+(dims?'<small class="order-summary-dims">'+dims+'</small>':'')+'</div><span>'+formatPricePlain(it.price*it.qty)+'</span></div>';
    }).join('');
    field('subtotal').textContent = formatPricePlain(subtotal);
    field('delivery').textContent = zone && zone.fee != null ? formatPricePlain(zone.fee) : (lang==='ar' ? 'يُؤكَّد لاحقاً' : 'à confirmer');
    field('total').textContent = zone && zone.fee != null ? formatPricePlain(subtotal + zone.fee) : formatPricePlain(subtotal) + ' + ' + (lang==='ar' ? 'توصيل' : 'livraison');
  }
  field('city').addEventListener('input', updateSummary);
  updateSummary();

  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = field('name').value.trim();
    const phone = field('phone').value.trim();
    const city = field('city').value.trim();
    const address = field('address').value.trim();
    const status = field('status');
    const waFallback = field('wa-fallback');
    if(!name || !phone || !city || !address){
      setStatusMsg(status, 'err', getLang()==='ar' ? 'يرجى ملء جميع الحقول.' : 'Merci de remplir tous les champs.');
      return;
    }
    const items = getItems();
    if(!items.length){
      setStatusMsg(status, 'err', getLang()==='ar' ? 'السلة فارغة.' : 'Le panier est vide.');
      return;
    }
    const subtotal = items.reduce(function(s,it){ return s + it.price*it.qty; }, 0);
    const zone = matchedZone();
    const orderInfo = { name:name, phone:phone, city:city, address:address };
    waFallback.href = whatsappOrderLink(orderInfo, deliveryZones, items, subtotal);
    waFallback.hidden = false;
    setStatusMsg(status, 'pending', getLang()==='ar' ? 'جارٍ الإرسال…' : 'Envoi en cours…');
    field('submit').disabled = true;
    fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name, phone: phone, city: city, address: address,
        items: items.map(function(it){ return { slug: it.slug, name_fr: it.name_fr, qty: it.qty, price: it.price, dims: it.dims || '' }; }),
        subtotal: subtotal,
        deliveryFee: zone && zone.fee != null ? zone.fee : null,
        total: zone && zone.fee != null ? subtotal + zone.fee : subtotal
      })
    }).then(function(r){ return r.json().then(function(data){ return { ok: r.ok, data: data }; }); })
      .then(function(res){
        field('submit').disabled = false;
        if(res.ok && res.data.ok){
          setStatusMsg(status, 'ok', getLang()==='ar' ? 'تم استلام طلبك! سنتصل بك قريباً.' : 'Commande reçue ! Nous vous contactons très vite.');
          if(onSuccess) setTimeout(function(){ onSuccess(res.data.order_id); }, 900);
        } else {
          setStatusMsg(status, 'err', (res.data && res.data.error) || (getLang()==='ar' ? 'تعذر إرسال الطلب — استخدم واتساب أدناه.' : "Échec de l'envoi — utilisez WhatsApp ci-dessous."));
        }
      }).catch(function(){
        field('submit').disabled = false;
        setStatusMsg(status, 'err', getLang()==='ar' ? 'تعذر إرسال الطلب — استخدم واتساب أدناه.' : "Échec de l'envoi — utilisez WhatsApp ci-dessous.");
      });
  });
}
function setStatusMsg(el, kind, text){
  el.className = 'admin-status is-visible' + (kind ? ' '+kind : '');
  el.textContent = text;
}
/* Full order link — includes the customer's real name/phone/city/address and the
   delivery fee for their city when a real zone matches (never an invented fee). */
function whatsappOrderLink(orderInfo, deliveryZones, items, subtotal){
  const lang = getLang();
  const lines = items.map(function(it){
    const p = zGetProduct(it.slug);
    const name = p ? (lang==='ar' ? p.name_ar : p.name_fr) : it.name_fr;
    const dims = it.dims || (p && p.dims) || '';
    return '• '+name+(dims?' ('+dims+')':'')+' x'+it.qty+' — '+formatPricePlain(it.price*it.qty);
  });
  const zone = (deliveryZones||[]).find(function(z){ return z.city_fr.trim().toLowerCase() === orderInfo.city.trim().toLowerCase(); });
  const head = lang==='ar' ? 'مرحباً، أرغب في طلب هذه القطع من زيلورا:' : 'Bonjour, je souhaite commander ces pièces ZELLORA :';
  const customerBlock = lang==='ar'
    ? 'الاسم: '+orderInfo.name+'\nالهاتف: '+orderInfo.phone+'\nالمدينة: '+orderInfo.city+'\nالعنوان: '+orderInfo.address
    : 'Nom : '+orderInfo.name+'\nTéléphone : '+orderInfo.phone+'\nVille : '+orderInfo.city+'\nAdresse : '+orderInfo.address;
  const subtotalLabel = lang==='ar' ? 'المجموع الفرعي : ' : 'Sous-total : ';
  const deliveryLabel = lang==='ar' ? 'التوصيل : ' : 'Livraison : ';
  const deliveryValue = zone && zone.fee != null ? formatPricePlain(zone.fee) : (lang==='ar' ? 'يُؤكَّد لاحقاً' : 'à confirmer');
  const totalLabel = lang==='ar' ? 'المجموع الكلي : ' : 'Total : ';
  const totalValue = zone && zone.fee != null ? formatPricePlain(subtotal + zone.fee) : formatPricePlain(subtotal);
  return waLink(head+'\n'+lines.join('\n')+'\n'+subtotalLabel+formatPricePlain(subtotal)+'\n'+deliveryLabel+deliveryValue+'\n'+totalLabel+totalValue+'\n\n'+customerBlock);
}

/* ---------------- header / nav / search ---------------- */
function initHeader(){
  const navToggle = qs('#zl-nav-toggle'), mobileNav = qs('#zl-mobile-nav');
  if(navToggle && mobileNav){ navToggle.addEventListener('click', function(){ mobileNav.classList.toggle('is-open'); }); }

  const searchBtn = qs('#zl-search-toggle'), searchPanel = qs('#zl-search-panel'), searchInput = qs('#zl-search-input');
  if(searchBtn && searchPanel){
    searchBtn.addEventListener('click', function(){
      searchPanel.classList.toggle('is-open');
      if(searchPanel.classList.contains('is-open')) setTimeout(function(){ searchInput && searchInput.focus(); }, 50);
    });
  }
  if(searchInput){
    searchInput.addEventListener('input', function(){
      const q = searchInput.value.trim().toLowerCase();
      const results = qs('#zl-search-results');
      if(!q){ results.innerHTML = `<p class="search-empty i18n-fr">Tapez un nom de produit…</p><p class="search-empty i18n-ar">اكتب اسم المنتج…</p>`; return; }
      const matches = ZELLORA_PRODUCTS.filter(function(p){
        return p.name_fr.toLowerCase().indexOf(q)>-1 || p.name_ar.indexOf(q)>-1;
      }).slice(0,8);
      if(!matches.length){ results.innerHTML = `<p class="search-empty i18n-fr">Aucun résultat.</p><p class="search-empty i18n-ar">لا توجد نتائج.</p>`; return; }
      results.innerHTML = matches.map(function(p){
        return `<a class="search-result" href="produit.html?slug=${p.slug}">
          <div class="ph-shot thumb tone-${p.tone||'a'}">${icon(p.icon,'icon-sm')}</div>
          <div><span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span><br><span class="p-price">${formatPrice(p.price)}</span></div>
        </a>`;
      }).join('');
    });
  }

  /* No page offers "Ajouter au panier" anymore (kk: WhatsApp + Commander only) — hide the
     now-dead cart entry points rather than delete the cart code, so any existing order-in-
     progress via an old cart link still works. */
  qsa('[data-open-cart]').forEach(function(b){ b.hidden = true; });
  qsa('a[href="panier.html"]').forEach(function(a){ a.hidden = true; });
  qsa('[data-open-wishlist]').forEach(function(b){ b.addEventListener('click', function(){ openDrawer('wishlist'); }); });
  qsa('[data-lang-toggle]').forEach(function(b){ b.addEventListener('click', toggleLang); });

  document.addEventListener('click', function(e){
    const add = e.target.closest('[data-add]');
    if(add){ addToCart(add.getAttribute('data-add'), 1); }
    const wish = e.target.closest('[data-wish]');
    if(wish){
      toggleWishlist(wish.getAttribute('data-wish'));
      const on = isWished(wish.getAttribute('data-wish'));
      qsa('[data-save-label]', wish).forEach(function(l){ l.textContent = l.classList.contains('i18n-ar') ? (on?'محفوظ':'احفظ') : (on?'Enregistré':'Enregistrer'); });
    }
  });

  qsa('[data-wish]').forEach(function(b){ b.setAttribute('aria-pressed', isWished(b.getAttribute('data-wish'))); });
  updateBadges();
  ZELLORA_READY.then(initMegaMenu);
  ZELLORA_READY.then(updateBadges);
}

/* ---------------- desktop mega-menu (room nav links get a collections dropdown) ---------------- */
function initMegaMenu(){
  const nav = qs('.nav-main');
  if(!nav || nav.dataset.megaReady) return;
  nav.dataset.megaReady = '1';
  qsa('a[href]', nav).forEach(function(link){
    const slug = link.getAttribute('href').replace('.html','');
    const room = zRoom(slug);
    if(!room) return;
    const item = document.createElement('div');
    item.className = 'nav-item';
    link.parentNode.insertBefore(item, link);
    item.appendChild(link);
    const picks = zProductsByRoom(slug).slice(0,2);
    const panel = document.createElement('div');
    panel.className = 'mega-panel' + (picks.length ? ' has-picks' : '');
    panel.innerHTML = `
      <div class="mega-links">
        <p class="eyebrow i18n-fr">${room.name_fr}</p>
        <p class="eyebrow i18n-ar">${room.name_ar}</p>
        <a class="mega-link mega-link-strong" href="${slug}.html"><span class="i18n-fr">Tout voir — ${room.name_fr}</span><span class="i18n-ar">عرض الكل — ${room.name_ar}</span></a>
        ${ZELLORA_COLLECTIONS.map(function(c){
          return `<a class="mega-link" href="collection-${c.slug}.html"><span class="i18n-fr">${c.name_fr}</span><span class="i18n-ar">${c.name_ar}</span></a>`;
        }).join('')}
      </div>
      ${picks.length ? `<div class="mega-picks">` + picks.map(function(p){
        return `<a class="mega-pick" href="produit.html?slug=${p.slug}">
          <div class="ph-shot tone-${p.tone||'a'}">${icon(p.icon)}</div>
          <span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span>
          <span class="p-price">${formatPrice(p.price)}</span>
        </a>`;
      }).join('') + `</div>` : ''}`;
    item.appendChild(panel);
  });
}

/* ---------------- filter / sort listing pages ---------------- */
const PRICE_BUCKETS = [
  { id:'u5', max:5000, label_fr:'Moins de 5 000 DH', label_ar:'أقل من 5000 درهم' },
  { id:'5-10', min:5000, max:10000, label_fr:'5 000 – 10 000 DH', label_ar:'5000 – 10000 درهم' },
  { id:'10-20', min:10000, max:20000, label_fr:'10 000 – 20 000 DH', label_ar:'10000 – 20000 درهم' },
  { id:'20plus', min:20000, label_fr:'Plus de 20 000 DH', label_ar:'أكثر من 20000 درهم' }
];
function priceBucketMatch(bucketId, price){
  const b = PRICE_BUCKETS.find(function(x){ return x.id===bucketId; });
  if(!b) return true;
  if(b.min!=null && price < b.min) return false;
  if(b.max!=null && price >= b.max) return false;
  return true;
}
function initListingPage(spec, gridSel){
  ZELLORA_READY.then(function(){
    const baseProducts = spec.room ? zProductsByRoom(spec.room) : zProductsByCollection(spec.collection);
    let roomFilter = 'all', collectionFilter = 'all', sort = 'default', priceFilter = 'all';
    const sortSel = qs('#zl-sort');
    const availableBuckets = PRICE_BUCKETS.filter(function(b){ return baseProducts.some(function(p){ return priceBucketMatch(b.id, p.price); }); });
    const pillBarEl = qs('#zl-filter-bar');
    if(pillBarEl){
      renderPillFilterBar(pillBarEl, availableBuckets, function(coll){ collectionFilter = coll; apply(); }, function(price){ priceFilter = price; apply(); });
    } else if(sortSel && availableBuckets.length){
      const priceSel = document.createElement('select');
      priceSel.className = 'select-sort';
      priceSel.id = 'zl-price-filter';
      priceSel.innerHTML = `<option value="all">Tous les prix</option>` + availableBuckets.map(function(b){
        return `<option value="${b.id}">${b.label_fr}</option>`;
      }).join('');
      sortSel.insertAdjacentElement('beforebegin', priceSel);
      priceSel.addEventListener('change', function(){ priceFilter = priceSel.value; apply(); });
    }
    const subcatEl = qs('#zl-subcat-slider');
    if(subcatEl && spec.room){
      renderSubcatSlider(subcatEl, baseProducts, function(coll){
        collectionFilter = coll;
        if(pillBarEl) setPillFilterBarCollection(pillBarEl, coll);
        apply();
      });
    }
    if(spec.room) injectRoomHeroPhoto(zRoom(spec.room), baseProducts);
    function apply(){
      let list = baseProducts.filter(function(p){
        return (roomFilter==='all'||p.room===roomFilter) && (collectionFilter==='all'||p.collection===collectionFilter) && (priceFilter==='all'||priceBucketMatch(priceFilter, p.price));
      });
      if(sort==='price-asc') list = list.slice().sort(function(a,b){ return a.price-b.price; });
      if(sort==='price-desc') list = list.slice().sort(function(a,b){ return b.price-a.price; });
      if(sort==='name') list = list.slice().sort(function(a,b){ return a.name_fr.localeCompare(b.name_fr); });
      renderGrid(gridSel, list);
      const rc = qs('#zl-result-count');
      if(rc) rc.innerHTML = `<span class="i18n-fr">${list.length} produit${list.length>1?'s':''}</span><span class="i18n-ar">${list.length} منتج</span>`;
    }
    qsa('[data-room-filter]').forEach(function(chip){
      chip.addEventListener('click', function(){
        roomFilter = chip.getAttribute('data-room-filter');
        qsa('[data-room-filter]').forEach(function(c){ c.setAttribute('aria-pressed', c===chip); });
        apply();
      });
    });
    qsa('[data-collection-filter]').forEach(function(chip){
      chip.addEventListener('click', function(){
        collectionFilter = chip.getAttribute('data-collection-filter');
        qsa('[data-collection-filter]').forEach(function(c){ c.setAttribute('aria-pressed', c===chip); });
        apply();
      });
    });
    if(sortSel){ sortSel.addEventListener('change', function(){ sort = sortSel.value; apply(); }); }
    apply();
  });
}

/* Soft, honest "room photo" accent for the page hero: a real product photo already in the
   catalogue (never a stock/invented lifestyle shot), faded into the background on desktop
   only — these are product-cutout images, not room photography, so they're used as a muted
   accent rather than a full-bleed background. */
function injectRoomHeroPhoto(room, products){
  const hero = qs('.page-hero');
  if(!hero || !room) return;
  const withPhoto = products.find(function(p){ return p.image; });
  if(!withPhoto) return;
  hero.classList.add('has-hero-image');
  hero.style.setProperty('--hero-photo-url', 'url(' + new URL(withPhoto.image, document.baseURI).href + ')');
}

/* Sub-category tile slider — uses Zellora's real collection taxonomy (Moderne / Traditionnel /
   Décoration & Fusion), the same data already used by the filter chips, not an invented
   furniture-type taxonomy the catalogue doesn't have. */
function renderSubcatSlider(container, products, onPick){
  const groups = ZELLORA_COLLECTIONS.map(function(c){
    const items = products.filter(function(p){ return p.collection===c.slug; });
    return { collection:c, items:items };
  }).filter(function(g){ return g.items.length; });
  if(groups.length < 2){ container.hidden = true; return; }
  container.innerHTML = `<div class="subcat-slider">
    ${groups.map(function(g){
      const photo = g.items.find(function(p){ return p.image; });
      return `<button type="button" class="subcat-tile" data-subcat="${g.collection.slug}">
        <span class="ph-shot tone-${g.collection.tone}">${photo?`<img src="${photo.image}" alt="${g.collection.name_fr}">`:icon(g.collection.icon,'icon-lg')}</span>
        <span class="subcat-tile-label"><span class="i18n-fr">${g.collection.name_fr}</span><span class="i18n-ar">${g.collection.name_ar}</span></span>
        <span class="subcat-tile-count"><span class="i18n-fr">${g.items.length} produit${g.items.length>1?'s':''}</span><span class="i18n-ar">${g.items.length} منتج</span></span>
      </button>`;
    }).join('')}
  </div>`;
  qsa('[data-subcat]', container).forEach(function(tile){
    tile.addEventListener('click', function(){ onPick(tile.getAttribute('data-subcat')); });
  });
}

/* Pill-style filter bar (Catégorie / Prix / Tous les filtres), KITEA-inspired chrome over the
   exact same collection + price-bucket filtering logic the old chip row used. */
function renderPillFilterBar(container, buckets, onCollection, onPrice){
  const collections = [{ slug:'all', name_fr:'Toutes les collections', name_ar:'كل المجموعات' }].concat(
    ZELLORA_COLLECTIONS.map(function(c){ return { slug:c.slug, name_fr:c.name_fr, name_ar:c.name_ar }; })
  );
  const priceOptions = [{ id:'all', label_fr:'Tous les prix' }].concat(buckets.map(function(b){ return { id:b.id, label_fr:b.label_fr }; }));
  let activeCollection = 'all', activePrice = 'all';
  function optionsListHTML(options, idKey, labelKey, active, dataAttr){
    return options.map(function(o){
      return `<button type="button" class="filter-option" aria-pressed="${o[idKey]===active}" data-${dataAttr}="${o[idKey]}">${o[labelKey]}</button>`;
    }).join('');
  }
  container.innerHTML = `
    <div class="pill-filter-bar">
      <div class="pill-filter-group">
        <div class="pill-dropdown">
          <button type="button" class="filter-pill" data-pill-toggle="category">
            <span class="i18n-fr">Catégorie</span><span class="i18n-ar">الفئة</span> ${icon('chevron','icon-sm')}
          </button>
          <div class="pill-panel" data-pill-panel="category" hidden>${optionsListHTML(collections,'slug','name_fr',activeCollection,'pill-collection')}</div>
        </div>
        ${buckets.length ? `<div class="pill-dropdown">
          <button type="button" class="filter-pill" data-pill-toggle="price">
            <span class="i18n-fr">Prix</span><span class="i18n-ar">السعر</span> ${icon('chevron','icon-sm')}
          </button>
          <div class="pill-panel" data-pill-panel="price" hidden>${optionsListHTML(priceOptions,'id','label_fr',activePrice,'pill-price')}</div>
        </div>` : ''}
        <button type="button" class="filter-pill filter-pill-all" data-filters-drawer-open>
          ${icon('mesures','icon-sm')} <span class="i18n-fr">Tous les filtres</span><span class="i18n-ar">كل الفلاتر</span>
        </button>
      </div>
      <div class="pill-filter-sort">
        <span class="result-count-inline" id="zl-result-count"></span>
        <label class="sr-only" for="zl-sort"><span class="i18n-fr">Trier par</span><span class="i18n-ar">ترتيب حسب</span></label>
        <select class="select-sort" id="zl-sort">
          <option value="default">Trier : recommandés</option>
          <option value="price-asc">Prix croissant</option>
          <option value="price-desc">Prix décroissant</option>
          <option value="name">Nom A-Z</option>
        </select>
      </div>
    </div>
    <div class="filters-drawer-overlay drawer-overlay" id="zl-filters-overlay"></div>
    <div class="drawer filters-drawer" id="zl-filters-drawer" role="dialog" aria-modal="true" aria-label="Tous les filtres">
      <div class="drawer-tabs">
        <span class="i18n-fr" style="font-weight:500">Tous les filtres</span><span class="i18n-ar" style="font-weight:500">كل الفلاتر</span>
        <button class="icon-btn" id="zl-filters-drawer-close" style="margin-inline-start:auto" aria-label="Fermer">${icon('close')}</button>
      </div>
      <div class="drawer-body">
        <p class="filters-drawer-label i18n-fr">Catégorie</p><p class="filters-drawer-label i18n-ar">الفئة</p>
        <div class="filter-option-list" data-pill-panel="category-drawer">${optionsListHTML(collections,'slug','name_fr',activeCollection,'pill-collection')}</div>
        ${buckets.length ? `<p class="filters-drawer-label i18n-fr">Prix</p><p class="filters-drawer-label i18n-ar">السعر</p>
        <div class="filter-option-list" data-pill-panel="price-drawer">${optionsListHTML(priceOptions,'id','label_fr',activePrice,'pill-price')}</div>` : ''}
      </div>
    </div>`;
  function closeAllPanels(){ qsa('.pill-panel', container).forEach(function(p){ p.hidden = true; }); }
  qsa('[data-pill-toggle]', container).forEach(function(btn){
    btn.addEventListener('click', function(e){
      e.stopPropagation();
      const panel = qs('[data-pill-panel="'+btn.getAttribute('data-pill-toggle')+'"]', container);
      const wasOpen = panel && !panel.hidden;
      closeAllPanels();
      if(panel) panel.hidden = wasOpen;
    });
  });
  document.addEventListener('click', closeAllPanels);
  function setActive(group, slugAttr, value){
    qsa('['+slugAttr+']').forEach(function(b){ b.setAttribute('aria-pressed', b.getAttribute(slugAttr)===value); });
  }
  container.addEventListener('click', function(e){
    const collBtn = e.target.closest('[data-pill-collection]');
    if(collBtn){ activeCollection = collBtn.getAttribute('data-pill-collection'); setActive(null,'data-pill-collection',activeCollection); closeAllPanels(); onCollection(activeCollection); return; }
    const priceBtn = e.target.closest('[data-pill-price]');
    if(priceBtn){ activePrice = priceBtn.getAttribute('data-pill-price'); setActive(null,'data-pill-price',activePrice); closeAllPanels(); onPrice(activePrice); return; }
  });
  const overlay = qs('#zl-filters-overlay', container);
  const drawer = qs('#zl-filters-drawer', container);
  qs('[data-filters-drawer-open]', container).addEventListener('click', function(){ overlay.classList.add('is-open'); drawer.classList.add('is-open'); });
  function closeFiltersDrawer(){ overlay.classList.remove('is-open'); drawer.classList.remove('is-open'); }
  overlay.addEventListener('click', closeFiltersDrawer);
  qs('#zl-filters-drawer-close', container).addEventListener('click', closeFiltersDrawer);
  container.__setCollection = function(slug){ activeCollection = slug; setActive(null,'data-pill-collection',slug); };
}
function setPillFilterBarCollection(container, slug){
  if(container.__setCollection) container.__setCollection(slug);
}

/* ---------------- product detail page ---------------- */
function initProductPage(){
  ZELLORA_READY.then(function(){
  const params = new URLSearchParams(location.search);
  const p = zGetProduct(params.get('slug'));
  const root = qs('#zl-product-root');
  if(!root) return;
  if(!p){ root.innerHTML = `<p class="i18n-fr">Produit introuvable.</p><p class="i18n-ar">المنتج غير موجود.</p><a class="btn btn-outline" href="index.html"><span class="i18n-fr">Retour à l'accueil</span><span class="i18n-ar">العودة إلى الصفحة الرئيسية</span></a>`; return; }
  document.title = p.name_fr + ' — ZELLORA';
  updateProductMeta(p);
  const variantsHTML = p.variants ? `<div class="variant-row" id="zl-variants">${p.variants.map(function(v,i){
      return `<button class="variant-swatch" style="background:${v.hex}" aria-pressed="${i===0}" data-variant-label-fr="${v.label_fr}" data-variant-label-ar="${v.label_ar}" aria-label="${v.label_fr}"></button>`;
    }).join('')}</div><p class="p-meta" id="zl-variant-label"><span class="i18n-fr">${p.variants[0].label_fr}</span><span class="i18n-ar">${p.variants[0].label_ar}</span></p>` : '';
  root.innerHTML = `
    <div class="breadcrumb">
      <a href="index.html" class="i18n-fr">Accueil</a><a href="index.html" class="i18n-ar">الرئيسية</a>
      ${icon('chevron','icon-sm')}
      <a href="${p.room}.html" class="i18n-fr">${zRoom(p.room).name_fr}</a><a href="${p.room}.html" class="i18n-ar">${zRoom(p.room).name_ar}</a>
      ${icon('chevron','icon-sm')}
      <span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span>
    </div>
    <div class="product-layout">
      <div>
        ${p.image
          ? `<button type="button" class="ph-shot gallery-main has-photo square-sm" id="zl-gallery-main" data-gallery-open="0" aria-label="Photo d'illustration — agrandir"><img src="${p.image}" alt="${p.name_fr}" width="1200" height="600" loading="eager" fetchpriority="high"><span class="photo-caption i18n-fr">Photo d'illustration</span><span class="photo-caption i18n-ar">صورة توضيحية</span><span class="gallery-zoom-hint">${icon('zoom-in','icon-sm')}</span></button>`
          : `<button type="button" class="ph-shot gallery-main tone-${p.tone} square-sm" id="zl-gallery-main" data-gallery-open="0" aria-label="Pièce entière — agrandir">${icon(p.icon,'icon-xl')}<span class="ph-note i18n-fr">Pièce entière</span><span class="ph-note i18n-ar">القطعة كاملة</span><span class="gallery-zoom-hint">${icon('zoom-in','icon-sm')}</span></button>`}
        <div class="gallery-thumbs">
          <button type="button" class="ph-shot is-active ${p.image?'has-photo':'tone-'+p.tone}" data-gallery-open="0">${p.image?`<img src="${p.image}" alt="${p.name_fr}">`:icon(p.icon,'icon-lg')}</button>
          <button type="button" class="ph-shot tone-b" data-gallery-open="1"><span class="ph-note i18n-fr">Ambiance</span><span class="ph-note i18n-ar">أجواء</span></button>
          <button type="button" class="ph-shot tone-c" data-gallery-open="2"><span class="ph-note i18n-fr">Matière</span><span class="ph-note i18n-ar">الخامة</span></button>
        </div>
      </div>
      <div>
        <p class="eyebrow i18n-fr">${zCollection(p.collection)?zCollection(p.collection).name_fr:''}</p>
        <p class="eyebrow i18n-ar">${zCollection(p.collection)?zCollection(p.collection).name_ar:''}</p>
        <h1><span class="i18n-fr">${p.name_fr}${p.dims?' – '+p.dims:''}</span><span class="i18n-ar">${p.name_ar}</span></h1>
        ${zReviewAvg(p)!=null ? `<p class="pdp-rating" aria-hidden="true">${'★'.repeat(Math.round(zReviewAvg(p)))}${'☆'.repeat(5-Math.round(zReviewAvg(p)))} <span>${zReviewAvg(p).toFixed(1)}/5</span> · <a href="#zl-reviews-anchor" class="i18n-fr">${p.reviews.length} avis</a><a href="#zl-reviews-anchor" class="i18n-ar">${p.reviews.length} تقييم</a></p>` : ''}
        ${p.sku ? `<p class="pdp-sku i18n-fr">Référence : ${p.sku}</p><p class="pdp-sku i18n-ar">المرجع: ${p.sku}</p>` : ''}
        ${priceBlockHTML(p, 'size-lg')}
        <p class="i18n-fr">${p.desc_fr}</p><p class="i18n-ar">${p.desc_ar}</p>
        ${variantsHTML}
        <table class="spec-table">
          <tr><th scope="row" class="i18n-fr">Matière</th><th scope="row" class="i18n-ar">الخامة</th><td><span class="i18n-fr">${p.material_fr}</span><span class="i18n-ar">${p.material_ar}</span></td></tr>
          <tr><th scope="row" class="i18n-fr">Dimensions</th><th scope="row" class="i18n-ar">الأبعاد</th><td>${p.dims}</td></tr>
          <tr><th scope="row" class="i18n-fr">Entretien</th><th scope="row" class="i18n-ar">العناية</th><td><span class="i18n-fr">${p.care_fr}</span><span class="i18n-ar">${p.care_ar}</span></td></tr>
          <tr><th scope="row" class="i18n-fr">Origine</th><th scope="row" class="i18n-ar">المصدر</th><td><span class="i18n-fr">${p.origin_fr}</span><span class="i18n-ar">${p.origin_ar}</span></td></tr>
        </table>
        <div class="hero-actions">
          <div class="qty-stepper" id="zl-pdp-qty">
            <button data-pdp-dec aria-label="Moins">${icon('minus','icon-sm')}</button><span>1</span><button data-pdp-inc aria-label="Plus">${icon('plus','icon-sm')}</button>
          </div>
        </div>
        <div class="pdp-action-row">
          <button type="button" class="pdp-action-btn" data-wish="${p.slug}" aria-pressed="${isWished(p.slug)}">${icon('heart','icon-sm')} <span class="i18n-fr" data-save-label>${isWished(p.slug)?'Enregistré':'Enregistrer'}</span><span class="i18n-ar" data-save-label>${isWished(p.slug)?'محفوظ':'احفظ'}</span></button>
          <button type="button" class="pdp-action-btn" id="zl-pdp-share">${icon('share','icon-sm')} <span class="i18n-fr">Partager</span><span class="i18n-ar">شارك</span></button>
          <button type="button" class="pdp-action-btn" data-compare-toggle="${p.slug}" aria-pressed="${isCompared(p.slug)}">${icon('compare','icon-sm')} <span class="i18n-fr" data-compare-label>${isCompared(p.slug)?'Comparé':'Comparer'}</span><span class="i18n-ar" data-compare-label>${isCompared(p.slug)?'تمت المقارنة':'قارن'}</span></button>
        </div>
        <button class="btn btn-primary btn-block" style="margin-top:.8rem" id="zl-pdp-order-toggle">${icon('check','icon-sm')} <span class="i18n-fr">Commander maintenant</span><span class="i18n-ar">اطلب الآن</span></button>
        <div id="zl-pdp-order-form" class="admin-card" style="margin-top:1rem" hidden></div>
        <a class="btn btn-whatsapp btn-block" style="margin-top:1rem" target="_blank" rel="noopener" id="zl-pdp-wa-order" href="${whatsappOrderIntentLink(p,1)}">${icon('whatsapp','icon-sm')} <span class="i18n-fr">Commander via WhatsApp</span><span class="i18n-ar">اطلب عبر واتساب</span></a>
        <div id="zl-trust-badges"></div>
        ${trustGridCompactHTML()}
        <a class="btn" style="margin-top:.6rem;font-size:.85rem" target="_blank" rel="noopener" href="${whatsappProductLink(p)}">${icon('whatsapp','icon-sm')} <span class="i18n-fr">Une question ? WhatsApp</span><span class="i18n-ar">سؤال؟ واتساب</span></a>
        <div id="zl-delivery-box"></div>
      </div>
    </div>
    ${trustStripHTML()}
    ${reviewsHTML(p)}
    <section class="related-strip">
      <h2><span class="i18n-fr">On aime aussi</span><span class="i18n-ar">يعجبنا أيضاً</span></h2>
      <div class="product-grid" id="zl-related"></div>
    </section>
    <div id="zl-reassurance"></div>`;
  let qty = 1;
  function syncWaOrderLink(){ qs('#zl-pdp-wa-order', root).href = whatsappOrderIntentLink(p, qty); }
  qs('[data-pdp-inc]', root).addEventListener('click', function(){ qty++; qs('#zl-pdp-qty span').textContent = qty; syncWaOrderLink(); });
  qs('[data-pdp-dec]', root).addEventListener('click', function(){ qty = Math.max(1,qty-1); qs('#zl-pdp-qty span').textContent = qty; syncWaOrderLink(); });
  const orderFormBox = qs('#zl-pdp-order-form', root);
  const orderToggle = qs('#zl-pdp-order-toggle', root);
  let orderFormInited = false;
  orderToggle.addEventListener('click', function(){
    orderFormBox.hidden = !orderFormBox.hidden;
    if(!orderFormBox.hidden && !orderFormInited){
      orderFormInited = true;
      orderFormBox.innerHTML = orderFormHTML();
      initOrderForm(orderFormBox, function(){ return [{ slug:p.slug, name_fr:p.name_fr, qty:qty, price:p.price, dims:p.dims }]; });
      orderFormBox.scrollIntoView({ behavior:'smooth', block:'nearest' });
    }
  });
  qs('#zl-pdp-share', root).addEventListener('click', function(e){ openShareMenu(e.currentTarget, p.name_fr+' — ZELLORA', location.href); });
  qsa('[data-compare-toggle]', root).forEach(function(b){ b.addEventListener('click', function(){ toggleCompare(b.getAttribute('data-compare-toggle')); }); });
  renderCompareBar();
  const gallerySlides = [
    p.image ? { photo:true, src:p.image, alt:p.name_fr } : { tone:p.tone, icon:p.icon, label_fr:"Pièce entière", label_ar:"القطعة كاملة" },
    { tone:'b', icon:'vase', label_fr:'Ambiance', label_ar:'أجواء' },
    { tone:'c', icon:'tapis', label_fr:'Matière', label_ar:'الخامة' }
  ];
  qsa('[data-gallery-open]', root).forEach(function(b){
    b.addEventListener('click', function(){ openLightbox(gallerySlides, Number(b.getAttribute('data-gallery-open'))); });
  });
  if(p.variants){
    qsa('.variant-swatch', root).forEach(function(sw){
      sw.addEventListener('click', function(){
        qsa('.variant-swatch', root).forEach(function(s){ s.setAttribute('aria-pressed','false'); });
        sw.setAttribute('aria-pressed','true');
        qs('#zl-variant-label').innerHTML = `<span class="i18n-fr">${sw.getAttribute('data-variant-label-fr')}</span><span class="i18n-ar">${sw.getAttribute('data-variant-label-ar')}</span>`;
      });
    });
  }
  const related = zProductsByRoom(p.room).filter(function(r){ return r.slug!==p.slug; }).slice(0,4);
  renderGrid('#zl-related', related);
  qsa('[data-wish]').forEach(function(b){ b.setAttribute('aria-pressed', isWished(b.getAttribute('data-wish'))); });
  injectProductSchema(p);
  ZELLORA_SITE_READY.then(function(site){
    qs('#zl-trust-badges').innerHTML = trustBadgesHTML(site);
    qs('#zl-reassurance').innerHTML = reassuranceStripHTML(site);
    const box = qs('#zl-delivery-box');
    const hasEstimate = site.delivery_days_min != null && site.delivery_days_max != null;
    const text = getLang()==='ar' ? site.delivery_text_ar : site.delivery_text_fr;
    const parts = [];
    if(hasEstimate){
      parts.push(`<p class="delivery-estimate">${icon('maison','icon-sm')} <span class="i18n-fr">Livraison estimée : entre ${site.delivery_days_min} et ${site.delivery_days_max} jours</span><span class="i18n-ar">التوصيل المقدر: بين ${site.delivery_days_min} و${site.delivery_days_max} أيام</span></p>`);
    }
    if(text) parts.push(`<p>${text}</p>`);
    if(site.click_collect_enabled && (site.click_collect_text_fr || site.click_collect_text_ar)){
      parts.push(`<p class="delivery-click-collect">${icon('check','icon-sm')} <span class="i18n-fr">${site.click_collect_text_fr||''}</span><span class="i18n-ar">${site.click_collect_text_ar||''}</span></p>`);
    }
    ZELLORA_DELIVERY_READY.then(function(zones){
      const zonesHTML = zones.length ? `<button type="button" class="delivery-zones-toggle" id="zl-delivery-zones-toggle">
          <span class="i18n-fr">Vérifier les délais pour votre ville</span><span class="i18n-ar">تحقق من آجال التوصيل لمدينتك</span> ${icon('chevron','icon-sm')}
        </button>
        <div class="delivery-zones" id="zl-delivery-zones-table" hidden>
          <table class="spec-table">
            ${zones.map(function(z){
              return `<tr>
                <th scope="row"><span class="i18n-fr">${z.city_fr}</span><span class="i18n-ar">${z.city_ar||z.city_fr}</span></th>
                <td>${z.fee!=null && z.fee!=='' ? formatPrice(z.fee) : ''}</td>
                <td><span class="i18n-fr">${z.days_fr||''}</span><span class="i18n-ar">${z.days_ar||''}</span></td>
              </tr>`;
            }).join('')}
          </table>
        </div>` : '';
      if(!parts.length && !zonesHTML){ box.innerHTML = ''; return; }
      box.innerHTML = `<div class="delivery-box">${parts.join('')}${zonesHTML}</div>`;
      const toggle = qs('#zl-delivery-zones-toggle');
      if(toggle){
        const table = qs('#zl-delivery-zones-table');
        toggle.addEventListener('click', function(){
          table.hidden = !table.hidden;
          toggle.classList.toggle('is-open', !table.hidden);
        });
      }
    });
  });
  });
}

/* ---------------- product gallery lightbox (zoom/pan/swipe) ---------------- */
let ZL_LB_SLIDES = [];
let ZL_LB_INDEX = 0;
let ZL_LB_SCALE = 1;
function lightboxSlideHTML(slide){
  if(slide.photo) return `<img src="${slide.src}" alt="${slide.alt}" draggable="false">`;
  return `<div class="ph-shot tone-${slide.tone}">${icon(slide.icon,'icon-xl')}<span class="ph-note i18n-fr">${slide.label_fr}</span><span class="ph-note i18n-ar">${slide.label_ar}</span></div>`;
}
function ensureLightbox(){
  let lb = qs('#zl-lightbox');
  if(lb) return lb;
  lb = document.createElement('div');
  lb.id = 'zl-lightbox';
  lb.className = 'lightbox';
  lb.hidden = true;
  lb.innerHTML = `
    <div class="lightbox-backdrop" data-lb-close></div>
    <button class="lightbox-close" data-lb-close aria-label="Fermer">${icon('close')}</button>
    <button class="lightbox-nav lightbox-prev" data-lb-prev aria-label="Précédent">${icon('chevron','icon-lg')}</button>
    <button class="lightbox-nav lightbox-next" data-lb-next aria-label="Suivant">${icon('chevron','icon-lg')}</button>
    <div class="lightbox-stage" id="zl-lb-stage"></div>
    <div class="lightbox-zoom-controls">
      <button data-lb-zoom-out aria-label="Dézoomer">${icon('zoom-out')}</button>
      <button data-lb-zoom-in aria-label="Zoomer">${icon('zoom-in')}</button>
    </div>
    <div class="lightbox-dots" id="zl-lb-dots"></div>`;
  document.body.appendChild(lb);
  qsa('[data-lb-close]', lb).forEach(function(b){ b.addEventListener('click', closeLightbox); });
  qs('[data-lb-prev]', lb).addEventListener('click', function(){ lbGo(-1); });
  qs('[data-lb-next]', lb).addEventListener('click', function(){ lbGo(1); });
  qs('[data-lb-zoom-in]', lb).addEventListener('click', function(){ lbSetScale(ZL_LB_SCALE + 0.5); });
  qs('[data-lb-zoom-out]', lb).addEventListener('click', function(){ lbSetScale(ZL_LB_SCALE - 0.5); });
  document.addEventListener('keydown', function(e){
    if(lb.hidden) return;
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') lbGo(-1);
    if(e.key === 'ArrowRight') lbGo(1);
  });
  const stage = qs('#zl-lb-stage', lb);
  let touchStartX = 0, touchStartY = 0, pinchStartDist = 0, pinchStartScale = 1, panning = false;
  stage.addEventListener('touchstart', function(e){
    if(e.touches.length === 2){
      pinchStartDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      pinchStartScale = ZL_LB_SCALE;
    } else if(e.touches.length === 1){
      touchStartX = e.touches[0].clientX; touchStartY = e.touches[0].clientY; panning = true;
    }
  }, { passive:true });
  stage.addEventListener('touchmove', function(e){
    if(e.touches.length === 2 && pinchStartDist){
      const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      lbSetScale(pinchStartScale * (dist / pinchStartDist));
    }
  }, { passive:true });
  stage.addEventListener('touchend', function(e){
    if(panning && ZL_LB_SCALE <= 1 && e.changedTouches.length){
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if(Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) lbGo(dx < 0 ? 1 : -1);
    }
    panning = false; pinchStartDist = 0;
  });
  return lb;
}
function lbSetScale(scale){
  ZL_LB_SCALE = Math.max(1, Math.min(3, scale));
  const stage = qs('#zl-lb-stage');
  if(stage) stage.style.setProperty('--lb-scale', ZL_LB_SCALE);
}
function lbRenderSlide(){
  const stage = qs('#zl-lb-stage');
  stage.innerHTML = lightboxSlideHTML(ZL_LB_SLIDES[ZL_LB_INDEX]);
  lbSetScale(1);
  const dots = qs('#zl-lb-dots');
  dots.innerHTML = ZL_LB_SLIDES.map(function(s,i){ return `<button class="lightbox-dot ${i===ZL_LB_INDEX?'is-active':''}" data-lb-dot="${i}" aria-label="Image ${i+1}"></button>`; }).join('');
  qsa('[data-lb-dot]', dots).forEach(function(d){ d.addEventListener('click', function(){ ZL_LB_INDEX = Number(d.getAttribute('data-lb-dot')); lbRenderSlide(); }); });
}
function lbGo(delta){
  ZL_LB_INDEX = (ZL_LB_INDEX + delta + ZL_LB_SLIDES.length) % ZL_LB_SLIDES.length;
  lbRenderSlide();
}
function openLightbox(slides, index){
  ZL_LB_SLIDES = slides;
  ZL_LB_INDEX = index || 0;
  const lb = ensureLightbox();
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  lbRenderSlide();
}
function closeLightbox(){
  const lb = qs('#zl-lightbox');
  if(lb) lb.hidden = true;
  document.body.style.overflow = '';
}

/* ---------------- share menu (Web Share API, with WhatsApp/copy fallback) ---------------- */
function openShareMenu(anchorBtn, title, url){
  if(navigator.share){ navigator.share({ title:title, url:url }).catch(function(){}); return; }
  qsa('.share-menu').forEach(function(m){ m.remove(); });
  const menu = document.createElement('div');
  menu.className = 'share-menu';
  menu.innerHTML = `
    <a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(title+' — '+url)}">${icon('whatsapp','icon-sm')} <span class="i18n-fr">Partager via WhatsApp</span><span class="i18n-ar">مشاركة عبر واتساب</span></a>
    <button type="button" data-share-copy>${icon('copy','icon-sm')} <span class="i18n-fr">Copier le lien</span><span class="i18n-ar">نسخ الرابط</span></button>`;
  document.body.appendChild(menu);
  const r = anchorBtn.getBoundingClientRect();
  menu.style.top = (window.scrollY + r.bottom + 6) + 'px';
  menu.style.insetInlineStart = (window.scrollX + r.left) + 'px';
  qs('[data-share-copy]', menu).addEventListener('click', function(){
    navigator.clipboard.writeText(url).then(function(){
      menu.querySelector('[data-share-copy]').innerHTML = `${icon('check','icon-sm')} <span class="i18n-fr">Lien copié</span><span class="i18n-ar">تم نسخ الرابط</span>`;
      setTimeout(function(){ menu.remove(); }, 1000);
    });
  });
  function outside(e){ if(!menu.contains(e.target) && e.target!==anchorBtn){ menu.remove(); document.removeEventListener('click', outside); } }
  setTimeout(function(){ document.addEventListener('click', outside); }, 0);
}

/* produit.html is one static template shared by every product — without this, every
   product shares the same title/description/canonical/OG tags, which tells search
   engines and link previews (WhatsApp, social) they're all duplicates of one page. */
function updateProductMeta(p){
  const desc = (p.desc_fr || '').slice(0, 160) || ('Détail produit ZELLORA — ' + p.name_fr + '.');
  const url = location.origin + location.pathname + '?slug=' + p.slug;
  const image = p.image ? (location.origin + location.pathname.replace('produit.html','') + p.image) : (location.origin + '/assets/og-image.png');
  const setMeta = function(sel, attr, value){ const el = qs(sel); if(el) el.setAttribute(attr, value); };
  setMeta('meta[name="description"]', 'content', desc);
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:title"]', 'content', p.name_fr + ' — ZELLORA');
  setMeta('meta[property="og:description"]', 'content', desc);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:image"]', 'content', image);
  injectBreadcrumbSchema(p);
}
function injectBreadcrumbSchema(p){
  const old = document.getElementById('zl-breadcrumb-schema');
  if(old) old.remove();
  const room = zRoom(p.room);
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: location.origin + '/index.html' },
      { '@type': 'ListItem', position: 2, name: room ? room.name_fr : p.room, item: location.origin + '/' + p.room + '.html' },
      { '@type': 'ListItem', position: 3, name: p.name_fr, item: location.origin + location.pathname + '?slug=' + p.slug }
    ]
  };
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'zl-breadcrumb-schema';
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

/* Product structured data (schema.org/Product) for search engines — only real fields,
   no invented review counts or prices. Injected via JS since pages are static templates. */
function injectProductSchema(p){
  const old = document.getElementById('zl-product-schema');
  if(old) old.remove();
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name_fr,
    description: p.desc_fr,
    sku: p.sku || p.slug,
    brand: { '@type': 'Brand', name: 'ZELLORA' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'MAD',
      price: p.price,
      availability: p.in_stock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      url: location.href
    }
  };
  if(p.image) data.image = location.origin + location.pathname.replace('produit.html','') + p.image;
  const avg = zReviewAvg(p);
  if(avg != null){
    data.aggregateRating = { '@type': 'AggregateRating', ratingValue: avg.toFixed(1), reviewCount: p.reviews.length };
  }
  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = 'zl-product-schema';
  el.textContent = JSON.stringify(data);
  document.head.appendChild(el);
}

/* Reviews are real customer feedback kk types in from admin — never generated,
   never shown as "no reviews yet" when there are none; the section is simply absent. */
function reviewsHTML(p){
  if(!p.reviews || !p.reviews.length) return '';
  const avg = zReviewAvg(p);
  const starRow = function(n){
    let s = '';
    for(let i=1;i<=5;i++) s += i<=Math.round(n) ? '★' : '☆';
    return s;
  };
  return `<section class="reviews-strip" id="zl-reviews-anchor">
    <h2>
      <span class="i18n-fr">Avis clients</span><span class="i18n-ar">آراء العملاء</span>
      <span class="review-avg" aria-hidden="true">${starRow(avg)} <span>${avg.toFixed(1)}/5</span> · <span class="i18n-fr">${p.reviews.length} avis</span><span class="i18n-ar">${p.reviews.length} تقييم</span></span>
    </h2>
    <div class="review-list">
      ${p.reviews.map(function(r){
        return `<div class="review-item">
          <div class="review-head">
            <span class="review-stars" aria-hidden="true">${starRow(r.rating||0)}</span>
            <span class="review-author">${r.author||''}</span>
            ${r.date ? `<span class="review-date">${r.date}</span>` : ''}
          </div>
          ${r.text_fr ? `<p class="i18n-fr">${r.text_fr}</p>` : ''}
          ${r.text_ar ? `<p class="i18n-ar">${r.text_ar}</p>` : ''}
        </div>`;
      }).join('')}
    </div>
  </section>`;
}

/* Cross-sell shown on the cart page: real catalog products only, no invented
   "frequently bought together" data — with items in the cart, suggests other
   products from the same room(s) that aren't already in the cart; with an
   empty cart, falls back to the catalog's real featured picks. */
function cartCrossSellPool(cart){
  if(cart.length){
    const rooms = new Set();
    const inCart = new Set();
    cart.forEach(function(l){
      inCart.add(l.slug);
      const p = zGetProduct(l.slug);
      if(p) rooms.add(p.room);
    });
    return ZELLORA_PRODUCTS.filter(function(p){ return rooms.has(p.room) && !inCart.has(p.slug); }).slice(0,4);
  }
  return ZELLORA_PRODUCTS.filter(function(p){ return p.featured; }).slice(0,4);
}

/* ---------------- cart page ---------------- */
function initCartPage(){
  ZELLORA_READY.then(function(){
  const root = qs('#zl-cart-page-root');
  if(!root) return;
  let justOrderedId = null;
  function render(){
    if(justOrderedId){
      root.innerHTML = `<div class="empty-state">
        <p class="i18n-fr"><strong>Commande reçue !</strong> Référence ${justOrderedId}. Nous vous contactons très vite pour confirmer la livraison.</p>
        <p class="i18n-ar"><strong>تم استلام طلبك!</strong> المرجع ${justOrderedId}. سنتصل بك قريباً لتأكيد التوصيل.</p>
        <a class="btn btn-primary" href="index.html"><span class="i18n-fr">Continuer mes achats</span><span class="i18n-ar">متابعة التسوق</span></a>
      </div>`;
      return;
    }
    const cart = getCart();
    const crossSell = cartCrossSellPool(cart);
    const crossSellHTML = crossSell.length ? `<section class="related-strip" style="margin-top:3rem">
      <h2><span class="i18n-fr">Vous aimerez aussi</span><span class="i18n-ar">قد يعجبكم أيضاً</span></h2>
      <div class="product-grid" id="zl-cart-crosssell"></div>
    </section>` : '';
    if(!cart.length){
      root.innerHTML = `<div class="empty-state">
        <p class="i18n-fr">Votre panier est vide.</p><p class="i18n-ar">سلتك فارغة.</p>
        <a class="btn btn-primary" href="index.html"><span class="i18n-fr">Découvrir le catalogue</span><span class="i18n-ar">اكتشف الكتالوج</span></a>
      </div>${crossSellHTML}`;
      renderGrid('#zl-cart-crosssell', crossSell);
      return;
    }
    root.innerHTML = `<div>${cart.map(function(l){
      const p = zGetProduct(l.slug); if(!p) return '';
      return `<div class="line-item">
        <div class="ph-shot tone-${p.tone||'a'}">${icon(p.icon)}</div>
        <div class="li-info">
          <span class="p-name"><span class="i18n-fr">${p.name_fr}</span><span class="i18n-ar">${p.name_ar}</span></span>
          ${p.dims?`<span class="p-meta">${p.dims}</span>`:''}
          ${priceBlockHTML(p)}
          <div class="p-row">
            <div class="qty-stepper">
              <button data-dec="${p.slug}" aria-label="Moins">${icon('minus','icon-sm')}</button><span>${l.qty}</span><button data-inc="${p.slug}" aria-label="Plus">${icon('plus','icon-sm')}</button>
            </div>
            <button class="icon-btn" data-remove="${p.slug}" aria-label="Retirer">${icon('trash','icon-sm')}</button>
          </div>
        </div>
      </div>`;
    }).join('')}</div>
    <div class="drawer-foot" style="border:none;padding-inline:0">
      <div class="admin-card" style="margin-top:1.5rem">
        <h3><span class="i18n-fr">Finaliser la commande</span><span class="i18n-ar">إتمام الطلب</span></h3>
        ${orderFormHTML({ split:true })}
      </div>
    </div>${crossSellHTML}`;
    renderGrid('#zl-cart-crosssell', crossSell);
    qsa('[data-wish]', root).forEach(function(b){ b.setAttribute('aria-pressed', isWished(b.getAttribute('data-wish'))); });
    initOrderForm(root, function(){
      return getCart().map(function(l){ const p = zGetProduct(l.slug); return p ? { slug:p.slug, name_fr:p.name_fr, qty:l.qty, price:p.price, dims:p.dims } : null; }).filter(Boolean);
    }, function(orderId){ justOrderedId = orderId; clearCart(); render(); });
  }
  root.addEventListener('click', function(e){
    const rm = e.target.closest('[data-remove]'); if(rm){ removeFromCart(rm.getAttribute('data-remove')); render(); return; }
    const inc = e.target.closest('[data-inc]'); if(inc){ const l=getCart().find(x=>x.slug===inc.getAttribute('data-inc')); if(l) setQty(l.slug,l.qty+1); render(); return; }
    const dec = e.target.closest('[data-dec]'); if(dec){ const l=getCart().find(x=>x.slug===dec.getAttribute('data-dec')); if(l) setQty(l.slug,l.qty-1); render(); return; }
    const add = e.target.closest('[data-add]'); if(add){ addToCart(add.getAttribute('data-add'), 1); render(); return; }
    const wish = e.target.closest('[data-wish]'); if(wish){ toggleWishlist(wish.getAttribute('data-wish')); render(); return; }
  });
  render();
  });
}

/* ---------------- FAQ accordion ---------------- */
function initFAQ(){
  qsa('.faq-item').forEach(function(item){
    const q = qs('.faq-q', item);
    if(!q) return;
    q.addEventListener('click', function(){
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
}

/* ---------------- contact form (no backend — hands off to WhatsApp) ---------------- */
function initContactForm(){
  const form = qs('#zl-contact-form');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = qs('#cf-name').value.trim();
    const phone = qs('#cf-phone').value.trim();
    const message = qs('#cf-message').value.trim();
    const lang = getLang();
    const text = lang==='ar'
      ? ('مرحباً، أنا '+name+' (هاتف: '+phone+').\n'+message)
      : ('Bonjour, je suis '+name+' (tél : '+phone+').\n'+message);
    window.open(waLink(text), '_blank', 'noopener');
  });
}

function applyPageContent(){
  const pageKey = document.body.dataset.page;
  if(!pageKey) return; // homepage and admin aren't covered here (see data/offers.json for the homepage)
  fetch('data/pages.json').then(function(r){ return r.json(); }).then(function(pages){
    const c = pages[pageKey];
    if(!c) return;
    const h1Fr = qs('h1 .i18n-fr'), h1Ar = qs('h1 .i18n-ar');
    const leadFr = qs('h1 + p.lede.i18n-fr'), leadAr = qs('h1 + p.lede.i18n-fr + p.lede.i18n-ar');
    if(c.h1_fr && h1Fr) h1Fr.textContent = c.h1_fr;
    if(c.h1_ar && h1Ar) h1Ar.textContent = c.h1_ar;
    if(c.text_fr && leadFr) leadFr.textContent = c.text_fr;
    if(c.text_ar && leadAr) leadAr.textContent = c.text_ar;
  }).catch(function(){ /* data/pages.json missing or invalid: keep the page's own default wording */ });
}

function initContactInfo(){
  const waLinks = qsa('[data-contact-wa]');
  const emailLinks = qsa('[data-contact-email]');
  const waLabels = qsa('[data-contact-wa-label]');
  const addrFr = qsa('[data-contact-address-fr]');
  const addrAr = qsa('[data-contact-address-ar]');
  if(!waLinks.length && !emailLinks.length && !waLabels.length && !addrFr.length && !addrAr.length) return;
  ZELLORA_SITE_READY.then(function(contact){
    waLinks.forEach(function(a){ a.href = 'https://wa.me/'+contact.whatsapp; });
    emailLinks.forEach(function(a){ a.href = 'mailto:'+contact.email; a.textContent = contact.email; });
    waLabels.forEach(function(el){ el.textContent = contact.whatsappDisplay; });
    addrFr.forEach(function(el){ el.textContent = contact.address_fr; });
    addrAr.forEach(function(el){ el.textContent = contact.address_ar; });
  });
}

/* Social links: hidden by default in the markup (the real handles aren't
   set yet) — each icon only appears once its own URL is set in admin. */
function initSocialLinks(){
  const links = qsa('[data-social]');
  if(!links.length) return;
  ZELLORA_SITE_READY.then(function(site){
    links.forEach(function(a){
      const url = site[a.getAttribute('data-social')];
      if(url){ a.href = url; a.hidden = false; }
    });
  });
}

/* Contact-page Google Map: no real store address exists yet, so the embed
   only appears once kk sets one in admin (either a full Maps embed URL, or
   a plain address/place name/lat,lng — built into a keyless q=…&output=embed
   embed URL in that case). */
function initContactMap(){
  const boxes = qsa('[data-map-embed]');
  if(!boxes.length) return;
  ZELLORA_SITE_READY.then(function(site){
    const q = (site.map_query || '').trim();
    if(!q) return;
    const src = q.includes('google.com/maps/embed') ? q : 'https://www.google.com/maps?q=' + encodeURIComponent(q) + '&output=embed';
    boxes.forEach(function(box){
      box.innerHTML = `<iframe src="${src}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="border:0;width:100%;height:100%" allowfullscreen></iframe>`;
      box.hidden = false;
    });
  });
}

/* Reusable trust strip — 4 honest, non-numeric reassurance points (no invented
   review counts/ratings/guarantees). Used on the product page; same markup
   convention (trust-strip/trust-item in css/style.css). */
function trustStripHTML(){
  return `<section class="trust-strip">
    <div class="trust-item">${icon('whatsapp')}<div>
      <p class="trust-label i18n-fr">Commande simple</p><p class="trust-label i18n-ar">طلب سهل</p>
      <p class="i18n-fr">Choisissez vos pièces, on confirme tout par WhatsApp.</p>
      <p class="i18n-ar">اختاروا قطعكم، ونؤكد كل شيء عبر واتساب.</p>
    </div></div>
    <div class="trust-item">${icon('maison')}<div>
      <p class="trust-label i18n-fr">Livraison au Maroc</p><p class="trust-label i18n-ar">التوصيل بالمغرب</p>
      <p class="i18n-fr">Partout au Maroc, directement chez vous.</p>
      <p class="i18n-ar">في جميع أنحاء المغرب، مباشرة إلى منزلكم.</p>
    </div></div>
    <div class="trust-item">${icon('mesures')}<div>
      <p class="trust-label i18n-fr">Fabrication soignée</p><p class="trust-label i18n-ar">صناعة متقنة</p>
      <p class="i18n-fr">Des pièces pensées avec des ateliers marocains.</p>
      <p class="i18n-ar">قطع مصممة بالتعاون مع ورشات مغربية.</p>
    </div></div>
    <div class="trust-item">${icon('check')}<div>
      <p class="trust-label i18n-fr">Conseil personnalisé</p><p class="trust-label i18n-ar">استشارة شخصية</p>
      <p class="i18n-fr">Une question sur une pièce ? Notre équipe répond.</p>
      <p class="i18n-ar">سؤال حول قطعة؟ فريقنا يجيبكم.</p>
    </div></div>
  </section>`;
}

/* Compact 2x2 version of the same, honest trust-strip claims — sits right under the
   product page's buy buttons, matching where a "quick quote / delivery time / guarantee"
   grid usually appears on furniture-store product pages. Icon+label only, no paragraph. */
function trustGridCompactHTML(){
  return `<section class="trust-strip is-compact">
    <div class="trust-item">${icon('whatsapp','icon-sm')}<div><p class="trust-label i18n-fr">Commande simple</p><p class="trust-label i18n-ar">طلب سهل</p></div></div>
    <div class="trust-item">${icon('maison','icon-sm')}<div><p class="trust-label i18n-fr">Livraison au Maroc</p><p class="trust-label i18n-ar">التوصيل بالمغرب</p></div></div>
    <div class="trust-item">${icon('mesures','icon-sm')}<div><p class="trust-label i18n-fr">Fabrication soignée</p><p class="trust-label i18n-ar">صناعة متقنة</p></div></div>
    <div class="trust-item">${icon('check','icon-sm')}<div><p class="trust-label i18n-fr">Conseil personnalisé</p><p class="trust-label i18n-ar">استشارة شخصية</p></div></div>
  </section>`;
}

/* Warranty/assembly badges near the buy box — only real, admin-enabled claims, never shown by default. */
function trustBadgesHTML(site){
  const badges = [];
  if(site.warranty_enabled && (site.warranty_text_fr || site.warranty_text_ar)){
    badges.push(`<div class="trust-badge">${icon('check','icon-sm')}<p><span class="i18n-fr">${site.warranty_text_fr||''}</span><span class="i18n-ar">${site.warranty_text_ar||''}</span></p></div>`);
  }
  if(site.assembly_enabled && (site.assembly_text_fr || site.assembly_text_ar)){
    badges.push(`<div class="trust-badge">${icon('mesures','icon-sm')}<p><span class="i18n-fr">${site.assembly_text_fr||''}</span><span class="i18n-ar">${site.assembly_text_ar||''}</span></p></div>`);
  }
  return badges.length ? `<div class="trust-badges-row">${badges.join('')}</div>` : '';
}
const REASSURANCE_ICONS = { financing:'check', delivery:'maison', assembly:'mesures', choice:'tapis', payment:'check', clickcollect:'maison' };
function reassuranceStripHTML(site){
  const items = (site.reassurance||[]).filter(function(i){ return i.enabled && (i.label_fr || i.label_ar); });
  if(!items.length) return '';
  return `<section class="reassurance-strip">
    ${items.map(function(i){
      return `<div class="reassurance-item">${icon(REASSURANCE_ICONS[i.key]||'check','icon-sm')}
        <div><p class="trust-label"><span class="i18n-fr">${i.label_fr||''}</span><span class="i18n-ar">${i.label_ar||''}</span></p>
        ${(i.sub_fr||i.sub_ar) ? `<p><span class="i18n-fr">${i.sub_fr||''}</span><span class="i18n-ar">${i.sub_ar||''}</span></p>` : ''}</div>
      </div>`;
    }).join('')}
  </section>`;
}

/* Dedicated "Commander via WhatsApp" CTA — states the chosen quantity, unlike the
   smaller "Une question ?" inquiry link which stays generic. */
function whatsappOrderIntentLink(p, qty){
  const lang = getLang();
  const name = lang==='ar' ? p.name_ar : p.name_fr;
  const dims = p.dims ? ' ('+p.dims+')' : '';
  const msg = lang==='ar'
    ? ('مرحباً، أرغب في طلب '+qty+' x "'+name+'"'+dims+' ('+formatPricePlain(p.price*qty)+').')
    : ('Bonjour, je souhaite commander '+qty+' x "'+name+'"'+dims+' ('+formatPricePlain(p.price*qty)+').');
  return waLink(msg);
}

/* Floating WhatsApp button — every page loads app.js, so this one function
   covers all 15 pages with no per-page markup. Hidden until the real/
   placeholder WhatsApp number resolves (same ZELLORA_SITE_READY merge used
   everywhere else), then shown bottom-corner, always above the page content. */
function initWhatsAppFloat(){
  const a = document.createElement('a');
  a.className = 'wa-float';
  a.target = '_blank';
  a.rel = 'noopener';
  a.setAttribute('aria-label', 'WhatsApp');
  a.innerHTML = icon('whatsapp', 'icon-lg');
  document.body.appendChild(a);
  ZELLORA_SITE_READY.then(function(site){
    a.href = waLink(getLang()==='ar' ? 'مرحباً، عندي سؤال.' : 'Bonjour, j\'ai une question.');
  });
}

/* Marketing tracking pixels — Meta Pixel / GA4 / TikTok. Fields in
   data/site.json (meta_pixel_id/ga4_id/tiktok_pixel_id) are empty by default,
   so nothing is injected or sent anywhere until kk pastes a real id in admin. */
function initMarketingPixels(){
  ZELLORA_SITE_READY.then(function(site){
    if(site.ga4_id){
      const s1 = document.createElement('script'); s1.async = true; s1.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(site.ga4_id);
      document.head.appendChild(s1);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', site.ga4_id);
    }
    if(site.meta_pixel_id){
      const s = document.createElement('script');
      s.textContent = '!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init","' + site.meta_pixel_id.replace(/[^0-9]/g,'') + '");fbq("track","PageView");';
      document.head.appendChild(s);
    }
    if(site.tiktok_pixel_id){
      const s = document.createElement('script');
      s.textContent = '!function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<e.methods.length;n++)ttq.setAndDefer(e,e.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load("' + site.tiktok_pixel_id.replace(/[^A-Za-z0-9]/g,'') + '"),ttq.page()}(window,document,"ttq");';
      document.head.appendChild(s);
    }
  });
}

/* ---------------- boot ----------------
   This file is loaded with <script defer>, which only takes effect on scripts
   with a src attribute — so it already runs after the document is fully
   parsed, same guarantee DOMContentLoaded would give. Run the boot steps and
   the window.ZL_* exports right here, synchronously: each page's own inline
   <script defer> (defer has NO effect on inline scripts, so it actually runs
   during parsing) wraps its ZL_init*() call in its own DOMContentLoaded
   listener, and that listener only fires once this deferred script has
   finished — so the exports below must already be in place by then, not
   queued behind a second DOMContentLoaded listener of our own. */
document.body.insertAdjacentHTML('afterbegin', ICON_DEFS);
applyLang(getLang());
initHeader();
initFAQ();
initContactForm();
initContactInfo();
initSocialLinks();
initContactMap();
applyPageContent();
initImageFallback();
initWhatsAppFloat();
initMarketingPixels();
window.ZL_renderGrid = renderGrid;
window.ZL_initListingPage = initListingPage;
window.ZL_initProductPage = initProductPage;
window.ZL_initCartPage = initCartPage;
window.ZL_icon = icon;
window.ZL_formatPrice = formatPrice;
window.ZL_isWished = isWished;
window.ZL_toggleWishlist = toggleWishlist;
window.ZL_addToCart = addToCart;
window.ZL_openDrawer = openDrawer;
})();

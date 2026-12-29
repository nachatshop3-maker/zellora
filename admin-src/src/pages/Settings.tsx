import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, PageHeader, StatusMessage, inputClass } from '../components/ui'
import type { ReassuranceItem, SiteSettings } from '../types'

const REASSURANCE_LABELS: Record<string, string> = {
  financing: 'Paiement facilité',
  delivery: 'Livraison',
  assembly: 'Montage',
  choice: 'Large choix',
  payment: 'Paiement sécurisé',
  clickcollect: 'Click & collect',
}

export default function Settings() {
  const { data, status, save, saveMessage, error: loadError } = useJsonResource<SiteSettings>('data/site.json', {})
  const [draft, setDraft] = useState<SiteSettings | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const s = draft ?? data
  const set = <K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) =>
    setDraft({ ...(draft ?? data), [key]: value })

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(s, 'Update site settings (via admin)')
      setDraft(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'enregistrement")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader title="Paramètres du site" subtitle="Coordonnées, annonce du bandeau et texte de livraison, utilisés sur tout le site." />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="mb-3 font-medium text-espresso">Contact</h3>
          <div className="grid grid-cols-1 gap-3">
            <Field label="Numéro WhatsApp" hint="format international, ex. 212600000000">
              <input className={inputClass} value={s.whatsapp || ''} onChange={(e) => set('whatsapp', e.target.value)} />
            </Field>
            <Field label="Numéro affiché" hint="optionnel, format lisible">
              <input className={inputClass} value={s.whatsappDisplay || ''} onChange={(e) => set('whatsappDisplay', e.target.value)} />
            </Field>
            <Field label="E-mail">
              <input className={inputClass} type="email" value={s.email || ''} onChange={(e) => set('email', e.target.value)} />
            </Field>
            <Field label="Adresse (français)">
              <input className={inputClass} value={s.address_fr || ''} onChange={(e) => set('address_fr', e.target.value)} />
            </Field>
            <Field label="Adresse (arabe)">
              <input className={inputClass} dir="rtl" value={s.address_ar || ''} onChange={(e) => set('address_ar', e.target.value)} />
            </Field>
          </div>
        </Card>

        <Card>
          <h3 className="mb-3 font-medium text-espresso">Bandeau d'annonce</h3>
          <label className="mb-3 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!s.announcement_enabled} onChange={(e) => set('announcement_enabled', e.target.checked)} />
            Afficher le bandeau en haut du site
          </label>
          <Field label="Texte du bandeau">
            <input className={inputClass} value={s.announcement_text || ''} onChange={(e) => set('announcement_text', e.target.value)} />
          </Field>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Livraison</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Texte de livraison (français)">
              <textarea className={inputClass} value={s.delivery_text_fr || ''} onChange={(e) => set('delivery_text_fr', e.target.value)} />
            </Field>
            <Field label="Texte de livraison (arabe)">
              <textarea className={inputClass} dir="rtl" value={s.delivery_text_ar || ''} onChange={(e) => set('delivery_text_ar', e.target.value)} />
            </Field>
            <Field label="Délai minimum (jours)" hint="optionnel — avec le maximum, affiche « Livraison estimée : entre X et Y jours » sur la fiche produit">
              <input
                className={inputClass}
                type="number"
                min={0}
                value={s.delivery_days_min ?? ''}
                onChange={(e) => set('delivery_days_min', e.target.value === '' ? null : Number(e.target.value))}
              />
            </Field>
            <Field label="Délai maximum (jours)" hint="optionnel — les deux champs doivent être remplis pour s'afficher">
              <input
                className={inputClass}
                type="number"
                min={0}
                value={s.delivery_days_max ?? ''}
                onChange={(e) => set('delivery_days_max', e.target.value === '' ? null : Number(e.target.value))}
              />
            </Field>
          </div>
          <label className="mt-4 mb-3 flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!s.click_collect_enabled} onChange={(e) => set('click_collect_enabled', e.target.checked)} />
            Proposer le retrait en magasin (click &amp; collect)
          </label>
          {s.click_collect_enabled && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Field label="Texte click & collect (français)">
                <input className={inputClass} placeholder="ex. Retrait gratuit à notre showroom de Casablanca" value={s.click_collect_text_fr || ''} onChange={(e) => set('click_collect_text_fr', e.target.value)} />
              </Field>
              <Field label="Texte click & collect (arabe)">
                <input className={inputClass} dir="rtl" value={s.click_collect_text_ar || ''} onChange={(e) => set('click_collect_text_ar', e.target.value)} />
              </Field>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Garantie &amp; montage</h3>
          <p className="mb-3 text-sm text-walnut">
            Ces badges n'apparaissent sur la fiche produit que si activés et remplis ici — rien n'est affiché par défaut.
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={!!s.warranty_enabled} onChange={(e) => set('warranty_enabled', e.target.checked)} />
                Afficher un badge garantie / SAV
              </label>
              <Field label="Texte (français)">
                <input className={inputClass} placeholder="ex. Garantie 2 ans, SAV à Casablanca" value={s.warranty_text_fr || ''} onChange={(e) => set('warranty_text_fr', e.target.value)} disabled={!s.warranty_enabled} />
              </Field>
              <Field label="Texte (arabe)">
                <input className={inputClass} dir="rtl" value={s.warranty_text_ar || ''} onChange={(e) => set('warranty_text_ar', e.target.value)} disabled={!s.warranty_enabled} />
              </Field>
            </div>
            <div>
              <label className="mb-2 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={!!s.assembly_enabled} onChange={(e) => set('assembly_enabled', e.target.checked)} />
                Afficher un badge montage / assemblage
              </label>
              <Field label="Texte (français)">
                <input className={inputClass} placeholder="ex. Montage inclus par notre équipe" value={s.assembly_text_fr || ''} onChange={(e) => set('assembly_text_fr', e.target.value)} disabled={!s.assembly_enabled} />
              </Field>
              <Field label="Texte (arabe)">
                <input className={inputClass} dir="rtl" value={s.assembly_text_ar || ''} onChange={(e) => set('assembly_text_ar', e.target.value)} disabled={!s.assembly_enabled} />
              </Field>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Bandeau de réassurance</h3>
          <p className="mb-3 text-sm text-walnut">
            Affiché au-dessus du pied de page sur la fiche produit. N'activez que les services réellement proposés — tout est désactivé par défaut.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(s.reassurance || []).map((item, i) => (
              <div key={item.key} className="rounded border border-stone/50 p-3">
                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <input
                    type="checkbox"
                    checked={!!item.enabled}
                    onChange={(e) => {
                      const next = [...(s.reassurance || [])]
                      next[i] = { ...next[i], enabled: e.target.checked }
                      set('reassurance', next as ReassuranceItem[])
                    }}
                  />
                  {REASSURANCE_LABELS[item.key] || item.key}
                </label>
                <div className="grid grid-cols-1 gap-2">
                  <input
                    className={inputClass}
                    placeholder="Libellé (français)"
                    value={item.label_fr || ''}
                    onChange={(e) => {
                      const next = [...(s.reassurance || [])]
                      next[i] = { ...next[i], label_fr: e.target.value }
                      set('reassurance', next as ReassuranceItem[])
                    }}
                  />
                  <input
                    className={inputClass}
                    placeholder="Sous-texte (français, optionnel)"
                    value={item.sub_fr || ''}
                    onChange={(e) => {
                      const next = [...(s.reassurance || [])]
                      next[i] = { ...next[i], sub_fr: e.target.value }
                      set('reassurance', next as ReassuranceItem[])
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Réseaux sociaux</h3>
          <p className="mb-3 text-sm text-walnut">
            Une icône n'apparaît sur le site que si son lien est rempli ici — laissez vide pour la garder masquée.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Field label="Instagram" hint="URL complète">
              <input className={inputClass} value={s.instagram || ''} onChange={(e) => set('instagram', e.target.value)} />
            </Field>
            <Field label="Facebook" hint="URL complète">
              <input className={inputClass} value={s.facebook || ''} onChange={(e) => set('facebook', e.target.value)} />
            </Field>
            <Field label="TikTok" hint="URL complète">
              <input className={inputClass} value={s.tiktok || ''} onChange={(e) => set('tiktok', e.target.value)} />
            </Field>
            <Field label="YouTube" hint="URL complète">
              <input className={inputClass} value={s.youtube || ''} onChange={(e) => set('youtube', e.target.value)} />
            </Field>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Carte (page Contact)</h3>
          <Field label="Adresse ou lien Google Maps" hint="optionnel — la carte n'apparaît que si ce champ est rempli">
            <input
              className={inputClass}
              placeholder="ex. Zellora, Casablanca"
              value={s.map_query || ''}
              onChange={(e) => set('map_query', e.target.value)}
            />
          </Field>
        </Card>

        <Card className="lg:col-span-2">
          <h3 className="mb-3 font-medium text-espresso">Pixels marketing</h3>
          <p className="mb-3 text-sm text-walnut">
            Rien n'est envoyé à Meta, Google ou TikTok tant que ces champs restent vides.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Meta Pixel ID" hint="Facebook / Instagram Ads">
              <input className={inputClass} placeholder="ex. 123456789012345" value={s.meta_pixel_id || ''} onChange={(e) => set('meta_pixel_id', e.target.value)} />
            </Field>
            <Field label="Google Analytics 4" hint="Measurement ID, ex. G-XXXXXXXXXX">
              <input className={inputClass} placeholder="G-XXXXXXXXXX" value={s.ga4_id || ''} onChange={(e) => set('ga4_id', e.target.value)} />
            </Field>
            <Field label="TikTok Pixel ID">
              <input className={inputClass} value={s.tiktok_pixel_id || ''} onChange={(e) => set('tiktok_pixel_id', e.target.value)} />
            </Field>
          </div>
        </Card>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving || !draft}>
          {saving ? 'Enregistrement…' : 'Enregistrer sur GitHub'}
        </Button>
        {error && <StatusMessage kind="err">{error}</StatusMessage>}
      </div>
    </div>
  )
}

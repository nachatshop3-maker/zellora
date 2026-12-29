import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, PageHeader, StatusMessage, inputClass } from '../components/ui'
import type { SiteSettings } from '../types'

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

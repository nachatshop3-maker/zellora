import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, ImageField, PageHeader, StatusMessage, inputClass } from '../components/ui'
import { OFFER_SLOTS } from '../lib/constants'
import type { OfferSlot } from '../types'

export default function Offers() {
  const { data, status, save, saveMessage, error: loadError } = useJsonResource<OfferSlot[]>('data/offers.json', [])
  const [draft, setDraft] = useState<OfferSlot[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const slots = draft ?? data
  function updateSlot(slot: string, patch: Partial<OfferSlot>) {
    const base = draft ?? data
    setDraft(base.map((o) => (o.slot === slot ? { ...o, ...patch } : o)))
  }
  function slotFor(slot: string): OfferSlot {
    return slots.find((o) => o.slot === slot) || { slot, enabled: false }
  }

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(slots, 'Update homepage offers (via admin)')
      setDraft(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'enregistrement")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Offres & promotions"
        subtitle="Les 3 diapositives de la bannière principale (défilement automatique + flèches), les 2 vignettes à droite, le panneau « Les idées de la semaine » et jusqu'à 4 cartes « Offres du moment » (image + réduction + date limite, sous la bannière). Une offre désactivée laisse le contenu par défaut du site tel quel — rien n'est inventé tant qu'elle n'est pas activée."
      />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {OFFER_SLOTS.map(({ slot, label }) => {
          const o = slotFor(slot)
          return (
            <Card key={slot}>
              <h3 className="mb-2 font-medium text-espresso">{label}</h3>
              <label className="mb-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={o.enabled} onChange={(e) => updateSlot(slot, { enabled: e.target.checked })} />
                Activer (remplace le contenu par défaut de cette zone)
              </label>
              <div className="grid grid-cols-1 gap-3">
                <Field label="Titre">
                  <input className={inputClass} value={o.title || ''} onChange={(e) => updateSlot(slot, { title: e.target.value })} />
                </Field>
                <Field label="Lien" hint="ex. salon.html">
                  <input className={inputClass} value={o.link || ''} onChange={(e) => updateSlot(slot, { link: e.target.value })} />
                </Field>
                <Field label="Texte">
                  <textarea className={inputClass} value={o.text || ''} onChange={(e) => updateSlot(slot, { text: e.target.value })} />
                </Field>
                <ImageField label="Image" hint="optionnel" value={o.image || ''} onChange={(path) => updateSlot(slot, { image: path })} />
                <Field label="Réduction %" hint="optionnel, affichage seulement">
                  <input className={inputClass} type="number" min={0} max={95} value={o.pct ?? ''}
                    onChange={(e) => updateSlot(slot, { pct: e.target.value === '' ? undefined : Number(e.target.value) })} />
                </Field>
                <Field label="Valable jusqu'au" hint="optionnel, texte libre">
                  <input className={inputClass} value={o.end_date || ''} onChange={(e) => updateSlot(slot, { end_date: e.target.value })} />
                </Field>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving || !draft}>
          {saving ? 'Enregistrement…' : 'Enregistrer les offres sur GitHub'}
        </Button>
        {error && <StatusMessage kind="err">{error}</StatusMessage>}
      </div>
    </div>
  )
}

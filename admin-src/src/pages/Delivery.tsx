import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, PageHeader, StatusMessage, inputClass } from '../components/ui'
import type { DeliveryZone } from '../types'

export default function Delivery() {
  const { data, save, status, saveMessage, error: loadError } = useJsonResource<DeliveryZone[]>('data/delivery.json', [])
  const [draft, setDraft] = useState<DeliveryZone[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const zones = draft ?? data

  function update(i: number, patch: Partial<DeliveryZone>) {
    const next = (draft ?? data).slice()
    next[i] = { ...next[i], ...patch }
    setDraft(next)
  }
  function addZone() {
    setDraft([...(draft ?? data), { city_fr: '', city_ar: '', fee: null, days_fr: '', days_ar: '' }])
  }
  function removeZone(i: number) {
    const next = (draft ?? data).slice()
    next.splice(i, 1)
    setDraft(next)
  }

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(zones.filter((z) => z.city_fr.trim()), 'Update delivery zones (via admin)')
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
        title="Livraison par ville"
        subtitle="Frais et délais de livraison par ville, affichés sur chaque fiche produit. Aucune ville n'est ajoutée tant que vous ne cliquez pas sur « Ajouter une ville »."
      />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {zones.map((z, i) => (
          <Card key={i}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-medium text-espresso">Ville {i + 1}</h3>
              <Button type="button" variant="outline" onClick={() => removeZone(i)}>
                Supprimer
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-3">
              <Field label="Ville (français)">
                <input className={inputClass} value={z.city_fr} onChange={(e) => update(i, { city_fr: e.target.value })} />
              </Field>
              <Field label="Ville (arabe)">
                <input className={inputClass} dir="rtl" value={z.city_ar || ''} onChange={(e) => update(i, { city_ar: e.target.value })} />
              </Field>
              <Field label="Frais de livraison (DH)" hint="laisser vide si inconnu">
                <input
                  type="number"
                  min={0}
                  className={inputClass}
                  value={z.fee ?? ''}
                  onChange={(e) => update(i, { fee: e.target.value === '' ? null : Number(e.target.value) })}
                />
              </Field>
              <Field label="Délai (français)" hint='ex. "2 à 3 jours"'>
                <input className={inputClass} value={z.days_fr || ''} onChange={(e) => update(i, { days_fr: e.target.value })} />
              </Field>
              <Field label="Délai (arabe)">
                <input className={inputClass} dir="rtl" value={z.days_ar || ''} onChange={(e) => update(i, { days_ar: e.target.value })} />
              </Field>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button type="button" variant="outline" onClick={addZone}>
          Ajouter une ville
        </Button>
        <Button onClick={handleSave} disabled={saving || !draft}>
          {saving ? 'Enregistrement…' : 'Enregistrer sur GitHub'}
        </Button>
        {error && <StatusMessage kind="err">{error}</StatusMessage>}
      </div>
    </div>
  )
}

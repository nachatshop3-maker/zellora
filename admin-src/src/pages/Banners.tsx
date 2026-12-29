import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, ImageField, PageHeader, StatusMessage, inputClass } from '../components/ui'
import { BANNER_SLOTS } from '../lib/constants'
import type { BannerSlot } from '../types'

export default function Banners() {
  const { data, status, save, saveMessage, error: loadError } = useJsonResource<BannerSlot[]>('data/category-banners.json', [])
  const [draft, setDraft] = useState<BannerSlot[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const slots = draft ?? data
  function updateSlot(slot: string, patch: Partial<BannerSlot>) {
    const base = draft ?? data
    setDraft(base.map((b) => (b.slot === slot ? { ...b, ...patch } : b)))
  }
  function slotFor(slot: string): BannerSlot {
    return slots.find((b) => b.slot === slot) || { slot, enabled: false }
  }

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(slots, 'Update homepage category banner (via admin)')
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
        title="Bannière catégories"
        subtitle="Les 4 cartes photo « Salon / Chambre / Salle à manger / Luminaires » juste sous la bannière principale de l'accueil. Une carte désactivée garde la photo, le titre et le lien par défaut du site tel quel."
      />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {BANNER_SLOTS.map(({ slot, label }) => {
          const b = slotFor(slot)
          return (
            <Card key={slot}>
              <h3 className="mb-2 font-medium text-espresso">{label}</h3>
              <label className="mb-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={b.enabled} onChange={(e) => updateSlot(slot, { enabled: e.target.checked })} />
                Activer (remplace la photo/titre/lien par défaut de cette carte)
              </label>
              <div className="grid grid-cols-1 gap-3">
                <Field label="Titre (2 lignes)" hint="ex. « Un salon qui vous ressemble »">
                  <textarea className={inputClass} value={b.title || ''} onChange={(e) => updateSlot(slot, { title: e.target.value })} />
                </Field>
                <Field label="Lien" hint="ex. salon.html">
                  <input className={inputClass} value={b.link || ''} onChange={(e) => updateSlot(slot, { link: e.target.value })} />
                </Field>
                <ImageField
                  label="Image"
                  hint="optionnel, remplace la photo par défaut"
                  value={b.image || ''}
                  onChange={(path) => updateSlot(slot, { image: path })}
                />
              </div>
            </Card>
          )
        })}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving || !draft}>
          {saving ? 'Enregistrement…' : 'Enregistrer la bannière sur GitHub'}
        </Button>
        {error && <StatusMessage kind="err">{error}</StatusMessage>}
      </div>
    </div>
  )
}

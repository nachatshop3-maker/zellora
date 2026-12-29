import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, PageHeader, StatusMessage, inputClass } from '../components/ui'
import { PAGE_KEYS } from '../lib/constants'
import type { PagesContent } from '../types'

export default function Pages() {
  const { data, status, save, saveMessage, error: loadError } = useJsonResource<PagesContent>('data/pages.json', {})
  const [draft, setDraft] = useState<PagesContent | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const content = draft ?? data
  function updatePage(key: string, patch: Partial<PagesContent[string]>) {
    const base = draft ?? data
    setDraft({ ...base, [key]: { ...(base[key] || {}), ...patch } })
  }

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(content, 'Update page content overrides (via admin)')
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
        title="Contenu des pages"
        subtitle="Titre et texte d'intro de chaque page — laissez vide pour garder le texte par défaut du site."
      />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {PAGE_KEYS.map(({ key, label }) => {
          const entry = content[key] || {}
          return (
            <Card key={key}>
              <h3 className="mb-3 font-medium text-espresso">{label}</h3>
              <div className="grid grid-cols-1 gap-3">
                <Field label="Titre (français)">
                  <input className={inputClass} value={entry.h1_fr || ''} onChange={(e) => updatePage(key, { h1_fr: e.target.value })} />
                </Field>
                <Field label="Titre (arabe)">
                  <input className={inputClass} dir="rtl" value={entry.h1_ar || ''} onChange={(e) => updatePage(key, { h1_ar: e.target.value })} />
                </Field>
                <Field label="Texte d'intro (français)">
                  <textarea className={inputClass} value={entry.text_fr || ''} onChange={(e) => updatePage(key, { text_fr: e.target.value })} />
                </Field>
                <Field label="Texte d'intro (arabe)">
                  <textarea className={inputClass} dir="rtl" value={entry.text_ar || ''} onChange={(e) => updatePage(key, { text_ar: e.target.value })} />
                </Field>
              </div>
            </Card>
          )
        })}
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

import { useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, PageHeader, StatusMessage, inputClass } from '../components/ui'
import { ORDER_STATUSES, type Order } from '../types'

export default function Orders() {
  const { data, save, status, saveMessage, error: loadError } = useJsonResource<Order[]>('data/orders.json', [])
  const [draft, setDraft] = useState<Order[] | null>(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const orders = (draft ?? data).slice().sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''))

  function updateStatus(id: string, newStatus: string) {
    const next = (draft ?? data).map((o) => (o.id === id ? { ...o, status: newStatus } : o))
    setDraft(next)
  }

  async function handleSave() {
    setError(null)
    setSaving(true)
    try {
      await save(draft ?? data, 'Update order statuses (via admin)')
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
        title="Commandes"
        subtitle="Les commandes passées depuis le bouton « Commander » du site et le panier. Changez le statut puis enregistrez."
      />
      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les commandes : {loadError}. Vérifiez que votre jeton GitHub (Paramètres de connexion) a bien l'accès « Contents: Read and write », puis rechargez la page.
        </StatusMessage>
      )}
      {saveMessage && !draft && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      {!orders.length && status === 'ready' && <p className="text-sm text-walnut">Aucune commande pour le moment.</p>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {orders.map((o) => (
          <Card key={o.id}>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-medium text-espresso">{o.name}</h3>
              <span className="text-xs text-walnut">{o.created_at ? new Date(o.created_at).toLocaleString('fr-FR') : ''}</span>
            </div>
            <p className="mb-1 text-sm text-espresso">
              {o.items.map((it) => `${it.name_fr}${it.dims ? ` (${it.dims})` : ''} x${it.qty}`).join(', ')}
            </p>
            <p className="mb-1 text-xs text-walnut">
              Tél : {o.phone} · Ville : {o.city} · Adresse : {o.address}
            </p>
            <p className="mb-3 text-xs text-walnut">
              Sous-total : {o.subtotal} DH · Livraison : {o.delivery_fee != null ? `${o.delivery_fee} DH` : '—'} · Total : {o.total} DH
            </p>
            <Field label="Statut">
              <select className={inputClass} value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)}>
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
          </Card>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <Button onClick={handleSave} disabled={saving || !draft}>
          {saving ? 'Enregistrement…' : 'Enregistrer les statuts sur GitHub'}
        </Button>
        {error && <StatusMessage kind="err">{error}</StatusMessage>}
      </div>
    </div>
  )
}

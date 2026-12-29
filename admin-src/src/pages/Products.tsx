import { useMemo, useState } from 'react'
import { useJsonResource } from '../hooks/useJsonResource'
import { Button, Card, Field, FilterPills, ImageField, PageHeader, Pill, StatPill, StatusMessage, inputClass } from '../components/ui'
import { ROOMS, COLLECTIONS, ICONS } from '../lib/constants'
import type { Product, Review } from '../types'
import { IconCheck, IconX } from '../lib/icons'

const EMPTY: Product = {
  slug: '',
  room: ROOMS[0].slug,
  collection: COLLECTIONS[0].slug,
  icon: ICONS[0],
  tone: 'a',
  name_fr: '',
  name_ar: '',
  price: 0,
  material_fr: '',
  material_ar: '',
  dims: '',
  care_fr: '',
  care_ar: '',
  origin_fr: '',
  origin_ar: '',
  desc_fr: '',
  desc_ar: '',
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export default function Products() {
  const { data, status, save, saveMessage, setSaveMessage, error: loadError } = useJsonResource<Product[]>('data/products.json', [])
  const [editing, setEditing] = useState<Product | null>(null)
  const [adding, setAdding] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [roomFilter, setRoomFilter] = useState<string>('all')

  const filtered = useMemo(
    () =>
      data
        .filter((p) => roomFilter === 'all' || p.room === roomFilter)
        .filter((p) => (p.name_fr + p.slug).toLowerCase().includes(search.toLowerCase())),
    [data, search, roomFilter],
  )

  const inStockCount = data.filter((p) => p.in_stock !== false).length
  const outOfStockCount = data.filter((p) => p.in_stock === false).length
  const newCount = data.filter((p) => p.is_new).length

  const form = editing ?? (adding ? EMPTY : null)

  async function handleSave(next: Product) {
    setError(null)
    if (!/^[a-z0-9-]+$/.test(next.slug)) {
      setError('Identifiant invalide — lettres minuscules, chiffres et tirets uniquement.')
      return
    }
    const isNew = !editing
    if (isNew && data.some((p) => p.slug === next.slug)) {
      setError('Cet identifiant existe déjà — choisissez-en un autre.')
      return
    }
    // The form has no UI for color/fabric variants — carry over whatever
    // the product already had so saving another field doesn't wipe them.
    if (editing?.variants) next.variants = editing.variants
    const cleanReviews = (next.reviews || []).filter((r) => r.author.trim() || (r.text_fr || '').trim())
    if (cleanReviews.length) next.reviews = cleanReviews
    else delete next.reviews

    setSaving(true)
    try {
      const list = editing ? data.map((p) => (p.slug === editing.slug ? next : p)) : data.concat([next])
      await save(list, (editing ? 'Update product: ' : 'Add product: ') + next.name_fr + ' (via admin)')
      setEditing(null)
      setAdding(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'enregistrement")
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(p: Product) {
    if (!confirm(`Supprimer « ${p.name_fr} » du catalogue ? Cette action commite directement sur GitHub.`)) return
    setError(null)
    try {
      await save(
        data.filter((x) => x.slug !== p.slug),
        'Remove product: ' + p.name_fr + ' (via admin)',
      )
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Échec de la suppression')
    }
  }

  if (form) {
    return (
      <ProductForm
        initial={form}
        isNew={!editing}
        saving={saving}
        error={error}
        onCancel={() => {
          setEditing(null)
          setAdding(false)
          setError(null)
        }}
        onSave={handleSave}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title="Produits"
        subtitle="Le catalogue affiché sur le site — chaque changement se publie directement sur GitHub."
        action={<Button onClick={() => setAdding(true)}>Ajouter un produit</Button>}
        stats={
          <>
            <StatPill tone="green" count={inStockCount} label="en stock" />
            <StatPill tone="red" count={outOfStockCount} label="rupture" />
            <StatPill tone="amber" count={newCount} label="nouveautés" />
          </>
        }
      />

      {saveMessage && <StatusMessage kind="ok">{saveMessage}</StatusMessage>}

      <input
        className={inputClass + ' mb-4 w-full max-w-sm'}
        placeholder="Rechercher un produit…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FilterPills
        options={[{ key: 'all', label: 'Toutes les pièces' }, ...ROOMS.map((r) => ({ key: r.slug, label: r.name_fr }))]}
        value={roomFilter}
        onChange={setRoomFilter}
      />

      {status === 'loading' && <p className="text-sm text-walnut">Chargement…</p>}
      {status === 'error' && (
        <StatusMessage kind="err">
          Impossible de charger les données : {loadError}. Vérifiez votre jeton GitHub (accès « Contents: Read and write »), puis rechargez la page.
        </StatusMessage>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((p) => (
          <Card key={p.slug} className="flex flex-col gap-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-medium text-espresso">{p.name_fr}</div>
                <div className="text-xs text-walnut/70">{p.slug}</div>
              </div>
              <div className="flex flex-wrap justify-end gap-1">
                {p.is_new && <Pill tone="amber">Nouveauté</Pill>}
                {p.in_stock === false && <Pill tone="red">Rupture</Pill>}
                {p.in_stock === true && <Pill tone="green">En stock</Pill>}
              </div>
            </div>
            <div className="text-sm text-walnut">
              {ROOMS.find((r) => r.slug === p.room)?.name_fr || p.room} · {p.price.toLocaleString('fr-FR')} DH
              {p.old_price ? <span className="ml-1 text-xs line-through opacity-60">{p.old_price.toLocaleString('fr-FR')} DH</span> : null}
            </div>
            <div className="mt-2 flex gap-2">
              <Button
                variant="accept"
                onClick={() => {
                  setSaveMessage(null)
                  setEditing(p)
                }}
              >
                <IconCheck width={14} height={14} /> Modifier
              </Button>
              <Button variant="reject" onClick={() => handleDelete(p)}>
                <IconX width={14} height={14} /> Supprimer
              </Button>
            </div>
          </Card>
        ))}
        {status === 'ready' && filtered.length === 0 && (
          <p className="text-sm text-walnut">Aucun produit ne correspond à la recherche.</p>
        )}
      </div>
    </div>
  )
}

function ProductForm({
  initial,
  isNew,
  saving,
  error,
  onCancel,
  onSave,
}: {
  initial: Product
  isNew: boolean
  saving: boolean
  error: string | null
  onCancel: () => void
  onSave: (p: Product) => void
}) {
  const [p, setP] = useState<Product>(initial)
  const set = <K extends keyof Product>(key: K, value: Product[K]) => setP((prev) => ({ ...prev, [key]: value }))

  return (
    <div>
      <PageHeader title={isNew ? 'Ajouter un produit' : `Modifier : ${initial.name_fr}`} />
      <Card className="max-w-3xl">
        <form
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault()
            onSave(p)
          }}
        >
          <Field label="Nom (français)">
            <input className={inputClass} required value={p.name_fr}
              onChange={(e) => {
                const name = e.target.value
                set('name_fr', name)
                if (isNew) set('slug', slugify(name))
              }} />
          </Field>
          <Field label="Identifiant (slug)" hint="ne change pas après création">
            <input className={inputClass} required pattern="[a-z0-9\-]+" value={p.slug} disabled={!isNew}
              onChange={(e) => set('slug', e.target.value)} />
          </Field>
          <Field label="Nom (arabe)">
            <input className={inputClass} dir="rtl" value={p.name_ar} onChange={(e) => set('name_ar', e.target.value)} />
          </Field>
          <Field label="Prix (DH)">
            <input className={inputClass} type="number" min={0} step={1} required value={p.price}
              onChange={(e) => set('price', Number(e.target.value) || 0)} />
          </Field>
          <Field label="Pièce">
            <select className={inputClass} value={p.room} onChange={(e) => set('room', e.target.value)}>
              {ROOMS.map((r) => <option key={r.slug} value={r.slug}>{r.name_fr}</option>)}
            </select>
          </Field>
          <Field label="Collection">
            <select className={inputClass} value={p.collection} onChange={(e) => set('collection', e.target.value)}>
              {COLLECTIONS.map((c) => <option key={c.slug} value={c.slug}>{c.name_fr}</option>)}
            </select>
          </Field>
          <Field label="Icône (si pas de photo)">
            <select className={inputClass} value={p.icon} onChange={(e) => set('icon', e.target.value)}>
              {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
          </Field>
          <Field label="Référence (SKU)" hint="optionnel">
            <input className={inputClass} value={p.sku || ''} onChange={(e) => set('sku', e.target.value)} />
          </Field>
          <Field label="Teinte de la vignette" hint="fond de l'icône quand il n'y a pas de photo">
            <select className={inputClass} value={p.tone || 'a'} onChange={(e) => set('tone', e.target.value)}>
              <option value="a">a (claire)</option>
              <option value="b">b (moyenne)</option>
              <option value="c">c (foncée)</option>
            </select>
          </Field>
          <Field label="Ancien prix" hint="optionnel — affiche une remise">
            <input className={inputClass} type="number" min={0} value={p.old_price ?? ''}
              onChange={(e) => set('old_price', e.target.value === '' ? undefined : Number(e.target.value))} />
          </Field>
          <Field label="Stock" hint="optionnel">
            <select className={inputClass} value={p.in_stock === undefined ? '' : String(p.in_stock)}
              onChange={(e) => set('in_stock', e.target.value === '' ? undefined : e.target.value === 'true')}>
              <option value="">— non précisé —</option>
              <option value="true">En stock</option>
              <option value="false">Rupture</option>
            </select>
          </Field>
          <div className="sm:col-span-2">
            <ImageField label="Photo" hint="optionnel" value={p.image || ''} onChange={(path) => set('image', path)} />
          </div>
          <Field label="Étiquette (ex. « Matelas inclus »)" hint="optionnel">
            <input className={inputClass} value={p.badge_fr || ''} onChange={(e) => set('badge_fr', e.target.value)} />
          </Field>
          <Field label="Matière (français)">
            <input className={inputClass} value={p.material_fr} onChange={(e) => set('material_fr', e.target.value)} />
          </Field>
          <Field label="Matière (arabe)">
            <input className={inputClass} dir="rtl" value={p.material_ar} onChange={(e) => set('material_ar', e.target.value)} />
          </Field>
          <Field label="Dimensions (L x P x H cm)">
            <input className={inputClass} value={p.dims} onChange={(e) => set('dims', e.target.value)} />
          </Field>
          <Field label="Origine (français)">
            <input className={inputClass} value={p.origin_fr} onChange={(e) => set('origin_fr', e.target.value)} />
          </Field>
          <Field label="Origine (arabe)">
            <input className={inputClass} dir="rtl" value={p.origin_ar} onChange={(e) => set('origin_ar', e.target.value)} />
          </Field>
          <Field label="Entretien (français)">
            <input className={inputClass} value={p.care_fr} onChange={(e) => set('care_fr', e.target.value)} />
          </Field>
          <Field label="Entretien (arabe)">
            <input className={inputClass} dir="rtl" value={p.care_ar} onChange={(e) => set('care_ar', e.target.value)} />
          </Field>
          <Field label="Description (français)">
            <textarea className={inputClass} value={p.desc_fr} onChange={(e) => set('desc_fr', e.target.value)} />
          </Field>
          <Field label="Description (arabe)">
            <textarea className={inputClass} dir="rtl" value={p.desc_ar} onChange={(e) => set('desc_ar', e.target.value)} />
          </Field>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!p.featured} onChange={(e) => set('featured', e.target.checked)} />
            Mettre en vedette (accueil)
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!p.is_new} onChange={(e) => set('is_new', e.target.checked)} />
            Nouveauté
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={!!p.low_stock} onChange={(e) => set('low_stock', e.target.checked)} />
            Stock limité <span className="text-walnut">— à cocher vous-même, rien n'est deviné</span>
          </label>

          <div className="col-span-full">
            <h3 className="mb-1 mt-2 font-medium text-espresso">Avis clients</h3>
            <p className="mb-3 text-sm text-walnut">Avis réels que vous saisissez vous-même — rien n'est généré automatiquement.</p>
            <div className="grid grid-cols-1 gap-3">
              {(p.reviews || []).map((r, i) => (
                <Card key={i} className="!p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-espresso">Avis {i + 1}</span>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        const next = (p.reviews || []).slice()
                        next.splice(i, 1)
                        set('reviews', next)
                      }}
                    >
                      Supprimer
                    </Button>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Field label="Nom du client">
                      <input
                        className={inputClass}
                        value={r.author}
                        onChange={(e) => {
                          const next = (p.reviews || []).slice()
                          next[i] = { ...next[i], author: e.target.value }
                          set('reviews', next)
                        }}
                      />
                    </Field>
                    <Field label="Note">
                      <select
                        className={inputClass}
                        value={r.rating}
                        onChange={(e) => {
                          const next = (p.reviews || []).slice()
                          next[i] = { ...next[i], rating: Number(e.target.value) }
                          set('reviews', next)
                        }}
                      >
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
                      </select>
                    </Field>
                    <Field label="Date" hint='ex. "Décembre 2026"'>
                      <input
                        className={inputClass}
                        value={r.date || ''}
                        onChange={(e) => {
                          const next = (p.reviews || []).slice()
                          next[i] = { ...next[i], date: e.target.value }
                          set('reviews', next)
                        }}
                      />
                    </Field>
                    <div className="sm:col-span-2">
                      <Field label="Avis (français)">
                        <textarea
                          className={inputClass}
                          value={r.text_fr || ''}
                          onChange={(e) => {
                            const next = (p.reviews || []).slice()
                            next[i] = { ...next[i], text_fr: e.target.value }
                            set('reviews', next)
                          }}
                        />
                      </Field>
                    </div>
                    <div className="sm:col-span-2">
                      <Field label="Avis (arabe)">
                        <textarea
                          className={inputClass}
                          dir="rtl"
                          value={r.text_ar || ''}
                          onChange={(e) => {
                            const next = (p.reviews || []).slice()
                            next[i] = { ...next[i], text_ar: e.target.value }
                            set('reviews', next)
                          }}
                        />
                      </Field>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <Button
              type="button"
              variant="outline"
              className="mt-3"
              onClick={() => {
                const next: Review[] = (p.reviews || []).concat([{ author: '', rating: 5, date: '', text_fr: '', text_ar: '' }])
                set('reviews', next)
              }}
            >
              Ajouter un avis
            </Button>
          </div>

          <div className="col-span-full flex gap-2 pt-2">
            <Button type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer sur GitHub'}</Button>
            <Button type="button" variant="outline" onClick={onCancel}>Annuler</Button>
          </div>
          {error && <div className="col-span-full"><StatusMessage kind="err">{error}</StatusMessage></div>}
        </form>
      </Card>
    </div>
  )
}

import { useAuthStore } from '../store/authStore'
import { useJsonResource } from '../hooks/useJsonResource'
import { Card, PageHeader, Pill } from '../components/ui'
import type { Product, OfferSlot, BannerSlot, Order } from '../types'

export default function Dashboard() {
  const { githubConnected } = useAuthStore()
  const products = useJsonResource<Product[]>('data/products.json', [])
  const offers = useJsonResource<OfferSlot[]>('data/offers.json', [])
  const banners = useJsonResource<BannerSlot[]>('data/category-banners.json', [])
  const orders = useJsonResource<Order[]>('data/orders.json', [])

  const activeOffers = offers.status === 'ready' ? offers.data.filter((o) => o.enabled).length : null
  const activeBanners = banners.status === 'ready' ? banners.data.filter((b) => b.enabled).length : null
  const totalOrders = orders.status === 'ready' ? orders.data.length : null
  const newOrders = orders.status === 'ready' ? orders.data.filter((o) => o.status === 'nouveau').length : null
  const outOfStock = products.status === 'ready' ? products.data.filter((p) => p.in_stock === false).length : null

  return (
    <div>
      <PageHeader
        title="Tableau de bord"
        subtitle="Vue d'ensemble de la boutique ZELLORA — tout ici se sauvegarde directement sur le site."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <div className="text-sm text-walnut">Connexion GitHub</div>
          <div className="mt-2">
            <Pill tone={githubConnected ? 'green' : 'gray'}>{githubConnected ? 'Connecté' : 'Non connecté'}</Pill>
          </div>
        </Card>

        <Card>
          <div className="text-sm text-walnut">Produits au catalogue</div>
          <div className="mt-1 text-3xl font-semibold text-espresso">
            {products.status === 'ready' ? products.data.length : '—'}
          </div>
        </Card>

        <Card>
          <div className="text-sm text-walnut">Commandes reçues</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-semibold text-espresso">{totalOrders ?? '—'}</span>
            {!!newOrders && <Pill tone="amber">{newOrders} nouvelle{newOrders > 1 ? 's' : ''}</Pill>}
          </div>
        </Card>

        <Card>
          <div className="text-sm text-walnut">Produits en rupture</div>
          <div className="mt-1 text-3xl font-semibold text-espresso">{outOfStock ?? '—'}</div>
        </Card>

        <Card>
          <div className="text-sm text-walnut">Offres actives sur l'accueil</div>
          <div className="mt-1 text-3xl font-semibold text-espresso">{activeOffers ?? '—'}</div>
        </Card>

        <Card>
          <div className="text-sm text-walnut">Cartes de la bannière catégories actives</div>
          <div className="mt-1 text-3xl font-semibold text-espresso">{activeBanners ?? '—'}</div>
        </Card>
      </div>
    </div>
  )
}

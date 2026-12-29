import { NavLink } from 'react-router-dom'
import { IconDashboard, IconBox, IconPercent, IconImage, IconSettings, IconTag, IconTruck, IconBag } from '../lib/icons'
import { useAuthStore } from '../store/authStore'

const items = [
  { to: '/', label: 'Tableau de bord', icon: IconDashboard, end: true },
  { to: '/products', label: 'Produits', icon: IconBox },
  { to: '/orders', label: 'Commandes', icon: IconBag },
  { to: '/offers', label: 'Offres', icon: IconPercent },
  { to: '/banners', label: 'Bannières', icon: IconImage },
  { to: '/pages', label: 'Contenu des pages', icon: IconTag },
  { to: '/delivery', label: 'Livraison', icon: IconTruck },
  { to: '/settings', label: "Paramètres du site", icon: IconSettings },
]

export default function Sidebar() {
  const disconnectGithub = useAuthStore((s) => s.disconnectGithub)
  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col gap-5 border-l-0 border-r border-stone/40 bg-white py-5">
      <div className="flex items-center gap-3 border-b border-stone/40 px-5 pb-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-espresso text-sm font-bold text-ivory">
          Z.
        </div>
        <div>
          <div className="font-display text-[15px] font-semibold leading-tight text-espresso">Admin ZELLORA</div>
          <div className="text-xs font-medium text-walnut">Gestion de la boutique</div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-2.5">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[14.5px] font-medium transition-colors ${
                isActive ? 'bg-espresso text-ivory' : 'text-walnut hover:bg-ivory-soft hover:text-espresso'
              }`
            }
          >
            <Icon className="shrink-0" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-stone/40 px-5 pt-4">
        <button
          type="button"
          className="text-xs font-medium text-walnut underline hover:text-espresso"
          onClick={() => {
            if (confirm('Déconnecter le jeton GitHub actuel ? Vous devrez en coller un nouveau sur l\'écran suivant.')) {
              disconnectGithub()
            }
          }}
        >
          Changer le jeton GitHub
        </button>
      </div>
    </aside>
  )
}

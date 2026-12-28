import { HashRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import GithubGate from './components/GithubGate'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Offers from './pages/Offers'
import Banners from './pages/Banners'
import Pages from './pages/Pages'
import Delivery from './pages/Delivery'
import Settings from './pages/Settings'

export default function App() {
  return (
    <GithubGate>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Orders />} />
            <Route path="offers" element={<Offers />} />
            <Route path="banners" element={<Banners />} />
            <Route path="pages" element={<Pages />} />
            <Route path="delivery" element={<Delivery />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </HashRouter>
    </GithubGate>
  )
}

// Shared types, matching the real data/*.json files on the main site.

export interface Product {
  slug: string
  room: string
  collection: string
  icon: string
  tone: string
  name_fr: string
  name_ar: string
  price: number
  old_price?: number
  in_stock?: boolean
  image?: string
  badge_fr?: string
  sku?: string
  featured?: boolean
  is_new?: boolean
  low_stock?: boolean
  material_fr: string
  material_ar: string
  dims: string
  care_fr: string
  care_ar: string
  origin_fr: string
  origin_ar: string
  desc_fr: string
  desc_ar: string
  variants?: { label_fr: string; label_ar: string; hex: string }[]
  reviews?: Review[]
}

export interface Review {
  author: string
  rating: number
  date?: string
  text_fr?: string
  text_ar?: string
}

export interface DeliveryZone {
  city_fr: string
  city_ar?: string
  fee?: number | null
  days_fr?: string
  days_ar?: string
}

export interface OrderItem {
  slug: string
  name_fr: string
  dims?: string
  qty: number
  price: number
}

export interface Order {
  id: string
  created_at: string
  status: string
  name: string
  phone: string
  city: string
  address: string
  items: OrderItem[]
  subtotal: number
  delivery_fee?: number | null
  total: number
}

export const ORDER_STATUSES = ['nouveau', 'confirmé', 'expédié', 'livré', 'annulé'] as const

export interface OfferSlot {
  slot: string
  enabled: boolean
  title?: string
  text?: string
  image?: string
  link?: string
  pct?: number
  end_date?: string
}

export interface BannerSlot {
  slot: string
  enabled: boolean
  title?: string
  image?: string
  link?: string
}

export interface ReassuranceItem {
  key: string
  enabled: boolean
  label_fr?: string
  label_ar?: string
  sub_fr?: string
  sub_ar?: string
}

export interface SiteSettings {
  whatsapp?: string
  whatsappDisplay?: string
  email?: string
  address_fr?: string
  address_ar?: string
  announcement_enabled?: boolean
  announcement_text?: string
  delivery_text_fr?: string
  delivery_text_ar?: string
  delivery_days_min?: number | null
  delivery_days_max?: number | null
  click_collect_enabled?: boolean
  click_collect_text_fr?: string
  click_collect_text_ar?: string
  warranty_enabled?: boolean
  warranty_text_fr?: string
  warranty_text_ar?: string
  assembly_enabled?: boolean
  assembly_text_fr?: string
  assembly_text_ar?: string
  reassurance?: ReassuranceItem[]
  instagram?: string
  facebook?: string
  tiktok?: string
  youtube?: string
  map_query?: string
  meta_pixel_id?: string
  ga4_id?: string
  tiktok_pixel_id?: string
}

export interface PageContentEntry {
  h1_fr?: string
  h1_ar?: string
  text_fr?: string
  text_ar?: string
}

export type PagesContent = Record<string, PageContentEntry>

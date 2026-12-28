// Mirrors js/data.js's ZELLORA_ROOMS / ZELLORA_COLLECTIONS and admin.html's
// ICONS list — kept in sync by hand since the main site isn't a JSON file.

export const ROOMS = [
  { slug: 'salon', name_fr: 'Salon' },
  { slug: 'salle-a-manger', name_fr: 'Salle à manger' },
  { slug: 'chambre', name_fr: 'Chambre' },
  { slug: 'luminaires', name_fr: 'Luminaires' },
  { slug: 'decoration', name_fr: 'Décoration' },
]

export const COLLECTIONS = [
  { slug: 'moderne', name_fr: 'Moderne' },
  { slug: 'traditionnel', name_fr: 'Traditionnel' },
  { slug: 'fusion', name_fr: 'Décoration & Fusion' },
]

export const ICONS = ['canape', 'table', 'lit', 'lampe', 'vase', 'tapis', 'miroir', 'porte', 'mesures', 'maison']

export const PAGE_KEYS = [
  { key: 'salon', label: 'Salon' },
  { key: 'chambre', label: 'Chambre' },
  { key: 'salle-a-manger', label: 'Salle à manger' },
  { key: 'decoration', label: 'Décoration' },
  { key: 'luminaires', label: 'Luminaires' },
  { key: 'a-propos', label: 'À propos' },
  { key: 'contact', label: 'Contact' },
  { key: 'faq', label: 'FAQ' },
]

export const OFFER_SLOTS = [
  { slot: 'hero-main-1', label: 'Bannière principale — diapositive 1/3 (grande image, gauche)' },
  { slot: 'hero-main-2', label: 'Bannière principale — diapositive 2/3' },
  { slot: 'hero-main-3', label: 'Bannière principale — diapositive 3/3' },
  { slot: 'hero-tile-a', label: 'Vignette 1 — par défaut « Moderne » (haut droite)' },
  { slot: 'hero-tile-b', label: 'Vignette 2 — par défaut « Décoration & Fusion » (bas droite)' },
  { slot: 'promo-panel', label: 'Panneau « Les idées de la semaine »' },
  { slot: 'offer-card-1', label: 'Carte « Offres du moment » 1 (optionnelle, sous la bannière)' },
  { slot: 'offer-card-2', label: 'Carte « Offres du moment » 2 (optionnelle, sous la bannière)' },
  { slot: 'offer-card-3', label: 'Carte « Offres du moment » 3 (optionnelle, sous la bannière)' },
  { slot: 'offer-card-4', label: 'Carte « Offres du moment » 4 (optionnelle, sous la bannière)' },
]

export const BANNER_SLOTS = [
  { slot: 'salon', label: 'Salon (grande carte, 1ère ligne)' },
  { slot: 'chambre', label: 'Chambre (petite carte, 1ère ligne)' },
  { slot: 'salle-a-manger', label: 'Salle à manger (petite carte, 2e ligne)' },
  { slot: 'luminaires', label: 'Luminaires (grande carte, 2e ligne)' },
]

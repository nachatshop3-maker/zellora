/* ZELLORA catalogue data.
   NOTE FOR KK: no real inventory exists yet — the brand PDF has zero SKUs/prices/photos.
   Everything below (names, prices, materials, dimensions) is ILLUSTRATIVE placeholder data
   so the site has a working, on-brand catalogue to demo. Replace with real products, real
   DH prices, real dimensions/materials and real photography before taking orders. */

const ZELLORA_CONTACT = {
  whatsapp: "212600000000", // TODO kk: put Zellora's real WhatsApp number here
  whatsappDisplay: "+212 6 00 00 00 00",
  email: "contact@zellora.ma", // TODO kk: confirm real inbox
  address_fr: "Casablanca, Maroc",
  address_ar: "الدار البيضاء، المغرب",
  instagram: "", // TODO kk: real Instagram URL — the icon only shows once this is set
  facebook: "", // TODO kk: real Facebook URL — the icon only shows once this is set
  tiktok: "", // TODO kk: real TikTok URL — the icon only shows once this is set
  youtube: "", // TODO kk: real YouTube URL — the icon only shows once this is set
  map_query: "" // TODO kk: real address/place name — the map only shows once this is set
};
/* Real values, once kk sets them in admin.html, are fetched from data/site.json and merged
   over the placeholders above — same pattern as ZELLORA_READY below for the catalogue. */
const ZELLORA_SITE_READY = fetch('data/site.json').then(function(r){ return r.json(); }).then(function(site){
  Object.assign(ZELLORA_CONTACT, site);
  return ZELLORA_CONTACT;
}).catch(function(){ return ZELLORA_CONTACT; });

const ZELLORA_COLLECTIONS = [
  { slug:"moderne", icon:"maison",
    name_fr:"Moderne", name_ar:"عصري",
    tagline_fr:"Architecture nette, lumière naturelle.", tagline_ar:"عمارة نظيفة، ضوء طبيعي.",
    desc_fr:"Des lignes droites, un point de vue bas, une seule matière chaude qui attire l'œil. Le moderne ZELLORA laisse respirer chaque pièce.",
    desc_ar:"خطوط مستقيمة، زاوية رؤية منخفضة، مادة دافئة واحدة تجذب العين. التصميم العصري عند زيلورا يترك لكل قطعة مجالاً للتنفس.",
    tone:"a" },
  { slug:"traditionnel", icon:"porte",
    name_fr:"Traditionnel", name_ar:"تقليدي",
    tagline_fr:"Chaleureux, artisanal, vraiment marocain.", tagline_ar:"دافئ، حرفي، مغربي بامتياز.",
    desc_fr:"Des gestes, des matières et un savoir-faire montrés tels qu'ils sont — loin des clichés de carte postale.",
    desc_ar:"حركات وخامات وحرفية تُعرض كما هي — بعيداً عن الصور النمطية.",
    tone:"b" },
  { slug:"fusion", icon:"vase",
    name_fr:"Décoration & Fusion", name_ar:"ديكور وانصهار",
    tagline_fr:"70% base calme, 20% matière marocaine, 10% signature artisanale.", tagline_ar:"70% قاعدة هادئة، 20% مادة مغربية، 10% توقيع حرفي.",
    desc_fr:"Le contemporain comme socle, le Maroc comme âme : nos pièces fusion mélangent avec mesure.",
    desc_ar:"المعاصر كأساس، والمغرب كروح: قطعنا التوفيقية تمزج بتوازن.",
    tone:"c" }
];

const ZELLORA_ROOMS = [
  { slug:"salon", icon:"canape", name_fr:"Salon", name_ar:"الصالون",
    headline_fr:"Le salon où l'on reste.", headline_ar:"الصالون حيث نبقى.",
    desc_fr:"Une assise profonde, une table à portée de main, et toujours de la place pour quelqu'un.",
    desc_ar:"جلسة عميقة، طاولة قريبة، ومكان دائم لشخص إضافي." },
  { slug:"salle-a-manger", icon:"table", name_fr:"Salle à manger", name_ar:"غرفة الطعام",
    headline_fr:"La salle à manger où l'on se retrouve.", headline_ar:"غرفة الطعام حيث نجتمع.",
    desc_fr:"Une table assez grande pour recevoir simplement, sans jamais être à l'étroit.",
    desc_ar:"طاولة كبيرة بما يكفي لاستقبال الضيوف ببساطة ودون ضيق." },
  { slug:"chambre", icon:"lit", name_fr:"Chambre", name_ar:"غرفة النوم",
    headline_fr:"La chambre où l'on respire.", headline_ar:"غرفة النوم حيث نتنفس.",
    desc_fr:"Des matières douces, des volumes calmes, un vrai lieu de repos.",
    desc_ar:"خامات ناعمة، أحجام هادئة، مكان حقيقي للراحة." },
  { slug:"luminaires", icon:"lampe", name_fr:"Luminaires", name_ar:"الإنارة",
    headline_fr:"La lumière qui accueille.", headline_ar:"الضوء الذي يرحب بك.",
    desc_fr:"Des suspensions et des lampes qui réchauffent chaque pièce, du salon à l'entrée.",
    desc_ar:"ثريات ومصابيح تضفي الدفء على كل ركن، من الصالون إلى المدخل." },
  { slug:"decoration", icon:"vase", name_fr:"Décoration", name_ar:"الديكور",
    headline_fr:"Les détails qui racontent une maison.", headline_ar:"التفاصيل التي تروي حكاية البيت.",
    desc_fr:"Vases, miroirs, tapis et paniers — les objets qui font qu'une maison ressemble enfin à soi.",
    desc_ar:"مزهريات ومرايا وسجاد وسلال — الأشياء التي تجعل البيت يشبهكم أخيراً." }
];

/* dims kept in the exact label format from the PDF's packaging mock-up: L x P x H cm */
/* ZELLORA_PRODUCTS is loaded from data/products.json (see ZELLORA_READY below) so the
   admin page can add/edit products by committing clean JSON instead of editing JS.
   It starts empty and is filled in once that fetch resolves. */
let ZELLORA_PRODUCTS = [];
const ZELLORA_READY = fetch('data/products.json').then(function(r){ return r.json(); }).then(function(list){
  ZELLORA_PRODUCTS = list;
  return ZELLORA_PRODUCTS;
});

/* Delivery zones/fees by city — kk fills these in from admin; empty by default (no zones
   invented). Each entry: {city_fr, city_ar, fee, days_fr, days_ar}. */
let ZELLORA_DELIVERY = [];
const ZELLORA_DELIVERY_READY = fetch('data/delivery.json').then(function(r){ return r.json(); }).then(function(list){
  ZELLORA_DELIVERY = list;
  return ZELLORA_DELIVERY;
}).catch(function(){ return ZELLORA_DELIVERY; });

function zGetProduct(slug){ return ZELLORA_PRODUCTS.find(p=>p.slug===slug); }
function zProductsByRoom(room){ return ZELLORA_PRODUCTS.filter(p=>p.room===room); }
function zProductsByCollection(col){ return ZELLORA_PRODUCTS.filter(p=>p.collection===col); }
function zFeatured(){ return ZELLORA_PRODUCTS.filter(p=>p.featured); }
function zRoom(slug){ return ZELLORA_ROOMS.find(r=>r.slug===slug); }
function zCollection(slug){ return ZELLORA_COLLECTIONS.find(c=>c.slug===slug); }
/* Reviews are real customer feedback kk types in from admin — never generated. A product
   with no reviews array (or an empty one) shows no rating at all, never a fake "no reviews yet". */
function zReviewAvg(p){
  if(!p.reviews || !p.reviews.length) return null;
  const sum = p.reviews.reduce(function(a,r){ return a + (r.rating||0); }, 0);
  return sum / p.reviews.length;
}

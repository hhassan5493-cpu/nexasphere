export type Lang = "en" | "ha" | "ar";
export const dict = {
 en: {home:"Home",blog:"Articles",categories:"Categories",about:"About",contact:"Contact",search:"Search articles...",read:"Read article",latest:"Latest stories",explore:"Explore ideas. Understand the world.",tagline:"Knowledge • Ideas • Discovery",all:"All topics",admin:"Admin",privacy:"Privacy",terms:"Terms",disclaimer:"Disclaimer",featured:"Featured",noResults:"No articles found."},
 ha: {home:"Gida",blog:"Makalai",categories:"Rukunoni",about:"Game da mu",contact:"Tuntuɓe mu",search:"Nemo makala...",read:"Karanta makala",latest:"Sabbin labarai",explore:"Binciki ilimi. Fahimci duniya.",tagline:"Ilimi • Tunani • Bincike",all:"Dukkan batutuwa",admin:"Mai gudanarwa",privacy:"Sirri",terms:"Sharuɗɗa",disclaimer:"Bayani",featured:"Fitattu",noResults:"Ba a sami makala ba."},
 ar: {home:"الرئيسية",blog:"المقالات",categories:"التصنيفات",about:"من نحن",contact:"اتصل بنا",search:"ابحث في المقالات...",read:"اقرأ المقال",latest:"أحدث المقالات",explore:"اكتشف الأفكار وافهم العالم.",tagline:"المعرفة • الأفكار • الاكتشاف",all:"كل الموضوعات",admin:"الإدارة",privacy:"الخصوصية",terms:"الشروط",disclaimer:"إخلاء المسؤولية",featured:"مميز",noResults:"لم يتم العثور على مقالات."}
} as const;
export function tr(lang:Lang,key:keyof typeof dict.en){return dict[lang][key] || dict.en[key]}
export function isRtl(lang:Lang){return lang==="ar"}

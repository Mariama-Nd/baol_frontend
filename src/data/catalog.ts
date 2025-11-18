export type Product = { id: string; name: string; desc: string; img: string };
export type Service = { id: string; name: string; desc: string; icon?: string };

export const products: Product[] = [
  { id: "eau-10", name: "Eau minérale 10L", desc: "Bidon scellé, usage domestique.", img: "/images/eau10.jpg" },
  { id: "eau-20", name: "Eau minérale 20L", desc: "Bidon scellé, bureaux & restos.", img: "/images/eau20.jpg" },
  { id: "sachet-400", name: "Sachets 400 ml", desc: "Hydratation nomade, événements.", img: "/images/sachet400.jpg" },
  { id: "jus", name: "Jus naturels", desc: "Mangue, bissap, gingembre…", img: "/images/jus.jpg" },
];

export const services: Service[] = [
  { id: "livraison", name: "Livraison", desc: "Zones urbaines & périurbaines, planification flexible." },
  { id: "grossiste", name: "Grossiste", desc: "Tarifs dégressifs pour distributeurs & points de vente." },
  { id: "evenements", name: "Événementiel", desc: "Foires, mariages, conférences — logistique incluse." },
];

export const galleryImages: string[] = [
  "/images/gal1.jpg", "/images/gal2.jpg", "/images/gal3.jpg",
  "/images/gal4.jpg", "/images/gal5.jpg", "/images/gal6.jpg",
];

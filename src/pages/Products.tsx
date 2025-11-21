import { Link } from "react-router-dom";
import { Droplets, Apple, Leaf, ShoppingCart } from "lucide-react";

/** Images d’en-tête (mets tes fichiers dans /public/images/) */
const IMG_WATER = "/images/product-water.jpg";
const IMG_JUICE = "/images/product-juice.jpg";
const IMG_solution_agricole = "/images/product-agriculture.jpg";

// hauteur d’en-tête unifiée (image OU gradient)
const HEADER_H = "h-56 md:h-64 lg:h-72";

export default function Products() {
  return (
    <section id="produits-services" className="mx-auto px-3 md:px-6 py-12 md:py-5 max-w-[min(100vw-2rem,1600px)]">
      <div className="text-center mb-10 md:mb-14">
        <h1 className="text-3xl md:text-5xl font-extrabold">Nos Produits &amp; Services</h1>
        <p className="mt-4 text-gray-600 text-base md:text-lg max-w-3xl mx-auto">
          Découvrez notre gamme complète de produits de qualité et nos services personnalisés
          pour répondre à tous vos besoins.
        </p>
      </div>

      <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
        <PSCard
          headerType="image"
          headerImage={IMG_WATER}
          headerHeight={HEADER_H}
          imageFit="cover" // ⬅️ pleine largeur, rogne si nécessaire
          icon={<Droplets className="text-white/95" />}
          title="Eau Pure"
          subtitle="Eau minérale naturelle et purifiée, disponible en différents formats"
          bullets={[
            "Bouteilles 0.5L, 1L, 1.5L",
            "Bidons 5L, 10L, 20L",
            "Livraison rapide",
            "Qualité garantie",
          ]}
          price="À partir de 250 FCFA"
          ctaTo="/commander-eau"
        />

        <PSCard
          headerType="image"
          headerImage={IMG_JUICE}
          headerHeight={HEADER_H}
          imageFit="cover"
          icon={<Apple className="text-white/95" />}
          title="Jus Naturels"
          subtitle="Jus de fruits frais et naturels, sans conservateurs artificiels"
          bullets={[
            "Bissap, Gingembre, Bouye",
            "Jus d'orange, mangue, ananas",
            "100% naturel",
            "Fraîcheur garantie",
          ]}
          price="À partir de 500 FCFA"
          ctaTo="/commander-jus"
        />

        <PSCard
          headerType="image"
          headerImage={IMG_solution_agricole}
          headerHeight={HEADER_H}
          imageFit="cover"
          icon={<Leaf className="text-white/95" />}
          title="Solutions Agricoles"
          subtitle="Services et produits pour l'agriculture moderne et durable"
          bullets={[
            "Conseil agricole",
            "Équipements",
            "Semences de qualité",
            "Formation",
          ]}
          price="Sur devis"
          ctaTo="/contact"
        />
      </div>
    </section>
  );
}

type HeaderType = "image" | "gradient";

function PSCard({
  headerType,
  headerImage,
  headerHeight,
  imageFit = "cover",
  gradient,
  icon,
  title,
  subtitle,
  bullets,
  price,
  ctaTo,
}: {
  headerType: HeaderType;
  headerImage?: string;
  headerHeight?: string;
  imageFit?: "cover" | "contain";
  gradient?: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  bullets: string[];
  price: string;
  ctaTo: string;
}) {
  const headH = headerHeight ?? "h-56";
  return (
    <div className="rounded-[1.25rem] overflow-hidden bg-white shadow-md border border-gray-200 flex flex-col">
      {headerType === "image" ? (
        <div className={`relative ${headH}`}>
          <img
            src={headerImage}
            alt=""
            className={`absolute inset-0 w-full h-full ${imageFit === "contain" ? "object-contain" : "object-cover"}`}
            loading="lazy"
          />
          {/* Icône en overlay discret (optionnel) */}
          <div className="absolute top-3 right-3 grid place-items-center w-10 h-10 rounded-full bg-black/25">
            <div className="size-5">{icon}</div>
          </div>
        </div>
      ) : (
        <div className={`relative ${headH} bg-gradient-to-r ${gradient}`}>
          <div className="absolute top-3 right-3 grid place-items-center w-10 h-10 rounded-full bg-white/20">
            <div className="size-5">{icon}</div>
          </div>
        </div>
      )}

      <div className="p-5 md:p-7 flex-1 flex flex-col">
        <div className="space-y-1">
          <h3 className="text-xl md:text-2xl font-extrabold">{title}</h3>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <ul className="mt-4 space-y-2.5 text-gray-700">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-2 inline-block size-2.5 rounded-full bg-emerald-500" aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        <div className="my-4 border-t border-gray-200/70" />

        <div className="mt-auto">
          <div className="text-emerald-600 font-semibold mb-3">{price}</div>
          <Link
            to={ctaTo}
            className="w-full inline-flex items-center justify-center gap-2 rounded-[1.25rem]
                       bg-emerald-600 text-white px-5 py-3 font-medium hover:bg-emerald-700
                       active:scale-[0.99] transition"
          >
            Commander <ShoppingCart className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

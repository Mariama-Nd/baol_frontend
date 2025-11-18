import OrderForm from "../features/orders/OrderForm";
import { Droplets, Clock, MapPin, ShieldCheck, Truck, Phone } from "lucide-react";

// image hero (met ton fichier dans /public/images/)
const HERO_WATER = "/images/product-water.jpg";

export default function OrderWater() {
  return (
    <section className="relative">
      {/* HERO bandeau visuel */}
      <div
        className="relative w-full h-[32vh] md:h-[36vh] rounded-none md:rounded-[1.25rem] overflow-hidden border"
        style={{
          backgroundImage: `url(${HERO_WATER})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-black/70 via-black/40 to-black/10" />
        <div className="relative z-10 max-w-[min(100vw-2rem,1600px)] mx-auto px-3 md:px-6 h-full flex items-end pb-6 md:pb-10">
          <div className="text-white">
            <h1 className="text-3xl md:text-5xl font-extrabold drop-shadow flex items-center gap-3">
              <Droplets className="size-7 md:size-9" /> Commander de l’eau
            </h1>
            <p className="text-white/85 mt-2">Livraison rapide d’eau pure — bidons 10L / 20L, sachets 400ml.</p>
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-[min(100vw-2rem,1600px)] mx-auto px-3 md:px-6 py-8 md:py-12 grid lg:grid-cols-[1.15fr_0.85fr] gap-6 md:gap-8">
        {/* Formulaire */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-7">
          <OrderForm kind="water" />
        </div>

        {/* Colonne d’infos */}
        <aside className="space-y-5">
          <InfoCard
            Icon={Truck}
            title="Zones & Délai"
            lines={["Dakar & banlieue", "Livraison en 2–4h selon secteur"]}
          />
          <InfoCard
            Icon={Clock}
            title="Horaires"
            lines={["Lun – Sam : 08:00 – 20:00", "Dimanche : 10:00 – 18:00"]}
          />
          <InfoCard
            Icon={ShieldCheck}
            title="Qualité & Sécurité"
            lines={["Eau purifiée et contrôlée", "Emballages scellés"]}
          />
          <InfoCard
            Icon={MapPin}
            title="Adresse de départ"
            lines={["Bambey / Dakar, Sénégal", "Géoloc. conseillée pour précision"]}
          />
          <a
            href="https://wa.me/221776209714?text=Bonjour%2C%20je%20souhaite%20commander%20de%20l%E2%80%99eau."
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 rounded-[1.25rem] border text-emerald-700 border-emerald-600 px-5 py-3 font-medium hover:bg-emerald-50 transition"
          >
            <Phone className="size-5" />
            Besoin d’aide ? WhatsApp
          </a>
        </aside>
      </div>
    </section>
  );
}

function InfoCard({
  Icon,
  title,
  lines,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-6">
      <div className="flex items-start gap-4">
        <div className="grid place-items-center size-12 rounded-xl bg-gradient-to-br from-emerald-600 to-sky-500">
          <Icon className="text-white size-6" />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{title}</h3>
          <div className="mt-1 space-y-0.5 text-gray-600">
            {lines.map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

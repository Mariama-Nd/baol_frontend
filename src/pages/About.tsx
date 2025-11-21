import { Users2, Award, MapPin, Clock } from "lucide-react";

export default function About() {
  return (
    <section id="a-propos" className="mx-auto px-3 md:px-6 py-16 md:py-10 max-w-[min(100vw-2rem,1600px)]">
      {/* ratio maîtrisé + largeur réelle */}
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 xl:gap-16 items-start">
        {/* Colonne gauche */}
        <div className="space-y-8 xl:space-y-10">
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
            À propos de{" "}
            <span className="text-[var(--color-primary,#0ea5a5)]">Baol</span>{" "}
            <span className="text-[var(--color-primary,#0ea5a5)]">AgroBusiness</span>
          </h1>

          <div className="space-y-6 xl:space-y-7 text-gray-700">
            <p className="text-xl xl:text-2xl leading-relaxed">
              Depuis notre création, <strong>Baol AgroBusiness &amp; Services</strong> s’est imposée
              comme un acteur majeur dans la distribution d’eau pure, de jus naturels et les solutions
              agricoles au Sénégal.
            </p>
            <p className="text-xl xl:text-2xl leading-relaxed">
              Notre mission : offrir des produits de qualité supérieure tout en soutenant le
              développement durable de l’agriculture locale, avec des standards élevés de qualité
              et de service.
            </p>
            <p className="text-xl xl:text-2xl leading-relaxed">
              Basés à Dakar, nous livrons rapidement sur toute la région, portés par une équipe
              engagée et professionnelle.
            </p>
          </div>

          {/* Nos valeurs */}
          <div className="pt-2 space-y-5 xl:space-y-7">
            <h2 className="text-3xl xl:text-4xl font-bold">Nos Valeurs</h2>
            <ul className="space-y-4 xl:space-y-5">
              <Bullet color="#22c55e" title="Qualité" desc="Produits certifiés et contrôlés" />
              <Bullet color="#3b82f6" title="Rapidité" desc="Livraison en moins de 2h" />
              <Bullet color="#f97316" title="Durabilité" desc="Respect de l'environnement" />
            </ul>
          </div>
        </div>

        {/* Colonne droite : grosses cards 2×2 */}
        <aside className="self-start">
          <div className="grid grid-cols-2 gap-3 xl:gap-10 auto-rows-[1fr] mt-40 ">
            <StatCard icon="users" title="500+" subtitle="Clients satisfaits" />
            <StatCard icon="award" title="5 ans" subtitle="D'expérience" />
            <StatCard icon="map" title="Dakar" subtitle="& banlieue" />
            <StatCard icon="clock" title="7j/7" subtitle="Service client" />
          </div>
        </aside>
      </div>
    </section>
  );
}

/* --- composants internes --- */

function StatCard({
  icon,
  title,
  subtitle,
}: {
  icon: "users" | "award" | "map" | "clock";
  title: string;
  subtitle: string;
}) {
  const Icon = { users: Users2, award: Award, map: MapPin, clock: Clock }[icon];

  return (
    <div className="h-full rounded-3xl border border-gray-200 bg-white p-7 xl:p-9 shadow-md">
      <div className="h-full flex items-start gap-5">
        <div className="shrink-0 grid place-items-center size-16 xl:size-20 rounded-full
                        bg-gradient-to-br from-[var(--color-primary,#0ea5a5)] to-sky-500">
          <Icon className="text-white size-8 xl:size-10" />
        </div>
        <div className="min-w-0">
          <div className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-gray-900 leading-tight">
            {title}
          </div>
          <div className="text-base md:text-lg xl:text-xl text-gray-500">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}

function Bullet({ color, title, desc }: { color: string; title: string; desc: string }) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="mt-2 inline-block size-3.5 xl:size-4 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <p className="text-xl xl:text-2xl leading-relaxed">
        <span className="font-semibold text-gray-900">{title}</span>
        <span className="text-gray-500"> — {desc}</span>
      </p>
    </li>
  );
}

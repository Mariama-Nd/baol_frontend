import { Link } from "react-router-dom";
import {
  Droplets,
  Apple,
  Sprout,
  Phone,
  ArrowRight,
  Truck,
  Headphones,
  ShoppingCart,
} from "lucide-react";

import About from "./About";
import Products from "./Products";
import Gallery from "./Gallery";
import Contact from "./Contact";

const HERO_IMG = "/images/accueil1.jpg";

export default function Home() {
  return (
    <>
      {/* ===== HERO ACCUEIL ===== */}
      <section id="accueil" className="relative">
        <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
          <div
            className="relative w-full min-h-[calc(100vh-88px)] md:min-h-[calc(100vh-96px)] overflow-hidden"
            style={{
              backgroundImage: `url(${HERO_IMG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-black/65 via-black/30 to-transparent" />

            <div className="absolute inset-x-0 bottom-50">
              <div className="pl-4 pr-4 md:pl-12 md:pr-6 pb-14 md:pb-20">
                <header className="space-y-4 md:space-y-6 max-w-4xl text-left">
                  <h1 className="font-extrabold leading-[1.05] drop-shadow-lg text-white text-4xl md:text-6xl lg:text-7xl">
                    Baol AgroBusiness
                    <br />
                    <span className="text-[var(--color-accent,#0f766e)]">
                      &amp; Service
                    </span>
                  </h1>

                  <p className="text-white/90 text-base md:text-xl max-w-2xl">
                    Votre partenaire de confiance pour l&apos;eau pure, les jus
                    naturels et les solutions agricoles au Sénégal.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Badge
                      icon={<Droplets className="size-10 text-sky-600" />}
                      label="Eau Pure"
                    />
                    <Badge
                      icon={<Apple className="size-10 text-orange-600" />}
                      label="Jus Naturels"
                    />
                    <Badge
                      icon={<Sprout className="size-10 text-green-600" />}
                      label="Agriculture"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4">
                    <Link
                      to="/commander-eau"
                      className="inline-flex items-center gap-2 rounded-[1.25rem] px-5 py-3
                                 bg-[var(--color-primary,#0ea5a5)] text-white font-medium
                                 shadow-md hover:opacity-95 active:opacity-90 transition"
                    >
                      Commander maintenant <ArrowRight className="size-4" />
                    </Link>

                    {/* scroll vers la section contact */}
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-[1.25rem] px-5 py-3
                                 bg-white text-gray-900 font-medium border border-white/80 shadow
                                 hover:bg-white active:scale-[0.99] transition"
                    >
                      <Phone className="size-4" /> Nous contacter
                    </a>
                  </div>
                </header>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== AUTRES SECTIONS AVEC ESPACE ENTRE ELLES ===== */}
      <div className="space-y-24 md:space-y-32">
        <About />
        <Products />
        <CommanderSection />
        <Gallery />
        <Contact />
      </div>
    </>
  );
}

/** Badge du hero */
function Badge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5
                 bg-transparent text-white border border-white/30 shadow-[0_0_1px_rgba(255,255,255,0.15)]"
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </span>
  );
}

/* =========================================================
   SECTION COMMANDER (après Produits & Services)
   ========================================================= */

function CommanderSection() {
  return (
    <section id="commander" className="bg-white">
      <div className="max-w-[min(100vw-2rem,1600px)] mx-auto px-3 md:px-6 py-16 md:py-20">
        {/* Ligne de 3 features */}
        <div className="grid gap-8 md:grid-cols-3 mb-12 md:mb-16">
          <FeatureItem
            icon={
              <Truck className="w-7 h-7 text-white" />
            }
            title="Livraison Rapide"
            text="Partout à Dakar et banlieue en moins de 2h."
          />
          <FeatureItem
            icon={
              <Headphones className="w-7 h-7 text-white" />
            }
            title="Service Client"
            text="Support 7j/7 via WhatsApp et téléphone."
          />
          <FeatureItem
            icon={
              <ShoppingCart className="w-7 h-7 text-white" />
            }
            title="Commande Facile"
            text="Interface simple et sécurisé."
          />
        </div>

        {/* Titre & sous-titre */}
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold">
            Commander en ligne
          </h2>
          <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
            Commandez facilement votre eau ou vos jus naturels. Livraison rapide
            partout à Dakar et banlieue.
          </p>
        </div>

        {/* Deux cartes de commande */}
        <div className="grid gap-6 md:grid-cols-2">
          <CommandCard
            to="/commander-eau"
            iconBg="bg-sky-100"
            iconCircle="bg-sky-400"
            icon={<Droplets className="w-6 h-6 text-white" />}
            title="Commander de l'eau"
            text="Eau pure et minérale en bouteilles et bidons."
          />
          <CommandCard
            to="/commander-jus"
            iconBg="bg-orange-100"
            iconCircle="bg-orange-400"
            icon={<Apple className="w-6 h-6 text-white" />}
            title="Commander des jus"
            text="Jus naturels et boissons traditionnelles."
          />
        </div>
      </div>
    </section>
  );
}

function FeatureItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="rounded-full bg-emerald-500/90 p-[2px]">
        <div className="rounded-full bg-emerald-500 w-14 h-14 flex items-center justify-center shadow-lg">
          {icon}
        </div>
      </div>
      <div className="font-semibold text-base md:text-lg">{title}</div>
      <p className="text-sm md:text-sm text-gray-500 max-w-xs">
        {text}
      </p>
    </div>
  );
}

function CommandCard({
  to,
  iconBg,
  iconCircle,
  icon,
  title,
  text,
}: {
  to: string;
  iconBg: string;
  iconCircle: string;
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <Link
      to={to}
      className="group rounded-[1.75rem] border border-slate-200 bg-white px-6 py-6 md:px-10 md:py-8
                 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex flex-col items-center text-center gap-4"
    >
      <div className={`${iconBg} rounded-full p-2`}>
        <div className={`${iconCircle} rounded-full w-12 h-12 flex items-center justify-center`}>
          {icon}
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-lg md:text-xl mb-1 group-hover:text-emerald-700">
          {title}
        </h3>
        <p className="text-sm md:text-sm text-gray-500">{text}</p>
      </div>
    </Link>
  );
}

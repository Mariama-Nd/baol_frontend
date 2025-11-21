import { Link } from "react-router-dom";
import { Droplets, Apple, Sprout, Phone, ArrowRight } from "lucide-react";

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
                    Votre partenaire de confiance pour l&apos;eau pure, les jus naturels
                    et les solutions agricoles au Sénégal.
                  </p>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Badge icon={<Droplets className="size-10 text-sky-600" />} label="Eau Pure" />
                    <Badge icon={<Apple className="size-10 text-orange-600" />} label="Jus Naturels" />
                    <Badge icon={<Sprout className="size-10 text-green-600" />} label="Agriculture" />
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

      {/* ===== SECTIONS ONE-PAGE ===== */}
      <About />
      <Products />
      <Gallery />
      <Contact />
    </>
  );
}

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

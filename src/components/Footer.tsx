import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-100 mt-16">
      {/* ------- Bloc principal ------- */}
      <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-10 md:py-14 grid gap-10 md:grid-cols-[2fr_1.2fr_1.2fr_1.2fr]">
        {/* Colonne marque */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 w-11 h-11 font-bold text-white">
              BA
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-lg">Baol AgroBusiness</div>
              <div className="text-sm text-slate-300">&amp; Service</div>
            </div>
          </div>

          <p className="text-sm text-slate-300 max-w-sm">
            Votre partenaire de confiance pour l&apos;eau pure, les jus naturels
            et les solutions agricoles au Sénégal.
          </p>

          <ul className="space-y-2 text-sm text-slate-300">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Dakar, Sénégal</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+221 XX XXX XX XX</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>contact@baol-agro.sn</span>
            </li>
          </ul>
        </div>

        {/* Colonne Entreprise */}
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-base">Entreprise</h3>
          <ul className="space-y-2 text-slate-300">
            <li>
              <a href="/#a-propos" className="hover:text-white transition">
                À propos
              </a>
            </li>
            <li>
              <a href="/#produits-services" className="hover:text-white transition">
                Nos produits
              </a>
            </li>
            <li>
              <a href="/#produits-services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="/#contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Colonne Produits */}
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-base">Produits</h3>
          <ul className="space-y-2 text-slate-300">
            <li>Eau pure</li>
            <li>Jus naturels</li>
            <li>Solutions agricoles</li>
            <li>Commerce</li>
          </ul>
        </div>

        {/* Colonne Support */}
        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-base">Support</h3>
          <ul className="space-y-2 text-slate-300">
            <li>
              <Link to="/commander-eau" className="hover:text-white transition">
                Commander
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Suivi commande
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                FAQ
              </a>
            </li>
            <li>
              <a href="/#contact" className="hover:text-white transition">
                Support client
              </a>
            </li>
          </ul>

          <div className="pt-3">
            <p className="font-semibold text-sm mb-2">Suivez-nous</p>
            <div className="flex gap-2">
              <a
                href="https://facebook.com/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white text-sm font-semibold"
              >
                f
              </a>
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800" />
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800" />
            </div>
          </div>
        </div>
      </div>

      {/* ------- Barre du bas ------- */}
      <div className="border-t border-slate-800">
        <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} Baol AgroBusiness &amp; Service. Tous droits réservés.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-slate-200 transition">
              Mentions légales
            </a>
            <a href="#" className="hover:text-slate-2 00 transition">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-slate-200 transition">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

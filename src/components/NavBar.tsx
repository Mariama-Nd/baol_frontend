import { Link, NavLink } from "react-router-dom";

const navPageCls = ({ isActive }: { isActive: boolean }) =>
  "px-3 py-2 rounded-xl2 " +
  (isActive ? "bg-primary/10 text-accent" : "text-gray-700 hover:bg-gray-50");

const navSectionCls =
  "px-3 py-2 rounded-xl2 text-gray-700 hover:bg-gray-50";

export default function NavBar() {
  return (
    <header className="border-b">
      <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-xl text-accent">
          <img
            src="/images/logo.png"
            className=" w-30 h-30 rounded-none md:rounded-[200.25rem] overflow-hidden"
          />
        </Link>

        <nav className="flex gap-1">
          {/* One-page sections */}
          <Link to="/#accueil" className={navSectionCls}>
            Accueil
          </Link>
          <Link to="/#a-propos" className={navSectionCls}>
            À propos
          </Link>
          <Link to="/#produits-services" className={navSectionCls}>
            Produits&Services
          </Link>
          <Link to="/#galerie" className={navSectionCls}>
            Galerie
          </Link>
          <Link to="/#contact" className={navSectionCls}>
            Contact
          </Link>

          {/* Pages dédiées (on garde les routes) */}
          <NavLink to="/commander-eau" className={navPageCls}>
            Commander eau
          </NavLink>
          <NavLink to="/commander-jus" className={navPageCls}>
            Commander jus
          </NavLink>
          <NavLink to="/qr" className={navPageCls}>
            QR
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

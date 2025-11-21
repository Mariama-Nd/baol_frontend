import { Link, NavLink } from "react-router-dom";

const linkPageCls = ({ isActive }: { isActive: boolean }) =>
  "px-3 py-2 rounded-xl2 " +
  (isActive ? "bg-primary/10 text-accent" : "text-gray-700 hover:bg-gray-50");

const linkSectionCls =
  "px-3 py-2 rounded-xl2 text-gray-700 hover:bg-gray-50";

export default function NavBar() {
  return (
    <header className="border-b bg-white/90 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-xl text-accent">
          <img
            src="/images/logo.png"
            className=" w-30 h-30 rounded-none md:rounded-[200.25rem] overflow-hidden"
          />
        </Link>

        <nav className="flex gap-1">
          {/* Liens SECTIONS = ancres vers la home */}
          <a href="/#accueil" className={linkSectionCls}>
            Accueil
          </a>
          <a href="/#a-propos" className={linkSectionCls}>
            À propos
          </a>
          <a href="/#produits-services" className={linkSectionCls}>
            Produits&Services
          </a>
          <a href="/#galerie" className={linkSectionCls}>
            Galerie
          </a>
          <a href="/#contact" className={linkSectionCls}>
            Contact
          </a>

          {/* Liens PAGES = router normal */}
          <NavLink to="/commander-eau" className={linkPageCls}>
            Commander eau
          </NavLink>
          <NavLink to="/commander-jus" className={linkPageCls}>
            Commander jus
          </NavLink>
          <NavLink to="/qr" className={linkPageCls}>
            QR
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

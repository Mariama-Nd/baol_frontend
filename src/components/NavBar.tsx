import { Link, NavLink } from "react-router-dom";

const linkCls = ({ isActive }: { isActive: boolean }) =>
  "px-3 py-2 rounded-xl2 " + (isActive ? "bg-primary/10 text-accent" : "text-gray-700 hover:bg-gray-50");

export default function NavBar() {
  return (
    <header className="border-b">
      <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-xl text-accent"><img src="/images/logo.png" className=" w-30 h-30 rounded-none md:rounded-[200.25rem] overflow-hidden" /></Link>
        <nav className="flex gap-1">
          <NavLink to="/" className={linkCls} end>Accueil</NavLink>
          <NavLink to="/a-propos" className={linkCls}>À propos</NavLink>
          <NavLink to="/produits" className={linkCls}>Produits&Services</NavLink>
          <NavLink to="/galerie" className={linkCls}>Galerie</NavLink>
          <NavLink to="/commander-eau" className={linkCls}>Commander eau</NavLink>
          <NavLink to="/commander-jus" className={linkCls}>Commander jus</NavLink>
          <NavLink to="/contact" className={linkCls}>Contact</NavLink>
          <NavLink to="/qr" className={linkCls}>QR</NavLink>
        </nav>
      </div>
    </header>
  );
}

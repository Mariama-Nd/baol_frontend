import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="text-center space-y-3">
      <h1 className="text-2xl font-bold">404</h1>
      <p>Page introuvable.</p>
      <Link to="/" className="text-accent underline">Revenir à l’accueil</Link>
    </div>
  );
}

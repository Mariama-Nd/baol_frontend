import { Link } from "react-router-dom";

export default function Thanks() {
  return (
    <section className="max-w-xl mx-auto text-center space-y-4">
      <h1 className="text-2xl font-bold text-accent">Merci !</h1>
      <p className="text-gray-700">Votre commande a bien été transmise. Nous vous recontactons très vite.</p>
      <div className="flex gap-3 justify-center">
        <Link to="/" className="px-4 py-2 rounded-xl2 bg-primary text-white">Retour à l’accueil</Link>
        <Link to="/commander-eau" className="px-4 py-2 rounded-xl2 border border-accent text-accent">Nouvelle commande</Link>
      </div>
    </section>
  );
}

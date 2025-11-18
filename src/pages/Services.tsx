import ServiceCard from "../components/ServiceCard";
import { services } from "../data/catalog";

export default function Services() {
  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-accent">Nos services</h1>
        <p className="text-gray-700">Distribution, logistique et accompagnement.</p>
      </header>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(s => <ServiceCard key={s.id} name={s.name} desc={s.desc} />)}
      </div>
    </section>
  );
}
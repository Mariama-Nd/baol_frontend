import { Link } from "react-router-dom";

export default function ProductCard({ name, desc, img }: { name:string; desc:string; img:string }) {
  return (
    <div className="border rounded-xl2 overflow-hidden bg-white shadow-sm hover:shadow transition">
      <img src={img} alt={name} className="w-full h-40 object-cover" />
      <div className="p-4 space-y-2">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-gray-600">{desc}</p>
        <div className="pt-2">
          <Link to="/commander-eau" className="text-accent underline text-sm">Commander</Link>
        </div>
      </div>
    </div>
  );
}

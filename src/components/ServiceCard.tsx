export default function ServiceCard({ name, desc }: { name:string; desc:string }) {
    return (
      <div className="border rounded-xl2 p-4 bg-white">
        <h3 className="font-semibold">{name}</h3>
        <p className="text-sm text-gray-600 mt-1">{desc}</p>
      </div>
    );
  }
  
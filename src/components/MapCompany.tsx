import { useEffect, useRef } from "react";
import L, { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";

// URLs des icônes (fonctionnent bien avec Vite)
const iconUrl = new URL("leaflet/dist/images/marker-icon.png", import.meta.url).toString();
const iconRetinaUrl = new URL("leaflet/dist/images/marker-icon-2x.png", import.meta.url).toString();
const shadowUrl = new URL("leaflet/dist/images/marker-shadow.png", import.meta.url).toString();

const defaultIcon = L.icon({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const COMPANY_POS: [number, number] = [14.695573, -16.462971];

export default function MapCompany() {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<LeafletMap | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const map = L.map(mapRef.current).setView(COMPANY_POS, 14);
    mapInstance.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);

    L.marker(COMPANY_POS, { icon: defaultIcon })
      .addTo(map)
      .bindPopup("Baol AgroBusiness & Service");

    return () => {
      map.remove();
      mapInstance.current = null;
    };
  }, []);

  return <div className="h-72 w-full rounded-xl2 overflow-hidden border" ref={mapRef} />;
}

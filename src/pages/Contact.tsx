import { useEffect, useRef, useState, type FormEvent } from "react";
import { Phone, Mail, MapPin, Clock, Send, Facebook, Instagram } from "lucide-react";
import * as L from "leaflet";
import "leaflet/dist/leaflet.css";

/** Position de l'entreprise (exemple) */
const COMPANY_POS: [number, number] = [14.695573, -16.462971];

/** Icône WhatsApp (fallback maison pour éviter les erreurs de version) */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0 11.99 11.99 0 0 0 2 12c0 2.1.55 3.95 1.66 5.62L2 24l6.57-1.7A11.5 11.5 0 0 0 12.06 24 12 12 0 0 0 24 12c0-3.2-1.24-6.22-3.48-8.52ZM12.06 22a9.5 9.5 0 0 1-4.85-1.33l-.35-.2-3.89 1.01 1.04-3.78-.23-.36A9.46 9.46 0 0 1 3.5 12a9.56 9.56 0 0 1 9.56-9.5C17.88 2.5 21.5 6.12 21.5 12s-3.62 10-9.44 10Zm5.14-7.28c-.28-.14-1.68-.83-1.93-.93-.26-.1-.45-.14-.65.14-.19.28-.74.93-.91 1.12-.17.19-.34.21-.62.07-.28-.14-1.16-.43-2.2-1.37-.81-.72-1.35-1.61-1.51-1.89-.16-.28-.02-.43.12-.57.12-.12.28-.31.42-.47.14-.16.19-.27.28-.47.09-.19.05-.36-.02-.5-.07-.14-.65-1.57-.9-2.15-.24-.58-.49-.5-.65-.5h-.56c-.19 0-.5.07-.76.36-.26.28-1 1-1 2.45s1.02 2.84 1.16 3.03c.14.19 2 3.13 4.85 4.27.68.29 1.2.46 1.61.59.68.22 1.3.19 1.79.12.55-.08 1.68-.69 1.92-1.36.24-.67.24-1.24.17-1.36-.07-.12-.26-.19-.54-.33Z"
      />
    </svg>
  );
}

/** Icône TikTok (fallback simple) */
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M16 2v2.5a4.5 4.5 0 0 0 4.5 4.5H22v2h-.5A6.5 6.5 0 0 1 16 6.5V14a6 6 0 1 1-6-6c.34 0 .67.03 1 .08V10A4 4 0 1 0 14 14V2h2Z"
      />
    </svg>
  );
}

export default function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    // TODO: remplace par ton appel API (axios/fetch)
    setTimeout(() => {
      alert("Message envoyé ! Nous revenons vers vous rapidement.");
      setSending(false);
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  const socials = [
    { href: "https://facebook.com/", label: "Facebook", Icon: Facebook },
    { href: "https://instagram.com/", label: "Instagram", Icon: Instagram },
    { href: "https://www.tiktok.com/", label: "TikTok", Icon: TikTokIcon },
    { href: "https://wa.me/221776209714", label: "WhatsApp", Icon: WhatsAppIcon },
  ];

  const whatsappNumber = "221776209714"; // BAOL

  return (
    <section id="contact" className="relative">
      {/* ======== CARTE FULL-BLEED EN-HAUT ======== */}
      <FullBleedMap center={COMPANY_POS} zoom={13} />

      {/* ======== CONTENU ======== */}
      <div className="max-w-[min(100vw-2rem,1600px)] mx-auto px-3 md:px-6 py-10 md:py-14">
        <header className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-extrabold">Contactez-nous</h1>
          <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
            Une question ? Une commande urgente ? Notre équipe est à votre disposition pour vous accompagner.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6 md:gap-8 items-start">
          {/* -------- Formulaire -------- */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-7">
            <h2 className="text-2xl font-extrabold">Envoyez-nous un message</h2>
            <p className="text-gray-500 mt-1">Remplissez le formulaire ci-dessous et nous vous répondrons rapidement</p>

            <form onSubmit={onSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Nom complet *</label>
                <input className="w-full rounded-xl border px-3 py-2" required placeholder="Votre nom" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input type="email" className="w-full rounded-xl border px-3 py-2" required placeholder="votre@email.com" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Téléphone</label>
                <input className="w-full rounded-xl border px-3 py-2" placeholder="+221 XX XXX XX XX" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Sujet</label>
                <input className="w-full rounded-xl border px-3 py-2" placeholder="Objet de votre message" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Message *</label>
                <textarea className="w-full rounded-xl border px-3 py-2 min-h-[160px]" required placeholder="Votre message..." />
              </div>

              {/* CTA : envoyer + WhatsApp call */}
              <div className="md:col-span-2 flex flex-col md:flex-row gap-3">
                <button
                  disabled={sending}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-[1.25rem]
                             bg-emerald-600 text-white px-5 py-3 font-medium hover:bg-emerald-700
                             disabled:opacity-60 transition"
                >
                  <Send className="size-4" />
                  {sending ? "Envoi..." : "Envoyer le message"}
                </button>

                {/* Ouvre WhatsApp (web ou app) vers le numéro BAOL */}
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Bonjour Baol AgroBusiness, j’ai une question.")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-[1.25rem]
                             border border-emerald-600 text-emerald-700 px-5 py-3 font-medium
                             hover:bg-emerald-50 transition"
                >
                  <WhatsAppIcon className="size-5" />
                  Appeler via WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* -------- Infos / Cartes -------- */}
          <aside className="space-y-5">
            <InfoCard Icon={Phone} title="Téléphone" lines={["+221 XX XXX XX XX", "+221 XX XXX XX XX"]} />
            <InfoCard Icon={Mail} title="Email" lines={["contact@baol-agro.sn", "commandes@baol-agro.sn"]} />
            <InfoCard Icon={MapPin} title="Adresse" lines={["Dakar, Sénégal", "Zone de livraison étendue"]} />
            <InfoCard Icon={Clock} title="Horaires" lines={["Lun – Sam : 08:00 – 20:00", "Dimanche : 10:00 – 18:00"]} />

            {/* Réseaux sociaux */}
            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-6">
              <h3 className="text-lg font-bold mb-3">Réseaux sociaux</h3>
              <div className="flex flex-wrap gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center size-10 rounded-full border
                               bg-white hover:bg-gray-50 transition"
                  >
                    <Icon className="size-5 text-gray-700" />
                    <span className="sr-only">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ------------ Carte Leaflet pure (sans react-leaflet) ------------ */
function FullBleedMap({ center, zoom = 13 }: { center: [number, number]; zoom?: number }) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView(center, zoom);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
    }).addTo(map);
    L.marker(center).addTo(map).bindPopup("Baol AgroBusiness & Service");
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [center, zoom]);

  return (
    <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]">
      <div ref={mapRef} className="h-[42vh] md:h-[48vh] w-full" />
    </div>
  );
}

/* ---------- petits composants ---------- */
function InfoCard({
  Icon,
  title,
  lines,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: string[];
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-5 md:p-6">
      <div className="flex items-start gap-4">
        <div className="grid place-items-center size-12 rounded-xl
                        bg-gradient-to-br from-[var(--color-primary,#0ea5a5)] to-sky-500">
          <Icon className="text-white size-6" />
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-bold">{title}</h3>
          <div className="mt-1 space-y-0.5 text-gray-600">
            {lines.map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

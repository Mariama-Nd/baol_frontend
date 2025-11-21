import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat({ phone }: { phone: string }) {
  const url = `https://wa.me/${phone.replace(/\D/g, "")}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="relative">
        {/* Halo qui clignote / pulse */}
        <span
          className="absolute inset-0 rounded-full bg-emerald-400/50 animate-ping"
          aria-hidden
        />

        {/* Bouton principal */}
        <span
          className="relative flex h-16 w-16 items-center justify-center rounded-full 
                     bg-emerald-500 text-white shadow-[0_0_25px_rgba(16,185,129,0.9)]
                     transition-transform hover:scale-110"
        >
          <MessageCircle className="w-8 h-8" />
        </span>
      </div>
    </a>
  );
}

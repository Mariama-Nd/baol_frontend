import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat({ phone }: { phone: string }) {
  const url = `https://wa.me/${phone.replace(/\D/g,"")}`;
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      className="fixed bottom-4 right-4 rounded-full shadow-lg p-3 bg-green-500 text-white hover:scale-105 transition"
    >
      <MessageCircle />
    </a>
  );
}

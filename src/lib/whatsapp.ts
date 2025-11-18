export function buildWhatsAppLink(message: string) {
    const phone = (import.meta.env.VITE_WHATSAPP_PHONE || "").replace(/\D/g, "");
    const text = encodeURIComponent(message);
    return `https://wa.me/${phone}?text=${text}`;
  }
  
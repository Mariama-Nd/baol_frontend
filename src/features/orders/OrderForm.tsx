import { useForm, type SubmitHandler, type Resolver } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { OrderKind, OrderMode } from "./types";
import { askGeolocation, toGoogleMapsLink } from "./geo";
import { useState } from "react";
import { createOrder, type OrderPayload } from "../../lib/api";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const schema = z.object({
  mode: z.enum(["self", "third"]),
  firstName: z.string().min(1, "Requis"),
  lastName: z.string().min(1, "Requis"),
  phone: z.string().min(7, "Téléphone invalide"),
  address: z.string().optional(),
  thirdAddress: z.string().optional(),
  liters10: z.coerce.number().min(0).default(0),
  liters20: z.coerce.number().min(0).default(0),
  sachets400: z.coerce.number().min(0).default(0),
  comments: z.string().optional(),
  rating: z.coerce.number().min(0).max(5).optional(),
  sendVia: z.enum(["whatsapp", "api", "both"]).default("both"),
});
type FormData = z.infer<typeof schema>;

export default function OrderForm({ kind }: { kind: OrderKind }) {
  const navigate = useNavigate();
  const [geoLink, setGeoLink] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const zodTypedResolver = zodResolver(schema) as unknown as Resolver<FormData>;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodTypedResolver,
    defaultValues: {
      mode: "self",
      sendVia: "both",
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      thirdAddress: "",
      liters10: 0,
      liters20: 0,
      sachets400: 0,
      comments: "",
      rating: undefined,
    },
  });

  const mode: OrderMode = watch("mode") as OrderMode;
  const liters10 = watch("liters10") || 0;
  const liters20 = watch("liters20") || 0;
  const sachets = watch("sachets400") || 0;
  const totalLiters = liters10 * 10 + liters20 * 20 + sachets * 0.4;

  function buildWhatsAppText(payload: OrderPayload) {
    const lines = [
      `*Nouvelle commande ${payload.kind === "water" ? "Eau" : "Jus"}*`,
      `Client: ${payload.customer.firstName} ${payload.customer.lastName}`,
      `Téléphone: ${payload.customer.phone}`,
      `Mode: ${payload.mode === "self" ? "Pour moi-même" : "Pour un tiers"}`,
      payload.address ? `Adresse: ${payload.address}` : "",
      payload.thirdAddress ? `Adresse (tiers): ${payload.thirdAddress}` : "",
      `Quantités: 10L=${payload.quantities.liters10} | 20L=${payload.quantities.liters20} | 0.4L sachets=${payload.quantities.sachets400}`,
      `Total estimé: ${payload.quantities.totalLiters.toFixed(1)} L`,
      payload.comments ? `Commentaire: ${payload.comments}` : "",
      typeof payload.rating === "number" ? `Note livreur: ${payload.rating}/5` : "",
      payload.geo ? `Localisation: ${payload.geo.gmaps}` : "",
      `Date: ${new Date(payload.createdAt).toLocaleString()}`,
    ].filter(Boolean);
    return lines.join("\n");
  }

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    setFeedback(null);

    if (totalLiters <= 0) {
      toast.warning("Ajoute au moins une quantité (10L, 20L ou sachets).");
      return;
    }

    let geo: OrderPayload["geo"] | undefined = undefined;
    try {
      const pos = await askGeolocation().catch(() => null);
      if (pos) {
        const { latitude: lat, longitude: lng } = pos.coords;
        const link = toGoogleMapsLink(lat, lng);
        setGeoLink(link);
        geo = { lat, lng, gmaps: link };
      }
    } catch {}

    if (mode === "self" && !data.address && !geo) {
      setFeedback("Astuce : ajoute une adresse ou active la géolocalisation pour une livraison plus précise.");
    }
    if (mode === "third" && !data.thirdAddress) {
      setFeedback("Adresse du tiers requise.");
      toast.error("Adresse du tiers requise.");
      return;
    }

    const payload: OrderPayload = {
      kind,
      customer: { firstName: data.firstName, lastName: data.lastName, phone: data.phone },
      mode,
      address: data.address,
      thirdAddress: data.thirdAddress,
      quantities: {
        liters10: data.liters10,
        liters20: data.liters20,
        sachets400: data.sachets400,
        totalLiters,
      },
      comments: data.comments,
      rating: data.rating,
      geo,
      createdAt: new Date().toISOString(),
    };

    const phoneRaw = (import.meta.env.VITE_WHATSAPP_PHONE || "776209714").replace(/\D/g, "");
    const text = encodeURIComponent(buildWhatsAppText(payload));
    const waUrl = `https://wa.me/${phoneRaw}?text=${text}`;

    try {
      if (data.sendVia === "whatsapp" || data.sendVia === "both") {
        if (!phoneRaw) {
          toast.error("Numéro WhatsApp non configuré (VITE_WHATSAPP_PHONE).");
          return;
        }
        window.open(waUrl, "_blank");
      }
      if (data.sendVia === "api" || data.sendVia === "both") {
        await createOrder(payload);
      }
      toast.success("Commande envoyée !");
      navigate("/merci");
    } catch (e) {
      console.error(e);
      toast.error("Échec d’envoi. Vérifie la connexion ou l’API.");
      setFeedback("Échec d’envoi. Vérifie la connexion ou l’API.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6">
      {/* Mode : switch pill */}
      <div className="inline-flex rounded-full border overflow-hidden">
        <label className="px-4 py-2 cursor-pointer select-none">
          <input type="radio" value="self" {...register("mode")} defaultChecked className="sr-only" />
          <span className={`font-medium ${mode === "self" ? "text-emerald-700" : "text-gray-600"}`}>Pour moi-même</span>
        </label>
        <div className="w-px bg-gray-200" />
        <label className="px-4 py-2 cursor-pointer select-none">
          <input type="radio" value="third" {...register("mode")} className="sr-only" />
          <span className={`font-medium ${mode === "third" ? "text-emerald-700" : "text-gray-600"}`}>Pour un tiers</span>
        </label>
      </div>

      {/* Infos client + adresses */}
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Prénom" error={errors.firstName?.message}>
          <input className="w-full rounded-xl border px-3 py-2" {...register("firstName")} />
        </Field>
        <Field label="Nom" error={errors.lastName?.message}>
          <input className="w-full rounded-xl border px-3 py-2" {...register("lastName")} />
        </Field>
        <Field label="Téléphone" error={errors.phone?.message}>
          <input className="w-full rounded-xl border px-3 py-2" {...register("phone")} />
        </Field>
        <Field label={mode === "third" ? "Adresse du tiers" : "Adresse"}>
          {mode === "third" ? (
            <input className="w-full rounded-xl border px-3 py-2" {...register("thirdAddress")} />
          ) : (
            <input className="w-full rounded-xl border px-3 py-2" {...register("address")} />
          )}
          {mode === "third" && <p className="text-xs text-gray-500 mt-1">Obligatoire pour un tiers.</p>}
        </Field>
      </div>

      {/* Quantités */}
      <div>
        <h3 className="text-lg font-bold mb-2">Quantités</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <Field label="Bidons 10 L">
            <input type="number" min={0} className="w-full rounded-xl border px-3 py-2" {...register("liters10", { valueAsNumber: true })} />
          </Field>
          <Field label="Bidons 20 L">
            <input type="number" min={0} className="w-full rounded-xl border px-3 py-2" {...register("liters20", { valueAsNumber: true })} />
          </Field>
          <Field label="Sachets 400 ml">
            <input type="number" min={0} className="w-full rounded-xl border px-3 py-2" {...register("sachets400", { valueAsNumber: true })} />
          </Field>
        </div>
        <p className="text-sm text-gray-700 mt-2">
          <strong>Total estimé :</strong> {totalLiters.toFixed(1)} L
        </p>
      </div>

      {/* Commentaires + note */}
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Commentaire / Instruction de livraison">
          <textarea className="w-full rounded-xl border px-3 py-2 min-h-[96px]" {...register("comments")} />
        </Field>
        <Field label="Note livreur (0–5)">
          <input type="number" min={0} max={5} step="0.5" className="w-full rounded-xl border px-3 py-2" {...register("rating", { valueAsNumber: true })} />
        </Field>
      </div>

      {/* Choix d’envoi */}
      <div>
        <h3 className="text-lg font-bold mb-2">Envoi</h3>
        <div className="grid md:grid-cols-3 gap-3">
          <label className="flex items-center gap-2 rounded-xl border px-3 py-2 cursor-pointer">
            <input type="radio" value="whatsapp" {...register("sendVia")} /> <span>WhatsApp</span>
          </label>
          <label className="flex items-center gap-2 rounded-xl border px-3 py-2 cursor-pointer">
            <input type="radio" value="api" {...register("sendVia")} /> <span>API</span>
          </label>
          <label className="flex items-center gap-2 rounded-xl border px-3 py-2 cursor-pointer">
            <input type="radio" value="both" {...register("sendVia")} defaultChecked /> <span>Les deux</span>
          </label>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[1.25rem] bg-emerald-600 text-white font-medium hover:bg-emerald-700 disabled:opacity-50 transition"
        >
          {isSubmitting ? "Envoi..." : "Valider la commande"}
        </button>
        {geoLink && (
          <a className="text-sm text-emerald-700 underline" href={geoLink} target="_blank" rel="noreferrer">
            Ouvrir ma localisation
          </a>
        )}
      </div>

      {feedback && <p className="text-sm text-gray-700">{feedback}</p>}
      <p className="text-xs text-gray-500">La géolocalisation est facultative. Si refusée, saisis une adresse précise.</p>
    </form>
  );
}

/* ------- petit helper pour les champs ------- */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      {children}
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}

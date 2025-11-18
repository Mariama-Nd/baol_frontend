import { useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string) {
  const link = document.createElement("a");
  link.download = filename;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export default function QR() {
  const host = typeof window !== "undefined" ? window.location.origin : "";
  const eauRef = useRef<HTMLCanvasElement | null>(null);
  const jusRef = useRef<HTMLCanvasElement | null>(null);

  return (
    <section className="space-y-8">
      <header className="text-center">
        <h1 className="text-2xl font-bold text-accent">QR Codes de commande</h1>
        <p className="text-gray-600">
          Imprimez et affichez ces QR dans les points de vente ou dans le véhicule de livraison.
        </p>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border rounded-xl2 p-4 text-center">
          <h2 className="font-semibold mb-2">Commander de l’eau</h2>
          <QRCodeCanvas value={`${host}/commander-eau`} size={220} includeMargin ref={eauRef} />
          <div className="mt-3">
            <button
              onClick={() => eauRef.current && downloadCanvasAsPng(eauRef.current, "qr-eau.png")}
              className="px-4 py-2 rounded-xl2 bg-accent text-white"
            >
              Télécharger PNG
            </button>
          </div>
        </div>

        <div className="border rounded-xl2 p-4 text-center">
          <h2 className="font-semibold mb-2">Commander du jus</h2>
          <QRCodeCanvas value={`${host}/commander-jus`} size={220} includeMargin ref={jusRef} />
          <div className="mt-3">
            <button
              onClick={() => jusRef.current && downloadCanvasAsPng(jusRef.current, "qr-jus.png")}
              className="px-4 py-2 rounded-xl2 bg-primary text-white"
            >
              Télécharger PNG
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
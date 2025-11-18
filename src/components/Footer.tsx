export default function Footer() {
    return (
      <footer className="border-t">
        <div className="mx-auto w-full max-w-[var(--app-max)] px-4 py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} BaolAgrobusiness & Services — Tous droits réservés.
        </div>
      </footer>
    );
  }
  
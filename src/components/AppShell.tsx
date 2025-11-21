import NavBar from "./NavBar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NavBar />
      <main className="flex-1 mx-auto w-full max-w-[var(--app-max)] px-4 py-6">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat phone="+221776209714" />
    </div>
  );
}

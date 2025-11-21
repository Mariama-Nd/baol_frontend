import NavBar from "./NavBar";
import Footer from "./Footer";
import WhatsAppFloat from "./WhatsAppFloat";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <NavBar />
      {/* on enlève le max-width ici */}
      <main className="flex-1 w-full">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat phone="+221776209714" />
    </div>
  );
}

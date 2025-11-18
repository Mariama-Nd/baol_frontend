import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppShell from "./components/AppShell";
import Home from "./pages/Home";
import About from "./pages/About";
import Activities from "./pages/Activities";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";
import OrderWater from "./pages/OrderWater";
import OrderJuice from "./pages/OrderJuice";
import NotFound from "./pages/NotFound";
import Thanks from "./pages/Thanks";
import QR from "./pages/QR";

export default function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/activites" element={<Activities />} />
          <Route path="/produits" element={<Products />} />
          <Route path="/services" element={<Services />} />
          <Route path="/galerie" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/commander-eau" element={<OrderWater />} />
          <Route path="/commander-jus" element={<OrderJuice />} />
          <Route path="/qr" element={<QR />} />
          <Route path="/merci" element={<Thanks />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

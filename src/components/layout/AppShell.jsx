import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import FloatingWhatsApp from "./FloatingWhatsApp";
import Footer from "./Footer";
import Header from "./Header";

function AppShell({ children }) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:44px_44px] opacity-[0.05]" />
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-brand-500/20 blur-[130px]" />
      <div className="pointer-events-none absolute right-[-8rem] top-1/3 h-72 w-72 rounded-full bg-cyan-400/10 blur-[160px]" />

      <Header />
      <main className="relative z-10 pb-20 pt-10">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default AppShell;

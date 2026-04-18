import { MessageCircleMore } from "lucide-react";
import { whatsappNumber } from "../../utils/storeConfig";

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-whatsapp text-white shadow-2xl shadow-emerald-500/20 transition duration-300 hover:scale-105"
      aria-label="Hablar por WhatsApp"
    >
      <MessageCircleMore className="h-6 w-6" />
    </a>
  );
}

export default FloatingWhatsApp;

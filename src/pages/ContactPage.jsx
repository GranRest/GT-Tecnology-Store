import { Clock3, MapPin, MessageCircleMore, ShieldEllipsis } from "lucide-react";
import { whatsappNumber } from "../utils/storeConfig";

function ContactPage() {
  return (
    <section className="shell-container">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
          Contacto
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
          Estamos listos para ayudarte a comprar sin complicaciones.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
          Si tienes dudas sobre disponibilidad, recomendaciones o tu pedido, te
          atendemos por WhatsApp con respuesta rápida.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div className="glass-panel rounded-[2rem] p-8">
          <h2 className="font-display text-3xl font-bold text-white">
            Habla con un asesor ahora
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Te ayudamos a confirmar disponibilidad, elegir mejor y completar tu
            pedido de forma simple y segura.
          </p>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex rounded-full bg-accent-whatsapp px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:brightness-110"
          >
            <MessageCircleMore className="mr-2 h-4 w-4" />
            Hablar por WhatsApp
          </a>
        </div>

        <div className="grid gap-5">
          {[
            {
              icon: Clock3,
              title: "Respuesta rápida",
              description: "Te respondemos rápido para que sigas con tu compra sin detenerte.",
            },
            {
              icon: ShieldEllipsis,
              title: "Compra segura por WhatsApp",
              description: "Te guiamos paso a paso para que compres con confianza y claridad.",
            },
            {
              icon: MapPin,
              title: "Asesoría personalizada",
              description: "Recibe ayuda según tu necesidad, presupuesto y tipo de uso.",
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6"
            >
              <item.icon className="h-5 w-5 text-brand-300" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactPage;

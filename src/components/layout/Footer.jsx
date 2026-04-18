import { LaptopMinimal, ShieldCheck, Truck } from "lucide-react";
import { NavLink } from "react-router-dom";

const footerHighlights = [
  {
    icon: Truck,
    title: "Respuesta rápida",
    description: "Te atendemos por WhatsApp para resolver dudas y avanzar sin demoras.",
  },
  {
    icon: ShieldCheck,
    title: "Asesoría personalizada",
    description: "Te ayudamos a elegir la opción correcta según tu necesidad y presupuesto.",
  },
  {
    icon: LaptopMinimal,
    title: "Compra sin complicaciones",
    description: "Explora, agrega al carrito y envía tu pedido en pocos pasos.",
  },
];

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-surface-950/80">
      <div className="shell-container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="glass-panel rounded-[2rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
              GT Tecnology Store
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold text-white">
              Tecnología confiable, compra simple y atención cercana.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Todo el sitio está pensado para que entiendas rápido, elijas con
              seguridad y cierres tu pedido por WhatsApp sin pasos innecesarios.
            </p>
          </div>

          <div className="grid gap-4">
            {footerHighlights.map((item) => (
              <div
                key={item.title}
                className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
              >
                <item.icon className="h-5 w-5 text-brand-300" />
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center">
          <p>(c) 2026 GT Tecnology Store. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <NavLink to="/" className="transition hover:text-white">
              Inicio
            </NavLink>
            <NavLink to="/products" className="transition hover:text-white">
              Productos
            </NavLink>
            <NavLink to="/contact" className="transition hover:text-white">
              Contacto
            </NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

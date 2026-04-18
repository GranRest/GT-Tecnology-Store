import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="shell-container">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white">
          La página que buscas no está disponible
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          Vuelve al inicio o entra al catálogo para seguir comprando sin perder
          tiempo.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to="/" className="button-secondary">
            Ir al inicio
          </Link>
          <Link to="/products" className="button-primary">
            Ver productos
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;

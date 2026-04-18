import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";
import EmptyState from "../components/EmptyState";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/currency";
import { buildCartWhatsAppLink } from "../utils/whatsapp";

function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalAmount,
    totalItems,
  } = useCart();

  if (items.length === 0) {
    return (
      <section className="shell-container">
        <EmptyState
          title="Tu carrito aún está vacío"
          description="Agrega los productos que te interesan y envía tu pedido por WhatsApp en segundos."
          action={
            <Link to="/products" className="button-primary">
              Ver productos
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section className="shell-container">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
            Carrito
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold text-white">
            Tu carrito ya está listo
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Revisa tu pedido, ajusta cantidades y finaliza la compra por
            WhatsApp sin complicaciones.
          </p>
        </div>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/10 hover:text-white"
        >
          Vaciar carrito
        </button>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>

        <aside className="glass-panel h-fit rounded-[2rem] p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
            Resumen de tu pedido
          </p>
          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Productos</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-300">
              <span>Cierre del pedido</span>
              <span>Por WhatsApp</span>
            </div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-base font-semibold text-white">Total</span>
              <span className="font-display text-3xl font-bold text-white">
                {formatCurrency(totalAmount)}
              </span>
            </div>
          </div>

          <a
            href={buildCartWhatsAppLink(items)}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-accent-whatsapp px-5 py-4 text-sm font-semibold text-white transition duration-300 hover:brightness-110"
          >
            Enviar pedido por WhatsApp
          </a>

          <p className="mt-4 text-xs leading-6 text-slate-400">
            Tu mensaje se genera automáticamente con productos, cantidades y
            total para responderte más rápido.
          </p>
        </aside>
      </div>
    </section>
  );
}

export default CartPage;

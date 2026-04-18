import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getCategoryInfo } from "../data/categories";
import { formatCurrency } from "../utils/currency";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const category = getCategoryInfo(product.category);

  return (
    <article className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white text-slate-900 shadow-card transition duration-300 hover:-translate-y-2 hover:shadow-glow">
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full bg-brand-700/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            {category.filterLabel}
          </span>
          <span className="text-lg font-extrabold text-brand-700">
            {formatCurrency(product.price)}
          </span>
        </div>

        <div>
          <Link
            to={`/products/${product.id}`}
            className="font-display text-xl font-semibold text-slate-900 transition group-hover:text-brand-700"
          >
            {product.name}
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
            {product.description}
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isAdded}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white transition-all duration-300 ${
            isAdded
              ? "bg-emerald-500 scale-[1.02] shadow-[0_0_20px_rgba(16,185,129,0.4)]"
              : "bg-slate-950 hover:bg-brand-700 active:scale-95"
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-4 w-4 animate-[bounce_1s_ease-in-out]" />
              <span>¡Agregado con éxito!</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              <span>Agregar al carrito</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;

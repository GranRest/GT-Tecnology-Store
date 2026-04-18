import { Minus, Plus, Trash2 } from "lucide-react";
import { getCategoryInfo } from "../data/categories";
import { formatCurrency } from "../utils/currency";

function CartItem({ item, onUpdateQuantity, onRemove }) {
  const category = getCategoryInfo(item.category);

  return (
    <div className="flex flex-col gap-4 rounded-[1.75rem] border border-white/10 bg-white p-4 text-slate-900 shadow-card sm:flex-row sm:items-center">
      <img
        src={item.image}
        alt={item.name}
        className="h-28 w-full rounded-2xl object-cover sm:w-28"
      />

      <div className="flex-1">
        <h3 className="font-display text-xl font-semibold">{item.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{category.filterLabel}</p>
        <p className="mt-3 text-lg font-bold text-brand-700">
          {formatCurrency(item.price)}
        </p>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            className="rounded-full p-1 text-slate-600 transition hover:bg-slate-200"
            aria-label="Disminuir cantidad"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-6 text-center text-sm font-semibold">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            className="rounded-full p-1 text-slate-600 transition hover:bg-slate-200"
            aria-label="Aumentar cantidad"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">
            {formatCurrency(item.quantity * item.price)}
          </span>
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="rounded-full bg-rose-50 p-2 text-rose-500 transition hover:bg-rose-100"
            aria-label="Eliminar producto"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;

import { formatCurrency } from "../utils/currency";

function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
  maxPrice,
  onMaxPriceChange,
}) {
  return (
    <aside className="glass-panel h-fit rounded-[2rem] p-5">
      <div className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
            Filtra en segundos
          </p>
          <div className="mt-4 flex flex-wrap gap-3 lg:flex-col">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onCategoryChange(category.id)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  selectedCategory === category.id
                    ? "bg-brand-500 text-white"
                    : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {category.filterLabel}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-300">
              Tu presupuesto maximo
            </p>
            <span className="text-sm font-semibold text-white">
              {formatCurrency(maxPrice)}
            </span>
          </div>
          <input
            type="range"
            min="100000"
            max="6000000"
            step="100000"
            value={maxPrice}
            onChange={(event) => onMaxPriceChange(Number(event.target.value))}
            className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-brand-500"
          />
        </div>
      </div>
    </aside>
  );
}

export default CategoryFilter;

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function CategoryShowcase({ categories, products, loading }) {
  const showcaseItems = categories
    .filter((category) => category.id !== "all")
    .map((category) => {
      const categoryProducts = products.filter(
        (product) => product.category === category.id,
      );

      return {
        ...category,
        productCount: categoryProducts.length,
        previewImage: categoryProducts[0]?.image ?? category.image,
      };
    });

  return (
    <section className="shell-container mt-20">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
            Compra por categoria
          </p>
          <h2 className="section-title mt-3">
            Explora categorias conectadas directamente a tu tienda
          </h2>
          <p className="section-copy mt-4">
            Tus categorias se cargan desde Firestore y aparecen automaticamente
            en el home y en los filtros del catalogo.
          </p>
        </div>
        <Link to="/products" className="button-secondary">
          Ver todo el catalogo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {showcaseItems.map((category) => (
          <Link
            key={category.id}
            to={`/products?category=${category.id}`}
            className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 transition duration-300 hover:-translate-y-1 hover:border-brand-300/40 hover:bg-white/10"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={category.previewImage}
                alt={category.filterLabel}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
              <div className="absolute left-5 top-5 inline-flex rounded-2xl bg-slate-950/75 p-3 text-brand-300 backdrop-blur">
                <category.icon className="h-5 w-5" />
              </div>
            </div>

            <div className="space-y-3 p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {category.filterLabel}
                </h3>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300">
                  {loading ? "..." : `${category.productCount} prod.`}
                </span>
              </div>

              <p className="text-sm leading-7 text-slate-300">
                {category.description}
              </p>

              <span className="inline-flex items-center text-sm font-semibold text-brand-300">
                Explorar categoria
                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CategoryShowcase;

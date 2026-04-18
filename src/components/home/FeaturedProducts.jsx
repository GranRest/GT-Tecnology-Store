import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../ProductCard";
import EmptyState from "../EmptyState";
import Loader from "../Loader";

function FeaturedProducts({ products, loading, error }) {
  return (
    <section className="shell-container mt-20">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
            Favoritos del momento
          </p>
          <h2 className="section-title mt-3">
            Productos que se venden rápido por su valor y utilidad
          </h2>
          <p className="section-copy mt-4">
            Una selección pensada para quienes quieren decidir con claridad y
            comprar sin perder tiempo.
          </p>
        </div>
        <Link to="/products" className="button-secondary">
          Ver productos
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      <div className="mt-10">
        {loading ? <Loader label="Cargando productos recomendados..." /> : null}

        {!loading && error ? (
          <EmptyState
            title="No pudimos mostrar los recomendados"
            description={error}
          />
        ) : null}

        {!loading && !error ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default FeaturedProducts;

import { SlidersHorizontal } from "lucide-react";
import { useDeferredValue, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import CategoryFilter from "../components/CategoryFilter";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import { normalizeCategoryId } from "../data/categories";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";

const PRODUCTS_PER_PAGE = 8;

function ProductsPage() {
  const { products, loading, error } = useProducts();
  const {
    categories,
    loading: categoriesLoading,
    error: _categoriesError,
  } = useCategories(products);
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get("q") ?? "");
  const [selectedCategory, setSelectedCategory] = useState(
    normalizeCategoryId(searchParams.get("category") ?? "all"),
  );
  const [maxPrice, setMaxPrice] = useState(6000000);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const pageError = error;

  useEffect(() => {
    setSearchTerm(searchParams.get("q") ?? "");
    setSelectedCategory(normalizeCategoryId(searchParams.get("category") ?? "all"));
  }, [searchParams]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesPrice = product.price <= maxPrice;
    const searchableText =
      `${product.name} ${product.description} ${product.category}`.toLowerCase();
    const matchesSearch = searchableText.includes(
      deferredSearchTerm.trim().toLowerCase(),
    );

    return matchesCategory && matchesPrice && matchesSearch;
  }).sort((a, b) => a.price - b.price);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  );
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [deferredSearchTerm, selectedCategory, maxPrice]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  function handleSearch(query) {
    const nextParams = new URLSearchParams(searchParams);

    if (query) {
      nextParams.set("q", query);
    } else {
      nextParams.delete("q");
    }

    setSearchTerm(query);
    setSearchParams(nextParams);
  }

  function handleCategoryChange(categoryId) {
    const nextParams = new URLSearchParams(searchParams);

    if (categoryId === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", categoryId);
    }

    setSelectedCategory(categoryId);
    setSearchParams(nextParams);
  }

  return (
    <section className="shell-container">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
          Catálogo
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">
          Encuentra tecnología lista para comprar hoy.
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
          Busca, filtra y compara en segundos. Todo está pensado para ayudarte a
          decidir rápido y pasar a WhatsApp sin complicaciones.
        </p>
      </div>

      <div className="mt-10">
        <SearchBar
          initialValue={searchTerm}
          onSearch={handleSearch}
          autoSearch
        />
      </div>

      <div className="mt-6 flex justify-end lg:hidden">
        <button
          type="button"
          onClick={() => setShowFilters((value) => !value)}
          className="button-secondary"
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filtros
        </button>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
          />
        </div>

        <div>
          <div className="mb-5 flex items-center justify-between gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 px-5 py-4">
            <p className="text-sm text-slate-300">
              {loading
                ? "Preparando opciones para ti..."
                : `${filteredProducts.length} opciones encontradas - Página ${currentPage} de ${totalPages}`}
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
              Compra rápida
            </p>
          </div>

          {loading || categoriesLoading ? <Loader /> : null}

          {!loading && !categoriesLoading && pageError ? (
            <EmptyState
              title="No pudimos cargar el catálogo"
              description={pageError}
            />
          ) : null}

          {!loading &&
          !categoriesLoading &&
          !pageError &&
          filteredProducts.length === 0 ? (
            <EmptyState
              title="No encontramos una opción con esos filtros"
              description="Prueba otra búsqueda o ajusta el presupuesto. Seguro tenemos una mejor opción para ti."
            />
          ) : null}

          {!loading &&
          !categoriesLoading &&
          !pageError &&
          filteredProducts.length > 0 ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="mt-10 flex flex-col items-center gap-4">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                      disabled={currentPage === 1}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Anterior
                    </button>

                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                      (pageNumber) => (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => setCurrentPage(pageNumber)}
                          className={`h-11 min-w-11 rounded-full px-4 text-sm font-semibold transition ${
                            currentPage === pageNumber
                              ? "bg-brand-500 text-white shadow-glow"
                              : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          {pageNumber}
                        </button>
                      ),
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((page) => Math.min(totalPages, page + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Siguiente
                    </button>
                  </div>

                  <p className="text-sm text-slate-400">
                    Viendo {paginatedProducts.length} productos en esta página.
                  </p>
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;

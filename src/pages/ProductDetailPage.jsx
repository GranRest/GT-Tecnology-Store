import { ArrowLeft, MessageCircleMore, ShoppingCart, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useProduct } from "../hooks/useProduct";
import { useProducts } from "../hooks/useProducts";
import { formatCurrency } from "../utils/currency";
import { buildSingleProductWhatsAppLink } from "../utils/whatsapp";
import { getCategoryInfo } from "../data/categories";

function ProductDetailPage() {
  const { productId } = useParams();
  const { product, loading, error } = useProduct(productId);
  const { products } = useProducts();
  const { addToCart } = useCart();
  const [activeImage, setActiveImage] = useState("");
  const [isZoomActive, setIsZoomActive] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [isAdded, setIsAdded] = useState(false);
  const galleryImages = (product?.images?.length ? product.images : [product?.image])
    .filter(Boolean)
    .slice(0, 4);
  const category = product ? getCategoryInfo(product.category) : null;

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  useEffect(() => {
    setActiveImage(galleryImages[0] ?? product?.image ?? "");
  }, [product?.id, product?.image]);

  useEffect(() => {
    setIsZoomActive(false);
    setZoomPosition({ x: 50, y: 50 });
  }, [activeImage]);

  function handleImageZoom(event) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    setZoomPosition({
      x: Math.min(100, Math.max(0, x)),
      y: Math.min(100, Math.max(0, y)),
    });
  }

  if (loading) {
    return (
      <section className="shell-container">
        <Loader label="Cargando información del producto..." />
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="shell-container">
        <EmptyState
          title="Este producto no está disponible en este momento"
          description="Puede haber cambiado o salido del catálogo. Te invitamos a revisar otras opciones disponibles."
          action={
            <Link to="/products" className="button-primary">
              Ver productos
            </Link>
          }
        />
      </section>
    );
  }

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id,
    )
    .slice(0, 3);

  return (
    <section className="shell-container">
      <Link
        to="/products"
        className="mb-8 inline-flex items-center text-sm font-semibold text-slate-300 transition hover:text-white"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Volver al catálogo
      </Link>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="grid gap-4 lg:grid-cols-[96px_1fr] lg:items-start">
          <div className="order-2 flex gap-3 overflow-x-auto pb-2 lg:order-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {galleryImages.map((image, index) => {
              const isActive = activeImage === image;

              return (
                <button
                  key={`${product.id}-${index}`}
                  type="button"
                  onMouseEnter={() => setActiveImage(image)}
                  onFocus={() => setActiveImage(image)}
                  onClick={() => setActiveImage(image)}
                  className={`group shrink-0 overflow-hidden rounded-[1.35rem] border p-1 transition duration-300 ${
                    isActive
                      ? "border-brand-300 bg-brand-500/10 shadow-glow"
                      : "border-white/10 bg-white/5 hover:border-brand-300/40 hover:bg-white/10"
                  }`}
                  aria-label={`Ver imagen ${index + 1} de ${product.name}`}
                >
                  <img
                    src={image}
                    alt={`${product.name} vista ${index + 1}`}
                    className="h-20 w-20 rounded-[1rem] object-cover transition duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>

          <div
            className="order-1 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-4 shadow-glow lg:order-2"
            onMouseEnter={() => setIsZoomActive(true)}
            onMouseMove={handleImageZoom}
            onMouseLeave={() => setIsZoomActive(false)}
          >
            <div className="relative overflow-hidden rounded-[2rem]">
              <div
                className={`pointer-events-none absolute inset-0 z-10 hidden lg:block ${
                  isZoomActive ? "opacity-100" : "opacity-0"
                } transition duration-200`}
              >
                <div
                  className="absolute h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[1.5rem] border border-white/40 bg-white/10 backdrop-blur-[2px]"
                  style={{
                    left: `${zoomPosition.x}%`,
                    top: `${zoomPosition.y}%`,
                    boxShadow: "0 0 0 999px rgba(7, 17, 31, 0.12)",
                  }}
                />
              </div>

              <img
                src={activeImage || product.image}
                alt={product.name}
                className="h-full min-h-[420px] w-full rounded-[2rem] object-cover transition duration-300"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="glass-panel relative overflow-hidden rounded-[2.5rem] p-8">
            <div
              className={`pointer-events-none absolute inset-0 z-20 hidden lg:block ${
                isZoomActive ? "opacity-100" : "opacity-0"
              } transition duration-200`}
            >
              <div className="absolute inset-0 bg-surface-950/92 backdrop-blur-sm" />
              <div className="absolute inset-0 p-5">
                <div className="relative h-full max-h-[560px] overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-glow">
                  {activeImage ? (
                    <div
                      className="h-full w-full"
                      style={{
                        backgroundImage: `url(${activeImage})`,
                        backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                        backgroundRepeat: "no-repeat",
                        backgroundSize: "240%",
                        imageRendering: "auto",
                      }}
                    />
                  ) : null}
                </div>
              </div>
            </div>

            <span className="inline-flex rounded-full bg-brand-500/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
              {category?.filterLabel}
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold text-white">
              {product.name}
            </h1>
            <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
              {product.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-display text-4xl font-bold text-white">
                {formatCurrency(product.price)}
              </span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300">
                {product.stock
                  ? `${product.stock} disponibles`
                  : "Disponible bajo pedido"}
              </span>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`button-primary transition-all duration-300 ${
                  isAdded
                    ? "!bg-emerald-500 scale-[1.02] shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                    : ""
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="mr-2 h-4 w-4 animate-[bounce_1s_ease-in-out]" />
                    ¡Agregado con éxito!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Agregar al carrito
                  </>
                )}
              </button>

              <a
                href={buildSingleProductWhatsAppLink(product)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-accent-whatsapp px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:brightness-110"
              >
                <MessageCircleMore className="mr-2 h-4 w-4" />
                Comprar por WhatsApp
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[
                ["Compra segura", "Finaliza tu pedido por WhatsApp con asesoría personalizada."],
                ["Respuesta rápida", "Envía tu pedido y te ayudamos a completarlo sin demoras."],
                ["Sin complicaciones", "Menos pasos, más claridad y una compra más fácil."],
              ].map(([title, copy]) => (
                <div
                  key={title}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4"
                >
                  <p className="text-sm font-semibold text-white">{title}</p>
                  <p className="mt-2 text-xs leading-6 text-slate-400">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <div className="mt-20">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">
                También puede interesarte
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white">
                Más opciones para decidir mejor y comprar con confianza
              </h2>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default ProductDetailPage;

import CategoryShowcase from "../components/home/CategoryShowcase";
import FeaturedProducts from "../components/home/FeaturedProducts";
import HeroSection from "../components/home/HeroSection";
import { useCategories } from "../hooks/useCategories";
import { useProducts } from "../hooks/useProducts";

function HomePage() {
  const { products, loading, error } = useProducts();
  const {
    categories,
    loading: categoriesLoading,
  } = useCategories(products);
  const featuredProducts = products.some((product) => product.featured)
    ? products.filter((product) => product.featured).slice(0, 8)
    : products.slice(0, 8);

  return (
    <>
      <HeroSection />
      <CategoryShowcase
        categories={categories}
        products={products}
        loading={loading || categoriesLoading}
      />
      <FeaturedProducts
        products={featuredProducts}
        loading={loading}
        error={error}
      />
    </>
  );
}

export default HomePage;

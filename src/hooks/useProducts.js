import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

export function useProducts(options = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const result = await getProducts(options);

        if (isMounted) {
          setProducts(result);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError?.message ||
              "No pudimos cargar los productos en este momento. Intentalo de nuevo en unos segundos.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [options.featuredOnly]);

  return { products, loading, error };
}

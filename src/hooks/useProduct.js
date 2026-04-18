import { useEffect, useState } from "react";
import { getProductById } from "../services/productService";

export function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        const result = await getProductById(productId);

        if (isMounted) {
          setProduct(result);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError?.message || "No encontramos este producto en este momento.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    if (productId) {
      loadProduct();
    }

    return () => {
      isMounted = false;
    };
  }, [productId]);

  return { product, loading, error };
}

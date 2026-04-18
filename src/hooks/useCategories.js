import { useEffect, useMemo, useState } from "react";
import { buildCategoryList } from "../data/categories";
import { getCategories } from "../services/categoryService";

export function useCategories(products = []) {
  const [remoteCategories, setRemoteCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      try {
        setLoading(true);
        setError("");
        const result = await getCategories();

        if (isMounted) {
          setRemoteCategories(result);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError?.message ||
              "No pudimos cargar las categorias en este momento.",
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const categories = useMemo(
    () =>
      buildCategoryList({
        categories: remoteCategories,
        products,
      }),
    [products, remoteCategories],
  );

  return { categories, loading, error };
}

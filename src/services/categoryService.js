import { collection, getDocs } from "firebase/firestore";
import { getCategoryInfo } from "../data/categories";
import { db } from "../firebase/config";

function mapCategoryError(error) {
  if (error?.code === "permission-denied") {
    return new Error(
      "Firestore esta bloqueando la lectura de categories. Actualiza tus reglas para permitir lectura publica del catalogo.",
    );
  }

  return new Error(
    "No pudimos cargar las categorias desde Firestore en este momento.",
  );
}

export async function getCategories() {
  if (!db) {
    return [];
  }

  try {
    const snapshot = await getDocs(collection(db, "categories"));

    return snapshot.docs.map((item) =>
      getCategoryInfo(item.data().slug ?? item.id, {
        name: item.data().name,
      }),
    );
  } catch (error) {
    console.error("Error loading Firestore categories", error);
    throw mapCategoryError(error);
  }
}

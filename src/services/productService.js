import { collection, doc, getDoc, getDocs } from "firebase/firestore";
import { normalizeCategoryId } from "../data/categories";
import { mockProducts } from "../data/mockProducts";
import { db } from "../firebase/config";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80";

function buildProductImages(data) {
  const legacyFields = [data.image1, data.image2, data.image3, data.image4];
  const arrayImages = Array.isArray(data.images) ? data.images : [];
  const singleImage = data.image ? [data.image] : [];

  return Array.from(
    new Set([...legacyFields, ...arrayImages, ...singleImage].filter(Boolean)),
  );
}

function normalizeCreatedAt(createdAt) {
  if (createdAt && typeof createdAt.toDate === "function") {
    return createdAt.toDate().toISOString();
  }

  return createdAt ?? null;
}

function normalizeProduct(id, data) {
  const images = buildProductImages(data);

  return {
    id,
    name: data.name ?? "Producto sin nombre",
    price: Number(data.price ?? 0),
    stock: Number(data.stock ?? 0),
    description: data.description ?? "Sin descripcion disponible.",
    category: normalizeCategoryId(data.category),
    image: images[0] ?? FALLBACK_IMAGE,
    images: images.length > 0 ? images : [FALLBACK_IMAGE],
    featured: Boolean(data.featured),
    createdAt: normalizeCreatedAt(data.createdAt),
  };
}

function normalizeLocalProduct(product) {
  return normalizeProduct(product.id, product);
}

function sortProducts(products) {
  return [...products].sort((left, right) => {
    const leftTime = left.createdAt ? new Date(left.createdAt).getTime() : 0;
    const rightTime = right.createdAt ? new Date(right.createdAt).getTime() : 0;

    return rightTime - leftTime;
  });
}

function getFeaturedProducts(products) {
  const featuredProducts = products.filter((product) => product.featured);

  return (featuredProducts.length > 0 ? featuredProducts : products).slice(0, 8);
}

function mapProductError(error, entityName) {
  if (error?.code === "permission-denied") {
    return new Error(
      `Firestore esta bloqueando la lectura de ${entityName}. Actualiza tus reglas para permitir lectura publica del catalogo.`,
    );
  }

  return new Error(
    `No pudimos cargar ${entityName} desde Firestore en este momento.`,
  );
}

export async function getProducts({ featuredOnly = false } = {}) {
  if (!db) {
    const localProducts = sortProducts(mockProducts.map(normalizeLocalProduct));

    return featuredOnly ? getFeaturedProducts(localProducts) : localProducts;
  }

  try {
    const snapshot = await getDocs(collection(db, "products"));
    const products = sortProducts(
      snapshot.docs.map((item) => normalizeProduct(item.id, item.data())),
    );

    return featuredOnly ? getFeaturedProducts(products) : products;
  } catch (error) {
    console.error("Error loading Firestore products", error);
    throw mapProductError(error, "los productos");
  }
}

export async function getProductById(productId) {
  if (!db) {
    const localProduct = mockProducts
      .map(normalizeLocalProduct)
      .find((product) => product.id === productId);

    if (!localProduct) {
      throw new Error("No encontramos este producto.");
    }

    return localProduct;
  }

  try {
    const snapshot = await getDoc(doc(db, "products", productId));

    if (!snapshot.exists()) {
      throw new Error("No encontramos este producto.");
    }

    return normalizeProduct(snapshot.id, snapshot.data());
  } catch (error) {
    console.error("Error loading product by id", error);

    if (error?.message === "No encontramos este producto.") {
      throw error;
    }

    throw mapProductError(error, "el producto");
  }
}

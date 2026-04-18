import {
  Boxes,
  Headphones,
  Laptop,
  MonitorSmartphone,
  Printer,
  Smartphone,
  Watch,
} from "lucide-react";

const DEFAULT_CATEGORY_ORDER = [
  "laptops",
  "smartphones",
  "impresoras",
  "accessories",
  "wearables",
];

const CATEGORY_ALIASES = {
  todo: "all",
  all: "all",
  laptop: "laptops",
  laptops: "laptops",
  notebook: "laptops",
  notebooks: "laptops",
  smartphone: "smartphones",
  smartphones: "smartphones",
  phone: "smartphones",
  phones: "smartphones",
  celular: "smartphones",
  celulares: "smartphones",
  accesorio: "accessories",
  accesorios: "accessories",
  accessory: "accessories",
  accessories: "accessories",
  wearable: "wearables",
  wearables: "wearables",
  smartwatch: "wearables",
  smartwatches: "wearables",
  reloj: "wearables",
  relojes: "wearables",
  impresora: "impresoras",
  impresoras: "impresoras",
  printer: "impresoras",
  printers: "impresoras",
};

const CATEGORY_CONTENT = {
  all: {
    id: "all",
    name: "Todo para equiparte mejor",
    filterLabel: "Todo",
    description:
      "Explora productos seleccionados para comprar rápido y con confianza.",
    icon: MonitorSmartphone,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
  },
  laptops: {
    id: "laptops",
    name: "Laptops para estudiar, trabajar y crear sin interrupciones",
    filterLabel: "Laptops",
    description:
      "Potencia, velocidad y comodidad para rendir mejor todos los días.",
    icon: Laptop,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=80",
  },
  smartphones: {
    id: "smartphones",
    name: "Celulares para mantenerte conectado con mejor cámara y batería",
    filterLabel: "Celulares",
    description:
      "Equipos fluidos, confiables y listos para acompañarte todo el día.",
    icon: Smartphone,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=80",
  },
  impresoras: {
    id: "impresoras",
    name: "Impresoras para oficina, negocio o casa con flujo constante",
    filterLabel: "Impresoras",
    description:
      "Imprime, escanea y trabaja con equipos pensados para avanzar sin pausas.",
    icon: Printer,
    image:
      "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=80",
  },
  accessories: {
    id: "accessories",
    name: "Accesorios que mejoran tu setup desde el primer uso",
    filterLabel: "Accesorios",
    description:
      "Complementos útiles para conectar, organizar y disfrutar más tu espacio.",
    icon: Headphones,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
  },
  wearables: {
    id: "wearables",
    name: "Wearables para salud, foco y notificaciones en movimiento",
    filterLabel: "Wearables",
    description:
      "Controla actividad, salud y alertas con más comodidad todos los días.",
    icon: Watch,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80",
  },
};

const HOME_SLIDE_CONFIG = [
  {
    id: "store",
    eyebrow: "Tecnología lista para comprar",
    title: "Encuentra tu tecnología ideal en segundos.",
    description:
      "Explora laptops, celulares, impresoras y accesorios seleccionados para decidir rápido y comprar con confianza.",
    cta: "Ver catálogo completo",
    to: "/products",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Setup tecnológico GT",
    surfaceClass:
      "from-slate-950 via-slate-900 to-brand-900/70",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.22),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(37,99,235,0.22),transparent_26%)]",
  },
  {
    id: "laptops",
    eyebrow: "Categoría destacada",
    title: "Laptops para avanzar rápido desde cualquier lugar.",
    description:
      "Opciones ligeras y potentes para trabajo, estudio y productividad diaria.",
    cta: "Explorar laptops",
    surfaceClass:
      "from-slate-950 via-slate-900 to-cyan-950/80",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.24),transparent_26%),radial-gradient(circle_at_85%_18%,rgba(14,116,144,0.26),transparent_24%)]",
  },
  {
    id: "smartphones",
    eyebrow: "Categoría destacada",
    title: "Celulares con pantalla fluida, batería firme y gran cámara.",
    description:
      "Encuentra equipos confiables para comunicarte, crear contenido y vender mejor.",
    cta: "Ver celulares",
    surfaceClass:
      "from-slate-950 via-brand-950/90 to-fuchsia-950/70",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(244,114,182,0.18),transparent_30%),radial-gradient(circle_at_88%_16%,rgba(251,146,60,0.18),transparent_26%)]",
  },
  {
    id: "impresoras",
    eyebrow: "Categoría destacada",
    title: "Impresoras listas para negocio, oficina y trabajo en casa.",
    description:
      "Modelos prácticos para imprimir, escanear y mantener tu flujo sin frenos.",
    cta: "Ver impresoras",
    surfaceClass:
      "from-slate-950 via-emerald-950/85 to-teal-950/75",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.18),transparent_26%),radial-gradient(circle_at_85%_18%,rgba(34,197,94,0.16),transparent_24%)]",
  },
  {
    id: "accessories",
    eyebrow: "Categoría destacada",
    title: "Accesorios que completan tu setup y lo hacen más cómodo.",
    description:
      "Audio, conectividad y extras útiles para una experiencia más redonda.",
    cta: "Ver accesorios",
    surfaceClass:
      "from-slate-950 via-amber-950/85 to-orange-950/70",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,0.18),transparent_28%),radial-gradient(circle_at_86%_16%,rgba(249,115,22,0.18),transparent_24%)]",
  },
  {
    id: "wearables",
    eyebrow: "Categoría destacada",
    title: "Wearables para medir tu ritmo y mantenerte al día.",
    description:
      "Relojes y dispositivos inteligentes para salud, foco y notificaciones.",
    cta: "Ver wearables",
    surfaceClass:
      "from-slate-950 via-violet-950/85 to-indigo-950/70",
    glowClass:
      "bg-[radial-gradient(circle_at_top_left,rgba(167,139,250,0.18),transparent_28%),radial-gradient(circle_at_84%_14%,rgba(59,130,246,0.16),transparent_24%)]",
  },
];

function slugifyCategory(value) {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function humanizeCategoryId(categoryId) {
  return categoryId
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function normalizeCategoryId(categoryId) {
  const slug = slugifyCategory(categoryId);

  if (!slug) {
    return "accessories";
  }

  return CATEGORY_ALIASES[slug] ?? slug;
}

export function getCategoryInfo(categoryId, overrides = {}) {
  const normalizedId = normalizeCategoryId(categoryId);
  const category = CATEGORY_CONTENT[normalizedId];

  const fallbackFilterLabel = humanizeCategoryId(normalizedId);
  const filterLabel =
    overrides.filterLabel?.trim() ||
    overrides.name?.trim() ||
    category?.filterLabel ||
    fallbackFilterLabel;
  const image =
    overrides.image?.trim() ||
    category?.image ||
    "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1200&q=80";
  const description =
    overrides.description?.trim() ||
    category?.description ||
    `Explora productos de ${filterLabel.toLowerCase()} y filtra tu catálogo sin depender de cambios en código.`;

  if (category) {
    return {
      ...category,
      ...overrides,
      id: normalizedId,
      slug: normalizedId,
      name: overrides.name?.trim() || category.name,
      filterLabel,
      description,
      image,
    };
  }

  return {
    id: normalizedId,
    slug: normalizedId,
    name:
      overrides.name?.trim() ||
      `${filterLabel} para ampliar tu catálogo sin depender de cambios en código`,
    filterLabel,
    description,
    icon: Boxes,
    image,
  };
}

function compareCategoryIds(leftId, rightId) {
  const leftOrder = DEFAULT_CATEGORY_ORDER.indexOf(leftId);
  const rightOrder = DEFAULT_CATEGORY_ORDER.indexOf(rightId);

  if (leftOrder !== -1 || rightOrder !== -1) {
    if (leftOrder === -1) {
      return 1;
    }

    if (rightOrder === -1) {
      return -1;
    }

    return leftOrder - rightOrder;
  }

  return leftId.localeCompare(rightId);
}

export function getCategoryListFromProducts(
  products,
  { includeAll = true, fallbackToDefaults = true } = {},
) {
  const normalizedCategoryIds = Array.from(
    new Set(
      (products ?? [])
        .map((product) => normalizeCategoryId(product.category))
        .filter(Boolean),
    ),
  ).sort(compareCategoryIds);

  const categoryIds =
    normalizedCategoryIds.length > 0 || !fallbackToDefaults
      ? normalizedCategoryIds
      : DEFAULT_CATEGORY_ORDER;

  const categoryList = categoryIds.map((categoryId) => getCategoryInfo(categoryId));

  return includeAll ? [getCategoryInfo("all"), ...categoryList] : categoryList;
}

export function buildCategoryList({
  categories = [],
  products = [],
  includeAll = true,
  fallbackToDefaults = true,
} = {}) {
  const categoryMap = new Map();

  for (const category of categories) {
    const normalizedId = normalizeCategoryId(
      category.slug ?? category.id ?? category.category,
    );

    if (!normalizedId || normalizedId === "all") {
      continue;
    }

    categoryMap.set(
      normalizedId,
      getCategoryInfo(normalizedId, {
        name: category.name,
        filterLabel: category.filterLabel,
        description: category.description,
        image: category.image,
      }),
    );
  }

  for (const product of products) {
    const normalizedId = normalizeCategoryId(product.category);

    if (
      !normalizedId ||
      normalizedId === "all" ||
      categoryMap.has(normalizedId)
    ) {
      continue;
    }

    categoryMap.set(normalizedId, getCategoryInfo(normalizedId));
  }

  if (categoryMap.size === 0 && fallbackToDefaults) {
    for (const categoryId of DEFAULT_CATEGORY_ORDER) {
      categoryMap.set(categoryId, getCategoryInfo(categoryId));
    }
  }

  const categoryList = Array.from(categoryMap.values()).sort((left, right) =>
    compareCategoryIds(left.id, right.id),
  );

  return includeAll ? [getCategoryInfo("all"), ...categoryList] : categoryList;
}

export function mergeCategoryIntoList(categories, categoryId) {
  const normalizedId = normalizeCategoryId(categoryId);

  if (
    !normalizedId ||
    normalizedId === "all" ||
    categories.some((category) => category.id === normalizedId)
  ) {
    return categories;
  }

  const nextCategories = [...categories];
  const insertionIndex = nextCategories.findIndex((category) => {
    if (category.id === "all") {
      return false;
    }

    return compareCategoryIds(normalizedId, category.id) < 0;
  });

  const targetIndex = insertionIndex === -1 ? nextCategories.length : insertionIndex;
  nextCategories.splice(targetIndex, 0, getCategoryInfo(normalizedId));

  return nextCategories;
}

export const homeHeroSlides = HOME_SLIDE_CONFIG.map((slide) => {
  if (slide.id === "store") {
    return slide;
  }

  const category = getCategoryInfo(slide.id);

  return {
    ...slide,
    categoryId: category.id,
    image: category.image,
    imageAlt: category.filterLabel,
    to: `/products?category=${category.id}`,
  };
});

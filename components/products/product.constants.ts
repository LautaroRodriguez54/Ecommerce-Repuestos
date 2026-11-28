export type ProductFiltersValue = {
  brands: string[];
  categories: string[];
};

export const initialProductFilters: ProductFiltersValue = {
  brands: [],
  categories: [],
};

export const priceFormat = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

export const PRODUCTS_PER_PAGE = 16;
export const MAX_PAGE_BUTTONS = 3;

export const DEFAULT_PRODUCT_IMAGE = "https://picsum.photos/200/300";
export const DEFAULT_COMPATIBLE_YEAR = 2008;

export const PRODUCT_ERROR_MESSAGES = {
  loadOptions: "No se pudieron cargar los modelos y las categorías.",
  create: "No se pudo crear el producto.",
};

export const PRODUCT_IMAGE_OPTIONS = [
  {
    label: "Amortiguador Chevrolet",
    value: "/productImage/Amortiguador-Chevrolet.webp",
  },
  { label: "Amortiguador Ford", value: "/productImage/Amortiguador-Ford.webp" },
  {
    label: "Amortiguador Honda",
    value: "/productImage/Amortiguador-Honda.webp",
  },
  {
    label: "Amortiguador Renault",
    value: "/productImage/Amortiguador-Renault.webp",
  },
  {
    label: "Amortiguador Toyota",
    value: "/productImage/Amortiguador-Toyota.webp",
  },
  { label: "Batería Moura", value: "/productImage/Bateria-Moura.webp" },
  { label: "Bieleta Chevrolet", value: "/productImage/Bieleta-Chevrolet.webp" },
  { label: "Bieleta Ford", value: "/productImage/Bieleta-Ford.webp" },
  { label: "Bieleta Toyota", value: "/productImage/Bieleta-Toyota.webp" },
  { label: "Bobina", value: "/productImage/Bobina.webp" },
  { label: "Bujía Ford", value: "/productImage/Bujia-Ford.webp" },
  { label: "Bujía Honda", value: "/productImage/Bujia-Honda.webp" },
  { label: "Bujía Toyota", value: "/productImage/Bujia-Toyota.webp" },
  { label: "Disco Chevrolet", value: "/productImage/Disco-Chevrolet.webp" },
  { label: "Disco Ford", value: "/productImage/Disco-Ford.webp" },
  { label: "Disco Toyota", value: "/productImage/Disco-Toyota.webp" },
  { label: "Horquilla Audi", value: "/productImage/Horquilla-Audi.webp" },
  { label: "Horquilla Ford", value: "/productImage/Horquilla-Ford.webp" },
  { label: "Horquilla Honda", value: "/productImage/Horquilla-Honda.webp" },
  { label: "Horquilla Renault", value: "/productImage/Horquilla-Renault.jpg" },
  { label: "Horquilla Toyota", value: "/productImage/Horquilla-Toyota.webp" },
  { label: "Kit Frenos", value: "/productImage/Kit-Frenos.webp" },
  {
    label: "Pastillas Chevrolet",
    value: "/productImage/Pastillas-Chevrolet.webp",
  },
  { label: "Pastillas Honda", value: "/productImage/Pastillas-Honda.webp" },
  { label: "Pastillas Toyota", value: "/productImage/Pastillas-Toyota.webp" },
  {
    label: "Soporte Amortiguador",
    value: "/productImage/Soporte-Amortiguador.webp",
  },
];

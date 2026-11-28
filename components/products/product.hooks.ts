"use client";
import { useEffect, useState, type SubmitEvent } from "react";
import { addItemCarrito } from "@/lib/api/carrito";
import {
  getProducto,
  getProductosCatalogo,
  createProducto,
  type CatalogProduct,
  type Producto,
} from "@/lib/api/productos";
import { getModelos } from "@/lib/api/modelos";
import { getCategorias } from "@/lib/api/categorias";
import {
  initialProductFilters,
  PRODUCT_ERROR_MESSAGES,
  PRODUCT_IMAGE_OPTIONS,
  type ProductFiltersValue,
} from "./product.constants";
import {
  filterProducts,
  getNewProductData,
  getProductFilterOptions,
  getRelatedProducts,
  getSelectOptions,
} from "./product.helpers";

type Option = {
  id: string;
  name: string;
};

export function useProductsCatalog() {
  const [products, setProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<ProductFiltersValue>(
    initialProductFilters,
  );

  async function refreshProducts() {
    try {
      setError("");
      const data = await getProductosCatalogo();
      setProducts(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Ocurrió un error al cargar el catálogo.",
      );
    }
  }

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await getProductosCatalogo();
        setProducts(data);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Ocurrió un error al cargar el catálogo.",
        );
      } finally {
        setLoading(false);
      }
    }

    void loadProducts();
  }, []);

  return {
    loading,
    error,
    search,
    setSearch,
    filters,
    setFilters,
    refreshProducts,
    filteredProducts: filterProducts(products, search, filters),
    ...getProductFilterOptions(products),
  };
}

export function useProductDetail(id: string) {
  const [product, setProduct] = useState<Producto | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartError, setCartError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError("");
      setCartError("");
      setProduct(null);
      setRelatedProducts([]);
      setQuantity(1);

      try {
        const data = await getProducto(id, controller.signal);

        if (!Number.isFinite(Number(data.price))) {
          throw new Error("La respuesta del producto no es válida.");
        }

        if (!controller.signal.aborted) setProduct(data);
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(
            error instanceof Error
              ? error.message
              : "Ocurrió un error al cargar el producto.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void loadProduct();
    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!product) return;

    const controller = new AbortController();
    const currentProduct = product;

    async function loadRelatedProducts() {
      try {
        const products = await getProductosCatalogo(controller.signal);

        if (!controller.signal.aborted) {
          setRelatedProducts(getRelatedProducts(products, currentProduct));
        }
      } catch {
        if (!controller.signal.aborted) setRelatedProducts([]);
      }
    }

    void loadRelatedProducts();
    return () => controller.abort();
  }, [product]);

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    if (product) {
      setQuantity((current) => Math.min(product.stock, current + 1));
    }
  }
  function handleProductUpdated(updated: Producto) {
    setProduct(updated);
    setQuantity((current) => Math.min(current, updated.stock));
  }

  async function addToCart() {
    if (!product || product.stock < 1) return;

    try {
      setCartError("");
      await addItemCarrito(product.id, quantity);
    } catch (error) {
      setCartError(
        error instanceof Error
          ? error.message
          : "No se pudo agregar el producto al carrito.",
      );
    }
  }

  return {
    product,
    relatedProducts,
    loading,
    error,
    cartError,
    quantity,
    decreaseQuantity,
    increaseQuantity,
    addToCart,
    handleProductUpdated,
  };
}

export function useProductForm(refreshProducts: () => Promise<void>) {
  const [models, setModels] = useState<Option[]>([]);
  const [categories, setCategories] = useState<Option[]>([]);
  const [modelId, setModelId] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [loadingCreate, setLoadingCreate] = useState(false);
  const [errorCreate, setErrorCreate] = useState("");
  const [showPopUp, setShowPopUp] = useState(false);
  const [image, setImage] = useState(PRODUCT_IMAGE_OPTIONS[0]?.value ?? "");

  useEffect(() => {
    async function loadOptions() {
      try {
        const [modelsData, categoriesData]: [Option[], Option[]] =
          await Promise.all([getModelos(), getCategorias()]);

        setModels(modelsData);
        setCategories(categoriesData);

        setModelId((current) => current || modelsData[0]?.id || "");
        setCategoryId((current) => current || categoriesData[0]?.id || "");
      } catch (error) {
        setErrorCreate(
          error instanceof Error
            ? error.message
            : PRODUCT_ERROR_MESSAGES.loadOptions,
        );
      }
    }

    void loadOptions();
  }, []);

  async function handleCreateProduct(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    try {
      setLoadingCreate(true);
      setErrorCreate("");

      await createProducto(
        getNewProductData(new FormData(form), modelId, categoryId, image),
      );
      await refreshProducts();

      form.reset();
      setModelId(models[0]?.id ?? "");
      setCategoryId(categories[0]?.id ?? "");
      setImage("");
      setShowPopUp(true);
    } catch (error) {
      setErrorCreate(
        error instanceof Error ? error.message : PRODUCT_ERROR_MESSAGES.create,
      );
    } finally {
      setLoadingCreate(false);
    }
  }

  return {
    modelId,
    setModelId,
    categoryId,
    setCategoryId,
    image,
    setImage,
    modelOptions: getSelectOptions(models),
    categoryOptions: getSelectOptions(categories),
    loadingCreate,
    errorCreate,
    setErrorCreate,
    showPopUp,
    setShowPopUp,
    handleCreateProduct,
  };
}

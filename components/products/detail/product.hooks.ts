"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { useRouter } from "next/navigation";
import type { Producto } from "@/lib/api/productos";
import { updateProducto, deleteProducto } from "@/lib/api/productos";
import { getModelos } from "@/lib/api/modelos";
import { getCategorias } from "@/lib/api/categorias";
import { useAuth } from "@/components/auth/AuthContext";
import { getProductDetailFields } from "../product.helpers";
import type { ProductFormValues } from "./ProductEditForm";
import { PRODUCT_IMAGE_OPTIONS } from "@/components/products/product.constants";
const placeholder = "/images/product-placeholder.webp";

type Option = {
  id: string;
  name: string;
};
function getProductImage(image: string | null | undefined) {
  if (!image) return "";

  const normalizedImage = image.startsWith("/") ? image : `/${image}`;

  return PRODUCT_IMAGE_OPTIONS.some(
    (option) => option.value === normalizedImage,
  )
    ? normalizedImage
    : "";
}
export function useProductDetail(
  product: Producto,
  onProductUpdated: (product: Producto) => void
) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const modalRef = useRef<HTMLDialogElement>(null);

  const canEdit = !loading && user?.role === "ADMIN";

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [form, setForm] = useState<ProductFormValues>({
    name: product.name,
    description: product.description || "",
    sku: product.sku,
    price: String(product.price),
    stock: String(product.stock),
    modelId: "",
    categoryId: "",
    image:
      getProductImage(product.image) || PRODUCT_IMAGE_OPTIONS[0]?.value || "",
  });

  const [ui, setUi] = useState({
    image: getProductImage(product.image) || placeholder,
    saving: false,
    deactivating: false,
    deactivated: false,
    message: "",
    success: false,
  });

  const [options, setOptions] = useState({
    models: [] as Option[],
    categories: [] as Option[],
  });

  const displayProduct = product;
  const detailFields = getProductDetailFields(displayProduct);

  // Sincronizar datos cuando cambia el producto
  useEffect(() => {
    setForm({
      name: product.name,
      description: product.description || "",
      sku: product.sku,
      price: String(product.price),
      stock: String(product.stock),
      modelId: "",
      categoryId: "",
      image:
        getProductImage(product.image) || PRODUCT_IMAGE_OPTIONS[0]?.value || "",
    });

    setUi((prev) => ({
      ...prev,
      image: getProductImage(product.image) || placeholder,
    }));

    modalRef.current?.close();
  }, [product]);

  // Cargar modelos y categorías
  useEffect(() => {
    async function loadOptions() {
      try {
        const [models, categories]: [Option[], Option[]] = await Promise.all([
          getModelos(),
          getCategorias(),
        ]);

        setOptions({ models, categories });

        setForm((prev) => ({
          ...prev,
          modelId: models.find((m) => m.name === product.model?.name)?.id ?? "",
          categoryId:
            categories.find((c) => c.name === product.category?.name)?.id ?? "",
        }));
      } catch (error) {
        setUi((prev) => ({
          ...prev,
          message:
            error instanceof Error
              ? error.message
              : "No se pudieron cargar los modelos y categorías.",
        }));
      }
    }

    loadOptions();
  }, [product.id, product.model?.name, product.category?.name]);

  // Actualizar producto
  async function handleUpdate(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (ui.saving) return;

    setUi((prev) => ({
      ...prev,
      saving: true,
      message: "",
    }));

    try {
      const updated = await updateProducto(product.id, {
  ...form,
  price: Number(form.price),
  stock: Number(form.stock),
});

onProductUpdated(updated);
      setForm({
        name: updated.name,
        description: updated.description || "",
        sku: updated.sku,
        price: String(updated.price),
        stock: String(updated.stock),
        modelId:
          options.models.find((m) => m.name === updated.model?.name)?.id ?? "",

        categoryId:
          options.categories.find((c) => c.name === updated.category?.name)
            ?.id ?? "",
        image: getProductImage(updated.image) || "",
      });

      // Actualizar la imagen mostrada
      setUi((prev) => ({
        ...prev,
        image: getProductImage(updated.image) || placeholder,
        success: true,
        message: "¡El producto se actualizó correctamente!",
      }));
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "No se pudo actualizar el producto.",
      }));
    } finally {
      setUi((prev) => ({
        ...prev,
        saving: false,
      }));
    }
  }

  // Desactivar producto
  async function handleDeactivate() {
    if (ui.deactivating || ui.saving) return;

    setUi((prev) => ({
      ...prev,
      deactivating: true,
      message: "",
    }));

    try {
      await deleteProducto(product.id);

      setUi((prev) => ({
        ...prev,
        success: true,
        deactivated: true,
        message: "El producto se desactivó correctamente.",
      }));

      setShowDeleteModal(false);
    } catch (error) {
      setUi((prev) => ({
        ...prev,
        success: false,
        message:
          error instanceof Error
            ? error.message
            : "No se pudo desactivar el producto.",
      }));
    } finally {
      setUi((prev) => ({ ...prev, deactivating: false }));
    }
  }

  // Imagen alternativa si falla la carga
  function imageError() {
    setUi((prev) => ({ ...prev, image: placeholder }));
  }

  // Cerrar notificación
  function closePopup() {
    setUi((prev) => ({ ...prev, message: "" }));

    if (ui.deactivated) {
      router.replace("/productos");
      router.refresh();
    } else if (ui.success) {
      router.replace(`/productos/${product.id}`);
    }
  }

  return {
    loading,
    canEdit,
    modalRef,
    showDeleteModal,
    setShowDeleteModal,
    form,
    setForm,
    ui,
    options,
    displayProduct,
    detailFields,
    handleUpdate,
    handleDeactivate,
    imageError,
    closePopup,
    router,
  };
}

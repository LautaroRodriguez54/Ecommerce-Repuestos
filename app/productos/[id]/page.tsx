"use client";

import { useParams, useSearchParams } from "next/navigation";
import ProductDetailView from "@/components/products/detail/ProductDetailView";
import RelatedProductList from "@/components/products/RelatedProductList";
import {
  ProductDetailError,
  ProductDetailLoading,
} from "@/components/products/ProductDetailState";
import { useProductDetail } from "@/components/products/product.hooks";
import styles from "@/styles/detalleProducto.module.css";

export default function Page() {
  const { id } = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const isEditing = searchParams.get("edit") === "true";
  const {
    product,
    relatedProducts,
    loading,
    error,
    cartError,
    quantity,
    decreaseQuantity,
    increaseQuantity,
    addToCart,
    handleProductUpdated
  } = useProductDetail(id);

  if (loading) return <ProductDetailLoading />;
  if (error || !product) {
    return <ProductDetailError message={error || "Producto no encontrado."} />;
  }

  return (
    <main className={styles.pagina}>
      <ProductDetailView
        product={product}
        onProductUpdated={handleProductUpdated}
        quantity={quantity}
        onDecreaseQuantity={decreaseQuantity}
        onIncreaseQuantity={increaseQuantity}
        onAddToCart={addToCart}
        cartError={cartError}
        isEditing={isEditing}
      />
      <RelatedProductList products={relatedProducts} />
    </main>
  );
}

"use client";

import Image from "next/image";
import type { Producto } from "@/lib/api/productos";
import { PopUp } from "@/components/ui/modal/PopUp";
import { priceFormat } from "../product.constants";
import styles from "@/styles/detalleProducto.module.css";
import { ProductEditForm } from "./ProductEditForm";
import { ProductDeleteModal } from "./ProductDeleteModal";
import { useProductDetail } from "./product.hooks";
import { useAuth } from "@/components/auth/AuthContext";

type ProductDetailViewProps = {
  product: Producto;
  onProductUpdated: (product: Producto) => void;
  quantity: number;
  onDecreaseQuantity: () => void;
  onIncreaseQuantity: () => void;
  onAddToCart: () => void;
  cartError: string;
  isEditing: boolean;
};

export default function ProductDetailView({
  product,
  onProductUpdated,
  quantity,
  onDecreaseQuantity,
  onIncreaseQuantity,
  onAddToCart,
  cartError,
  isEditing,
}: ProductDetailViewProps) {
  const {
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
  } = useProductDetail(product, onProductUpdated);
  const { user, loading: authLoading } = useAuth();
  return (
    <>
      <dialog
        ref={modalRef}
        className={styles.modal}
        aria-label={`Foto ampliada de ${displayProduct.name}`}
        onClick={(e) =>
          e.target === e.currentTarget && modalRef.current?.close()
        }
      >
        <div className={styles.contenidoZoom}>
          <button
            type="button"
            className={styles.cerrarZoom}
            onClick={() => modalRef.current?.close()}
            aria-label="Cerrar foto ampliada"
          >
            ×
          </button>

          <Image
            src={ui.image}
            alt={displayProduct.name}
            fill
            sizes="90vw"
            className={styles.fotoZoom}
            onError={imageError}
          />
        </div>
      </dialog>

      <article className={styles.detalle}>
        <div className={styles.miniaturas}>
          {displayProduct.image && (
            <Image
              src={ui.image}
              alt={displayProduct.name}
              width={90}
              height={90}
              className={styles.miniatura}
              onError={imageError}
            />
          )}
        </div>

        <button
          type="button"
          className={styles.imagenPrincipal}
          onClick={() => modalRef.current?.showModal()}
          disabled={!displayProduct.image}
          aria-label={`Ampliar foto de ${displayProduct.name}`}
          aria-haspopup="dialog"
        >
          <Image
            src={ui.image}
            alt={displayProduct.name}
            fill
            sizes="400px"
            className={styles.foto}
            onError={imageError}
          />
        </button>

        <div className={styles.informacion}>
          {loading ? (
            <p>Verificando permisos...</p>
          ) : isEditing && canEdit ? (
            <ProductEditForm
              form={form}
              setForm={setForm}
              models={options.models}
              categories={options.categories}
              saving={ui.saving}
              onSubmit={handleUpdate}
              onDelete={() => setShowDeleteModal(true)}
              onCancel={() => router.replace(`/productos/${product.id}`)}
            />
          ) : (
            <>
              <h1>{displayProduct.name}</h1>

              {displayProduct.description && (
                <p>{displayProduct.description}</p>
              )}

              <dl className={styles.datos}>
                {detailFields.map((field) => (
                  <div key={field.label}>
                    <dt>{field.label}:</dt>
                    <dd>{field.value}</dd>
                  </div>
                ))}
              </dl>

              {!authLoading && user && (
                <p className={styles.precio}>
                  {priceFormat.format(Number(displayProduct.price))}
                </p>
              )}

              <div className={styles.acciones}>
                <div className={styles.cantidad}>
                  <button
                    type="button"
                    aria-label="Disminuir cantidad"
                    disabled={quantity <= 1}
                    onClick={onDecreaseQuantity}
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    aria-label="Aumentar cantidad"
                    disabled={quantity >= displayProduct.stock}
                    onClick={onIncreaseQuantity}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className={styles.agregar}
                  onClick={onAddToCart}
                  disabled={displayProduct.stock < 1}
                >
                  {displayProduct.stock > 0
                    ? "Agregar al carrito"
                    : "Sin stock"}
                </button>
              </div>

              {cartError && <p role="alert">{cartError}</p>}
            </>
          )}
        </div>
      </article>

      {showDeleteModal && (
        <ProductDeleteModal
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeactivate}
          deactivating={ui.deactivating}
        />
      )}

      {ui.message && (
        <PopUp
          message={ui.message}
          onClose={closePopup}
          onAccept={closePopup}
        />
      )}
    </>
  );
}

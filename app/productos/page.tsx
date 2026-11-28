"use client";

import { useState } from "react";
import { SideBarLayout } from "@/components/ui/sideBarLayout/SideBarLayout";
import { Pagination } from "@/components/ui/pagination/Pagination";
import type { CatalogProduct } from "@/lib/api/productos";
import ProductFilters from "@/components/products/ProductFilters";
import ProductList from "@/components/products/ProductList";
import {
  useProductsCatalog,
  useProductForm,
} from "@/components/products/product.hooks";
import {
  MAX_PAGE_BUTTONS,
  PRODUCTS_PER_PAGE,
  PRODUCT_IMAGE_OPTIONS,
} from "@/components/products/product.constants";
import styles from "@/styles/productos.module.css";
import stylesForm from "@/components/home/home.module.css";
import { Button } from "@/components/ui/Button/Button";
import Plus from "@/components/icon/Plus";
import { Modal } from "@/components/ui/modal/Modal";
import { Form } from "@/components/ui/form/Form";
import { ComponentData } from "@/components/ui/form/ComponentData";
import { FormField } from "@/components/ui/form/FormField";
import { arrayProduct } from "@/components/pageData";
import { PopUp } from "@/components/ui/modal/PopUp";
import { SelectBox } from "@/components/ui/form/SelectBox";
import { useAuth } from "@/components/auth/AuthContext";

export default function Page() {
  const [showForm, setShowForm] = useState(false);
  const { user, loading: authLoading } = useAuth();

  const {
  loading,
  error,
  search,
  setSearch,
  filters,
  setFilters,
  filteredProducts,
  brands,
  categories,
  refreshProducts,
} = useProductsCatalog();

  const {
    modelId,
    setModelId,
    categoryId,
    setCategoryId,
    modelOptions,
    categoryOptions,
    loadingCreate,
    errorCreate,
    image,
    setImage,
    setErrorCreate,
    showPopUp,
    setShowPopUp,
    handleCreateProduct,
} = useProductForm(refreshProducts);

  const isAdmin = !authLoading && user?.role === "ADMIN";

  return (
    <SideBarLayout
      page="client"
      sidebarChildren={
        <ProductFilters
          filters={filters}
          brands={brands}
          categories={categories}
          onChange={setFilters}
        />
      }
    >
      <div>
        <div className={styles.menuCatalogo}>
          <input
            className={styles.buscador}
            type="search"
            placeholder="Buscar repuestos..."
            aria-label="Buscar repuestos"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {isAdmin && (
            <Button
              buttonText={<Plus />}
              rounded
              onClick={() => {
                setErrorCreate("");
                setShowForm(true);
              }}
            />
          )}
        </div>

        {loading ? (
          <p role="status">Cargando productos...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : filteredProducts.length === 0 ? (
          <p role="status">No se encontraron productos con esos filtros.</p>
        ) : (
          <Pagination<CatalogProduct>
            itemsPerPage={PRODUCTS_PER_PAGE}
            maxPageButtons={MAX_PAGE_BUTTONS}
            data={filteredProducts}
            totalRecords={filteredProducts.length}
            resetKey={`${search}-${JSON.stringify(filters)}`}
          >
            {(currentProducts) => <ProductList products={currentProducts} />}
          </Pagination>
        )}
      </div>

      {isAdmin && (
        <>
          {showForm && (
            <Modal onClose={() => setShowForm(false)}>
              <Form title="Agregar Producto">
                <form onSubmit={handleCreateProduct}>
                  <div className={stylesForm.formContainerWrap}>
                    <ComponentData
                      dataArea={stylesForm.personalData}
                      areaName="Datos principales"
                    >
                      {arrayProduct.slice(0, 3).map((item) => (
                        <FormField
                          key={item.name}
                          placeHolder={item.placeHolder}
                          name={item.name}
                          required
                        />
                      ))}
                    </ComponentData>

                    <ComponentData
                      dataArea={stylesForm.companyData}
                      areaName="Datos del producto"
                    >
                      <SelectBox
                        label="Imagen"
                        option={PRODUCT_IMAGE_OPTIONS}
                        value={image}
                        onChange={(event) => setImage(event.target.value)}
                      />
                      <SelectBox
                        label="Modelo"
                        option={modelOptions}
                        value={modelId}
                        onChange={(event) => setModelId(event.target.value)}
                      />

                      <SelectBox
                        label="Categoría"
                        option={categoryOptions}
                        value={categoryId}
                        onChange={(event) => setCategoryId(event.target.value)}
                      />
                    </ComponentData>
                    <ComponentData
                      dataArea={styles.message}
                      areaName={''}
                    >
                      <FormField placeHolder="Precio" name="price" required />
                      <FormField placeHolder="Stock" name="stock" required />
                    </ComponentData>

                    {errorCreate && <p role="alert">{errorCreate}</p>}

                    <div className={stylesForm.buttonZone}>
                      <Button
                        buttonText={loadingCreate ? "Guardando..." : "Guardar"}
                        variant="primary"
                        disabled={loadingCreate}
                      />
                    </div>
                  </div>
                </form>
              </Form>
            </Modal>
          )}

          {showPopUp && (
            <PopUp
              message="¡El producto se agregó correctamente!"
              onClose={() => setShowPopUp(false)}
            />
          )}
        </>
      )}
    </SideBarLayout>
  );
}

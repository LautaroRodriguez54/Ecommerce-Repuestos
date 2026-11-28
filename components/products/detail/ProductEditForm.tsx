"use client";

import type { Dispatch, SetStateAction, SubmitEvent } from "react";
import { FormField } from "@/components/ui/form/FormField";
import { SelectBox } from "@/components/ui/form/SelectBox";
import { Button } from "../../ui/Button/Button";
import Delete from "../../icon/Delete";
import styles from "@/styles/detalleProducto.module.css";
import { PRODUCT_IMAGE_OPTIONS } from "@/components/products/product.constants";
export type ProductFormValues = {
  name: string;
  description: string;
  sku: string;
  price: string;
  stock: string;
  modelId: string;
  categoryId: string;
  image: string;
};

type Option = {
  id: string;
  name: string;
};

type ProductEditFormProps = {
  form: ProductFormValues;
  setForm: Dispatch<SetStateAction<ProductFormValues>>;
  models: Option[];
  categories: Option[];
  saving: boolean;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void;
  onDelete: () => void;
  onCancel: () => void;
};

const fields = [
  { name: "name", label: "Nombre", required: true },
  { name: "description", label: "Descripción", element: "textarea" as const },
  { name: "sku", label: "SKU", required: true },
  { name: "price", label: "Precio", type: "number", required: true },
  { name: "stock", label: "Stock", type: "number", required: true },
];

export function ProductEditForm({
  form,
  setForm,
  models,
  categories,
  saving,
  onSubmit,
  onDelete,
  onCancel,
}: ProductEditFormProps) {
  const modelOptions = models.map(({ id, name }) => ({
    label: name,
    value: id,
  }));

  const categoryOptions = categories.map(({ id, name }) => ({
    label: name,
    value: id,
  }));

  return (
    <form onSubmit={onSubmit}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <h1>Editar producto</h1>

        <Button
          buttonText={<Delete />}
          onClick={(event) => {
            event.preventDefault();
            onDelete();
          }}
          rounded
        />
      </div>

      {fields.map((field) => (
        <FormField
          key={field.name}
          {...field}
          placeHolder={field.label}
          value={form[field.name as keyof ProductFormValues]}
          onChange={(e) =>
            setForm((prev) => ({
              ...prev,
              [e.target.name]: e.target.value,
            }))
          }
        />
      ))}
      <SelectBox
        label="Imagen"
        option={PRODUCT_IMAGE_OPTIONS}
        value={form.image}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, image: e.target.value }))
        }
      />

      <SelectBox
        label="Modelo"
        option={modelOptions}
        value={form.modelId}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, modelId: e.target.value }))
        }
      />

      <SelectBox
        label="Categoría"
        option={categoryOptions}
        value={form.categoryId}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, categoryId: e.target.value }))
        }
      />

      <div className={styles.acciones}>
        <Button
          buttonText="Cancelar"
          onClick={(event) => {
            event.preventDefault();
            onCancel();
          }}
          variant="outline"
          disabled={saving}
        />

        <Button
          buttonText={saving ? "Guardando..." : "Guardar cambios"}
          disabled={saving}
        />
      </div>
    </form>
  );
}

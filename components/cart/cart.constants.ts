import type { PaymentTerm } from "@/lib/api/ordenes";

export type { PaymentTerm };

export const priceFormat = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "ARS",
});

export const paymentTermOptions = [
  { value: "DAYS_7", label: "7 días" },
  { value: "DAYS_30", label: "30 días" },
  { value: "DAYS_45", label: "45 días" },
  { value: "DAYS_60", label: "60 días" },
] as const;

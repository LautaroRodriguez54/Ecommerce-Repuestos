"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { getProductosCatalogo, type CatalogProduct } from "@/lib/api/productos";
import styles from "@/styles/carrito.module.css";

export default function CartRelatedProducts({ cartProductIds }: { cartProductIds: string[] }) {
  const [products, setProducts] = useState<CatalogProduct[]>([]);

  useEffect(() => {
    let active = true;
    getProductosCatalogo()
      .then((result) => { if (active) setProducts(result); })
      .catch(() => { if (active) setProducts([]); });
    return () => { active = false; };
  }, []);

  const relatedProducts = products.filter((product) => !cartProductIds.includes(product.id)).slice(0, 4);
  if (relatedProducts.length === 0) return null;

  return (
    <section className={styles.relacionados}>
      <h2>Otros artículos</h2>

      <div className={styles.grillaRelacionados}>
        {relatedProducts.map((product) => (
          <Link
            href={`/productos/${product.id}`}
            className={styles.tarjetaRelacionada}
            key={product.id}
          >
            <Image
              src={product.image?.trim() || "/images/product-placeholder.webp"}
              alt={product.name}
              width={180}
              height={150}
              className={styles.fotoRelacionada}
            />
            <p>{product.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

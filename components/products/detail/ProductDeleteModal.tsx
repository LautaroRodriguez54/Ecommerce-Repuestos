import { Button } from "../../ui/Button/Button";
import { Modal } from "@/components/ui/modal/Modal";
import styles from "@/styles/detalleProducto.module.css";

type ProductDeleteModalProps = {
  onClose: () => void;
  onConfirm: () => void;
  deactivating: boolean;
};

export function ProductDeleteModal({
  onClose,
  onConfirm,
  deactivating,
}: ProductDeleteModalProps) {
  return (
    <Modal onClose={onClose}>
      <h2>¿Eliminar producto?</h2>

      <p>
        ¿Estás seguro de que querés eliminar este producto? Ya no estará
        disponible en el catálogo.
      </p>

      <div className={styles.acciones}>
        <Button
          buttonText="Cancelar"
          variant="outline"
          onClick={onClose}
          disabled={deactivating}
        />

        <Button
          buttonText={deactivating ? "Desactivando..." : "Aceptar"}
          onClick={onConfirm}
          disabled={deactivating}
        />
      </div>
    </Modal>
  );
}

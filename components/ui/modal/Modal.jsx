import style from "./modal.module.css";
import { Button } from "../Button/Button";
import XMark from "@/components/icon/XMark";
export const Modal = ({ onClose = () => {}, children }) => {
  return (
    <div className={style.modalBackground} onClick={onClose}>
      <div
        className={style.modalContent}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={style.closeButton}>
          <Button
            buttonText={<XMark />}
            variant={"outline"}
            rounded
            onClick={onClose}
          />
        </div>
        <div className={style.popUpContent}>{children}</div>
      </div>
    </div>
  );
};

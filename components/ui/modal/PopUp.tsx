"use client";

import style from "./modal.module.css";
import { Button } from "../Button/Button";
import XMark from "@/components/icon/XMark";

interface PopUpProps {
  message: string;
  onClose: () => void;
  onAccept?: () => void;
}

export const PopUp = ({ message, onClose, onAccept }: PopUpProps) => {
  return (
    <div className={style.popUp}>
      <div className={style.modalBackground} onClick={onClose}>
        <div className={style.modalContent}>
          <div className={style.popUpContent}>
            <div className={style.exitPopUp}>
              <XMark />
            </div>
            <p style={{ whiteSpace: "pre-line" }}>{message}</p>
            <Button buttonText="Aceptar" onClick={onAccept ?? onClose} />
          </div>
        </div>
      </div>
    </div>
  );
};

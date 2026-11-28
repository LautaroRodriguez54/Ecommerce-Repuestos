import style from "./modal.module.css";
export const ModalContainer = ({ title, onClose = () => {}, children }) => {
  return (
    <div onClick={onClose}>
      <div
        className={style.ModalContainer}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={style.title}>
          <p>{title}</p>
        </div>
        <div className={style.form}>{children}</div>
      </div>
    </div>
  );
};

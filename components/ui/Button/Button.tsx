import Link from "next/link";
import type { ReactNode, MouseEventHandler, ComponentType } from "react";
import styles from "../ui.module.css";

type ButtonProps = {
  buttonText: ReactNode;
  linkHref?: string;
  isMobile?: boolean;
  isButton?: boolean;
  variant?: string;
  rounded?: boolean;
  squared?: boolean;
  Icon?: ComponentType | null;
  isSelected?: boolean;
  type?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export const Button = ({
  buttonText,
  linkHref = "",
  isMobile = false,
  isButton = true,
  variant = "secundary",
  rounded = false,
  squared = false,
  Icon = null,
  isSelected = false,
  type = "",
  disabled = false,
  onClick = () => {},
}: ButtonProps) => {
  const buttonVariant = isSelected
    ? "selected"
    : type
      ? type === "admin"
        ? "secundary"
        : "outline"
      : variant;

  const shapeClass = rounded
    ? styles.roundedBtn
    : squared
      ? styles.squaredBtn
      : "";

  const baseClass = isMobile
    ? buttonText === "Iniciar Sesión"
      ? styles.loginButton
      : styles.clientButton
    : styles[buttonVariant];

  const className = `${baseClass} ${shapeClass}`;

  const content = (
    <>
      {Icon && (
        <span className={styles.iconNameButton}>
          <Icon />
        </span>
      )}
      {buttonText}
    </>
  );

  return isButton ? (
    <button
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {content}
    </button>
  ) : (
    <Link href={linkHref} className={className}>
      {content}
    </Link>
  );
};

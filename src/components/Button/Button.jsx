import styles from "./Button.module.css";

export function Button({ children, variant = "primary", disabled = false, type = "button", onClick }) {
  const className = [
    styles.root,
    variant === "primary" ? styles.primary : styles.secondary
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={className}>
      {children}
    </button>
  );
}


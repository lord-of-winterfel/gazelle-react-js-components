import styles from "./Tab.module.css";

export function Tab({
  children,
  active = false,
  disabled = false,
  onClick,
  "aria-selected": ariaSelected,
  ...rest
}) {
  const className = [
    styles.root,
    active ? styles.active : styles.inactive
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      role="tab"
      aria-selected={ariaSelected ?? active}
      disabled={disabled}
      onClick={onClick}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
}

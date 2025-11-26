export default function Button({
  title,
  backgroundColor = "#fff",
  onClick,
  ariaLabel,
}) {
  const style = {
    backgroundColor,
    border: "1px solid rgba(0,0,0,0.2)",
    borderRadius: 6,
    padding: "10px 16px",
    minWidth: 80,
    cursor: "pointer",
    marginRight: 8,
    fontSize: 20,
  };

  return (
    <button
      type="button"
      aria-label={ariaLabel || title}
      onClick={onClick}
      style={style}
    >
      {title}
    </button>
  );
}

const colorStyles = {
  red: "bg-danger-soft text-danger-text",
  blue: "bg-accent-soft text-accent-text",
  yellow: "bg-warning-soft text-warning-text",
  green: "bg-success-soft text-success-text",
};

const sizeStyles = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

const Avatar = ({
  name = "",
  src,
  size = "sm",
  color = "blue",
  className = "",
}) => {
  const initial = name.trim().charAt(0).toUpperCase();
  const selectedColor = colorStyles[color] || colorStyles.blue;
  const selectedSize = sizeStyles[size] || sizeStyles.sm;

  return (
    <div
      aria-label={name}
      className={`flex shrink-0 items-center justify-center rounded-lg border border-transparent font-semibold uppercase select-none overflow-hidden ${selectedSize} ${selectedColor} ${className}`}>
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        initial
      )}
    </div>
  );
};

export default Avatar;

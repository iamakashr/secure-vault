const colorStyles = {
  danger: "bg-danger-soft text-danger-text",
  accent: "bg-accent-soft text-accent-text",
  warning: "bg-warning-soft text-warning-text",
  success: "bg-success-soft text-success-text",
};

const sizeStyles = {
  sm: "h-8 w-8 text-xs rounded-lg",
  md: "h-10 w-10 text-base rounded-lg",
  lg: "h-12 w-12 text-lg rounded-xl",
  xl: "h-20 w-20 text-4xl rounded-2xl",
};

const Avatar = ({
  name = "",
  src,
  icon: Icon,
  size = "sm",
  color = "accent",
  className = "",
}) => {
  const initial = name.trim().charAt(0).toUpperCase();
  const selectedColor = colorStyles[color] || colorStyles.accent;
  const selectedSize = sizeStyles[size] || sizeStyles.sm;

  return (
    <div
      aria-label={name || undefined}
      className={`flex shrink-0 items-center justify-center border border-transparent font-bold uppercase select-none overflow-hidden ${selectedSize} ${selectedColor} ${className}`}>
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : Icon ? (
        <Icon className="h-5 w-5" aria-hidden="true" />
      ) : (
        initial
      )}
    </div>
  );
};

export default Avatar;

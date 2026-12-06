const colorStyles = {
  default: "bg-bg-secondary text-text-dim",
  danger: "bg-danger-soft text-danger-text",
  accent: "bg-accent-soft text-accent-text",
  warning: "bg-warning-soft text-warning-text",
  success: "bg-success-glow text-success-text",
};

const sizes = {
  sm: {
    badge: "py-[3px] px-2.5 rounded-full text-xs",
    icon: "w-3 h-3",
  },
  md: {
    badge: "py-1.5 px-3 rounded-full text-sm",
    icon: "w-3.5 h-3.5",
  },
  lg: {
    badge: "py-2 px-4 rounded-full text-sm",
    icon: "w-4 h-4",
  },
};

const StatusBadge = ({
  children,
  icon: Icon,
  variant = "default",
  size = "sm",
  className = "",
  iconClassName = "",
}) => {
  const variantStyle = colorStyles[variant] ?? colorStyles.accent;
  const sizeStyle = sizes[size] ?? sizes.sm;

  return (
    <span
      className={`inline-flex w-fit h-fit shrink-0 items-center justify-center gap-1.5 whitespace-nowrap border border-border font-semibold ${variantStyle} ${sizeStyle.badge} ${className}`}>
      {Icon && (
        <Icon
          className={`${sizeStyle.icon} ${iconClassName} shrink-0`}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
};

export default StatusBadge;

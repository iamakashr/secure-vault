const colorStyles = {
  red: "bg-danger-soft text-danger-text",
  blue: "bg-accent-soft text-accent-text",
  yellow: "bg-warning-soft text-warning-text",
  green: "bg-success-soft text-success-text",
};

const IconBadge = ({
  Icon,
  size = 18,
  color = "default",
  hoverable = false,
}) => {
  const selectedColor = colorStyles[color] || colorStyles.blue;
  const hoverClasses = hoverable
    ? "hover:bg-bg-secondary hover:border hover:border-border-intense"
    : "";

  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-transparent  ${selectedColor} ${hoverClasses} `}>
      {Icon && <Icon size={size} strokeWidth={1.75} />}
    </div>
  );
};

export default IconBadge;

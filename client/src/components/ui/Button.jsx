const variants = {
  primary:
    "bg-accent text-bg  border border-transparent text-bg hover:bg-accent-glow",

  outline:
    "bg-surface2 text-text border border-border hover:bg-bg-secondary hover:border-border-intense",
};

const sizes = {
  sm: "h-[32px] px-3 rounded-[9px] text-[13px]",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-base rounded-xl",
};


const Button = ({
  children,
  variant = "primary",
  size = "md",
  type = "button",
  onClick,
  disabled = false,
  loading = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-semibold transition-all duration-200
        focus-visible:outline-2 
        focus-visible:outline-accent
        focus-visible:outline-offset-2 
        disabled:cursor-not-allowed disabled:opacity-50 
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}>
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;

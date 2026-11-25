const variants = {
  default: "bg-bg text-text border-border hover:border-border-intense",

  filled: "bg-bg-tertiary text-text border-border hover:border-border-intense",
};

const sizes = {
  sm: "px-3 py-2 text-sm rounded-lg",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-4 py-3 text-base rounded-xl",
};


const SelectTrigger = ({
  value,
  onChange,
  options = [],
  variant = "default",
  size = "md",
  placeholder = "Select an option",
  disabled = false,
  name,
  id,
  className = "",
}) => {
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className={`
        w-auto min-w-36
        border
        cursor-pointer
        transition-colors duration-200
        focus:outline-2 focus:outline-accent
        focus:outline-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant] || variants.default}
        ${sizes[size] || sizes.md}
        ${className}
      `}>
      <option value="" disabled>
        {placeholder}
      </option>

      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default SelectTrigger;

import { ChevronDown } from "lucide-react";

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
    <div className="relative inline-flex">
      <select
        id={id}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className={`
          w-auto min-w-36
          appearance-none
          border
          cursor-pointer
          transition-colors duration-200
          focus:outline-2 focus:outline-accent
          focus:outline-offset-2
          disabled:cursor-not-allowed disabled:opacity-50
          ${variants[variant] || variants.default}
          ${sizes[size] || sizes.md}
          pr-7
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

      <ChevronDown
        size={16}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-text-dim pointer-events-none"
      />
    </div>
  );
};

export default SelectTrigger;

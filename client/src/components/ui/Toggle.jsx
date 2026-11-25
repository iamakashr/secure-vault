const Toggle = ({ checked, onChange, label }) => {
  return (
    <label className="inline-flex cursor-pointer items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-label={label}
        className="peer sr-only"
      />

      <span
        className={`
          flex h-7 w-12 items-center rounded-full p-1
          transition-colors duration-200
          ${checked ? "bg-accent" : "bg-bg-secondary"}
          peer-focus-visible:ring-2
          peer-focus-visible:ring-accent
        `}>
        <span
          className={`
            h-5 w-5 rounded-full bg-white shadow-md
            transition-transform duration-200 ease-in-out
            ${checked ? "translate-x-5" : "translate-x-0"}
          `}
        />
      </span>
    </label>
  );
};

export default Toggle;

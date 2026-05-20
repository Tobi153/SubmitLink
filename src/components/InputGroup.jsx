import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function InputGroup({
  label,
  icon1,
  icon2,
  type = "text",
  placeholder,
  id,
  value,
  onChange,
  onClick,
  required = false,
  hint,
  rows,            // for textarea
  as = "input",    // "input" | "textarea"
}) {
  const inputClass = `w-full ${icon1 ? "pl-11" : "pl-4"} ${icon2 ? "pr-11" : "pr-4"} py-3.5
    rounded-xl border border-border bg-card text-text-primary text-sm
    outline-none transition-all duration-200
    focus:border-sapphire focus:ring-3 focus:ring-sapphire-light
    placeholder:text-text-muted`;

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-text-primary">
          {label}
          {required && <span className="text-danger ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {icon1 && (
          <FontAwesomeIcon
            icon={icon1}
            className="absolute top-1/2 left-4 text-text-muted -translate-y-1/2 text-sm pointer-events-none"
          />
        )}

        {as === "textarea" ? (
          <textarea
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            rows={rows || 4}
            required={required}
            className={`${inputClass} resize-none`}
          />
        ) : (
          <input
            type={type}
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            required={required}
            className={inputClass}
          />
        )}

        {icon2 && (
          <FontAwesomeIcon
            icon={icon2}
            className="absolute top-1/2 right-4 text-text-muted -translate-y-1/2 cursor-pointer text-sm hover:text-sapphire transition-colors"
            onClick={onClick}
          />
        )}
      </div>

      {hint && <p className="text-xs text-text-muted leading-relaxed">{hint}</p>}
    </div>
  );
}

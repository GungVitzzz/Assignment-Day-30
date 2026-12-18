import { cn } from "cn";
import { CheckIcon } from "lucide-react";

function Checkbox({
  className,
  checked,
  defaultChecked,
  onCheckedChange,
  onChange,
  disabled,
  ...props
}) {
  const handleChange = (event) => {
    onChange?.(event);
    onCheckedChange?.(event.target.checked);
  };

  return (
    <span className="relative inline-flex size-4 shrink-0 items-center justify-center">
      <input
        type="checkbox"
        data-slot="checkbox"
        checked={checked}
        defaultChecked={defaultChecked}
        onChange={handleChange}
        disabled={disabled}
        className={cn(
          "peer size-4 shrink-0 appearance-none rounded-lg border border-input bg-transparent transition-colors outline-none checked:border-primary checked:bg-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:bg-input/30 dark:checked:bg-primary",
          className
        )}
        {...props}
      />
      <CheckIcon
        aria-hidden="true"
        className="pointer-events-none absolute size-3.5 text-primary-foreground opacity-0 peer-checked:opacity-100"
      />
    </span>
  );
}

export { Checkbox };

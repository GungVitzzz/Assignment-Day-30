import { useState } from "react";
import { cn } from "cn";

function normalizePair(val, min, max) {
  if (Array.isArray(val) && val.length >= 2) {
    return [val[0], val[1]];
  }
  return [min, max];
}

function Slider({
  className,
  defaultValue,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  getAriaLabel,
  ...props
}) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(() =>
    normalizePair(defaultValue, min, max)
  );

  const [minValue, maxValue] = normalizePair(
    isControlled ? value : internalValue,
    min,
    max
  );

  const span = max - min;
  const toPercent = (val) => {
    if (span <= 0) return 0;
    return Math.min(100, Math.max(0, ((val - min) / span) * 100));
  };

  const startPercent = toPercent(minValue);
  const endPercent = toPercent(maxValue);

  const commitValue = (next) => {
    if (!isControlled) {
      setInternalValue(next);
    }
    onValueChange?.(next);
  };

  const handleMinChange = (event) => {
    const nextMin = Math.min(Number(event.target.value), maxValue);
    commitValue([nextMin, maxValue]);
  };

  const handleMaxChange = (event) => {
    const nextMax = Math.max(Number(event.target.value), minValue);
    commitValue([minValue, nextMax]);
  };

  const thumbClassName =
    "pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent outline-none disabled:cursor-not-allowed [&::-webkit-slider-runnable-track]:bg-transparent [&::-moz-range-track]:bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border [&::-webkit-slider-thumb]:border-ring [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:hover:ring-3 [&::-webkit-slider-thumb]:hover:ring-ring/50 focus-visible:[&::-webkit-slider-thumb]:ring-3 focus-visible:[&::-webkit-slider-thumb]:ring-ring/50 [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-3 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border [&::-moz-range-thumb]:border-ring [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:transition-shadow [&::-moz-range-thumb]:hover:ring-3 [&::-moz-range-thumb]:hover:ring-ring/50 focus-visible:[&::-moz-range-thumb]:ring-3 focus-visible:[&::-moz-range-thumb]:ring-ring/50";

  const minOnTop =
    span > 0 && minValue > min + span * 0.5 && minValue === maxValue;

  return (
    <div
      data-slot="slider"
      className={cn(
        "relative flex h-4 w-full touch-none items-center select-none",
        disabled && "opacity-50",
        className
      )}
      {...props}
    >
      <div
        data-slot="slider-track"
        className="relative h-1 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          data-slot="slider-range"
          className="absolute h-full bg-primary"
          style={{
            left: `${startPercent}%`,
            width: `${Math.max(0, endPercent - startPercent)}%`
          }}
        />
      </div>

      <input
        type="range"
        data-slot="slider-thumb"
        min={min}
        max={max}
        step={step}
        value={minValue}
        disabled={disabled}
        aria-label={getAriaLabel?.(0) ?? "Minimum value"}
        onChange={handleMinChange}
        className={cn(thumbClassName, minOnTop ? "z-20" : "z-10")}
      />
      <input
        type="range"
        data-slot="slider-thumb"
        min={min}
        max={max}
        step={step}
        value={maxValue}
        disabled={disabled}
        aria-label={getAriaLabel?.(1) ?? "Maximum value"}
        onChange={handleMaxChange}
        className={cn(thumbClassName, minOnTop ? "z-10" : "z-20")}
      />
    </div>
  );
}

export { Slider };

import { useEffect, useId, useState } from "react";

type InputSliderProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  formatValue: (value: number) => string;
  onChange: (value: number) => void;
  debounceMs?: number;
};

function InputSlider({
  label,
  value,
  min,
  max,
  step,
  formatValue,
  onChange,
  debounceMs = 300,
}: InputSliderProps) {
  const inputId = useId();
  const helpTextId = `${inputId}-help`;
  const [internalValue, setInternalValue] = useState(value);
  const valueText = formatValue(internalValue);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (internalValue !== value) {
        onChange(internalValue);
      }
    }, debounceMs);

    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [internalValue, debounceMs]);

  return (
    <div className="input-slider">
      <label className="input-slider-label" htmlFor={inputId}>
        {label}: {valueText}
      </label>
      <p id={helpTextId} className="sr-only">
        Use left and right arrow keys to adjust {label.toLowerCase()}.
      </p>
      <input
        id={inputId}
        className="input-slider-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={internalValue}
        aria-label={label}
        aria-valuetext={valueText}
        aria-describedby={helpTextId}
        onChange={(e) => setInternalValue(Number(e.target.value))}
      />
    </div>
  );
}

export default InputSlider;
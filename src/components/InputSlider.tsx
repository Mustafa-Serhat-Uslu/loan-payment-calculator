import { useEffect, useId, useRef, useState } from "react";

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
  const [textInputValue, setTextInputValue] = useState(String(value));
  const onChangeRef = useRef(onChange);
  const valueText = formatValue(internalValue);

  const clampValue = (nextValue: number) => Math.min(max, Math.max(min, nextValue));

  const setValueFromInput = (nextValue: number) => {
    if (Number.isNaN(nextValue)) {
      return;
    }
    setInternalValue(clampValue(nextValue));
  };

  const onTextInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setTextInputValue(rawValue);

    if (rawValue === "") {
      return;
    }

    const nextValue = Number(rawValue);
    if (nextValue >= min && nextValue <= max) {
      setInternalValue(nextValue);
    }
  };

  const onTextInputBlur = () => {
    if (textInputValue === "" || Number.isNaN(Number(textInputValue))) {
      setTextInputValue(String(internalValue));
      return;
    }

    const nextValue = clampValue(Number(textInputValue));
    setInternalValue(nextValue);
    setTextInputValue(String(nextValue));
  };

  const onRangeInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextValue = Number(e.target.value);
    setValueFromInput(nextValue);
    setTextInputValue(String(nextValue));
  };

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (internalValue === value) {
      return;
    }

    const handler = setTimeout(() => {
      onChangeRef.current(internalValue);
    }, debounceMs);

    return () => clearTimeout(handler);
  }, [internalValue, value, debounceMs]);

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
        onChange={onRangeInputChange}
      />

      <input
        type="number"
        value={textInputValue}
        min={min}
        max={max}
        step={step}
        onChange={onTextInputChange}
        onBlur={onTextInputBlur}
        aria-label={`${label} input`}
      />
    </div>
  );
}

export default InputSlider;

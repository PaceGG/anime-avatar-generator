// hooks/useNumberValidation.ts
import { useState, useCallback } from "react";

interface UseNumberValidationOptions {
  min?: number;
  max?: number;
  initialValue?: number;
  required?: boolean;
  errorMessages?: {
    required?: string;
    invalid?: string;
    min?: string;
    max?: string;
  };
}

interface UseNumberValidationReturn {
  value: number;
  error: string;
  isValid: boolean;
  setValue: (value: number) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate: () => boolean;
  reset: () => void;
}

export function useNumberValidation(
  options: UseNumberValidationOptions = {},
): UseNumberValidationReturn {
  const {
    min = 1,
    max = 100,
    initialValue = 16,
    required = true,
    errorMessages = {},
  } = options;

  const {
    required: requiredMsg = "Обязательное поле",
    invalid: invalidMsg = "Введите корректное число",
    min: minMsg = `Минимальное значение: ${min}`,
    max: maxMsg = `Максимальное значение: ${max}`,
  } = errorMessages;

  const [value, setValueState] = useState<number>(initialValue);
  const [error, setError] = useState<string>("");

  const validateValue = useCallback(
    (num: number): string => {
      if (required && (isNaN(num) || num === 0)) {
        return requiredMsg;
      }

      if (isNaN(num)) {
        return invalidMsg;
      }

      if (num < min) {
        return minMsg;
      }

      if (num > max) {
        return maxMsg;
      }

      return "";
    },
    [required, min, max, requiredMsg, invalidMsg, minMsg, maxMsg],
  );

  const setValue = useCallback(
    (newValue: number) => {
      setValueState(newValue);
      const validationError = validateValue(newValue);
      setError(validationError);
    },
    [validateValue],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const rawValue = e.target.value;

      // Пустое поле
      if (rawValue === "" || rawValue === "-") {
        setValueState("");
        setError(required ? requiredMsg : "");
        return;
      }

      const numValue = Number(rawValue);

      if (isNaN(numValue)) {
        setValueState(0);
        setError(invalidMsg);
        return;
      }

      setValueState(numValue);
      const validationError = validateValue(numValue);
      setError(validationError);
    },
    [validateValue, required, requiredMsg, invalidMsg],
  );

  const validate = useCallback((): boolean => {
    const validationError = validateValue(value);
    setError(validationError);
    return validationError === "";
  }, [validateValue, value]);

  const reset = useCallback(() => {
    setValueState(initialValue);
    setError("");
  }, [initialValue]);

  const isValid = error === "" && value >= min && value <= max;

  return {
    value,
    error,
    isValid,
    setValue,
    handleChange,
    validate,
    reset,
  };
}

import { useState } from "react";
import { IInputProps } from "./Input.Model";

const Input: React.FC<IInputProps> = ({
  placeholder,
  value,
  disabled,
  readonly,
  type = "text",
  cssClasses = "",
  hasError = false,
  useTextArea = false,
  onChange,
  onBlur,
}) => {
  const [inputValue, setInputValue] = useState<string>("");
  const handleValueChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setInputValue(event.target.value);
    onChange?.(event.target.value);
  };

  const handleFieldBlur = () => {
    onBlur?.(inputValue);
  };

  if (useTextArea) {
    return (
      <textarea
        className={`mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none hover:border-[#3a3a70] hover:border-2 ${cssClasses} ${
          hasError ? "!border-2 !border-[#ca2a30]" : ""
        }`}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onBlur={handleFieldBlur}
        readOnly={readonly}
        rows={4}
        onChange={handleValueChange}
      />
    );
  }

  return (
    <input
      className={`mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none hover:border-[#3a3a70] hover:border-2 ${cssClasses} ${
        hasError ? "!border-2 !border-[#ca2a30]" : ""
      }`}
      type={type}
      placeholder={placeholder}
      value={value}
      onBlur={handleFieldBlur}
      disabled={disabled}
      readOnly={readonly}
      onChange={handleValueChange}
    />
  );
};

export default Input;

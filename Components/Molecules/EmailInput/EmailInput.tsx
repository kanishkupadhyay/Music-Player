import Input from "@/Components/Atoms/Input/Input";
import { IEmailInputProps } from "./EmailInput.Model";
import { Notification } from "@/Common/notification";
import { useEffect, useState } from "react";

const EmailInput = ({
  placeholder,
  value,
  disabled = false,
  hasError = false,
  readonly = false,
  triggerInternalError = '',
  onChange,
}: IEmailInputProps) => {
  const [currentValue, setCurrentValue] = useState<string | undefined>(value);
  const [hasInternalErrors, setHasInternalErrors] = useState<boolean>();

  const handleEmailChange = () => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      (currentValue ?? "")?.trim(),
    );
    setHasInternalErrors(!isValid);
    if (!isValid) {
      return Notification.error("Invalid email");
    }
    setCurrentValue(value);
  };

  useEffect(() => {
    if (triggerInternalError) {
      handleEmailChange();
    }
  }, [triggerInternalError]);

  const handleValueChange = (value: string) => {
    setCurrentValue(value);
    onChange?.(value);
  };
  return (
    <Input
      type="email"
      placeholder={placeholder}
      value={value}
      disabled={disabled}
      readonly={readonly}
      hasError={hasInternalErrors || hasError}
      onChange={handleValueChange}
    />
  );
};

export default EmailInput;

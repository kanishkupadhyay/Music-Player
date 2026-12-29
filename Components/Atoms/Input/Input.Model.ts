export interface IInputProps {
  placeholder: string;
  value?: string;
  type?: string;
  disabled?: boolean;
  readonly?: boolean;
  cssClasses?: string;
  hasError?: boolean;
  useTextArea?: boolean;
  onChange?: (event: string) => void;
  onBlur?: (event: string) => void;
}

import Input from "@/Components/Atoms/Input/Input";
import { IFormFieldProps } from "./FormField.Model";

const FormField: React.FC<IFormFieldProps> = ({
  icon,
  placeholder,
  value,
  readonly,
  disabled,
  cssClasses = "",
  inputClasses = "",
}) => {
  return (
    <>
    <div
      className={`flex w-full items-center border-2 border-[#f1f1f3] hover:border-[#ff0b25] rounded-full transition-all duration-300 ease-in-out px-3 ${cssClasses}`}
    >
      <span className="h-fit">{icon}</span>
      <Input
        placeholder={placeholder}
        value={value}
        readonly={readonly}
        disabled={disabled}
        cssClasses={inputClasses}
      />
    </div>
    </>
  );
};

export default FormField;

import { IInputProps } from "@/Components/Atoms/Input/Input.Model";
import { ReactNode } from "react";

export interface IFormFieldProps extends IInputProps {
  icon?: ReactNode;
  cssClasses?: string;
  inputClasses?: string;
}

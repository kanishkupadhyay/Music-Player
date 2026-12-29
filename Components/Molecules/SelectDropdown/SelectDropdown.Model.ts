export interface ISelectDropdownOption {
  id: string;
  name: string;
  dialCode?: string;
}

export interface ISelectDropdownProps {
  label?: string;
  options: ISelectDropdownOption[];
  placeholder: string;
  selectedValue?: string;
  displayKey?: "name" | "dialCode";
  hasError?: boolean;
  onChange: (event: string) => void;
}

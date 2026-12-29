export interface ISelectDropdownProps {
  label?: string;
  options: { id: string; name: string }[];
  placeholder: string;
  selectedValue?: string;
  displayKey?: string;
  hasError?: boolean;
  onChange: (event: string) => void;
}

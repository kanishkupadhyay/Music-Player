"use client";
import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { ISelectDropdownProps } from "./SelectDropdown.Model";
import { useMemo } from "react";

export default function SelectDropdown({
  label = "",
  onChange,
  options = [],
  selectedValue = "",
  displayKey,
  hasError = false,
  placeholder,
}: ISelectDropdownProps) {
  const handleSelectionChange = (event: string) => {
    onChange(event);
  };

  const selectedOption = useMemo(() => {
    return options.find((option) => option.id === selectedValue)?.[
      displayKey || "name"
    ];
  }, [displayKey, options, selectedValue]);

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <Listbox value={selectedOption} onChange={handleSelectionChange}>
        <div className="relative">
          <Listbox.Button
            className={`w-full rounded-md border border-gray-300 px-3 py-2 text-left text-sm text-gray-900 shadow-sm ${hasError ? "!border-2 !border-[#ca2a30]" : ""}`}
          >
            <span className="block truncate">
              {selectedOption || placeholder}
            </span>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <ChevronDownIcon className="h-4 w-4 text-gray-400" />
            </span>
          </Listbox.Button>

          <Listbox.Options className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-sm shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            {options.map((item) => (
              <Listbox.Option
                key={item.id}
                value={item?.id}
                className={`cursor-pointer select-none px-3 py-2 hover:bg-blue-50 hover:text-blue-600 ${
                  selectedValue === item.id
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-900"
                }`}
              >
                {item?.[displayKey || "name"]}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      </Listbox>
    </div>
  );
}

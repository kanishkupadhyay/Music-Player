"use client";
import { Icons } from "@/Common/Icons";
import { IToggleThemeProps } from "./ToggleTheme.Model";
import { useEffect, useState } from "react";
import "./ToggleTheme.scss";

const body = document.body;
const LIGHT_THEME_CLASS = "light-theme";

const ToggleTheme: React.FC<IToggleThemeProps> = ({
  isLightThemeEnabled = true,
  cssClasses = ''
}) => {
  const [isLightTheme, setIsLightTheme] =
    useState<boolean>(isLightThemeEnabled);

  useEffect(() => {
    if (isLightThemeEnabled && !body.classList.contains(LIGHT_THEME_CLASS)) {
      body.classList.add(LIGHT_THEME_CLASS);
    }
  }, [isLightThemeEnabled]);

  const toggleTheme = (): void => {
    setIsLightTheme(!isLightTheme);
    body.classList.toggle(LIGHT_THEME_CLASS);
  };

  return (
    <button
      className={`toggle-theme-container cursor-pointer transition-all duration-300 ease-in-out ${cssClasses}`}
      onClick={toggleTheme}
    >
      {isLightTheme ? Icons.Sun : Icons.Moon}
    </button>
  );
};

export default ToggleTheme;

"use client";
import { Icons } from "@/Common/Icons";
import { IToggleThemeProps } from "./ToggleTheme.Model";
import { useEffect } from "react";
import "./ToggleTheme.scss";

const LIGHT_THEME_CLASS = "light-theme";
const DARK_THEME_CLASS = "dark-theme";

const ToggleTheme: React.FC<IToggleThemeProps> = ({
  isLightThemeEnabled = true,
  cssClasses = "",
}) => {
  useEffect(() => {
    const body = document.body;
    if (
      !body.classList.contains(LIGHT_THEME_CLASS) &&
      !body.classList.contains(DARK_THEME_CLASS)
    ) {
      body.classList.add(
        isLightThemeEnabled ? LIGHT_THEME_CLASS : DARK_THEME_CLASS,
      );
    }
  }, [isLightThemeEnabled]);

  const toggleTheme = (): void => {
    const body = document.body;
    const isLightTheme =
      body.classList.contains(LIGHT_THEME_CLASS) ||
      !body.classList.contains(DARK_THEME_CLASS);

    body.classList.toggle(LIGHT_THEME_CLASS, !isLightTheme);
    body.classList.toggle(DARK_THEME_CLASS, isLightTheme);
  };

  return (
    <button
      className={`toggle-theme-container cursor-pointer transition-all duration-300 ease-in-out ${cssClasses}`}
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle color theme"
    >
      <span className="theme-icon-light" aria-hidden="true">
        {Icons.Sun}
      </span>
      <span className="theme-icon-dark" aria-hidden="true">
        {Icons.Moon}
      </span>
    </button>
  );
};

export default ToggleTheme;

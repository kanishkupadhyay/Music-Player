"use client";

import FormField from "@/Components/Molecules/FormField/FormField";
import { Icons } from "@/Common/Icons";
import ToggleTheme from "@/Components/Molecules/ToggleTheme/ToggleTheme";
import { useEffect, useState } from "react";

interface HeaderProps {
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    const handleScroll = () => setScrolled(mainEl.scrollTop > 10);
    mainEl.addEventListener("scroll", handleScroll);
    return () => mainEl.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`
        sticky top-0 z-50 px-4 md:px-7 py-4 flex items-center justify-between
        transition-colors duration-300
        ${scrolled ? "bg-white shadow" : ""}
      `}
    >
      {/* Hamburger (mobile only) */}
      <button className="md:hidden text-2xl mr-3" onClick={onMenuClick}>
        ☰
      </button>

      {/* Search bar */}
      <FormField
        inputClasses="border-none outline-none text-sm px-3 py-2 w-full"
        cssClasses="max-w-[500px] min-w-[200px]"
        icon={Icons.Search}
        placeholder="Search for song, artists etc..."
      />

      {/* ToggleTheme (desktop only, hide on mobile) */}
      <div className="hidden md:flex items-center gap-5 ml-4">
        <ToggleTheme />
      </div>
    </header>
  );
};

export default Header;

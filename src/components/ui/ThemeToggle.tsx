import { useContext, useEffect } from "react";

import IconSvg, { ICON } from "@/components/ui/Icons";
import { ThemeContext } from "@/context/ThemeContext";
import Button from "../buttons/button";

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      theme ? "dark" : "light",
    );
  }, [theme]);

  return (
    <Button
      role="switch"
      aria-checked={theme}
      aria-label="Toggle dark mode"
      onClick={toggleTheme}
      className="bg-page group mx-auto flex w-[90%] items-center justify-center gap-4 rounded-lg py-3.5"
    >
      <IconSvg icon={ICON.lightTheme} />
      <span className="bg-brand group-hover:bg-brand-hover flex h-5 w-10 items-center rounded-full p-0.5">
        <span
          className={`h-3.5 w-3.5 rounded-full bg-white transition-all ${
            !theme ? "translate-x-0" : "translate-x-5.5"
          }`}
        ></span>
      </span>
      <IconSvg icon={ICON.darkTheme} />
    </Button>
  );
}

export default ThemeToggle;

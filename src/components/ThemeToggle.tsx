"use client";
import { useEffect } from "react";
import Button from "./buttons/button";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import { ThemePreference } from "@/types/types";
type ThemeToggleProps = {
  theme: ThemePreference;
  onTheme: (theme: ThemePreference) => void;
};

function ThemeToggle({ theme, onTheme }: ThemeToggleProps) {
  useEffect(() => {
    const root = document.documentElement;

    if (theme === "system") {
      root.removeAttribute("data-theme");
    } else {
      root.dataset.theme = theme;
    }
  }, [theme]);

  return (
    <Button
      onClick={() => {
        const isDark =
          theme === "dark" ||
          (theme === "system" &&
            window.matchMedia("(prefers-color-scheme: dark)").matches);

        onTheme(isDark ? "light" : "dark");
      }}
      className="flex"
    >
      <IconSvg icon={ICON.lightTheme} />
      <span className="bg-brand flex h-5 w-10 items-center rounded-full">
        <span className="h-3.5 w-3.5 rounded-full bg-white"></span>
      </span>
      <IconSvg icon={ICON.darkTheme} />
    </Button>
  );
}

export default ThemeToggle;

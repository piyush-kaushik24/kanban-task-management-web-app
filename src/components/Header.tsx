"use client";
import { ICON } from "@/constants/Icons";
import IconSvg from "./IconSvg";
import { useState } from "react";
import Button from "./buttons/button";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div>
      <header className="bg-card flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 ">
          <IconSvg icon={ICON.logoMobile} className="h-6" />
          <p className="text-title-xl ">Hello ofcccccc</p>
          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-1"
          >
            {isMenuOpen ? (
              <IconSvg icon={ICON.chevronUp} />
            ) : (
              <IconSvg icon={ICON.chevronDown} />
            )}
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-brand flex h-8 w-12 items-center justify-center rounded-full">
            <IconSvg icon={ICON.addTaskMobile} />
          </Button>

          <Button className="h-4">
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>
    </div>
  );
}

export default Header;

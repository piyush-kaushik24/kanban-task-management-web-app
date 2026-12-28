import React from "react";
import IconSvg, { SvgComponent } from "@/components/ui/Icons";
import Button from "./button";
type SidebarButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: SvgComponent;
  text?: string;
};

function VisibilityButton({ text, icon, ...props }: SidebarButtonProps) {
  return (
    <Button
      {...props}
      className="absolute top-1/2 right-0 -translate-x-full translate-y-1/2"
    >
      <IconSvg icon={icon} className="h-4 object-contain" />
      {text ? <span>{text}</span> : null}
    </Button>
  );
}

export default VisibilityButton;

import React from "react";
import IconSvg, { SvgComponent } from "@/components/ui/Icons";
import Button from "./button";
type SidebarButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: SvgComponent;
  text?: string;
};

function SidebarButton({ text, icon, ...props }: SidebarButtonProps) {
  return (
    <Button
      {...props}
      className="hover:text-brand text-text-muted hover:bg-btn-secondary flex h-12 w-full items-center gap-4 rounded-r-full pl-6 focus-visible:-outline-offset-4"
    >
      <IconSvg icon={icon} className="h-4 object-contain" />
      <span>{text}</span>
    </Button>
  );
}

export default SidebarButton;

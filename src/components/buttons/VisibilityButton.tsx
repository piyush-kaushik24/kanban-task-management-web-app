import React from "react";
import Button from "./button";
import IconSvg from "../IconSvg";
type SidebarButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  icon: string;
};

function VisibilityButton({ icon, ...props }: SidebarButtonProps) {
  return (
    <Button
      {...props}
      className="absolute top-1/2 right-0 -translate-x-1/2 translate-y-1/2"
    >
      <IconSvg icon={icon} className="h-4 w-4 object-contain" />
    </Button>
  );
}

export default VisibilityButton;

import { useContext } from "react";
import IconSvg, { ICON } from "@/components/ui/Icons";
import { ThemeContext } from "@/context/ThemeContext";
type LogoDesktopProps = {
  className?: string;
};
function LogoDesktop({ className }: LogoDesktopProps) {
  const { theme } = useContext(ThemeContext);
  return (
    <div className={`bg-card hidden p-8 lg:block ${className}`}>
      <IconSvg icon={theme ? ICON.logoLight : ICON.logoDark} />
    </div>
  );
}

export default LogoDesktop;

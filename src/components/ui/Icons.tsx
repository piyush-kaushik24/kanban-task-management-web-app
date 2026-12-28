import addTaskMobile from "../../../public/icons/icon-add-task-mobile.svg";
import board from "../../../public/icons/icon-board.svg";
import check from "../../../public/icons/icon-check.svg";
import chevronDown from "../../../public/icons/icon-chevron-down.svg";
import chevronUp from "../../../public/icons/icon-chevron-up.svg";
import cross from "../../../public/icons/icon-cross.svg";
import darkTheme from "../../../public/icons/icon-dark-theme.svg";
import hideSidebar from "../../../public/icons/icon-hide-sidebar.svg";
import lightTheme from "../../../public/icons/icon-light-theme.svg";
import showSidebar from "../../../public/icons/icon-show-sidebar.svg";
import verticalEllipsis from "../../../public/icons/icon-vertical-ellipsis.svg";
import logoDark from "../../../public/icons/logo-dark.svg";
import logoLight from "../../../public/icons/logo-light.svg";
import logoMobile from "../../../public/icons/logo-mobile.svg";
import logOut from "../../../public/icons/log-out.svg";
import loader from "../../../public/icons/loader-circle.svg";
import type { ComponentType, SVGProps } from "react";

export const ICON = {
  addTaskMobile,
  board,
  check,
  chevronDown,
  chevronUp,
  cross,
  darkTheme,
  hideSidebar,
  lightTheme,
  showSidebar,
  verticalEllipsis,
  logoDark,
  logoLight,
  logoMobile,
  logOut,
  loader,
} as const;

export type SvgComponent = ComponentType<SVGProps<SVGElement>>;

type IconsSvgProps = {
  icon: SvgComponent;
  className?: string;
};

function IconSvg({ icon: Icon, className = "" }: IconsSvgProps) {
  return <Icon className={className} aria-hidden="true" />;
}

export default IconSvg;

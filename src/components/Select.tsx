"use client";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  children: React.ReactNode;
};

function Select({ children, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        {...props}
        className="border-border bg-card text-text-main focus:border-brand w-full rounded-lg border px-4 py-2 focus:outline-none"
      >
        {children}
      </select>
      <IconSvg
        icon={ICON.chevronDown}
        className="absolute top-1/2 right-0 -translate-x-full -translate-y-1/2"
      />
    </div>
  );
}

export default Select;

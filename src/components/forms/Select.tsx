import IconSvg, { ICON } from "@/components/ui/Icons";
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  children: React.ReactNode;
};

function Select({ children, ...props }: SelectProps) {
  return (
    <div className="relative mt-2">
      <select
        {...props}
        className="border-border bg-card text-text-main focus:border-brand hover:outline-brand w-full cursor-pointer appearance-none rounded-lg border px-4 py-2 hover:outline focus:outline-none"
      >
        {children}
      </select>
      <IconSvg
        icon={ICON.chevronDown}
        className="pointer-events-none absolute top-1/2 right-0 -translate-x-full -translate-y-1/2"
      />
    </div>
  );
}

export default Select;

type LabelProps = {
  children: React.ReactNode;
} & React.LabelHTMLAttributes<HTMLLabelElement>;

function Label({ children, ...props }: LabelProps) {
  return (
    <label {...props} className="text-text-muted text-sm font-bold">
      {children}
    </label>
  );
}

export default Label;

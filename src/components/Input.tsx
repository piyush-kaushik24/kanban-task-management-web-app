import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  id?: string;
  label?: string;
  errorMessage?: string;
};
function Input({ id, label, errorMessage, ...props }: InputProps) {
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={id} className="text-sm">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className={`${errorMessage ? "ring-danger" : ""} ring-border mt-2 rounded-lg px-4 py-1.5 ring-2`}
      />
      {errorMessage && (
        <p className="text-caption text-danger mt-2">{errorMessage}</p>
      )}
    </div>
  );
}

export default Input;

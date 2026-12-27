import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  id?: string;
  label?: string;
  errorMessage?: string;
};
function Input({ id, label, errorMessage, ...props }: InputProps) {
  return (
    <div className="flex w-full flex-col">
      <label htmlFor={id} className="text-text-muted text-sm font-bold">
        {label}
      </label>
      <input
        id={id}
        {...props}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={errorMessage ? `${id}-error` : undefined}
        className={`${errorMessage ? "ring-danger" : ""} ring-border mt-2 rounded-lg px-4 py-1.5 ring-2`}
      />
      {errorMessage && (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-caption text-danger mt-2"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
}

export default Input;

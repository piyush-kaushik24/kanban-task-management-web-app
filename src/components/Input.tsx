import { FormError } from "@/types/types";
import React from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  formError: FormError | null;
  errorMessage?: string;
};
function Input({ id, label, formError, errorMessage, ...props }: InputProps) {
  return (
    <div className="flex flex-col w-full">
      <label htmlFor={id} className="mb-1 text-sm">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className={`${errorMessage ? "ring-danger" : ""} ring-border rounded-lg px-4 py-1.5 ring-2`}
      />
      {formError && (
        <p className="text-caption text-danger mt-2">{errorMessage}</p>
      )}
    </div>
  );
}

export default Input;

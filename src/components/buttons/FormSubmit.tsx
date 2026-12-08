"use client";
import Button from "./button";
import { useFormStatus } from "react-dom";

type FormSubmitProps = {
  children: string;
  className?: string;
};

function FormSubmit({ children, className = "" }: FormSubmitProps) {
  const { pending } = useFormStatus();
  return (
    <div>
      <Button
        type="submit"
        className={`bg-brand rounded-full font-medium text-white ${className}`}
      >
        {children}
      </Button>
    </div>
  );
}

export default FormSubmit;

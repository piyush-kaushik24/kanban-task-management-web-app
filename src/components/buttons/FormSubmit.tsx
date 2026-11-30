"use client";
import Button from "./button";
import { useFormStatus } from "react-dom";

type FormSubmitProps = {
  children: string;
};

function FormSubmit({ children }: FormSubmitProps) {
  const { pending } = useFormStatus();
  return (
    <div>
      <Button
        type="submit"
        className="bg-brand rounded-full px-10 py-2 text-white font-medium"
      >
        {children}
      </Button>
    </div>
  );
}

export default FormSubmit;

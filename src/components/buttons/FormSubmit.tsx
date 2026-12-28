import Loader from "../feedback/Loader";
import Button from "./button";
import { useFormStatus } from "react-dom";

type FormSubmitProps = {
  children: string;
  className?: string;
  text?: string;
};

function FormSubmit({ text, children, className = "" }: FormSubmitProps) {
  const { pending } = useFormStatus();
  return (
    <>
      {pending && <Loader />}
      <Button
        disabled={pending}
        type="submit"
        className={`${pending ? "cursor-not-allowed opacity-80" : ""} bg-brand w-full rounded-full py-2 font-medium text-white ${className}`}
      >
        {pending ? text : children}
      </Button>
    </>
  );
}

export default FormSubmit;

type ErrorMessageProps = {
    message : string
}
function ErrorMessage({message}:ErrorMessageProps) {
  return (
    <p
      role="alert"
      className="bg-danger rounded-lg border p-2 text-center font-medium text-white"
    >
      {message}
    </p>
  );
}

export default ErrorMessage
import Button from "../buttons/button";
import Dialog from "./Dialog";
type DeleteModelProps = {
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  text: string;
  text2: string;
  current?: string;
  onDelete: () => Promise<void>;
};
function DeleteModel({
  onOpen,
  isOpen,
  text,
  current,
  text2,
  onDelete,
}: DeleteModelProps) {
  return (
    <Dialog onOpen={onOpen} isOpen={isOpen}>
      <div className="space-y-4 p-4">
        <h2 className="text-title-lg text-danger">Delete this {text}? </h2>
        <p className="text-text-muted text-body">
          Are you sure you want to delete the ‘{current}’ {text2}
        </p>
        <div className="flex flex-col justify-between gap-4 *:rounded-full *:py-2 *:font-bold lg:flex-row">
          <Button
            onClick={() => {
              onDelete();
            }}
            className="bg-danger text-white lg:w-1/2"
          >
            Delete
          </Button>
          <Button
            onClick={() => onOpen(false)}
            className="text-brand bg-page lg:w-1/2"
          >
            Cancel
          </Button>
        </div>
      </div>
    </Dialog>
  );
}

export default DeleteModel;

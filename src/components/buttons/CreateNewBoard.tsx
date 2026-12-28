import Button from "./button";
type CreateNewBoardProps = {
  onBoardOpen: (status: boolean) => void;
};
function CreateNewBoard({ onBoardOpen }: CreateNewBoardProps) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="text-title-lg text-text-muted text-center">
        You currently have no boards. Create a new board to get started.
      </h1>
      <Button
        onClick={() => onBoardOpen(true)}
        className="bg-brand text-title-md mt-6 rounded-full p-4 text-white"
      >
        <span> + Add New Board</span>
      </Button>
    </main>
  );
}

export default CreateNewBoard;

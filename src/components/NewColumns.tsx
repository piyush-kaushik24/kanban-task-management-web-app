import Button from "./buttons/button";

type NewColumnProps = {
  onOpen: (status: boolean) => void;
};
function NewColumn({ onOpen }: NewColumnProps) {
  return (
    <Button
      onClick={() => onOpen(true)}
      className="text-text-muted text-title-xl bg-card mx-4 flex min-w-70 items-center justify-center rounded-lg"
    >
      + New Column
    </Button>
  );
}

export default NewColumn;

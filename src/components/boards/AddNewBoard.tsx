import Button from "@/components/buttons/button";
import IconSvg, { ICON } from "@/components/ui/Icons";
import Input from "@/components/forms/Input";
import { useState } from "react";
import FormSubmit from "../buttons/FormSubmit";
import { FormError } from "@/types/types";
import Dialog from "../overlays/Dialog";
import { addNewBoard } from "@/lib/actions";
import AlertModel from "../overlays/AlertModel";

type NewColumn = {
  id: string;
  name: string;
  title: string;
};
type AddNewBoardProps = {
  onBoardOpen: (status: boolean) => void;
  isOpen: boolean;
};
function AddNewBoard({ onBoardOpen, isOpen }: AddNewBoardProps) {
  const initailvalue = [
    {
      id: "col-1",
      name: "newcolumn",
      title: "Todo",
    },
    {
      id: "col-2",
      name: "newcolumn",
      title: "Doing",
    },
  ];
  const [column, setColumn] = useState<NewColumn[]>(initailvalue);

  const [error, setError] = useState<FormError | null>(null);

  const [form, setForm] = useState({
    board: "",
  });
  async function handleAddBoard(formdata: FormData) {
    const result = await addNewBoard(formdata);

    if (result?.error) {
      setError(result.error);
    } else {
      setForm({ board: "" });
      setColumn(initailvalue);
      onBoardOpen(false);
    }
  }
  function handleAddColumn() {
    const newColumn = {
      id: crypto.randomUUID(),
      name: "newcolumn",
      title: "",
    };
    setColumn((prev) => [...prev, newColumn]);
  }
  function handleDeleteColumn(id: string, index: number) {
    setColumn((prev) => prev.filter((item) => item.id !== id));
    if (error?.column) {
      setError({
        ...error,
        column: error.column.filter((_, i) => i !== index),
      });
    }
  }
  function handleColumnChange(id: string, value: string) {
    setColumn((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title: value } : item)),
    );
  }

  return (
    <div>
      {error?.form && <AlertModel key={error.form} message={error.form} />}
      <Dialog onOpen={onBoardOpen} isOpen={isOpen} title="Add New Board">
        <form action={handleAddBoard} onSubmit={() => setError(null)}>
          <Input
            type="text"
            id="add-new-board"
            value={form.board}
            name="newboard"
            label="Board Name"
            placeholder="Enter your Board name here"
            errorMessage={error?.board}
            onChange={(e) => {
              setError({ ...error, board: "" });
              setForm({ ...form, board: e.target.value });
            }}
          />

          <ul className="mt-6 flex flex-col gap-3">
            <p className="text-text-muted text-sm font-bold">Board Columns</p>
            {column.map((col, index) => (
              <li key={col.id} className="flex items-center gap-4">
                <Input
                  type="text"
                  name={col.name}
                  value={col.title}
                  id={`new-column-${col.id}`}
                  placeholder="Enter your Column name here"
                  aria-label={`Column ${index + 1}`}
                  errorMessage={error?.column?.[index]}
                  onChange={(e) => {
                    handleColumnChange(col.id, e.target.value);
                    if (error?.column) {
                      setError({
                        ...error,
                        column: error.column.map((err, i) =>
                          i === index ? "" : err,
                        ),
                      });
                    }
                  }}
                />
                <Button
                  type="button"
                  aria-label={`Remove Column${index + 1}`}
                  onClick={() => handleDeleteColumn(col.id, index)}
                >
                  <IconSvg icon={ICON.cross} />
                </Button>
              </li>
            ))}
          </ul>

          <Button
            type="button"
            onClick={handleAddColumn}
            className="bg-btn-secondary text-title-md text-brand mt-3 mb-6 flex w-full items-center justify-center gap-1 rounded-full py-4"
          >
            <span>+ Add New Column</span>
          </Button>
          <FormSubmit text="Creating..." className="w-full py-3">
            {error?.form ? "Try again" : "Create New Board"}
          </FormSubmit>
        </form>
      </Dialog>
    </div>
  );
}

export default AddNewBoard;

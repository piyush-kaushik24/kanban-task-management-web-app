"use client";
import { useState } from "react";
import Dialog from "./Dialog";
import Input from "./Input";
import Button from "./buttons/button";
import FormSubmit from "./buttons/FormSubmit";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";
import { Board, FormError } from "@/types/types";
import { editBoard } from "@/lib/actions";
type EditBoardProps = {
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  currentBoard: Board;
};
function EditBoard({ onOpen, isOpen, currentBoard }: EditBoardProps) {
  const [column, setColumn] = useState(currentBoard.columns);
  const [error, setError] = useState<FormError | null>(null);
  const [form, setForm] = useState({
    board: currentBoard.name,
  });
  async function handleEditBoard(formdata: FormData) {
    setError(null);

    const result = await editBoard(formdata);

    if (result?.error) {
      setError(result.error);
    } 
  }

  function handleAddColumn() {
    const newColumn = {
      id: -Date.now(),
      name: "",
      task: [],
    };
    setColumn((prev) => [...prev, newColumn]);
  }
  function handleDeleteColumn(id: number, index: number) {
    setColumn((prev) => prev.filter((item) => item.id !== id));
    if (error?.column) {
      setError({
        ...error,
        column: error.column.filter((_, i) => i !== index),
      });
    }
  }
  function handleColumnChange(id: number, value: string) {
    setColumn((prev) =>
      prev.map((item) => (item.id === id ? { ...item, name: value } : item)),
    );
  }

  return (
    <Dialog onOpen={onOpen} isOpen={isOpen}>
      <div className="flex flex-col gap-6 p-6">
        <p>Edit Board</p>
        <form action={handleEditBoard}>
          <Input
            type="text"
            id="add-new-board"
            value={form.board}
            name="board"
            label="Board Name"
            placeholder="Enter your Board name here"
            errorMessage={error?.board}
            onChange={(e) => {
              setError({ ...error, board: "" });
              setForm({ ...form, board: e.target.value });
            }}
          />
          <input type="hidden" name="boardId" value={currentBoard.id} />

          <ul className="mt-6 flex flex-col gap-3">
            <p className="-mb-2 text-sm">Board Columns</p>
            {column.map((col, index) => (
              <li key={col.id} className="flex items-center gap-4">
                <Input
                  type="text"
                  name="column"
                  value={col.name}
                  id={`new-column-${col.id}`}
                  placeholder="Enter your Column name here"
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
                <input
                  type="hidden"
                  name="colId"
                  value={typeof col.id === "number" && col.id > 0 ? col.id : ""}
                />
                <Button
                  type="button"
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
          <FormSubmit className="w-full py-3">Save Changes</FormSubmit>
        </form>
      </div>
    </Dialog>
  );
}

export default EditBoard;

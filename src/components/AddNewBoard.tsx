"use client";

import Button from "@/components/buttons/button";
import IconSvg from "@/components/IconSvg";
import Input from "@/components/Input";
import { ICON } from "@/constants/Icons";
import { addNewBoard } from "@/lib/actions";
import { useEffect, useRef, useState } from "react";
import FormSubmit from "./buttons/FormSubmit";
import { FormError } from "@/types/types";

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
  const [column, setColumn] = useState<NewColumn[] | []>([]);

  const [error, setError] = useState<FormError | null>(null);

  const [form, setForm] = useState({
    board: "",
  });
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  async function handleAddBoard(formdata: FormData) {
    setError(null);
    const result = await addNewBoard(formdata);

    if (result?.error) {
      setError(result.error);
    } else {
      setForm({ board: "" });
      setColumn([]);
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
    <dialog
      ref={dialogRef}
      onClose={() => onBoardOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onBoardOpen(false);
        }
      }}

      className="fixed top-1/2 left-1/2 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col"
    >
      <div className="flex flex-col gap-6 p-6">
        <p>Add New Board</p>
        <form action={handleAddBoard}>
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
            <p className="-mb-2 text-sm">Board Columns</p>
            {column.map((col, index) => (
              <li key={col.id} className="flex items-center gap-4">
                <Input
                  type="text"
                  name={col.name}
                  value={col.title}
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
          <FormSubmit className="w-full py-3">Create New Board</FormSubmit>
        </form>
      </div>
    </dialog>
  );
}

export default AddNewBoard;

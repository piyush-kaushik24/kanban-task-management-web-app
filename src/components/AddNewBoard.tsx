"use client";

import Button from "@/components/buttons/button";
import IconSvg from "@/components/IconSvg";
import Input from "@/components/Input";
import { ICON } from "@/constants/Icons";
import { addNewBoard } from "@/lib/actions";
import { useState } from "react";
import FormSubmit from "./buttons/FormSubmit";
import { FormError } from "@/types/types";

type NewColumn = {
  id: string;
  name: string;
  title: string;
};

function AddNewBoard() {
  const [column, setColumn] = useState<NewColumn[] | []>([]);

  const [error, setError] = useState<FormError | null>(null);

  const [form, setForm] = useState({
    board: "",
  });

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
    <dialog open={true} className="flex w-full flex-col gap-6">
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

        <ul className="flex flex-col gap-3">
          <p className="-mb-2 text-sm">Board Columns</p>
          {column.map((col, index) => (
            <li key={col.id} className="flex items-center gap-4">
              <Input
                type="text"
                name={col.name}
                value={col.title}
                id={`new-column-${col.id}`}
                placeholder="Enter your Board name here"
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
          className="bg-btn-secondary text-title-md text-brand flex items-center justify-center gap-1 rounded-full p-4"
        >
          <span>+ Add New Column</span>
        </Button>
        <FormSubmit>Create New Board</FormSubmit>
      </form>
    </dialog>
  );
}

export default AddNewBoard;

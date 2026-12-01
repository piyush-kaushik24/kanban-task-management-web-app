"use client";

import Button from "@/components/buttons/button";
import IconSvg from "@/components/IconSvg";
import Input from "@/components/Input";
import { ICON } from "@/constants/Icons";
import { useState } from "react";

function AddNewBoard() {
  const [column, setColumn] = useState([
    {
      id: 1,
    },
  ]);

  function handleAddColumn() {
    setColumn([...column, { id: column.length + 1 }]);
  }
  function handleDeleteColumn(id: number) {
    setColumn(column.filter((column) => column.id !== id));
  }

  return (
    <dialog open={true} className="flex w-full flex-col gap-6">
      <div>
        <p>Add New Board</p>

        <Input
          type="text"
          id="add-new-board"
          label="Board Name"
          placeholder="Enter your Board name here"
        />
      </div>

      <ul className="flex flex-col gap-3">
        <p className="-mb-2 text-sm">Board Columns</p>
        {column.map((column) => (
          <li key={column.id} className="flex items-center gap-4">
            <Input
              type="text"
              id={`new-column-${column.id}`}
              placeholder="Enter your Board name here"
            />
            <Button onClick={() => handleDeleteColumn(column.id)}>
              <IconSvg icon={ICON.cross} />
            </Button>
          </li>
        ))}
      </ul>

      <Button
        onClick={handleAddColumn}
        className="bg-btn-secondary text-title-md text-brand flex items-center justify-center gap-1 rounded-full p-4"
      >
        <span>+ Add New Column</span>
      </Button>
      <Button className="bg-brand text-title-md flex items-center justify-center gap-1 rounded-full p-4 text-white">
        Create New Board
      </Button>
    </dialog>
  );
}

export default AddNewBoard;

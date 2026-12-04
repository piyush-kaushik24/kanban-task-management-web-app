"use client";

import Input from "@/components/Input";

function AddNewTask() {
  return (
    <div>
      <dialog open className="w-full">
        <h2>Add New Task</h2>
        <Input label="Title" />
        <label htmlFor="description"></label>
        <textarea
          name="task-description"
          id="description"
          placeholder="e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little."
          className="ring-border rounded-lg px-4 py-1.5 ring-2 min-h-28 w-full"
        ></textarea>
        <p>Subtasks</p>
        

      
      </dialog>
    </div>
  );
}

export default AddNewTask;

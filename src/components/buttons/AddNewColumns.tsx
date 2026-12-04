import AddNewBoard from "../AddNewBoard";
import Button from "./button";
import IconSvg from "../IconSvg";
import { ICON } from "@/constants/Icons";

function AddNewColumns() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4">
      <h1 className="text-title-lg text-text-muted text-center">
        This board is empty. Create a new column to get started.
      </h1>
      <Button className="bg-brand text-title-md mt-6 flex items-center gap-1 rounded-full p-4 text-white">
        <IconSvg icon={ICON.addTaskMobile} className="h-2" />
        <span>Add New Column</span>
      </Button>
      <AddNewBoard />
    </main>
  );
}

export default AddNewColumns;

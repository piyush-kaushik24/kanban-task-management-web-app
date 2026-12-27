"use client";
import Header from "./Header";
import { Board } from "@/types/types";
import { useOptimistic, useState } from "react";
import Columns from "./Columns";
import AddNewBoard from "./AddNewBoard";
import SideBar from "./SideBar";
import Button from "./buttons/button";
import IconSvg, { ICON } from "@/components/Icons";
import { ThemeContext } from "@/context/ThemeContext";
type BoardContainerProps = {
  boards: Board[];
};
function BoardContainer({ boards }: BoardContainerProps) {
  const [boardSelected, setBoardSelected] = useState(boards[0].id);
  const [isBoardMenuOpen, setIsBoardMenuOpen] = useState(false);
  const [isEditingBoard, setIsEditingBoard] = useState(false);
  // const [theme, setTheme] = useLocalStorage("theme", false);
  const [theme, setTheme] = useState(false);
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  function handleBoard(id: number) {
    setBoardSelected(id);
  }
  function handleAddBoardMenu(status: boolean) {
    setIsBoardMenuOpen(status);
  }
  function handleEditBoard(status: boolean) {
    setIsEditingBoard(status);
  }

  function toggleTheme() {
    setTheme((prev) => !prev);
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={`grid ${isSidebarVisible ? "lg:grid-cols-[20rem_1fr]" : "lg:grid-cols-1"} h-dvh grid-cols-1 overflow-hidden`}
      >
        <SideBar
          board={boards}
          selectedBoard={boardSelected}
          onBoardSelect={handleBoard}
          onAddBoard={handleAddBoardMenu}
          isVisible={isSidebarVisible}
          onVisible={() => setIsSidebarVisible(!isSidebarVisible)}
        />

        <div className="flex min-h-0 min-w-0 flex-col">
          <Header
            board={boards}
            boardSelected={boardSelected}
            onBoardSelect={handleBoard}
            onAddBoard={handleAddBoardMenu}
            isOpen={isEditingBoard}
            onOpen={handleEditBoard}
            isVisible={isSidebarVisible}
          />

          <Columns
            board={boards}
            boardSelected={boardSelected}
            onOpen={handleEditBoard}
          />
        </div>
      </div>
      {!isSidebarVisible && (
        <Button
          onClick={() => setIsSidebarVisible(true)}
          aria-label="Show sidebar"
          className="bg-brand hover:bg-brand-hover fixed bottom-4 left-0 hidden h-12 w-14 items-center justify-center rounded-r-full text-white lg:flex"
        >
          <IconSvg icon={ICON.showSidebar} className="h-3.5 w-4" />
        </Button>
      )}

      {/* <AddNewColumns /> */}
  
        <AddNewBoard
          onBoardOpen={handleAddBoardMenu}
          isOpen={isBoardMenuOpen}
        />
     
    </ThemeContext.Provider>
  );
}

export default BoardContainer;

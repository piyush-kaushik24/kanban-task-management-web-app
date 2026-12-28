"use client";
import Header from "../layout/Header";
import { AuthUser, Board } from "@/types/types";
import { useState } from "react";
import Columns from "./Columns";
import AddNewBoard from "./AddNewBoard";
import SideBar from "../layout/SideBar";
import Button from "../buttons/button";
import IconSvg, { ICON } from "@/components/ui/Icons";
import { ThemeContext } from "@/context/ThemeContext";
import CreateNewBoard from "../buttons/CreateNewBoard";
import { useLocalStorage } from "@/hook/useLocalStorage";
type BoardContainerProps = {
  boards: Board[];
  user: AuthUser;
  initialTheme: boolean;
};
function BoardContainer({ boards, user, initialTheme }: BoardContainerProps) {
  // const [boardSelected, setBoardSelected] = useState<number | null>(
  //   boards[0]?.id ?? null,
  // );
  const [boardSelected, setBoardSelected] = useLocalStorage(
    "board",
    boards[0]?.id ?? null,
  );

  const activeBoardId = boards.some((b) => b.id === boardSelected)
    ? boardSelected
    : (boards[0]?.id ?? null);
  const [isBoardMenuOpen, setIsBoardMenuOpen] = useState(false);
  const [isEditingBoard, setIsEditingBoard] = useState(false);
  const [theme, setTheme] = useState(initialTheme);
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
    setTheme((prev) => {
      const next = !prev;
      document.cookie = `theme=${next ? "dark" : "light"}; path=/; max-age=31536000; SameSite=Lax`;
      return next;
    });
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div
        className={`grid ${isSidebarVisible ? "lg:grid-cols-[20rem_1fr]" : "lg:grid-cols-1"} h-dvh grid-cols-1 overflow-hidden`}
      >
        <SideBar
          board={boards}
          selectedBoard={activeBoardId}
          onBoardSelect={handleBoard}
          onAddBoard={handleAddBoardMenu}
          isVisible={isSidebarVisible}
          onVisible={() => setIsSidebarVisible(!isSidebarVisible)}
          user={user}
        />

        <div className="flex min-h-0 min-w-0 flex-col">
          <Header
            board={boards}
            boardSelected={activeBoardId}
            onBoardSelect={handleBoard}
            onAddBoard={handleAddBoardMenu}
            isOpen={isEditingBoard}
            onOpen={handleEditBoard}
            isVisible={isSidebarVisible}
            user={user}
          />
          {!boardSelected || boards.length === 0 ? (
            <CreateNewBoard onBoardOpen={handleAddBoardMenu} />
          ) : (
            <Columns
              board={boards}
              boardSelected={activeBoardId}
              onOpen={handleEditBoard}
            />
          )}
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

      <AddNewBoard onBoardOpen={handleAddBoardMenu} isOpen={isBoardMenuOpen} />
    </ThemeContext.Provider>
  );
}

export default BoardContainer;

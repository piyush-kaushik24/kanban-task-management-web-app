import IconSvg, { ICON } from "@/components/Icons";
import { useState } from "react";
import Button from "./buttons/button";
import { Board, FormError, MenuProps } from "@/types/types";
import AddNewTask from "./AddNewTask";
import ActionsMenu from "./ActionsMenu";
import EditBoard from "./EditBoard";
import { deleteBoard } from "@/lib/actions";
import DeleteModel from "./DeleteModel";
import { logOut } from "@/lib/auth";
import NavbarMobile from "./NavbarMobile";
import LogoDesktop from "./LogoDesktop";
import AlertModel from "./AlertModel";
type HeaderProps = {
  board: Board[];
  boardSelected: number | null;
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  isVisible: boolean;
};

function Header({
  board,
  boardSelected,
  onBoardSelect,
  onAddBoard,
  onOpen,
  isOpen,
  isVisible,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);
  const [boardId, setBoardId] = useState<number | null>(null);

  const [isActionMenu, setIsActionMenu] = useState(false);
  const [isDeleteModel, setIsDeleteModel] = useState(false);
  const [error, setError] = useState<FormError | null>(null);

  async function handleLogOut() {
    const result = await logOut();
  }

  const findBoard = board.find((b) => b.id === boardSelected);
  const currentBoard = findBoard?.name ?? "";
  function handleBoardMenu(status: boolean) {
    setIsMenuOpen(status);
  }
  function handleSelectedBoard(id: number) {
    setBoardId(id);
  }
  function handleActionMenu(status: boolean) {
    setIsActionMenu(status);
  }
  function handleDeleteModel(status: boolean) {
    setIsDeleteModel(status);
  }
  async function handleDeleteBoard() {
    if (!boardSelected) {
      return;
    }
    setError(null);
    const result = await deleteBoard(boardSelected);
    if (result?.error) {
      setError(result.error);
    }
  }
  const menuItems: MenuProps[] = [
    {
      label: "Edit Board",
      onClick: () => onOpen(true),
    },
    {
      label: "Delete Board",
      variant: "danger",
      onClick: () => setIsDeleteModel(true),
    },
  ];

  return (
    <div className="border-border relative flex min-h-0 border-b-2">
      {error?.form && <AlertModel key={error.form} message={error.form} />}
      {!isVisible && <LogoDesktop className="border-border border-r-2" />}
      <header className="bg-card flex w-full items-center justify-between p-4 lg:p-6">
        <div className="flex items-center gap-2">
          <IconSvg icon={ICON.logoMobile} className="h-6 lg:hidden" />
          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-2 lg:pointer-events-none"
          >
            <span className="text-title-lg xl:text-title-xl lg:text-xl">
              <h1> {findBoard ? currentBoard : "No boards"} </h1>
            </span>

            <IconSvg
              icon={isMenuOpen ? ICON.chevronUp : ICON.chevronDown}
              className="lg:hidden"
            />
          </Button>
        </div>
        <div className="flex items-center gap-3 md:gap-6">
          <Button
            className="bg-brand flex items-center justify-center gap-2 rounded-full px-4 py-2"
            onClick={() => setIsTaskMenuOpen(true)}
          >
            <IconSvg icon={ICON.addTaskMobile} />
            <span className="text-title-md sr-only text-white lg:not-sr-only">
              Add New Task
            </span>
          </Button>
          <Button aria-label="Log out" onClick={handleLogOut}>
            <IconSvg className="text-danger" icon={ICON.logOut} />
          </Button>

          <Button
            aria-label="Board actions"
            aria-expanded={isActionMenu}
            onClick={() => setIsActionMenu(true)}
          >
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>

      <AddNewTask
        board={board}
        boardSelected={boardSelected}
        onOpen={setIsTaskMenuOpen}
        isOpen={isTaskMenuOpen}
      />

      {isMenuOpen && (
        <NavbarMobile
          board={board}
          onBoardSelect={onBoardSelect}
          onAddBoard={onAddBoard}
          onMenuOpen={handleBoardMenu}
          isMenuOpen={isMenuOpen}
          selectedBoard={boardId}
          onSelect={handleSelectedBoard}
        />
      )}
      {isActionMenu && (
        <ActionsMenu
          onClose={handleActionMenu}
          // onDelete={handleDeleteBoard}
          menu={menuItems}
          className="absolute top-13 right-2 translate-y-5"
        />
      )}

      {findBoard && (
        <EditBoard isOpen={isOpen} onOpen={onOpen} currentBoard={findBoard} />
      )}
      {isDeleteModel && (
        <DeleteModel
          text="board"
          text2="board? This action will remove all columns and tasks and cannot be reversed."
          current={findBoard?.name}
          isOpen={isDeleteModel}
          onOpen={handleDeleteModel}
          onDelete={handleDeleteBoard}
        />
      )}
    </div>
  );
}

export default Header;

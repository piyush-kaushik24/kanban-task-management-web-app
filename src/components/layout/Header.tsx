import IconSvg, { ICON } from "@/components/ui/Icons";
import { useEffect, useState } from "react";
import Button from "../buttons/button";
import { AuthUser, Board, FormError, MenuProps } from "@/types/types";
import AddNewTask from "../tasks/AddNewTask";
import ActionsMenu from "../menus/ActionsMenu";
import EditBoard from "../boards/EditBoard";
import { deleteBoard } from "@/lib/actions";
import DeleteModel from "../overlays/DeleteModel";
import { logOut } from "@/lib/auth";
import NavbarMobile from "./NavbarMobile";
import LogoDesktop from "./LogoDesktop";
import AlertModel from "../overlays/AlertModel";
import Loader from "../feedback/Loader";
type HeaderProps = {
  board: Board[];
  boardSelected: number | null;
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  isVisible: boolean;
  user: AuthUser;
};

function Header({
  board,
  boardSelected,
  onBoardSelect,
  onAddBoard,
  onOpen,
  isOpen,
  isVisible,
  user,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState(false);

  const [isActionMenu, setIsActionMenu] = useState(false);
  const [isDeleteModel, setIsDeleteModel] = useState(false);
  const [error, setError] = useState<FormError | null>(null);
  const [showLoader, setShowLoader] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    function handleBreakpointChange(e: MediaQueryListEvent) {
      if (e.matches) {
        setIsMenuOpen(false);
      }
    }

    mediaQuery.addEventListener("change", handleBreakpointChange);
    return () =>
      mediaQuery.removeEventListener("change", handleBreakpointChange);
  }, []);

  async function handleLogOut() {
    setError(null);
    setShowLoader(true);
    const result = await logOut();

    if (result.error) {
      setError(result.error);
    }
    setShowLoader(false);
  }

  const findBoard = board.find((b) => b.id === boardSelected);
  const currentBoard = findBoard?.name ?? "";
  function handleBoardMenu(status: boolean) {
    setIsMenuOpen(status);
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
    setShowLoader(true);

    const result = await deleteBoard(boardSelected);
    if (result?.error) {
      setError(result.error);
    }
    setIsDeleteModel(false);
    setShowLoader(false);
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
    <div className="border-border relative flex min-h-0 shrink-0 border-b-2">
      {error?.form && <AlertModel key={error.form} message={error.form} />}
      {!isVisible && <LogoDesktop className="border-border border-r-2" />}
      <header className="bg-card flex w-full min-w-0 flex-1 items-center justify-between gap-4 p-4 lg:p-6">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <IconSvg icon={ICON.logoMobile} className="h-6 shrink-0 lg:hidden" />
          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex min-w-0 flex-1 items-center gap-2 lg:pointer-events-none lg:hidden"
          >
            <span className="text-title-lg xl:text-title-xl min-w-0 truncate lg:text-xl">
              {findBoard ? currentBoard : "No boards"}
            </span>

            <IconSvg
              icon={isMenuOpen ? ICON.chevronUp : ICON.chevronDown}
              className="lg:hidden"
            />
          </Button>
          <h1 className="text-title-lg xl:text-title-xl hidden min-w-0 truncate lg:block lg:text-xl">
            {findBoard ? currentBoard : "No boards"}
          </h1>
        </div>
        <div className="lg::gap-6 flex shrink-0 items-center gap-3">
          <Button
            disabled={!findBoard}
            className={`${!findBoard || findBoard.columns.length === 0 ? "cursor-not-allowed opacity-50" : ""} bg-brand flex items-center justify-center gap-2 rounded-full px-4 lg:py-3.5`}
            onClick={() => setIsTaskMenuOpen(true)}
          >
            <span className="text-xl font-bold text-white lg:hidden">+</span>
            <span className="text-title-md sr-only text-white lg:not-sr-only">
              + Add New Task
            </span>
          </Button>
          <Button aria-label="Log out" onClick={handleLogOut}>
            <IconSvg className="text-danger" icon={ICON.logOut} />
          </Button>

          <Button
            disabled={!findBoard}
            aria-label="Board actions"
            aria-expanded={isActionMenu}
            onClick={() => setIsActionMenu(true)}
            className={`${!findBoard ? "cursor-not-allowed" : ""}`}
          >
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>
      {showLoader && <Loader />}
      {error?.form && <AlertModel message={error.form} />}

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
          selectedBoard={boardSelected}
          user={user}
        />
      )}
      {isActionMenu && (
        <ActionsMenu
          onClose={handleActionMenu}
          menu={menuItems}
          className="absolute top-13 right-2 translate-y-5"
        />
      )}

      {findBoard && (
        <EditBoard
          key={findBoard.id}
          isOpen={isOpen}
          onOpen={onOpen}
          currentBoard={findBoard}
        />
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

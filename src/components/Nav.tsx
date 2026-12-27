import Button from "./buttons/button";

import IconSvg, { ICON } from "@/components/Icons";
import ThemeToggle from "./ThemeToggle";
import { Board } from "@/types/types";
import SidebarButton from "./buttons/SideBarButton";

type NavProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  selectedBoard: number | null;
  onMenuOpen?: (status: boolean) => void;
  onSelect?: (id: number) => void;
  onVisible?: () => void;
  isVisible?: boolean;
};
function Nav({
  board,
  onBoardSelect,
  onAddBoard,
  onSelect,
  onMenuOpen,
  selectedBoard,
  isVisible,
  onVisible,
}: NavProps) {
  const boardsTotal = board.length;
  return (
    <nav className="bg-card text-text-muted text-title-md flex w-66 flex-col gap-3 py-4 pr-4 lg:flex lg:h-full lg:w-full lg:justify-between lg:pl-0">
      <div>
        <p className="text-title-sm px-7.5 pb-5">
          ALL BOARDS ( {boardsTotal} )
        </p>

        <ul className="h-60 space-y-2 overflow-y-auto pl-1.5">
          {board.map(({ id, name }) => (
            <li key={id} className="mt-2">
              <button
                aria-pressed={id === selectedBoard}
                type="button"
                className={`${id === selectedBoard ? "bg-brand text-white focus-visible:outline-white" : "hover:bg-btn-secondary text-text-muted hover:text-brand"} flex h-12 w-full items-center gap-3 rounded-r-full px-6 focus-visible:rounded-r-full focus-visible:-outline-offset-4`}
                onClick={() => {
                  onBoardSelect(id);
                  onSelect?.(id);
                  onMenuOpen?.(false);
                }}
              >
                <IconSvg icon={ICON.board} />
                <span>{name}</span>
              </button>
            </li>
          ))}
        </ul>
        <Button
          className="text-brand mb-2 flex w-full gap-3 rounded-r-full py-4 pl-7.5 hover:bg-white focus-visible:rounded-r-full focus-visible:-outline-offset-4"
          onClick={() => {
            onAddBoard(true);
            onMenuOpen?.(false);
          }}
        >
          <IconSvg icon={ICON.board} />
          <span> + Create New Board</span>
        </Button>
      </div>
      <div className="space-y-2">
        <ThemeToggle />

        {onVisible && (
          <SidebarButton
            onClick={onVisible}
            text="Hide Sidebar"
            icon={isVisible ? ICON.hideSidebar : ICON.showSidebar}
          />
        )}
      </div>
    </nav>
  );
}

export default Nav;

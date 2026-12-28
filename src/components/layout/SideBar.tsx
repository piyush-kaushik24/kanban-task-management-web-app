import { AuthUser, Board } from "@/types/types";
import Nav from "./Nav";
import LogoDesktop from "./LogoDesktop";
type SideBarProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
  onAddBoard: (status: boolean) => void;
  selectedBoard: number | null;
  onVisible: () => void;
  isVisible: boolean;
  user: AuthUser;
};
function SideBar({
  board,
  onBoardSelect,
  onAddBoard,
  selectedBoard,
  isVisible,
  onVisible,
  user,
}: SideBarProps) {
  return (
    <aside
      className={`${isVisible ? "translate-x-0" : "pointer-events-none invisible lg:absolute lg:-translate-x-full"} border-r-border pointer-events-none hidden h-full flex-col border-r-2 transition-all duration-300 ease-in-out lg:pointer-events-auto lg:flex`}
    >
      <LogoDesktop />
      <Nav
        board={board}
        onAddBoard={onAddBoard}
        onBoardSelect={onBoardSelect}
        selectedBoard={selectedBoard}
        onVisible={onVisible}
        isVisible={isVisible}
        user={user}
      />
    </aside>
  );
}

export default SideBar;

import { Board } from "@/types/types";
import IconSvg from "./IconSvg";
import { ICON } from "@/constants/Icons";

type BoardMenuProps = {
  board: Board[];
  onBoardSelect: (id: number) => void;
};

function BoardMenu({ board, onBoardSelect }: BoardMenuProps) {
  const boardsTotal = board.length;
  return (
    <ul className="bg-card text-text-muted text-title-md absolute top-full left-1/2 mt-4 flex h-80.5 w-66 -translate-x-1/2 flex-col gap-3 rounded-xl py-4 pr-4">
      <p>ALL BOARDS ( {boardsTotal} )</p>
      {board.map(({ id,name }) => (
        <li key={id}>
          <button  
            type="button"
            className="flex h-12 w-full items-center gap-3"
            onClick={() => onBoardSelect(id)}
          >
            <IconSvg icon={ICON.board} />
            <p>{name}</p>
          </button>
        </li>
      ))}
    </ul>
  );
}

export default BoardMenu;

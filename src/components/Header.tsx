"use client";
import { ICON } from "@/constants/Icons";
import IconSvg from "./IconSvg";
import { useState } from "react";
import Button from "./buttons/button";
import { Board } from "@/types/types";
import BoardMenu from "./BoardMenu";
type HeaderProps = {
  board: Board[];
  boardSelected: number;
  onBoardSelect: (id: number) => void;
};

function Header({ board, boardSelected, onBoardSelect }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative">
      <header className="bg-card flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <IconSvg icon={ICON.logoMobile} className="h-6" />
          {board.map(({ id, name }) => (
            <div key={id}>
              {boardSelected === id && <p className="text-title-xl">{name}</p>}
            </div>
          ))}

          <Button
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="h-1"
          >
            {isMenuOpen ? (
              <IconSvg icon={ICON.chevronUp} />
            ) : (
              <IconSvg icon={ICON.chevronDown} />
            )}
          </Button>
        </div>
        <div className="flex items-center gap-3">
          <Button className="bg-brand flex h-8 w-12 items-center justify-center rounded-full">
            <IconSvg icon={ICON.addTaskMobile} />
          </Button>

          <Button className="h-4">
            <IconSvg icon={ICON.verticalEllipsis} />
          </Button>
        </div>
      </header>
      {isMenuOpen && <BoardMenu board={board} onBoardSelect={onBoardSelect} />}
    </div>
  );
}

export default Header;

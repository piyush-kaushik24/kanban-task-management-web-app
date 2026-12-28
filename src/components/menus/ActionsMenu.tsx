import { useEffect, useRef } from "react";
import Button from "../buttons/button";
import { MenuProps } from "@/types/types";

type ActionMenuProps = {
  onClose: (status: boolean) => void;
  menu: MenuProps[];
  className: string;
  onOpen?: (status: boolean) => void;
};

function ActionsMenu({ onClose, menu, className, onOpen }: ActionMenuProps) {
  const actionRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const action = actionRef.current;
      if (!action?.contains(e.target as Node)) {
        onClose(false);
      }
    }
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [onClose]);

  return (
    <nav
      ref={actionRef}
      className={`${className} bg-card shadow-dropdown text-text-muted w-40 rounded-lg p-4 dark:bg-black`}
    >
      <ul className="space-y-4">
        {menu.map((action) => (
          <li key={action.label}>
            <Button
              className={`${action.variant === "danger" ? "text-danger" : ""}`}
              onClick={() => {
                onClose(false);
                action.onClick();
                onOpen?.(false);
              }}
            >
              {action.label}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default ActionsMenu;

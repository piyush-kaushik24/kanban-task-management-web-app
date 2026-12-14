"use client";
import { useEffect, useRef } from "react";
import Button from "./buttons/button";
type ActionMenuProps = {
  onEdit: (status: boolean) => void;
  onAction: (status: boolean) => void;
};
function ActionMenu({ onEdit, onAction }: ActionMenuProps) {
  const actionRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const action = actionRef.current;
      if (!action?.contains(e.target as Node)) {
        onAction(false);
      }
    }
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [onAction]);

  const menu = ["Edit Task", " Delete Task "] as const;
  return (
    <nav
      ref={actionRef}
      className="bg-card shadow-dropdown text-text-muted absolute top-20 right-10 w-1/2 rounded-lg p-4"
    >
      <ul className="space-y-4">
        {menu.map((action) => (
          <li key={action}>
            <Button
              onClick={() => {
                onAction(false);
                onEdit(true);
              }}
            >
              {action}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default ActionMenu;

import { ReactNode, useEffect, useRef } from "react";

type DialogProps = {
  children: ReactNode;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
};

function Dialog({ children, onOpen, isOpen }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);
  return (
    <dialog
      ref={dialogRef}
      onClose={() => onOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onOpen(false);
        }
      }}
      className="fixed top-1/2 left-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-xl"
    >
      {children}
    </dialog>
  );
}

export default Dialog;

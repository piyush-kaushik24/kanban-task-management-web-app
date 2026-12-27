import { ReactNode, useEffect, useId, useRef } from "react";

type DialogProps = {
  children: ReactNode;
  onOpen: (status: boolean) => void;
  isOpen: boolean;
  title?: string;
};

function Dialog({ children, onOpen, isOpen, title }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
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
      aria-labelledby={title ? titleId : undefined}
      ref={dialogRef}
      onClose={() => onOpen(false)}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onOpen(false);
        }
      }}
      className="fixed top-1/2 left-1/2 w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-xl backdrop:bg-black/50 md:max-w-lg"
    >
      <div className="bg-card space-y-6 p-6">
        {title && (
          <h2 id={titleId} className="text-title-lg text-text-main">
            {title}
          </h2>
        )}

        {children}
      </div>
    </dialog>
  );
}

export default Dialog;

"use client";
import { useEffect, useRef } from "react";
import IconSvg, { ICON } from "@/components/ui/Icons";

function Loader() {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(e) => e.preventDefault()}
      onClose={(e) => e.stopPropagation()}
      aria-label="Loading"
      className="m-auto overflow-hidden border-0 bg-transparent p-0 outline-none backdrop:bg-black/60"
    >
      <IconSvg icon={ICON.loader} className="animate-spin text-white" />
    </dialog>
  );
}

export default Loader;

"use client";
import { useEffect, useRef, useState } from "react";

type AlertModelProps = {
  message: string;
};

function AlertModel({ message }: AlertModelProps) {
  const [isOpen, setIsOpen] = useState(true);
  const alertRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = alertRef.current;
    if (el && !el.matches(":popover-open")) {
      el.showPopover();
    }

    const timer = setTimeout(() => {
      el?.hidePopover();
      setIsOpen(false);
    }, 5000);

    return () => {
      clearTimeout(timer);
      if (el?.matches(":popover-open")) {
        el.hidePopover();
      }
    };
  }, [message]);

  if (!isOpen) return null;

  return (
    <p
      ref={alertRef}
      popover="manual"
      role="alert"
      className="bg-danger fixed top-5 left-1/2 m-0 -translate-x-1/2 rounded-lg border p-4 text-center font-medium text-white"
    >
      {message}
    </p>
  );
}

export default AlertModel;

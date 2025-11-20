"use client";

import { useEffect, useState } from "react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
  variant?: "success" | "error" | "info";
}

export default function Toast({ message, onClose, variant = "info" }: ToastProps) {
  const [visible, setVisible] = useState(!!message);
  useEffect(() => {
    if (!message) return;
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      onClose();
    }, 2500);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message || !visible) return null;

  const base = "fixed bottom-6 right-6 rounded-xl px-4 py-3 shadow-lg text-sm";
  const styles =
    variant === "success"
      ? "bg-green-500/90 text-white"
      : variant === "error"
      ? "bg-red-500/90 text-white"
      : "bg-midnight/90 border border-white/10 text-white";

  return (
    <div className={`${base} ${styles}`}>
      {message}
    </div>
  );
}

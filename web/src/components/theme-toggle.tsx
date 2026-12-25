"use client";
import { Moon, Sun } from "lucide-react";

/** Đổi sáng, tối. Máy chủ đọc cookie sc_theme ở layout gốc nên trang không bị chớp khi tải. */
export function ThemeToggle({ className, label }: { className: string; label?: boolean }) {
  const flip = () => {
    const el = document.documentElement, next = el.dataset.theme === "dark" ? "light" : "dark";
    el.dataset.theme = next;
    document.cookie = `sc_theme=${next}; path=/; max-age=31536000; samesite=lax`;
  };
  const text = label ? undefined : "sr";
  return (
    <button type="button" className={`theme ${className}`} onClick={flip}>
      <span className="to-dark"><Moon aria-hidden="true" /><span className={text}>Chế độ tối</span></span>
      <span className="to-light"><Sun aria-hidden="true" /><span className={text}>Chế độ sáng</span></span>
    </button>
  );
}

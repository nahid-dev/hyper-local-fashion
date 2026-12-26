"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  ariaLabel?: string;
}

export default function Drawer({
  open,
  onClose,
  title,
  subtitle,
  icon,
  children,
  footer,
  ariaLabel,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel: bottom sheet on mobile & tablet, right sidebar on desktop (lg+) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel ?? title}
        className="fixed z-50 inset-x-0 bottom-0 lg:inset-y-0 lg:left-auto lg:right-0 w-full lg:max-w-md max-h-[85vh] lg:max-h-none lg:h-full bg-surface border-t lg:border-t-0 lg:border-l border-border rounded-t-2xl lg:rounded-none shadow-2xl flex flex-col animate-in slide-in-from-bottom lg:slide-in-from-right duration-250"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile & tablet drag handle */}
        <div className="lg:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <span className="w-10 h-1 rounded-full bg-border" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 lg:py-5 border-b border-border shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            {icon ? (
              <div className="bg-primary/10 text-primary p-2 rounded shrink-0">
                {icon}
              </div>
            ) : null}
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-text-primary truncate">
                {title}
              </h2>
              {subtitle ? (
                <p className="text-xs text-text-secondary truncate mt-0.5">
                  {subtitle}
                </p>
              ) : null}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 min-h-0">
          {children}
        </div>

        {/* Sticky footer */}
        {footer ? (
          <div className="border-t border-border bg-surface px-4 sm:px-6 py-4 shrink-0">
            {footer}
          </div>
        ) : null}
      </div>
    </>
  );
}

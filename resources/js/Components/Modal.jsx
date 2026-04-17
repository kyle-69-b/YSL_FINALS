import { useState } from 'react';

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/75 z-[500] flex items-center justify-center backdrop-blur-[4px]"
      onClick={onClose}
    >
      <div
        className="bg-ysl-char border border-border-gold p-10 w-[560px] max-w-[95vw] max-h-[90vh] overflow-y-auto relative animate-page-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-4 right-5 bg-transparent border-none text-xl text-text-muted leading-none hover:text-text"
          onClick={onClose}
        >
          ✕
        </button>
        {children}
      </div>
    </div>
  );
}

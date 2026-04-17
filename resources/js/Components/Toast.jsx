import { useState, useEffect, useCallback } from 'react';
import { usePage } from '@inertiajs/react';

export default function Toast() {
  const { flash } = usePage().props;
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

  useEffect(() => {
    if (flash?.toast) {
      addToast(flash.toast.message, flash.toast.type);
    }
  }, [flash?.toast, addToast]);

  // Expose globally for imperative use
  useEffect(() => {
    window.__addToast = addToast;
  }, [addToast]);

  const typeStyles = {
    success: 'border-status-success/30 text-status-success',
    error: 'border-status-danger/30 text-status-danger',
    info: 'border-gold/30 text-gold',
  };

  return (
    <div className="fixed bottom-8 right-8 z-[999] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`bg-ysl-char border px-5 py-3.5 text-[10px] tracking-[0.1em] min-w-[240px] animate-toast-in flex items-center gap-2.5 ${
            typeStyles[toast.type] || typeStyles.info
          }`}
        >
          {toast.type === 'success' && '✓'}
          {toast.type === 'error' && '✕'}
          {toast.type === 'info' && '●'}
          {toast.message}
        </div>
      ))}
    </div>
  );
}

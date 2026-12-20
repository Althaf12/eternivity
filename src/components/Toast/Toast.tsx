import React, { useEffect } from 'react';
import { CircleAlert, CircleCheck, Info } from 'lucide-react';
import styles from './Toast.module.css';

export interface ToastData {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  message?: string;
  duration?: number;
}

interface ToastProps {
  toast: ToastData;
  onRemove: (id: string) => void;
}

const icons = {
  success: CircleCheck,
  info: Info,
  error: CircleAlert,
};

function Toast({ toast, onRemove }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  const Icon = icons[toast.type];

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`} role={toast.type === 'error' ? 'alert' : 'status'}>
      <Icon size={18} strokeWidth={1.5} className={styles['toast-icon']} />
      <div className={styles['toast-content']}>
        <div className={styles['toast-title']}>{toast.title}</div>
        {toast.message && <div className={styles['toast-message']}>{toast.message}</div>}
      </div>
    </div>
  );
}

interface ToastContainerProps {
  toasts: ToastData[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className={styles['toast-container']}>
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

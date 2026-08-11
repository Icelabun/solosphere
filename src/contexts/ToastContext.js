import React, { createContext, useContext, useState, useCallback } from 'react';
import Toast from '../ui/Toast';

const ToastContext = createContext(null);

export const useToast = () => useContext(ToastContext);

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message, options = {}) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
    const toast = { id, message, type: options.type || 'info', duration: options.duration || 4000 };
    setToasts((t) => [toast, ...t]);
    return id;
  }, []);

  const remove = useCallback((id) => {
    setToasts((t) => t.filter(x => x.id !== id));
  }, []);

  const value = { push, remove };

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div id="toast-root" style={{ position: 'fixed', top: 12, right: 12, zIndex: 1400 }}>
        {toasts.map(t => (
          <Toast key={t.id} message={t.message} type={t.type} duration={t.duration} onClose={() => remove(t.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export default ToastContext;

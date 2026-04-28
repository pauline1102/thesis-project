
import React, { createContext, useContext, useState } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';

type ToastMessage = { id: number; header: string; message: string };
type ToastContextType = { addToast: (header: string, message: string) => void };

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const addToast = (header: string, message: string ) => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, header, message }]);
    };

    const removeToast = (id: number) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <ToastContainer position="bottom-end" className="p-3" style={{ zIndex: 9999 }}>
                {toasts.map((t) => (
                    <Toast key={t.id} onClose={() => removeToast(t.id)} delay={9000} autohide >
                        <Toast.Header>
                            <strong className="me-auto">{t.header}</strong>
                        </Toast.Header>
                        <Toast.Body>
                            {t.message}
                        </Toast.Body>
                    </Toast>
                ))}
            </ToastContainer>
        </ToastContext.Provider>
    );
};

export const useToasts = () => {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToasts must be used within ToastProvider");
    return context;
};
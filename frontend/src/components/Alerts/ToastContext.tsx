
import { createContext, useContext, useState } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import type { ProviderProps } from './ContextProps';
import "../../styles/Toast.css";

type ToastMessage = { id: number; header: string; message: string };
type ToastContextType = { addToast: (header: string, message: string) => void };

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function ToastProvider(props: ProviderProps) {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    function addToast(header: string, message: string) {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, header, message }]);
    };

    function removeToast(id: number) {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {props.children}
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

export function useToasts() {
    const context = useContext(ToastContext);
    if (!context) throw new Error("useToasts must be used within ToastProvider");
    return context;
};
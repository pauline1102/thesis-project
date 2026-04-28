import React, { createContext, useContext, useState } from 'react';
import { Alert, AlertHeading, Button } from 'react-bootstrap';

type AlertMessage = { header?: string; message: string };
type AlertContextType = { addAlert: (header: string, message: string) => void };

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [alert, setAlert] = useState<AlertMessage>({ header: "", message: "" });
    const [show, setShow] = useState(false);

    const addAlert = (header: string, message: string) => {
        setAlert({ header, message });
        setShow(!show);
    };

    const removeAlert = () => {
        setShow(!show);
        setAlert({ header: "", message: "" });
    };

    return (
        <AlertContext.Provider value={{ addAlert }}>
            {children}
            <div className="floating-alert-container">
                <Alert show={show} variant='warning'>
                    <AlertHeading> {alert.header} </AlertHeading>
                    <p>
                        {alert.message}
                    </p>
                    <div className="d-flex justify-content-end">
                        <Button size="sm" onClick={removeAlert} variant='warning'>
                            OK
                        </Button>
                    </div>
                </Alert>
            </div>
        </AlertContext.Provider>
    );

};

export const useAlerts = () => {
    const context = useContext(AlertContext);
    if (!context) throw new Error("useAlerts must be used within AlertProvider");
    return context;
};
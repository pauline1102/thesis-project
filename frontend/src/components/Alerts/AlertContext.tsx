import React, { createContext, useContext, useState } from 'react';
import { Alert, AlertHeading, Button } from 'react-bootstrap';

type AlertMessage = { header?: string; message: string };
type AlertContextType = { addAlert: (header: string, message: string) => void };

const AlertContext = createContext<AlertContextType | undefined>(undefined);


type AlertProviderProps {
   children: React.ReactNode; 
}
export function AlertProvider(props: ToastProviderProps) {
    const [alert, setAlert] = useState<AlertMessage>({ header: "", message: "" });
    const [show, setShow] = useState(false);

    function addAlert(header: string, message: string) {
        setAlert({ header, message });
        setShow(!show);
    };

    function removeAlert() {
        setShow(!show);
        setAlert({ header: "", message: "" });
    };

    return (
        <AlertContext.Provider value={{ addAlert }}>
            {props.children}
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

export function useAlerts() {
    const context = useContext(AlertContext);
    if (!context) throw new Error("useAlerts must be used within AlertProvider");
    return context;
};
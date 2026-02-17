import React, { createContext, useContext, useState } from "react";
import { Toast, ToastContainer } from "react-bootstrap";

type ErrorContextType = {
    setError: (msg: string) => void;
    clearError: () => void;
};

const ErrorContext = createContext<ErrorContextType | undefined>(undefined);

export const useError = () => {
    const ctx = useContext(ErrorContext);
    if (!ctx) throw new Error("useError debe usarse dentro de ErrorProvider");
    return ctx;
};

export const ErrorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [error, setErrorState] = useState<string | null>(null);

    const setError = (msg: string) => setErrorState(msg);
    const clearError = () => setErrorState(null);

    return (
        <ErrorContext.Provider value={{ setError, clearError }}>
            {children}
            <ToastContainer position="bottom-end" className="p-3">
                {error && (
                    <Toast bg="danger" onClose={clearError} show={!!error} delay={5000} autohide>
                        <Toast.Header>
                            <strong className="me-auto">Error</strong>
                        </Toast.Header>
                        <Toast.Body className="text-white">{error}</Toast.Body>
                    </Toast>
                )}
            </ToastContainer>
        </ErrorContext.Provider>
    );
};

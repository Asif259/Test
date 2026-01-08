import React, { createContext, useContext, useState } from "react";

const LoadingContext = createContext();

export const useLoading = () => useContext(LoadingContext);

export const LoadingProvider = ({ children }) => {
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState("");

    const showLoading = (message = "") => {
        setLoadingMessage(message);
        setLoading(true);
    };

    const hideLoading = () => {
        setLoading(false);
        setLoadingMessage("");
    };

    return (
        <LoadingContext.Provider value={{ loading, loadingMessage, showLoading, hideLoading }}>
            {children}
        </LoadingContext.Provider>
    );
};

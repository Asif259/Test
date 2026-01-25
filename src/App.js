import React, { Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";
import Homepage from "./components/Homepage";
import PageNotFound from "./components/PageNotFound";
import Login from "./components/Login";
import JoinClass from "./components/Register";
import { LoadingProvider } from "./context/LoadingContext";
import ErrorBoundary from "./components/ErrorBoundary";
import "./App.css";

function App() {
  return (
    <Router>
      <ErrorBoundary>
        <LoadingProvider>
          <div className="App">
            <Routes>
              {/* Homepage Route */}
              <Route path="/" element={<><Navbar isTransparent /><Homepage /></>} />

              {/* Auth Routes */}
              <Route path="/login" element={<><Navbar /><Login /></>} />
              <Route path="/register" element={<><Navbar /><JoinClass /></>} />

              {/* 404 Page Not Found */}
              <Route path="*" element={<><Navbar /><PageNotFound /></>} />
            </Routes>
          </div>
        </LoadingProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#fff",
              color: "#363636",
              border: "1px solid #e1e5e9",
              borderRadius: "8px",
              boxShadow:
                "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
            },
            success: {
              iconTheme: {
                primary: "#10b981",
                secondary: "#ffffff",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#ffffff",
              },
            },
            loading: {
              iconTheme: {
                primary: "#6366f1",
                secondary: "#ffffff",
              },
            },
          }}
        />
      </ErrorBoundary>
    </Router>
  );
}

export default App;

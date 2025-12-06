import React from "react";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
  const legacyFlag = typeof window !== "undefined" && localStorage.getItem("isAuthed") === "true";
  const isAuthed = Boolean(token) || legacyFlag;

  if (!isAuthed) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          message: "To view this page, please login or create an account for access.",
        }}
      />
    );
  }

  return children;
}

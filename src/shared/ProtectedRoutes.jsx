
import React from "react";
import { protectedRouteStyles as s } from "../assets/dummyStyles";
import { useAuth } from "./AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoutes = ({ allowedRole }) => {
  const { currentUser, ready } = useAuth();
  const location = useLocation();

  // Wait until authentication initialization finishes
  if (!ready) {
    return (
      <div className={s.loadingContainer}>
        <div className={s.loadingCard}>
          Loading your library workspace...
        </div>
      </div>
    );
  }

  // Redirect unauthenticated users to login
  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // Check the user's role
  if (currentUser.role !== allowedRole) {
    console.warn("ProtectedRoute: Role mismatch!", {
      userRole: currentUser.role,
      allowedRole,
    });

    return <Navigate to="/" replace />;
  }

  // Allow access to the protected route
  return <Outlet />;
};

export default ProtectedRoutes;


import { Navigate, useLocation } from "react-router-dom";
import FloatingSessionTimer from "../layout/FloatingSessionTimer";
import { ROUTES } from "../../constants/routes";
import { useAuth } from "../../hooks/useAuth";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.login} replace state={{ from: location.pathname }} />;
  }

  return (
    <>
      <FloatingSessionTimer />
      {children}
    </>
  );
}

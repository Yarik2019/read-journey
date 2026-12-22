import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { Spinner } from "kodajetic";
import { useAppSelector } from "../redux/hooks";
import { selectIsLoggedIn, selectIsRefreshing } from "../redux/auth/selectors";

function Checking() {
  return (
    <div className="grid place-items-center min-h-screen type-h3">
      <Spinner label="Checking your session" />
    </div>
  );
}

/** Only for signed-in users; others go to /login and come back after. */
export function PrivateRoute({ children }: { children: ReactNode }) {
  const isLoggedIn = useAppSelector(selectIsLoggedIn);
  const isRefreshing = useAppSelector(selectIsRefreshing);
  const location = useLocation();
  if (isRefreshing) return <Checking />;
  if (!isLoggedIn) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}

/** Only for guests (login, registration); signed-in users go home. */
export function RestrictedRoute({ children }: { children: ReactNode }) {
  const isLoggedIn = useAppSelector(selectIsLoggedIn);
  const isRefreshing = useAppSelector(selectIsRefreshing);
  const location = useLocation();
  if (isRefreshing) return <Checking />;
  if (isLoggedIn) {
    const from = (location.state as { from?: string } | null)?.from;
    return <Navigate to={from ?? "/"} replace />;
  }
  return children;
}

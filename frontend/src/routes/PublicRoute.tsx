import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../hooks/useAuth';

/** Pages for visitors only; logged-in users are sent straight to the map. */
export default function PublicRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to={ROUTES.map} replace /> : <Outlet />;
}

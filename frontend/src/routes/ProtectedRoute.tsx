import { Navigate, Outlet } from 'react-router';
import { ROUTES } from '../constants/routes';
import { useAuth } from '../hooks/useAuth';

/** Only lets logged-in users through; everyone else goes back to the menu. */
export default function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.home} replace />;
}

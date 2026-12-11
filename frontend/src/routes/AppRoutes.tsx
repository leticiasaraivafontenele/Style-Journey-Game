import { Navigate, Route, Routes } from 'react-router';
import { ROUTES } from '../constants/routes';
import MapPage from '../pages/MapPage';
import MenuPage from '../pages/MenuPage';
import PhasePage from '../pages/PhasePage';
import ProtectedRoute from './ProtectedRoute';
import PublicRoute from './PublicRoute';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.home} element={<MenuPage />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route path={ROUTES.map} element={<MapPage />} />
        <Route path={ROUTES.phase} element={<PhasePage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
}

import { Navigate, Route, Routes } from 'react-router';
import { ROUTES } from '../constants/routes';
import MapPage from '../pages/MapPage';
import MenuPage from '../pages/MenuPage';
import Module1PhasePage from '../pages/Module1PhasePage';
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
        <Route path={ROUTES.module1Phase} element={<Module1PhasePage />} />
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
}

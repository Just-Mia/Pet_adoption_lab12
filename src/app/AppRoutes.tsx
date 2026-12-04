import { Navigate, Route, Routes } from 'react-router';
import AdoptPage from '../features/applications/pages/AdoptPage';
import ApplicationsPage from '../features/applications/pages/ApplicationsPage';
import FavoritesPage from '../features/favorites/pages/FavoritesPage';
import PetDetailsPage from '../features/pets/pages/PetDetailsPage';
import PetsPage from '../features/pets/pages/PetsPage';
import AppLayout from './AppLayout';
import NotFoundPage from './NotFoundPage';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to="/pets" replace />} />
        <Route path="pets" element={<PetsPage />} />
        <Route path="pets/:petId" element={<PetDetailsPage />} />
        <Route path="pets/:petId/adopt" element={<AdoptPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="applications" element={<ApplicationsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;

import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '../components/organisms/AppLayout';
import { HomePage } from '../pages/HomePage';
import type { HomePageProps } from '../pages/HomePage';
import { CountryDetailPage } from '../pages/CountryDetailPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRoutes(props: HomePageProps) {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage {...props} />} />
        <Route path="country/:code" element={<CountryDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

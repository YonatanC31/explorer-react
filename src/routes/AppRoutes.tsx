import { Route, Routes } from "react-router-dom";
import { AppLayout } from "../components/organisms/AppLayout";
import type { HomePageProps } from "../pages/HomePage";
import { NotFoundPage } from "../pages/NotFoundPage";

const HomePage = lazy(() =>
  import("../pages/HomePage").then((module) => ({ default: module.HomePage })),
);
const CountryDetailPage = lazy(() =>
  import("../pages/CountryDetailPage").then((module) => ({
    default: module.CountryDetailPage,
  })),
);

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
import { lazy } from "react";

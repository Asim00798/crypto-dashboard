import React, { Suspense, lazy } from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

const DashboardPage = lazy(() =>
  import("../../features/dashboard/DashboardPage").then((m) => ({
    default: m.DashboardPage,
  }))
);
const CryptoDetailPage = lazy(() =>
  import("../../features/crypto/pages/CryptoDetailPage").then((m) => ({
    default: m.CryptoDetailPage,
  }))
);
const SearchPage = lazy(() =>
  import("../../features/crypto/pages/SearchPage").then((m) => ({
    default: m.SearchPage,
  }))
);

export const AppRoutes: React.FC = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/crypto/:id" element={<CryptoDetailPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
};

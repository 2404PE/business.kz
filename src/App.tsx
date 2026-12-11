import { lazy } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { HomePage } from "./pages/HomePage";
import { ListingsPage } from "./pages/ListingsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

// Split off the pages a visitor may never open; the most visited pages stay in the main bundle.
const ListingPage = lazy(() => import("./pages/ListingPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));
const SellPage = lazy(() => import("./pages/SellPage"));

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="listings" element={<ListingsPage />} />
        <Route path="listings/:id" element={<ListingPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="sell" element={<SellPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

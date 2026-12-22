import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import Home from "../pages/HomePage";
import LibraryPage from "../pages/LibraryPage";
import ReadingPage from "../pages/ReadingPage";
import RegistrationPage from "../pages/RegistrationPage";
import LoginPage from "../pages/LoginPage";
import NotFoundPage from "../pages/NotFoundPage";
import Auth from "../components/Auth/Auth";
import { PrivateRoute, RestrictedRoute } from "./RouteGuards";

export const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PrivateRoute>
        <Layout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "library", element: <LibraryPage /> },
      { path: "reading/:bookId", element: <ReadingPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
  {
    element: (
      <RestrictedRoute>
        <Auth />
      </RestrictedRoute>
    ),
    children: [
      { path: "/registration", element: <RegistrationPage /> },
      { path: "/login", element: <LoginPage /> },
      // { path: "*", element: <h1>404 — Сторінку не знайдено</h1> },
    ],
  },
]);

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import UploadPage from "./pages/UploadPage";
import ProcessingPage from "./pages/ProcessingPage";
import ResultsPage from "./pages/ResultsPage";
import HistoryPage from "./pages/HistoryPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";
import ActionItemsPage from "./pages/ActionItemsPage";
import DecisionsPage from "./pages/DecisionsPage";
import IntegrationsPage from "./pages/IntegrationsPage";
import SupportPage from "./pages/SupportPage";

const router = createBrowserRouter([
  { path: "/", element: <LandingPage /> },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/dashboard", element: <DashboardPage /> },
  { path: "/upload", element: <UploadPage /> },
  { path: "/processing/:id", element: <ProcessingPage /> },
  { path: "/results/:id", element: <ResultsPage /> },
  { path: "/history", element: <HistoryPage /> },
  { path: "/analytics", element: <AnalyticsPage /> },
  { path: "/settings", element: <SettingsPage /> },
  { path: "/action-items", element: <ActionItemsPage /> },
  { path: "/decisions", element: <DecisionsPage /> },
  { path: "/integrations", element: <IntegrationsPage /> },
  { path: "/support", element: <SupportPage /> },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}

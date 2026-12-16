import { PERMISSIONS } from "./config/permissions";
import Publishing from "./pages/Publishing";
import Settings from "./pages/Settings";
import Users from "./pages/Users";
import { Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import PermissionRoute from "./components/PermissionRoute";
import AdminLayout from "./layouts/AdminLayout";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Languages from "./pages/Languages";
import Blogs from "./pages/Blogs";
import Events from "./pages/Events";
import Team from "./pages/Team";
import Community from "./pages/Community";
import Media from "./pages/Media";
import SEOSettings from "./pages/SEOSettings";

const modules = [
  {
    path: "blogs",
    permission: "blogs",
    element: <Blogs />,
  },
  {
    path: "events",
    permission: "events",
    element: <Events />,
  },
  {
    path: "languages",
    permission: "languages",
    element: <Languages />,
  },
  {
    path: "team",
    permission: "team",
    element: <Team />,
  },
  {
    path: "community",
    permission: "community",
    element: <Community />,
  },
  {
    path: "media",
    permission: "media",
    element: <Media />,
  },
  {
    path: "seo",
    permission: "seo",
    element: <SEOSettings />,
  },
  { path: "publishing", permission: PERMISSIONS.PUBLISHING, element: <Publishing /> },
  { path: "settings", permission: "settings", element: <Settings /> },
  {
    path: "users",
    permission: "users",
    element: <Users />,
  },
];

export default function AdminRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route
              index
              element={
                <PermissionRoute permission="dashboard">
                  <Dashboard />
                </PermissionRoute>
              }
            />

            {modules.map((module) => (
              <Route
                key={module.path}
                path={module.path}
                element={
                  <PermissionRoute permission={module.permission}>{module.element}</PermissionRoute>
                }
              />
            ))}
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

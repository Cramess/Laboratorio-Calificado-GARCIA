import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AccessInfo from "./pages/AccessInfo";
import MFASetup from "./pages/MFASetup";
import VerifyMFA from "./pages/VerifyMFA";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Users from "./pages/Users";
import Roles from "./pages/Roles";
import Reports from "./pages/Reports";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";
import { ROUTE_ROLES } from "./utils/rolePermissions";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/access-info" element={<AccessInfo />} />
          <Route path="/setup-mfa" element={<MFASetup />} />
          <Route path="/verify-mfa" element={<VerifyMFA />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ROLES.dashboard} />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ROLES.products} />}>
            <Route path="/products" element={<Products />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ROLES.users} />}>
            <Route path="/users" element={<Users />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ROLES.roles} />}>
            <Route path="/roles" element={<Roles />} />
          </Route>
          <Route element={<ProtectedRoute allowedRoles={ROUTE_ROLES.reports} />}>
            <Route path="/reports" element={<Reports />} />
          </Route>
          <Route path="/*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

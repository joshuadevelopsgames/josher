import React from 'react';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

import FieldServiceLayout from './field-service-app/components/Layout';
import Dashboard from './field-service-app/pages/Dashboard';
import Schedule from './field-service-app/pages/Schedule';
import Clients from './field-service-app/pages/Clients';
import Requests from './field-service-app/pages/Requests';
import Quotes from './field-service-app/pages/Quotes';
import Jobs from './field-service-app/pages/Jobs';
import Invoices from './field-service-app/pages/Invoices';
import Marketing from './field-service-app/pages/Marketing';
import Timesheets from './field-service-app/pages/Timesheets';
import Apps from './field-service-app/pages/Apps';
import Refer from './field-service-app/pages/Refer';
import Settings from './field-service-app/pages/Settings';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/field-service/dashboard" replace />,
  },
  {
    path: '/field-service',
    element: <FieldServiceLayout />,
    children: [
      { index: true, element: <Navigate to="dashboard" replace /> },
      { path: 'dashboard', element: <Dashboard /> },
      { path: 'schedule', element: <Schedule /> },
      { path: 'clients', element: <Clients /> },
      { path: 'requests', element: <Requests /> },
      { path: 'quotes', element: <Quotes /> },
      { path: 'jobs', element: <Jobs /> },
      { path: 'invoices', element: <Invoices /> },
      { path: 'marketing', element: <Marketing /> },
      { path: 'timesheets', element: <Timesheets /> },
      { path: 'apps', element: <Apps /> },
      { path: 'refer', element: <Refer /> },
      { path: 'settings', element: <Settings /> },
    ],
  },
]);

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

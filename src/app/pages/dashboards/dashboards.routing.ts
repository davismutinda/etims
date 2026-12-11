import { Routes } from '@angular/router';

import { AppDashboard2Component } from './dashboard2/dashboard2.component';

export const DashboardsRoutes: Routes = [
  {
    path: '',
    component: AppDashboard2Component,
    data: {
      title: 'Dashboard',
      urls: [
        { title: 'Dashboard', url: '/dashboards' },
        { title: 'Dashboard' },
      ],
    },
  },
];

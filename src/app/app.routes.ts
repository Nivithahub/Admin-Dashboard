import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Users} from './users/users';
import { Analytics } from './analytics/analytics';
import { Reports } from './reports/reports';
import { Roles } from './roles/roles';
export const routes: Routes = [  
    { path: '', component: Dashboard},
  { path: 'users', component: Users },
  { path: 'analytics', component: Analytics},
  { path: 'reports', component: Reports },
  { path: 'roles', component: Roles }
];

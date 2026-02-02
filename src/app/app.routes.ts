import { Routes } from '@angular/router';
import { DashboardComponent } from 'app/layout/dashboard/dashboard.component';
import { AuthorizatedGuard } from 'core/auth/guards/authorizated.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: DashboardComponent,
    canActivate: [ AuthorizatedGuard ],
    children   : [
      {
        path: '', loadComponent: () =>
          import('app/modules/mainPage/mainPage.component')
            .then(c => c.MainPageComponent)
      },
    ]
  }
];

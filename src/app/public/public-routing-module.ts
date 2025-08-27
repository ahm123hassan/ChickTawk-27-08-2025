import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { MainLayout } from '../layout/main-layout/main-layout';
import { Login } from './login/login';

const routes: Routes = [
  {
    path: '',
    component: MainLayout, // Shared layout
    children: [
      { path: '', component: Home, data: { title: 'Home' } },
      { path: 'login', component: Login, data: { title: 'Login' } },

      // add more private routes here
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PublicRoutingModule { }

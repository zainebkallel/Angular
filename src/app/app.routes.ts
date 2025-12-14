import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { DonForm } from './don-form/don-form';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { MesDons } from './pages/mes-dons/mes-dons';
import { Admin } from './admin/admin';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' }, 
  { path: 'home', component: HomeComponent },  // 
  { path: 'don/:id', component: DonForm}, // page pour le formulaire
  { path: 'login', component: Login },
  { path: 'register', component: Register },
   { path: 'mes-dons', component: MesDons },
{ path: 'admin', component: Admin },


];

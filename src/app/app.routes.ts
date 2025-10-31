import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { DonForm } from './don-form/don-form';

export const routes: Routes = [
  { path: '', component: HomeComponent },  // 👈 route racine
  { path: 'don/:id', component: DonForm} // page pour le formulaire

];

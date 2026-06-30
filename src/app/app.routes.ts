import { Routes } from '@angular/router';
import { Contactform } from './contactform/contactform';

export const routes: Routes = [
     {
    path: '',
    component: Contactform
  },

  {
    path: '**',
    redirectTo: ''
  }
];

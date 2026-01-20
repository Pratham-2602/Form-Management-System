import { Routes } from '@angular/router';
import { HomeComponent } from './Mycomponent/home/home';
import { AboutComponent } from './Mycomponent/aboutus/aboutus';
import { ContactusComponent } from './Mycomponent/contactus/contactus';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'aboutus', component: AboutComponent },
  { path: 'contactus', component: ContactusComponent },
  {
    path: 'contactus',
    loadComponent: () => import('./Mycomponent/contactus/contactus').then(m => m.ContactusComponent)
  },
];

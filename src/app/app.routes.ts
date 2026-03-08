import { Routes } from '@angular/router';
import { MenuComponent } from './pages/menu/menu'; // Check if the filename is menu.ts or menu.component.ts
import { CartComponent } from './pages/cart/cart'; // Check if the filename is cart.ts or cart.component.ts

export const routes: Routes = [
  { path: '', component: MenuComponent },
  { path: 'cart', component: CartComponent },
  { path: '**', redirectTo: '' },
];

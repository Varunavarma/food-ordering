import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Menu } from './pages/menu/menu';
import { FoodDetails } from './pages/food-details/food-details';
import { Cart } from './pages/cart/cart';
import { Contact } from './pages/contact/contact';
import { About } from './pages/about/about';
import { TodaysSpecial } from './pages/todays-special/todays-special';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'menu', component: Menu },
  { path: 'food/:id', component: FoodDetails },
  { path: 'cart', component: Cart },
  { path: 'contact', component: Contact },
  { path: 'about', component: About },
  { path: 'special', component: TodaysSpecial },
  { path: '**', redirectTo: '' }
];
import {Routes} from '@angular/router';
import {Home,Fleet,Detail,Delivery,About,Contact,Booking} from './pages/pages';
import {Admin} from './admin';
export const routes:Routes=[
{path:'',component:Home},{path:'vehicules',component:Fleet},{path:'vehicules/:id',component:Detail},{path:'livraison',component:Delivery},
{path:'a-propos',component:About},{path:'contact',component:Contact},{path:'reservation',component:Booking},{path:'admin',component:Admin},{path:'**',redirectTo:''}];

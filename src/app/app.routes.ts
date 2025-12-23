import { Routes } from '@angular/router';
import { Product } from './product/product';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { SingleviewList } from './singleview-list/singleview-list';

export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'product',component:Product},
    {path:'contact',component:Contact},
    {path:'home',component:Home},
    {path:'singleview-list/:titileid',component:SingleviewList},
];

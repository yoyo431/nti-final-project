import { Routes } from '@angular/router';
import { Dashboard } from './layout/dashboard';
import { Login } from './login/login';
import { NotFound } from './not-found/not-found';
import { adminGuard } from './core/guards/admin-guard';
import { UserResolver } from './core/resolvers/user-resolver';
import { Home } from './pages/home/home';
import { Orders } from './pages/orders/orders';
import { Products } from './pages/products/products';
import { ProductForm } from './pages/products/product-form/product-form';
import { Categories } from './pages/categories/categories';
import { Subcategories } from './pages/subcategories/subcategories';
import { Reports } from './pages/reports/reports';
import { Testimonials } from './pages/testimonials/testimonials';
import { Messages } from './pages/messages/messages';
import { Faqs } from './pages/faqs/faqs';
import { Pages } from './pages/pages/pages';
import { SocialLinks } from './pages/social-links/social-links';
import { Settings } from './pages/settings/settings';
import { Users } from './pages/users/users';

export const routes: Routes = [
    {path:'login', component:Login},
    {path:'',component:Dashboard,canActivate:[adminGuard],children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:Home},
        {path:'orders',component:Orders},
        {path:'products',component:Products},
        {path:'products/add',component:ProductForm},
        {path:'products/edit/:id',component:ProductForm},
        {path:'categories',component:Categories},
        {path:'subcategories',component:Subcategories},
        {path:'reports',component:Reports},
        {path:'testimonials',component:Testimonials},
        {path:'messages',component:Messages},
        {path:'faqs',component:Faqs},
        {path:'pages',component:Pages},
        {path:'social-links',component:SocialLinks},
        {path:'settings',component:Settings},
        {path:'users-list',component:Users,resolve:{
            users : UserResolver
        }}
    ]},
    {path:'notfound', component:NotFound},
    {path:'unauthorized', component:NotFound},
    {path:'**', component:NotFound}
];

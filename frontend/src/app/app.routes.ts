import { Routes } from '@angular/router';
import { Home as LayoutHome } from './layout/home/home';
import { Layout } from './layout/layout';
import { Products } from './layout/products/products';
import { MyProfile } from './layout/my-profile/my-profile';
import { Login } from './layout/login/login';
import { Signup } from './layout/signup/signup';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Users } from './dashboard/users/users';
import { NotFound } from './not-found/not-found';
import { ProductDetails } from './layout/products/product-details/product-details';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';
import { canDeactivateGuard } from './core/guards/can-deactivate-guard';
import { matchGuard } from './core/guards/match-guard';
import { UserResolver } from './core/resolvers/user-resolver';
import { Category } from './layout/category/category';
import { Cart } from './layout/cart/cart';
import { Checkout } from './layout/checkout/checkout';
import { MyOrders } from './layout/my-orders/my-orders';
import { Faq } from './layout/faq/faq';
import { ContactUs } from './layout/contact-us/contact-us';
import { Page } from './layout/page/page';
import { Categories } from './dashboard/categories/categories';
import { Subcategories } from './dashboard/subcategories/subcategories';
import { Products as DashboardProducts } from './dashboard/products/products';
import { ProductForm } from './dashboard/products/product-form/product-form';
import { Orders } from './dashboard/orders/orders';
import { Reports } from './dashboard/reports/reports';
import { Testimonials } from './dashboard/testimonials/testimonials';
import { Messages } from './dashboard/messages/messages';
import { Faqs } from './dashboard/faqs/faqs';
import { Pages } from './dashboard/pages/pages';
import { SocialLinks } from './dashboard/social-links/social-links';

export const routes: Routes = [
    {path:'',component:Layout,children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home', component:LayoutHome},
        {path:'products-list',component:Products},
        {path:'products-list/:slug',component:ProductDetails},
        {path:'category/:slug',component:Category},
        {path:'category/:slug/:subSlug',component:Category},
        {path:'cart',component:Cart},
        {path:'checkout',component:Checkout, canActivate:[authGuard]},
        {path:'my-orders',component:MyOrders, canActivate:[authGuard]},
        {path:'my-profile',loadComponent:()=> import('./layout/my-profile/my-profile').then(c=> c.MyProfile), canMatch:[matchGuard]},
        {path:'faq',component:Faq},
        {path:'contact-us',component:ContactUs},
        {path:'page/:slug',component:Page},
        {path:'login',component:Login},
        {path:'signup',component:Signup,canDeactivate:[canDeactivateGuard]}
    ]},
    {path:'dashboard',component:Dashboard,canActivate:[adminGuard],children:[
        {path:'',redirectTo:'home',pathMatch:'full'},
        {path:'home',component:Home},
        {path:'orders',component:Orders},
        {path:'products',component:DashboardProducts},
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
        {path:'users-list',component:Users,resolve:{
            users : UserResolver
        }}
    ]},
    {path:'notfound', component:NotFound},
    {path:'unauthorized', component:NotFound},
    {path:'**', component:NotFound}
];

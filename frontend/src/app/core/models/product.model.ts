import { ICategory, ISubcategory } from './category.model';
export interface IProduct{
    _id:string;
    name:string;
    desc:string;
    price:number;
    slug:string;
    imgURL:string;
    isAvailable:boolean;
    season:string;
    category:ICategory;
    subcategory:ISubcategory;
    isNewArrival:boolean;
    isBestSeller:boolean;
    stockLeft:number | null;
    isOutOfStock:boolean;
    stock:number;
}
export interface IProductRes{
    message:string;
    data:IProduct;
}
export interface IProductsRes{
    message:string;
    data:IProduct[];
}

import { IProduct } from './product.model';
export interface ILocalCartItem{
    productId:string;
    qty:number;
    price:number;
}
export interface ICartItem{
    product:IProduct;
    qty:number;
    oldPrice:number;
    currentPrice:number;
    isPriceChanged:boolean;
}
export interface ICart{
    items:ICartItem[];
    total:number;
    hasPriceChanges:boolean;
}

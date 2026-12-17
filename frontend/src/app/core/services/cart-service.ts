import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ICart, ILocalCartItem } from '../models/cart.model';
import { IProduct } from '../models/product.model';
import { AuthService } from './auth-service';
@Service()
export class CartService {
    private _http = inject(HttpClient);
    private _authService = inject(AuthService);
    private _apiURL = env.apiURL + 'cart';
    private cartKey = 'cart';
    private isLogedIn(){
        return this._authService.checkIfLogedInWithRole('user');
    }
    getCart(){
        if(this.isLogedIn()){
            return this._http.get<IRes<ICart>>(this._apiURL);
        }
        return this._http.post<IRes<ICart>>(this._apiURL + '/check', {items:this.getLocalCart()});
    }
    addToCart(product:IProduct, qty:number){
        if(this.isLogedIn()){
            return this._http.post<IRes<ICart>>(this._apiURL, {productId:product._id, qty});
        }
        const items = this.getLocalCart();
        const item = items.find(i=> i.productId == product._id);
        if(item){
            item.qty += qty;
        }else{
            items.push({productId:product._id, qty, price:product.price});
        }
        this.storeLocalCart(items);
        return this.getCart();
    }
    updateQty(productId:string, qty:number){
        if(this.isLogedIn()){
            return this._http.put<IRes<ICart>>(this._apiURL + `/${productId}`, {qty});
        }
        const items = this.getLocalCart();
        const item = items.find(i=> i.productId == productId);
        if(item){
            item.qty = qty;
        }
        this.storeLocalCart(items);
        return this.getCart();
    }
    removeItem(productId:string){
        if(this.isLogedIn()){
            return this._http.delete<IRes<ICart>>(this._apiURL + `/${productId}`);
        }
        const items = this.getLocalCart().filter(i=> i.productId != productId);
        this.storeLocalCart(items);
        return this.getCart();
    }
    mergeLocalCart(){
        const items = this.getLocalCart();
        return this._http.post<IRes<ICart>>(this._apiURL + '/merge', {items});
    }
    hasLocalItems(){
        return this.getLocalCart().length > 0;
    }
    getLocalCart():ILocalCartItem[]{
        const cart = localStorage.getItem(this.cartKey);
        if(cart){
            return JSON.parse(cart);
        }
        return [];
    }
    private storeLocalCart(items:ILocalCartItem[]){
        localStorage.setItem(this.cartKey, JSON.stringify(items));
    }
    deleteLocalCart(){
        localStorage.removeItem(this.cartKey);
    }
}

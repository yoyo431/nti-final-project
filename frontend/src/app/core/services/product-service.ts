import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {env} from '../../../../environment/env'
import { IProduct, IProductsRes } from '../models/product.model';
import { IRes } from '../models/response.model';
@Service()
export class ProductService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'product';
    getAllProducts(){
        return  this._http.get<IProductsRes>(this._apiURL);
    }
    getFilteredProducts(category:string, subcategory:string, search:string){
        let params: any = {};
        if(category) params.category = category;
        if(subcategory) params.subcategory = subcategory;
        if(search) params.search = search;
        return this._http.get<IProductsRes>(this._apiURL, {params});
    }
    getNewArrivals(){
        return this._http.get<IProductsRes>(this._apiURL + '/new-arrivals');
    }
    getBestSellers(){
        return this._http.get<IProductsRes>(this._apiURL + '/best-sellers');
    }
    getProductBySlug(slug:string){
        return this._http.get<IRes<IProduct>>(this._apiURL + `/${slug}`);
    }
    getRelatedProducts(slug:string){
        return this._http.get<IRes<IProduct[]>>(this._apiURL + `/related/${slug}`);
    }
    getAllProductsForAdmin(){
        return this._http.get<IProductsRes>(this._apiURL + '/admin/all');
    }
    addProduct(formData:FormData){
        return this._http.post<IRes<IProduct>>(this._apiURL, formData);
    }
    updateProduct(id:string, formData:FormData){
        return this._http.put<IRes<IProduct>>(this._apiURL + `/${id}`, formData);
    }
    deleteProduct(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
}

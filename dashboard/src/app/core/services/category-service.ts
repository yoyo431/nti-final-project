import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ICategory, ICategoryDetails, ISubcategory } from '../models/category.model';
@Service()
export class CategoryService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'category';
    private _subApiURL = env.apiURL + 'subcategory';
    getCategories(){
        return this._http.get<IRes<ICategory[]>>(this._apiURL);
    }
    getCategoryBySlug(slug:string){
        return this._http.get<IRes<ICategoryDetails>>(this._apiURL + `/${slug}`);
    }
    getAllCategoriesForAdmin(){
        return this._http.get<IRes<ICategory[]>>(this._apiURL + '/admin/all');
    }
    addCategory(formData:FormData){
        return this._http.post<IRes<ICategory>>(this._apiURL, formData);
    }
    updateCategory(id:string, formData:FormData){
        return this._http.put<IRes<ICategory>>(this._apiURL + `/${id}`, formData);
    }
    deleteCategory(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
    getAllSubcategoriesForAdmin(){
        return this._http.get<IRes<ISubcategory[]>>(this._subApiURL + '/admin/all');
    }
    addSubcategory(data:{name:string, category:string, isShown:boolean}){
        return this._http.post<IRes<ISubcategory>>(this._subApiURL, data);
    }
    updateSubcategory(id:string, data:any){
        return this._http.put<IRes<ISubcategory>>(this._subApiURL + `/${id}`, data);
    }
    deleteSubcategory(id:string){
        return this._http.delete<IRes<null>>(this._subApiURL + `/${id}`);
    }
}

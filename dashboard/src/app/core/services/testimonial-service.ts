import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ITestimonial } from '../models/testimonial.model';
@Service()
export class TestimonialService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'testimonial';
    getAccepted(productId:string){
        let params: any = {};
        if(productId) params.product = productId;
        return this._http.get<IRes<ITestimonial[]>>(this._apiURL, {params});
    }
    addTestimonial(data:{rank:number, message:string, product:string}){
        return this._http.post<IRes<ITestimonial>>(this._apiURL, data);
    }
    getAllTestimonials(status:string){
        let params: any = {};
        if(status) params.status = status;
        return this._http.get<IRes<ITestimonial[]>>(this._apiURL + '/admin/all', {params});
    }
    changeStatus(id:string, status:string){
        return this._http.patch<IRes<ITestimonial>>(this._apiURL + `/${id}/status`, {status});
    }
    deleteTestimonial(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
}

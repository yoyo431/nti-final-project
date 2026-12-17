import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IFaq } from '../models/faq.model';
@Service()
export class FaqService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'faq';
    getAllFaqs(){
        return this._http.get<IRes<IFaq[]>>(this._apiURL);
    }
    addFaq(data:{question:string, answer:string}){
        return this._http.post<IRes<IFaq>>(this._apiURL, data);
    }
    updateFaq(id:string, data:{question:string, answer:string}){
        return this._http.put<IRes<IFaq>>(this._apiURL + `/${id}`, data);
    }
    deleteFaq(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
}

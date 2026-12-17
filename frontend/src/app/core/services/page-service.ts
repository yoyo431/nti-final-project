import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IPage } from '../models/page.model';
@Service()
export class PageService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'page';
    getAllPages(){
        return this._http.get<IRes<IPage[]>>(this._apiURL);
    }
    getPageBySlug(slug:string){
        return this._http.get<IRes<IPage>>(this._apiURL + `/${slug}`);
    }
    updatePage(slug:string, data:{title:string, content:string}){
        return this._http.put<IRes<IPage>>(this._apiURL + `/${slug}`, data);
    }
}

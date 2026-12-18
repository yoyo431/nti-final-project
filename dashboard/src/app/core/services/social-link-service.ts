import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ISocialLink } from '../models/social-link.model';
@Service()
export class SocialLinkService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'social-link';
    getAllLinks(){
        return this._http.get<IRes<ISocialLink[]>>(this._apiURL);
    }
    addLink(data:{name:string, url:string}){
        return this._http.post<IRes<ISocialLink>>(this._apiURL, data);
    }
    updateLink(id:string, data:{name:string, url:string}){
        return this._http.put<IRes<ISocialLink>>(this._apiURL + `/${id}`, data);
    }
    deleteLink(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
}

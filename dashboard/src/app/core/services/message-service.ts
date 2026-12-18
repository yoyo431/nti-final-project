import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IMessage } from '../models/message.model';
@Service()
export class MessageService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'message';
    sendMessage(data:any){
        return this._http.post<IRes<IMessage>>(this._apiURL, data);
    }
    getAllMessages(){
        return this._http.get<IRes<IMessage[]>>(this._apiURL);
    }
    openMessage(id:string){
        return this._http.get<IRes<IMessage>>(this._apiURL + `/${id}`);
    }
    changeStatus(id:string, status:string){
        return this._http.patch<IRes<IMessage>>(this._apiURL + `/${id}/status`, {status});
    }
    deleteMessage(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
}

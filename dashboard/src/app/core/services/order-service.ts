import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IOrder } from '../models/order.model';
@Service()
export class OrderService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'order';
    createOrder(addressId:string){
        return this._http.post<IRes<IOrder>>(this._apiURL, {addressId});
    }
    getMyOrders(){
        return this._http.get<IRes<IOrder[]>>(this._apiURL);
    }
    cancelMyOrder(id:string){
        return this._http.patch<IRes<IOrder>>(this._apiURL + `/${id}/cancel`, {});
    }
    getAllOrders(status:string){
        let params: any = {};
        if(status) params.status = status;
        return this._http.get<IRes<IOrder[]>>(this._apiURL + '/admin/all', {params});
    }
    getStatusList(){
        return this._http.get<IRes<string[]>>(this._apiURL + '/admin/status-list');
    }
    changeStatus(id:string, status:string){
        return this._http.patch<IRes<IOrder>>(this._apiURL + `/admin/${id}/status`, {status});
    }
}

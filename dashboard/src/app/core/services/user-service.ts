import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IAddress, IUser } from '../models/user.model';
import { AuthService } from './auth-service';
@Service()
export class UserService {
    private _http= inject(HttpClient);
    private _authService = inject(AuthService);
    private _apiURL = env.apiURL + 'user';
    getAllUsers(){
        return this._http.get<IRes<IUser[]>>(this._apiURL);
    }
    changeRole(id:string, role:string){
        return this._http.patch<IRes<IUser>>(this._apiURL + `/${id}/role`, {role});
    }
    deleteUser(id:string){
        return this._http.delete<IRes<null>>(this._apiURL + `/${id}`);
    }
    getMyProfile(){
        return this._http.get<IRes<IUser>>(this._apiURL + '/me');
    }
    updateMyProfile(data:{name:string, phone:string}){
        return this._http.put<IRes<IUser>>(this._apiURL + '/me', data);
    }
    addAddress(address:any){
        return this._http.post<IRes<IAddress[]>>(this._apiURL + '/me/address', address);
    }
    setDefaultAddress(addressId:string){
        return this._http.patch<IRes<IAddress[]>>(this._apiURL + `/me/address/${addressId}/default`, {});
    }
    deleteAddress(addressId:string){
        return this._http.delete<IRes<IAddress[]>>(this._apiURL + `/me/address/${addressId}`);
    }
}

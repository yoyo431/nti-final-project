import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ISetting } from '../models/setting.model';
@Service()
export class SettingService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'setting';
    getSetting(){
        return this._http.get<IRes<ISetting>>(this._apiURL);
    }
    updateSetting(data:FormData){
        return this._http.put<IRes<ISetting>>(this._apiURL, data);
    }
}

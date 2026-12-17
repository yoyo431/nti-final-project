import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { IDashboard } from '../models/dashboard.model';
@Service()
export class DashboardService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'dashboard';
    getDashboardData(){
        return this._http.get<IRes<IDashboard>>(this._apiURL);
    }
}

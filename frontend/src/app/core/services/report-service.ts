import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { env } from '../../../../environment/env';
import { IRes } from '../models/response.model';
import { ISalesReport } from '../models/report.model';
@Service()
export class ReportService {
    private _http = inject(HttpClient);
    private _apiURL = env.apiURL + 'report';
    getSalesReport(from:string, to:string){
        return this._http.get<IRes<ISalesReport>>(this._apiURL + '/sales', {params:{from, to}});
    }
}

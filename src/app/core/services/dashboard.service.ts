import { Injectable } from '@angular/core';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { DashboardFilterDto } from '../models/Dashboard/DahsboardFilterDto';
import { ResponseBase } from '../models/General/ResponseBase';
import { Observable } from 'rxjs';
import { DashboardDetailFilterDto } from '../models/Dashboard/DashboardDetailFilterDto';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetDashboardData(filter: DashboardFilterDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Dashboard/GetDashboardData`, filter);
  }
  
  GetDashboardDetailData(filter: DashboardDetailFilterDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Dashboard/GetDashboardDetailData`, filter);
  }

  GetDashboardDetailDataZoneWise(filter: DashboardDetailFilterDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Dashboard/GetDashboardDetailDataZoneWise`, filter);
  }
}

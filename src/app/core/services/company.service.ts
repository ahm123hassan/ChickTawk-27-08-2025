import { Injectable } from '@angular/core';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { ManageCompanyDto } from '../models/Company/ManageCompanyDto';
import { Observable } from 'rxjs';
import { ResponseBase } from '../models/General/ResponseBase';
import { PaginationFiltersWithId, PaginationFiltersWithIdAndIdentifier } from '../models/General/PaginationFilters';
import { ManageFarmDto } from '../models/Company/ManageFarmDto';
import { ManageHouseDto } from '../models/Company/ManageHouseDto';

@Injectable({
  providedIn: 'root'
})
export class CompanyService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetCompanyDetail(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Company/GetCompanyDetail`);
  }

  ManageCompany(request: ManageCompanyDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Company/ManageCompany`, request);
  }

  GetFarmListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Company/GetFarmListPaged`, filter);
  }

  ManageFarm(request: ManageFarmDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Company/ManageFarm`, request);
  }

  GetHouseListPaged(filter: PaginationFiltersWithIdAndIdentifier): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Company/GetHouseListPaged`, filter);
  }

  ManageHouse(request: ManageHouseDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Company/ManageHouse`, request);
  }

}

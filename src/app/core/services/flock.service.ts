import { Injectable } from '@angular/core';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { ResponseBase } from '../models/General/ResponseBase';
import { PaginationFiltersWithId } from '../models/General/PaginationFilters';
import { Observable } from 'rxjs';
import { ManageInitializeDto } from '../models/Flock/ManageInitializeDto';
import { ManageDistributionDto } from '../models/Flock/ManageDistributionDto';
import { HarvestDistributionDto } from '../models/Flock/HarvestDistributionDto';
import { ManageMortalityDto } from '../models/Flock/ManageMortalityDto';

@Injectable({
  providedIn: 'root'
})
export class FlockService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetInitializeListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/GetInitializeListPaged`, filter);
  }

  ManageInitialize(request: ManageInitializeDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/ManageInitialize`, request);
  }

  DeleteInitialize(flockId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Flock/DeleteInitialize/${flockId}`);
  }

  GetDistributionListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/GetDistributionListPaged`, filter);
  }

  ManageDistribution(request: ManageDistributionDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/ManageDistribution`, request);
  }

  DeleteDistribution(distributionId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Flock/DeleteDistribution/${distributionId}`);
  }

  HarvestDistribution(request: HarvestDistributionDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/HarvestDistribution`, request);
  }

  GeMortalityListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/GeMortalityListPaged`, filter);
  }

  ManageMortality(request: ManageMortalityDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Flock/ManageMortality`, request);
  }
}

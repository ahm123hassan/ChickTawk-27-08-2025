import { Injectable } from '@angular/core';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { PaginationFiltersWithId } from '../models/General/PaginationFilters';
import { Observable } from 'rxjs';
import { ResponseBase } from '../models/General/ResponseBase';
import { ManageUnitDto } from '../models/Hardware/ManageUnitDto';
import { ManageSensorTypeDto } from '../models/Setting/ManageSensorTypeDto';
import { ManageSensorTemplateDto } from '../models/Setting/ManageSensorTemplateDto';
import { ManageSensorHubTemplateDto } from '../models/Setting/ManageSensorHubTemplateDto';
import { ManageDeviceTemplateDto } from '../models/Setting/ManageDeviceTemplateDto';
import { ManageSensorRangeDetailDto } from '../models/Setting/ManageSensorRangeDetailDto';
import { ManageSensorRangeDurationDto } from '../models/Setting/ManageSensorRangeDurationDto';

@Injectable({
  providedIn: 'root'
})
export class SettingService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetUnitListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetUnitListPaged`, filter);
  }

  ManageUnit(request: ManageUnitDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageUnit`, request);
  }

  GetSensorTypeListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetSensorTypeListPaged`, filter);
  }

  ManageSensorType(request: ManageSensorTypeDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageSensorType`, request);
  }

  GetSensorRangeDurationListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetSensorRangeDurationListPaged`, filter);
  }

  ManageSensorRangeDuration(request: ManageSensorRangeDurationDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageSensorRangeDuration`, request);
  }

  DeleteSensorRangeDetail(sensorRangeDetailId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Setting/DeleteSensorRangeDetail/${sensorRangeDetailId}`);
  }

  GetSensorRangeDetailListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetSensorRangeDetailListPaged`, filter);
  }

  // ManageSensorRangeDetail(request: ManageSensorRangeDetailDto): Observable<ResponseBase> {
  //   return this.fetchWrapper.PostRequest(`/Setting/ManageSensorRangeDetail`, request);
  // }

  GetDeviceTemplateListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetDeviceTemplateListPaged`, filter);
  }

  ManageDeviceTemplate(request: ManageDeviceTemplateDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageDeviceTemplate`, request);
  }

  GetSensorHubTemplateListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetSensorHubTemplateListPaged`, filter);
  }

  ManageSensorHubTemplate(request: ManageSensorHubTemplateDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageSensorHubTemplate`, request);
  }

  GetSensorTemplateListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/GetSensorTemplateListPaged`, filter);
  }

  ManageSensorTemplate(request: ManageSensorTemplateDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Setting/ManageSensorTemplate`, request);
  }

}

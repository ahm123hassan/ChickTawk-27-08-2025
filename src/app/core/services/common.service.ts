import { Injectable } from '@angular/core';
import { ResponseBase } from '../models/General/ResponseBase';
import { Observable } from 'rxjs';
import { FetchWrapper } from '../helpers/fetch-wrapper';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetFarmDDL(type: string = 'All'): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetFarmDDL/${type}`);
  }

  GetHouseDDL(farmId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetHouseDDL/${farmId}`);
  }

  GetControllerDDL(farmId: number, houseId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetControllerDDL/${farmId}/${houseId}`);
  }

  GetHouseSectionDDL(houseId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetHouseSectionDDL/${houseId}`);
  }

  GetHubDDL(houseId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetHubDDL/${houseId}`);
  }

  GetTimezoneDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetTimezoneDDL`);
  }

  GetSensorTypeDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetSensorTypeDDL`);
  }

  GetSensorCategoryDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetSensorCategoryDDL`);
  }

  GetUnitTypeDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetUnitTypeDDL`);
  }

  GetUnitDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetUnitDDL`);
  }

  GetRoleDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetRoleDDL`);
  }

  GetCountryDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetCountryDDL`);
  }

  GetStateDDL(countryId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetStateDDL/${countryId}`);
  }

  GetProductionTypeDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetProductionTypeDDL`);
  }

  GetHouseTypeDDL(farmIdentifier: string): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetHouseTypeDDL/${farmIdentifier}`);
  }

  GetBirdTypeDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetBirdTypeDDL`);
  }

  GetBreedTypeDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetBreedTypeDDL`);
  }

  GetFlockDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetFlockDDL`);
  }

  GetMortalityCauseDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetMortalityCauseDDL`);
  }

  GetBatchDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetBatchDDL`);
  }

  GetControllerByUserIdDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetControllerByUserIdDDL`);
  }

  GetSensorHubManufacturerDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetSensorHubManufacturerDDL`);
  }

  GetSensorHubModelDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetSensorHubModelDDL`);
  }

  GetMacAddressDDL(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetMacAddressDDL`);
  }

  GetUnConfiguredChannelDDL(houseId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Common/GetUnConfiguredChannelDDL/${houseId}`);
  }

  UploadSensorImages(formData: FormData): Observable<ResponseBase> {
    return this.fetchWrapper.PostFormRequest(`/Common/UploadSensorImages`, formData);
  }

  UploadCompanyLogo(formData: FormData): Observable<ResponseBase> {
    return this.fetchWrapper.PostFormRequest(`/Common/UploadCompanyLogo`, formData);
  }
}

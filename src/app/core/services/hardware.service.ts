import { Injectable } from '@angular/core';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { Observable } from 'rxjs';
import { ResponseBase } from '../models/General/ResponseBase';
import { ManageDeviceDto } from '../models/Hardware/ManageDeviceDto';
import { PaginationFiltersForWorkingSensor, PaginationFiltersForWorkingSensorHub, PaginationFiltersWithId } from '../models/General/PaginationFilters';
import { ManageSensorMappingDto } from '../models/Hardware/ManageSensorMappingDto';
import { ManageSensorHubDto } from '../models/Hardware/ManageSensorHubDto';
import { ManageSensorDto } from '../models/Hardware/ManageSensorDto';

@Injectable({
  providedIn: 'root'
})
export class HardwareService {

  constructor(private fetchWrapper: FetchWrapper) { }

  GetDeviceListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/GetDeviceListPaged`, filter);
  }

  ManageDevice(request: ManageDeviceDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/ManageDevice`, request);
  }

  GetDeviceDetailWithHubAndSensorsByIdentifier(deviceIdentifier: string): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Hardware/GetDeviceDetailWithHubAndSensorsByIdentifier/${deviceIdentifier}`);
  }

  GetDeviceAttributeList(deviceId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Hardware/GetDeviceAttributeList/${deviceId}`);
  }

  GetSensorHubListPaged(filter: PaginationFiltersForWorkingSensorHub): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/GetSensorHubListPaged`, filter);
  }

  ManageSensorHub(request: ManageSensorHubDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/ManageSensorHub`, request);
  }

  DeleteSensorHub(SensorHubId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Hardware/DeleteSensorHub/${SensorHubId}`);
  }

  GetSensorListPaged(filter: PaginationFiltersForWorkingSensor): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/GetSensorListPaged`, filter);
  }

  ManageSensor(request: ManageSensorDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/ManageSensor`, request);
  }

  DeleteSensor(sensorId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Hardware/DeleteSensor/${sensorId}`);
  }

  GetWorkingSensorHubListPaged(filter: PaginationFiltersForWorkingSensorHub): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/GetWorkingSensorHubListPaged`, filter);
  }

  GetWorkingSensorListPaged(filter: PaginationFiltersForWorkingSensor): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Hardware/GetWorkingSensorListPaged`, filter);
  }
}

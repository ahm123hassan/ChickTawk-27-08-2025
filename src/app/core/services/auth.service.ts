import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ResponseBase } from '../models/General/ResponseBase';
import { FetchWrapper } from '../helpers/fetch-wrapper';
import { ManageRoleDto } from '../models/Auth/ManageRoleDto';
import { LoginDto } from '../models/Auth/LoginDto';
import { LocalStorageHelper } from '../helpers/LocalStorageHelper';
import { UtilityStrings } from '../enums/EnumGeneral';
import { PaginationFiltersWithId } from '../models/General/PaginationFilters';
import { ManageUserDto } from '../models/User/ManageUserDto';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private fetchWrapper: FetchWrapper) { }

  Login(request: LoginDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Auth/Login`, request);
  }

  Logout() {
    LocalStorageHelper.Remove(UtilityStrings[UtilityStrings.currentUserChickTawk]);
  }

  GetUserListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Auth/GetUserListPaged`, filter);
  }

  ManageUser(request: ManageUserDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Auth/ManageUser`, request);
  }

  DeleteUser(userId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/DeleteUser/${userId}`);
  }

  GetRoleListPaged(filter: PaginationFiltersWithId): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Auth/GetRoleListPaged`, filter);
  }

  ManageRole(request: ManageRoleDto): Observable<ResponseBase> {
    return this.fetchWrapper.PostRequest(`/Auth/ManageRole`, request);
  }

  DeleteRole(roleId: number): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/DeleteRole/${roleId}`);
  }

  GetUserMenuByUserId(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/GetUserMenuByUserId`);
  }

  GetScreenAccessList(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/GetScreenAccessList`);
  }

  GetHouseAccessList(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/GetHouseAccessList`);
  }

  GetFarmAndHouseAccessList(): Observable<ResponseBase> {
    return this.fetchWrapper.GetRequest(`/Auth/GetFarmAndHouseAccessList`);
  }
}

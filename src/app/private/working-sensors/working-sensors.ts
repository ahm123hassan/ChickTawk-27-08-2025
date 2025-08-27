import { Component } from '@angular/core';
import { Utils } from '../../core/helpers/Utils';
import { PaginationFiltersForWorkingSensor } from '../../core/models/General/PaginationFilters';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { WorkingSensorViewModel } from '../../core/models/Hardware/WorkingSensorViewModel';
import { HttpStatusCode } from '@angular/common/http';

@Component({
  selector: 'app-working-sensors',
  standalone: false,
  templateUrl: './working-sensors.html',
  styleUrl: './working-sensors.css'
})
export class WorkingSensors {

  constructor(
    private hardwareService: HardwareService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersForWorkingSensor = new PaginationFiltersForWorkingSensor();

  sensors: WorkingSensorViewModel[] = [];

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  hubDDL: DropdownList[] = [];
  sensorTypeDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetWorkingSensorListPaged();

    this.GetFarmDDL();
    this.GetSensorTypeDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetWorkingSensorListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.hardwareService.GetWorkingSensorListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensors = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetWorkingSensorListPaged(page);
  }

  OnFilterChange(Type: string) {
    if (Type == 'Farm') {
      this.GetHouseDDL();
      this.GetHubDDL();  //urgent change testing required
    }
    else if (Type == 'House') {
      this.GetHubDDL();
    }

    this.GetWorkingSensorListPaged();
  }

  GetFarmDDL() {
    this.farmDDL = [];
    this.commonService.GetFarmDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.farmDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetHouseDDL() {
    this.paginationFilters.houseId = 0;
    this.houseDDL = [];
    this.commonService.GetHouseDDL(this.paginationFilters.farmId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetHubDDL() {
    this.paginationFilters.hubId = 0;
    this.hubDDL = [];
    this.commonService.GetHubDDL(this.paginationFilters.houseId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.hubDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  
  GetSensorTypeDDL() {
    this.sensorTypeDDL = [];
    this.commonService.GetSensorTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }
}

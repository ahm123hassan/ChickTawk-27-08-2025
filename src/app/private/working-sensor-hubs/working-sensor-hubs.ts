import { Component } from '@angular/core';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersForWorkingSensorHub } from '../../core/models/General/PaginationFilters';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import { WorkingSensorHubViewModel } from '../../core/models/Hardware/WorkingSensorHubViewModel';

@Component({
  selector: 'app-working-sensor-hubs',
  standalone: false,
  templateUrl: './working-sensor-hubs.html',
  styleUrl: './working-sensor-hubs.css'
})
export class WorkingSensorHubs {

  constructor(
    private hardwareService: HardwareService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersForWorkingSensorHub = new PaginationFiltersForWorkingSensorHub();

  hubs: WorkingSensorHubViewModel[] = [];

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetWorkingSensorHubListPaged();

    this.GetFarmDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetWorkingSensorHubListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.hardwareService.GetWorkingSensorHubListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.hubs = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetWorkingSensorHubListPaged(page);
  }

  OnFilterChange(Type: string) {
    if (Type == 'Farm') {
      this.GetHouseDDL();
    }

    this.GetWorkingSensorHubListPaged();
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
}

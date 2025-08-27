import { Component, ElementRef, ViewChild } from '@angular/core';
import { HardwareService } from '../../core/services/hardware.service';
import { DeviceViewModel } from '../../core/models/Hardware/DeviceViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import { NotificationService } from '../../core/services/notification.service';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { CommonService } from '../../core/services/common.service';
import { subscribeOn } from 'rxjs';
import { ManageDeviceDto } from '../../core/models/Hardware/ManageDeviceDto';
import { AlertService } from '../../core/services/alert.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithIdAndFilterId } from '../../core/models/General/PaginationFilters';
import { DeviceAttributeViewModel } from '../../core/models/Hardware/DeviceAttributeViewModel';

@Component({
  selector: 'app-device',
  standalone: false,
  templateUrl: './device.html',
  styleUrl: './device.css'
})
export class Device {
  @ViewChild('controllerModal') controllerModal!: ElementRef;

  constructor(
    private hardwareService: HardwareService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  devices: DeviceViewModel[] = [];
  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithIdAndFilterId = new PaginationFiltersWithIdAndFilterId();

  manageDeviceDto: ManageDeviceDto = new ManageDeviceDto();

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  timezoneDDL: DropdownList[] = [];

  deviceAttributes: DeviceAttributeViewModel[] = [];

  ngOnInit() {
    this.GetDeviceListPaged();

    this.GetFarmDDL();
  }

  // isInfiniteDataLoading = false;
  // pageNumber: number = 1;
  // pageSize: number = Utils.GetInfiniteScrollGlobalPageSize();
  // GetDeviceListPaged(Page: number = 1) {
  //   this.pageNumber = Page;
  //   if (this.pageNumber == 1) {
  //     this.devices = [];
  //   }

  //   this.paginationFilters.pageNumber = Page;
  //   this.paginationFilters.pageSize = this.pageSize;
  //   this.paginationFilters.searchTerm = '';

  //   this.isInfiniteDataLoading = true;
  //   this.hardwareService.GetDeviceListPaged(this.paginationFilters).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.totalRecords = res.data.totalRecords;

  //       this.devices = [...this.devices, ...res.data.list];

  //       if (res.data.list.length == this.pageSize) {
  //         this.pageNumber++;
  //       }

  //       this.isInfiniteDataLoading = false;
  //     }
  //     else {
  //       this.notify.showError(res.message)
  //       this.isInfiniteDataLoading = false;
  //     }
  //   });
  // }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetDeviceListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.hardwareService.GetDeviceListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.devices = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetDeviceListPaged(page);
  }

  // OnScroll() {
  //   if (this.devices.length < this.totalRecords && !this.isInfiniteDataLoading) {
  //     this.GetDeviceListPaged(this.pageNumber);
  //   }
  // }

  OnFilterChange() {
    // if (!this.isInfiniteDataLoading) {
    //   this.GetDeviceListPaged(this.pageNumber);
    // }

    this.GetDeviceListPaged();
  }

  ManageDevice() {

    if (this.Validation()) {
      this.loader.Show();
      this.hardwareService.ManageDevice(this.manageDeviceDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetDeviceListPaged();

          this.loader.Hide();

          const modalElement = this.controllerModal.nativeElement;
          const modal = (window as any).bootstrap.Modal.getInstance(modalElement)
            || new (window as any).bootstrap.Modal(modalElement);
          modal.hide();
        }
        else {
          this.alertService.showError(res.message);
          this.loader.Hide();
        }
      });
    }

  }

  OpenModal(IsEdit: boolean, Device: DeviceViewModel = new DeviceViewModel()) {

    if (IsEdit) {
      this.MapModel(Device)
      this.GetFarmDDL(true);
    }
    else {
      this.manageDeviceDto = new ManageDeviceDto();
      this.GetFarmDDL();
      this.houseDDL = [];
    }

  }

  OpenDeviceAttributeModal(DeviceId: number) {

    this.deviceAttributes = [];
    this.hardwareService.GetDeviceAttributeList(DeviceId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.deviceAttributes = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });

  }

  OpenLocationInGoogleMaps(Location: string) {

    const coords = Location.split(',').map(coord => coord.trim());

    if (coords.length === 2) {
      const url = `https://www.google.com/maps?q=${coords[0]},${coords[1]}`;
      window.open(url, '_blank');
    } else {
      this.notify.showError('Invalid location format');
    }
  }

  GetFarmDDL(LoadHouseDDL: boolean = false) {
    this.farmDDL = [];
    this.commonService.GetFarmDDL('Only-Configured').subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.farmDDL = res.data;

        if (LoadHouseDDL) {
          this.GetHouseDDL();
        }
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetHouseDDL() {
    this.houseDDL = [];
    this.commonService.GetHouseDDL(this.manageDeviceDto.farmId!).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.houseDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetTimezoneDDL() {
    this.commonService.GetTimezoneDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.timezoneDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(obj: DeviceViewModel) {
    this.manageDeviceDto.id = obj.id ?? 0;
    this.manageDeviceDto.name = obj.name;
    this.manageDeviceDto.title = obj.title;
    this.manageDeviceDto.brand = obj.brand;
    this.manageDeviceDto.model = obj.model;
    this.manageDeviceDto.macAddress = obj.macAddress;
    this.manageDeviceDto.farmId = obj.farmId;
    this.manageDeviceDto.houseId = obj.houseId;
    this.manageDeviceDto.timezoneId = obj.timezoneId;
    // this.manageDeviceDto.reportingInterval = obj.reportingInterval;
    // this.manageDeviceDto.latitude = obj.latitude;
    // this.manageDeviceDto.longitude = obj.longitude;
    this.manageDeviceDto.active = obj.active;
  }

  Validation(): boolean {

    if (this.manageDeviceDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageDeviceDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageDeviceDto.name.length > 100) {
      this.notify.showWarning("Name can have 100 characters max");
      return false;
    }
    if (this.manageDeviceDto.title == undefined) {
      this.notify.showWarning("Title is required");
      return false;
    }
    if (this.manageDeviceDto.title.trim() == '') {
      this.notify.showWarning("Title is required");
      return false;
    }
    if (this.manageDeviceDto.title.length > 50) {
      this.notify.showWarning("Title can have 50 characters max");
      return false;
    }
    if (this.manageDeviceDto.brand == undefined) {
      this.notify.showWarning("Brand is required");
      return false;
    }
    if (this.manageDeviceDto.brand.trim() == '') {
      this.notify.showWarning("Brand is required");
      return false;
    }
    if (this.manageDeviceDto.brand.length > 100) {
      this.notify.showWarning("Brand can have 100 characters max");
      return false;
    }
    if (this.manageDeviceDto.model == undefined) {
      this.notify.showWarning("Model is required");
      return false;
    }
    if (this.manageDeviceDto.model.trim() == '') {
      this.notify.showWarning("Model is required");
      return false;
    }
    if (this.manageDeviceDto.model.length > 100) {
      this.notify.showWarning("Model can have 100 characters max");
      return false;
    }
    if (this.manageDeviceDto.macAddress == undefined) {
      this.notify.showWarning("Mac Address is required");
      return false;
    }
    if (this.manageDeviceDto.macAddress.trim() == '') {
      this.notify.showWarning("Mac Address is required");
      return false;
    }
    if (this.manageDeviceDto.macAddress.length > 25) {
      this.notify.showWarning("Mac Address can have 25 characters max");
      return false;
    }
    if (this.manageDeviceDto.farmId == undefined || this.manageDeviceDto.farmId == 0) {
      this.notify.showWarning("Please select farm");
      return false;
    }
    if (this.manageDeviceDto.houseId == undefined || this.manageDeviceDto.houseId == 0) {
      this.notify.showWarning("Please select house");
      return false;
    }
    // if (this.manageDeviceDto.reportingInterval == undefined) {
    //   this.notify.showWarning("Reporting interval is required");
    //   return false;
    // }
    // if (this.manageDeviceDto.reportingInterval <= 0) {
    //   this.notify.showWarning("Add valid reporting interval");
    //   return false;
    // }
    // if (this.manageDeviceDto.latitude == undefined) {
    //   this.notify.showWarning("Latitude is required");
    //   return false;
    // }
    // if (!this.ValidateLatLonglRange(this.manageDeviceDto.latitude)) {
    //   this.notify.showWarning("Add valid latitude");
    //   return false;
    // }
    // if (this.manageDeviceDto.longitude == undefined) {
    //   this.notify.showWarning("Longitude is required");
    //   return false;
    // }
    // if (!this.ValidateLatLonglRange(this.manageDeviceDto.longitude)) {
    //   this.notify.showWarning("Add valid longitude");
    //   return false;
    // }

    return true;
  }

  ValidateLatLonglRange(value: number): boolean {
    const min = -999.999999;
    const max = 999.999999;
    return value >= min && value <= max;
  }

}

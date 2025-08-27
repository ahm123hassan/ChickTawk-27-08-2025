import { Component, ElementRef, ViewChild } from '@angular/core';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { DeviceTemplateViewModel } from '../../core/models/Setting/DeviceTemplateViewModel';
import { ManageDeviceTemplateDto } from '../../core/models/Setting/ManageDeviceTemplateDto';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';

@Component({
  selector: 'app-manage-device-template',
  standalone: false,
  templateUrl: './manage-device-template.html',
  styleUrl: './manage-device-template.css'
})
export class ManageDeviceTemplate {

  @ViewChild('deviceTemplateModal') deviceTemplateModal!: ElementRef;

  constructor(
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  templates: DeviceTemplateViewModel[] = [];

  manageDeviceTemplateDto: ManageDeviceTemplateDto = new ManageDeviceTemplateDto();

  timezoneDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetDeviceTemplateListPaged();

    this.GetTimezoneDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetDeviceTemplateListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetDeviceTemplateListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.templates = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetDeviceTemplateListPaged(page);
  }

  ManageDeviceTemplate() {

    if (this.Validation()) {
      this.loader.Show();

      this.settingService.ManageDeviceTemplate(this.manageDeviceTemplateDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetDeviceTemplateListPaged();

          this.loader.Hide();

          const modalElement = this.deviceTemplateModal.nativeElement;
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

  MapModel(isEdit: boolean, obj: DeviceTemplateViewModel = new DeviceTemplateViewModel()) {

    if (isEdit) {
      this.isEditMode = true;
      this.manageDeviceTemplateDto.id = obj.id;
      this.manageDeviceTemplateDto.name = obj.name;
      this.manageDeviceTemplateDto.brand = obj.brand;
      this.manageDeviceTemplateDto.model = obj.model;
      this.manageDeviceTemplateDto.timezoneId = obj.timezoneId;
      // this.manageDeviceTemplateDto.reportingInterval = obj.reportingInterval;
      // this.manageDeviceTemplateDto.latitude = obj.latitude;
      // this.manageDeviceTemplateDto.longitude = obj.longitude;
      this.manageDeviceTemplateDto.active = obj.active;

    }
    else {
      this.isEditMode = false;
      this.manageDeviceTemplateDto = new ManageDeviceTemplateDto();
    }
  }

  Validation(): boolean {

    if (this.manageDeviceTemplateDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.name.length > 200) {
      this.notify.showWarning("Name can have 200 characters max");
      return false;
    }
    if (this.manageDeviceTemplateDto.brand == undefined) {
      this.notify.showWarning("Brand is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.brand.trim() == '') {
      this.notify.showWarning("Brand is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.brand.length > 100) {
      this.notify.showWarning("Brand can have 100 characters max");
      return false;
    }
    if (this.manageDeviceTemplateDto.model == undefined) {
      this.notify.showWarning("Model is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.model.trim() == '') {
      this.notify.showWarning("Model is required");
      return false;
    }
    if (this.manageDeviceTemplateDto.model.length > 100) {
      this.notify.showWarning("Model can have 100 characters max");
      return false;
    }
    // if (this.manageDeviceTemplateDto.latitude == undefined) {
    //   this.notify.showWarning("Latitude is required");
    //   return false;
    // }
    // if (!this.ValidateLatLonglRange(this.manageDeviceTemplateDto.latitude)) {
    //   this.notify.showWarning("Add valid latitude");
    //   return false;
    // }
    // if (this.manageDeviceTemplateDto.longitude == undefined) {
    //   this.notify.showWarning("Longitude is required");
    //   return false;
    // }
    // if (!this.ValidateLatLonglRange(this.manageDeviceTemplateDto.longitude)) {
    //   this.notify.showWarning("Add valid longitude");
    //   return false;
    // }
    // if (this.manageDeviceTemplateDto.reportingInterval == undefined) {
    //   this.notify.showWarning("Reporting interval is required");
    //   return false;
    // }
    // if (this.manageDeviceTemplateDto.reportingInterval < 1 || this.manageDeviceTemplateDto.reportingInterval > 60) {
    //   this.notify.showWarning("Reporting interval can be from 1 to 60");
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

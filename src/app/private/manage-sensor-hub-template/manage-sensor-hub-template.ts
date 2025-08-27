import { HttpStatusCode } from '@angular/common/http';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { Utils } from '../../core/helpers/Utils';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { ManageSensorHubTemplateDto } from '../../core/models/Setting/ManageSensorHubTemplateDto';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SensorHubTemplateViewModel } from '../../core/models/Setting/SensorHubTemplateViewModel';
import { DropdownList } from '../../core/models/Common/DropdownList';

@Component({
  selector: 'app-manage-sensor-hub-template',
  standalone: false,
  templateUrl: './manage-sensor-hub-template.html',
  styleUrl: './manage-sensor-hub-template.css'
})
export class ManageSensorHubTemplate {

  @ViewChild('sensorHubTemplateModal') sensorHubTemplateModal!: ElementRef;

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

  templates: SensorHubTemplateViewModel[] = [];

  manageSensorHubTemplateDto: ManageSensorHubTemplateDto = new ManageSensorHubTemplateDto();

  sensorTypeDDL: DropdownList[] = [];

  manufacturerDDL: DropdownList[] = [];
  modelDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetSensorHubTemplateListPaged();

    this.GetSensorHubManufacturerDDL();
    this.GetSensorHubModelDDL();

  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorHubTemplateListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetSensorHubTemplateListPaged(this.paginationFilters).subscribe(res => {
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
    this.GetSensorHubTemplateListPaged(page);
  }

  ManageSensorHubTemplate() {

    if (this.Validation()) {
      this.loader.Show();

      this.settingService.ManageSensorHubTemplate(this.manageSensorHubTemplateDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetSensorHubTemplateListPaged();

          this.loader.Hide();

          const modalElement = this.sensorHubTemplateModal.nativeElement;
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

  GetSensorHubManufacturerDDL() {
    this.commonService.GetSensorHubManufacturerDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.manufacturerDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetSensorHubModelDDL() {
    this.commonService.GetSensorHubModelDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.modelDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: SensorHubTemplateViewModel = new SensorHubTemplateViewModel()) {

    if (isEdit) {
      this.isEditMode = true;
      this.manageSensorHubTemplateDto.id = obj.id;
      this.manageSensorHubTemplateDto.name = obj.name;
      this.manageSensorHubTemplateDto.manufacturerId = obj.manufacturerId;
      this.manageSensorHubTemplateDto.modelId = obj.modelId;
      this.manageSensorHubTemplateDto.supplyVoltage = obj.supplyVoltage;
      this.manageSensorHubTemplateDto.supportedProtocol = obj.supportedProtocol;
      this.manageSensorHubTemplateDto.ipRating = obj.ipRating;
      this.manageSensorHubTemplateDto.operatingTemprature = obj.operatingTemprature;
      this.manageSensorHubTemplateDto.operatingHumidity = obj.operatingHumidity;
      this.manageSensorHubTemplateDto.ambientPressure = obj.ambientPressure;

    }
    else {
      this.isEditMode = false;
      this.manageSensorHubTemplateDto = new ManageSensorHubTemplateDto();
    }
  }

  Validation(): boolean {

    if (this.manageSensorHubTemplateDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.name.length > 200) {
      this.notify.showWarning("Name can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.manufacturerId == 0) {
      this.notify.showWarning("Kindly select manufacturer");
      return false;
    }
    if (this.manageSensorHubTemplateDto.modelId == 0) {
      this.notify.showWarning("Kindly select model");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supplyVoltage == undefined) {
      this.notify.showWarning("Supply voltage is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supplyVoltage.trim() == '') {
      this.notify.showWarning("Supply voltage is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supplyVoltage.length > 200) {
      this.notify.showWarning("Supply voltage can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supportedProtocol == undefined) {
      this.notify.showWarning("Supported protocol is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supportedProtocol.trim() == '') {
      this.notify.showWarning("Supported protocol is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.supportedProtocol.length > 200) {
      this.notify.showWarning("Supported protocol can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ipRating == undefined) {
      this.notify.showWarning("IP rating is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ipRating.trim() == '') {
      this.notify.showWarning("IP rating is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ipRating.length > 200) {
      this.notify.showWarning("IP rating can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingTemprature == undefined) {
      this.notify.showWarning("Operating Temprature is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingTemprature.trim() == '') {
      this.notify.showWarning("Operating Temprature is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingTemprature.length > 200) {
      this.notify.showWarning("Operating Temprature can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingHumidity == undefined) {
      this.notify.showWarning("Operating humidity is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingHumidity.trim() == '') {
      this.notify.showWarning("Operating humidity is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.operatingHumidity.length > 200) {
      this.notify.showWarning("Operating humidity can have 200 characters max");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ambientPressure == undefined) {
      this.notify.showWarning("Ambient pressure is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ambientPressure.trim() == '') {
      this.notify.showWarning("Ambient pressure is required");
      return false;
    }
    if (this.manageSensorHubTemplateDto.ambientPressure.length > 200) {
      this.notify.showWarning("Ambient pressure can have 200 characters max");
      return false;
    }

    return true;
  }
}

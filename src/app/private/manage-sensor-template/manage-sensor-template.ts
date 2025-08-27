import { Component, ElementRef, ViewChild } from '@angular/core';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SensorTemplateViewModel } from '../../core/models/Setting/SensorTemplateViewModel';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import { ManageSensorTemplateDto } from '../../core/models/Setting/ManageSensorTemplateDto';

@Component({
  selector: 'app-manage-sensor-template',
  standalone: false,
  templateUrl: './manage-sensor-template.html',
  styleUrl: './manage-sensor-template.css'
})
export class ManageSensorTemplate {

  @ViewChild('sensorTemplateModal') sensorTemplateModal!: ElementRef;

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

  templates: SensorTemplateViewModel[] = [];

  manageSensorTemplateDto: ManageSensorTemplateDto = new ManageSensorTemplateDto();

  sensorTypeDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetSensorTemplateListPaged();

    this.GetSensorTypeDDL();

  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorTemplateListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetSensorTemplateListPaged(this.paginationFilters).subscribe(res => {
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
    this.GetSensorTemplateListPaged(page);
  }

  ManageSensorTemplate() {

    if (this.Validation()) {
      this.loader.Show();
      // this.manageSensorTemplateDto.deviceId = this.deviceDetailWithHubAndSensors.deviceDetail.id;
      this.settingService.ManageSensorTemplate(this.manageSensorTemplateDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetSensorTemplateListPaged();

          this.loader.Hide();

          const modalElement = this.sensorTemplateModal.nativeElement;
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

  MapModel(isEdit: boolean, obj: SensorTemplateViewModel = new SensorTemplateViewModel()) {

    if (isEdit) {
      this.isEditMode = true;
      this.manageSensorTemplateDto.id = obj.id;
      this.manageSensorTemplateDto.name = obj.name;
      this.manageSensorTemplateDto.sensorTypeId = obj.sensorTypeId;
      this.manageSensorTemplateDto.min = obj.min;
      this.manageSensorTemplateDto.max = obj.max;
      this.manageSensorTemplateDto.tolerance = obj.tolerance;
      this.manageSensorTemplateDto.calculation = obj.calculation;
      this.manageSensorTemplateDto.constantValue = obj.constantValue;
      this.manageSensorTemplateDto.alertDuration = obj.alertDuration;
      this.manageSensorTemplateDto.alertEnabled = obj.alertEnabled;

    }
    else {
      this.isEditMode = false;
      this.manageSensorTemplateDto = new ManageSensorTemplateDto();
    }

  }

  Validation(): boolean {

    if (this.manageSensorTemplateDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorTemplateDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorTemplateDto.name.length > 200) {
      this.notify.showWarning("Name can have 200 characters max");
      return false;
    }
    if (this.manageSensorTemplateDto.sensorTypeId == 0) {
      this.notify.showWarning("Kindly select sensor type");
      return false;
    }

    if (this.manageSensorTemplateDto.min >= this.manageSensorTemplateDto.max) {
      this.notify.showWarning("Max value should be greater than min value");
      return false;
    }

    if (this.manageSensorTemplateDto.tolerance < 0 || this.manageSensorTemplateDto.tolerance > 100) {
      this.notify.showWarning("Tolerance percentage is invalid");
      return false;
    }

    if (this.manageSensorTemplateDto.alertDuration <= 0) {
      this.notify.showWarning("Alert duration should be greater than 0");
      return false;
    }

    return true;
  }
}

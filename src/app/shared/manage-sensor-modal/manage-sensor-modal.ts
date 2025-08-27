import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HardwareService } from '../../core/services/hardware.service';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { ManageSensorDto } from '../../core/models/Hardware/ManageSensorDto';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { HttpStatusCode } from '@angular/common/http';
import { SensorTemplateViewModel } from '../../core/models/Setting/SensorTemplateViewModel';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { ResponseBase } from '../../core/models/General/ResponseBase';

@Component({
  selector: 'app-manage-sensor-modal',
  standalone: false,
  templateUrl: './manage-sensor-modal.html',
  styleUrl: './manage-sensor-modal.css'
})
export class ManageSensorModal {

  constructor(
    private hardwareService: HardwareService,
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  @Input() isEditMode: boolean = false;
  @Input() manageSensorDto: ManageSensorDto = new ManageSensorDto();

  @Output() responseEmitter = new EventEmitter<ResponseBase>();

  // isEditMode = false;
  // manageSensorDto: ManageSensorDto = new ManageSensorDto();

  sensorTypeDDL: DropdownList[] = [];

  sensorFarmDDL: DropdownList[] = [];
  sensorHouseDDL: DropdownList[] = [];
  sensorHubDDL: DropdownList[] = [];

  templatePaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();
  sensorTemplates: SensorTemplateViewModel[] = [];

  ngOnInit() {


    this.GetSensorTypeDDL();

    this.GetSensorTemplateListPaged();

    
  }

  LoadOnChangeData(){
    this.selectedTemplateId = 0;

    this.GetSensorFarmDDL();
    
  }

  GetSensorTemplateListPaged(Page: number = 1, PageSize: number = 1000000) {
    this.templatePaginationFilters.pageNumber = Page;
    this.templatePaginationFilters.pageSize = PageSize;
    this.templatePaginationFilters.searchTerm = '';
    this.settingService.GetSensorTemplateListPaged(this.templatePaginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorTemplates = res.data.list;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  isTemplateSelected: boolean = false;
  selectedTemplateId: number = 0;
  MapSensorTemplateData() {

    if (this.selectedTemplateId != 0) {
      this.isTemplateSelected = true;

      let template: SensorTemplateViewModel = new SensorTemplateViewModel();

      template = this.sensorTemplates.find(t => t.id == this.selectedTemplateId)!;

      this.manageSensorDto.sensorTypeId = template.sensorTypeId;
      this.manageSensorDto.min = template.min;
      this.manageSensorDto.max = template.max;
      this.manageSensorDto.tolerance = template.tolerance;
      this.manageSensorDto.calculation = template.calculation;
      this.manageSensorDto.constantValue = template.constantValue;
      this.manageSensorDto.alertDuration = template.alertDuration;
      this.manageSensorDto.alertEnabled = template.alertEnabled;
    }
    else {
      this.isTemplateSelected = false;

      this.manageSensorDto = new ManageSensorDto()
    }
  }

  ManageSensor() {

    if (this.Validation()) {
      this.loader.Show();
      // this.manageSensorDto.deviceId = this.deviceDetailWithHubAndSensors.deviceDetail.id;
      this.hardwareService.ManageSensor(this.manageSensorDto).subscribe(res => {

        this.responseEmitter.emit(res);
        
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


  GetSensorFarmDDL() {
    this.sensorFarmDDL = [];
    this.commonService.GetFarmDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorFarmDDL = res.data;

        this.GetSensorHouseDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetSensorHouseDDL() {
    this.sensorHouseDDL = [];
    this.commonService.GetHouseDDL(this.manageSensorDto.farmId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorHouseDDL = res.data;

        this.GetSensorHubDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetSensorHubDDL() {
    this.sensorHubDDL = [];
    this.commonService.GetHubDDL(this.manageSensorDto.houseId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorHubDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  CreateDescription() {

    if (this.manageSensorDto.sensorHubId != 0) {

      const farm = this.sensorFarmDDL.find(f => f.id == this.manageSensorDto.farmId)!.title;
      const house = this.sensorHouseDDL.find(ho => ho.id == this.manageSensorDto.houseId)!.title;
      const hub = this.sensorHubDDL.find(hu => hu.id == this.manageSensorDto.sensorHubId)!.title;

      this.manageSensorDto.description = farm + ' - ' + house + ' - ' + hub;
    }
    else {
      this.manageSensorDto.description = '';
    }

  }

  Validation(): boolean {

    if (!this.isEditMode && this.selectedTemplateId == 0) {
      this.notify.showWarning("Kindly select template");
      return false;
    }
    if (this.manageSensorDto.offsetValue == undefined) {
      this.notify.showWarning("Offset value is required");
      return false;
    }
    if (this.manageSensorDto.tolerance < 0 || this.manageSensorDto.tolerance > 100) {
      this.notify.showWarning("Tolerance percentage is invalid");
      return false;
    }
    if(this.manageSensorDto.apiSymbol == undefined){
      this.notify.showWarning("Band is required");
      return false;
    }
    if(this.manageSensorDto.apiSymbol.trim() == ''){
      this.notify.showWarning("Band is required");
      return false;
    }
    if (Number(this.manageSensorDto.apiSymbol.trim()) == 0) {
      this.notify.showWarning("Band cannot be 0");
      return false;
    }
    if (this.manageSensorDto.apiSymbol.length > 50) {
      this.notify.showWarning("Band can have 50 characters max");
      return false;
    }
    if (this.manageSensorDto.farmId == 0) {
      this.notify.showWarning("Kindly select farm");
      return false;
    }
    if (this.manageSensorDto.houseId == 0) {
      this.notify.showWarning("Kindly select house");
      return false;
    }
    if (this.manageSensorDto.sensorHubId == 0) {
      this.notify.showWarning("Kindly select sensor hub");
      return false;
    }

    return true;
  }
}

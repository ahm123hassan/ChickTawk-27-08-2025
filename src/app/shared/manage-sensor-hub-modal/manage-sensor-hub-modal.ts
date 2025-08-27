import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HardwareService } from '../../core/services/hardware.service';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { ManageSensorHubDto } from '../../core/models/Hardware/ManageSensorHubDto';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { DropdownList, DropdownStringList } from '../../core/models/Common/DropdownList';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SensorHubTemplateViewModel } from '../../core/models/Setting/SensorHubTemplateViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { SensorViewModel } from '../../core/models/Hardware/SensorViewModel';

@Component({
  selector: 'app-manage-sensor-hub-modal',
  standalone: false,
  templateUrl: './manage-sensor-hub-modal.html',
  styleUrl: './manage-sensor-hub-modal.css'
})
export class ManageSensorHubModal {

  constructor(
    private hardwareService: HardwareService,
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  @Input() isEditMode: boolean = false;
  @Input() disableFields: boolean = false;
  @Input() manageSensorHubDto: ManageSensorHubDto = new ManageSensorHubDto();
  @Input() sensors: SensorViewModel[] = [];

  @Output() responseEmitter = new EventEmitter<ResponseBase>();


  manufacturerDDL: DropdownList[] = [];
  modelDDL: DropdownList[] = [];

  templatePaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();
  sensorHubTemplates: SensorHubTemplateViewModel[] = [];

  sensorHubFarmDDL: DropdownList[] = [];
  sensorHubHouseDDL: DropdownList[] = [];
  sensorHubChannelDDL: DropdownStringList[] = [];

  ngOnInit() {

    this.GetSensorHubManufacturerDDL();
    this.GetSensorHubModelDDL();

    this.GetSensorHubTemplateListPaged();
  }

  LoadOnChangeData(){
    this.selectedTemplateId = 0;

    this.GetSensorHubFarmDDL();
    
  }

  ManageSensorHub() {
    this.CreateDescription();

    this.loader.Show();
    if (this.Validation()) {
      this.hardwareService.ManageSensorHub(this.manageSensorHubDto).subscribe(res => {

        this.responseEmitter.emit(res);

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


  GetSensorHubTemplateListPaged(Page: number = 1, PageSize: number = 1000000) {
    this.templatePaginationFilters.pageNumber = Page;
    this.templatePaginationFilters.pageSize = PageSize;
    this.templatePaginationFilters.searchTerm = '';
    this.settingService.GetSensorHubTemplateListPaged(this.templatePaginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorHubTemplates = res.data.list;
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

      let template: SensorHubTemplateViewModel = new SensorHubTemplateViewModel();

      template = this.sensorHubTemplates.find(t => t.id == this.selectedTemplateId)!;

      this.manageSensorHubDto.manufacturerId = template.manufacturerId;
      this.manageSensorHubDto.modelId = template.modelId;
      this.manageSensorHubDto.supplyVoltage = template.supplyVoltage;
      this.manageSensorHubDto.supportedProtocol = template.supportedProtocol;
      this.manageSensorHubDto.ipRating = template.ipRating;
      this.manageSensorHubDto.operatingTemprature = template.operatingTemprature;
      this.manageSensorHubDto.operatingHumidity = template.operatingHumidity;
      this.manageSensorHubDto.ambientPressure = template.ambientPressure;
    }
    else {
      this.isTemplateSelected = false;

      this.manageSensorHubDto = new ManageSensorHubDto()
    }
  }

  GetSensorHubFarmDDL() {
    this.sensorHubFarmDDL = [];
    this.commonService.GetFarmDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorHubFarmDDL = res.data;

        this.GetSensorHubHouseDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetSensorHubHouseDDL() {
    this.sensorHubHouseDDL = [];
    this.commonService.GetHouseDDL(this.manageSensorHubDto.farmId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorHubHouseDDL = res.data;

        this.GetUnConfiguredChannelDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetUnConfiguredChannelDDL() {
    this.sensorHubChannelDDL = [];
    this.commonService.GetUnConfiguredChannelDDL(this.manageSensorHubDto.houseId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.sensorHubChannelDDL = res.data;

      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  CreateDescription() {

    if (this.manageSensorHubDto.houseId != 0 && (this.manageSensorHubDto.channelTitle != undefined && this.manageSensorHubDto.channelTitle != '')) {

      const farm = this.sensorHubFarmDDL.find(f => f.id == this.manageSensorHubDto.farmId)!.title;
      const house = this.sensorHubHouseDDL.find(ho => ho.id == this.manageSensorHubDto.houseId)!.title;

      this.manageSensorHubDto.description = farm + ' - ' + house + ' - ' + this.manageSensorHubDto.channelTitle;
    }
    else {
      this.manageSensorHubDto.description = '';
    }

  }

  Validation(): boolean {
    if (!this.isEditMode && this.selectedTemplateId == 0) {
      this.notify.showWarning("Kindly select template");
      return false;
    }
    if (this.manageSensorHubDto.channel == undefined) {
      this.notify.showWarning("Channel is required");
      return false;
    }
    if (this.manageSensorHubDto.channel.trim() == '') {
      this.notify.showWarning("Channel is required");
      return false;
    }
    if (this.manageSensorHubDto.channel.length > 50) {
      this.notify.showWarning("Channel can have 50 characters max");
      return false;
    }
    if (this.manageSensorHubDto.channelTitle == undefined) {
      this.notify.showWarning("Channel title is required");
      return false;
    }
    if (this.manageSensorHubDto.channelTitle.trim() == '') {
      this.notify.showWarning("Channel title is required");
      return false;
    }
    if (this.manageSensorHubDto.channelTitle.length > 100) {
      this.notify.showWarning("Channel title can have 100 characters max");
      return false;
    }
    if (this.manageSensorHubDto.farmId == 0) {
      this.notify.showWarning("Kindly select farm");
      return false;
    }
    if (this.manageSensorHubDto.houseId == 0) {
      this.notify.showWarning("Kindly select house");
      return false;
    }

    return true;
  }
}

import { Component, ElementRef, ViewChild } from '@angular/core';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersForWorkingSensorHub, PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import { SensorHubViewModel } from '../../core/models/Hardware/SensorHubViewModel';
import { ManageSensorHubDto } from '../../core/models/Hardware/ManageSensorHubDto';
import Swal from 'sweetalert2';
import { DropdownList, DropdownStringList } from '../../core/models/Common/DropdownList';
import { CommonService } from '../../core/services/common.service';
import { SensorHubTemplateViewModel } from '../../core/models/Setting/SensorHubTemplateViewModel';
import { SettingService } from '../../core/services/setting.service';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { ManageSensorHubModal } from '../../shared/manage-sensor-hub-modal/manage-sensor-hub-modal';
import { HubAndSensorsViewModel } from '../../core/models/Hardware/HubAndSensorsViewModel';
import { SensorViewModel } from '../../core/models/Hardware/SensorViewModel';
import { ManageSensorDto } from '../../core/models/Hardware/ManageSensorDto';
import { ManageSensorModal } from '../../shared/manage-sensor-modal/manage-sensor-modal';

@Component({
  selector: 'app-sensor-hub',
  standalone: false,
  templateUrl: './sensor-hub.html',
  styleUrl: './sensor-hub.css'
})
export class SensorHub {

  @ViewChild('SensorHubModal') SensorHubModal!: ElementRef;
  @ViewChild('manageSensorHubModal') manageSensorHubModal!: ManageSensorHubModal;

  @ViewChild('mappingModal') mappingModal!: ElementRef;
  @ViewChild('manageSensorModal') manageSensorModal!: ManageSensorModal;

  constructor(
    private hardwareService: HardwareService,
    private settingService: SettingService,
    private commonService: CommonService,
    private notify: NotificationService,
    private alertService: AlertService,
    private loader: LoaderService,
  ) { }

  isEditMode = false;

  // hubs: SensorHubViewModel[] = [];
  hubs: HubAndSensorsViewModel[] = [];
  manageSensorHubDto: ManageSensorHubDto = new ManageSensorHubDto();

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersForWorkingSensorHub = new PaginationFiltersForWorkingSensorHub();

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  manufacturerDDL: DropdownList[] = [];
  modelDDL: DropdownList[] = [];

  templatePaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();
  sensorHubTemplates: SensorHubTemplateViewModel[] = [];

  sensorHubFarmDDL: DropdownList[] = [];
  sensorHubHouseDDL: DropdownList[] = [];
  sensorHubChannelDDL: DropdownStringList[] = [];

  manageSensorDto: ManageSensorDto = new ManageSensorDto();

  ngOnInit() {
    this.GetSensorHubListPaged();

    this.GetFarmDDL();
    this.GetSensorHubManufacturerDDL();
    this.GetSensorHubModelDDL();

    // this.GetSensorHubTemplateListPaged();
  }

  expandedChannels: boolean[] = [];

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorHubListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.hardwareService.GetSensorHubListPaged(this.paginationFilters).subscribe(res => {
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
    this.GetSensorHubListPaged(page);
  }

  // ManageSensorHub() {
  //   this.CreateDescription();

  //   this.loader.Show();
  //   if (this.Validation()) {
  //     this.hardwareService.ManageSensorHub(this.manageSensorHubDto).subscribe(res => {
  //       if (res.statusCode == HttpStatusCode.Ok) {
  //         this.alertService.showSuccess(res.message);

  //         this.GetSensorHubListPaged();

  //         this.loader.Hide();

  //         const modalElement = this.SensorHubModal.nativeElement;
  //         const modal = (window as any).bootstrap.Modal.getInstance(modalElement)
  //           || new (window as any).bootstrap.Modal(modalElement);
  //         modal.hide();
  //       }
  //       else {
  //         this.alertService.showError(res.message);
  //         this.loader.Hide();
  //       }
  //     });
  //   }

  // }

  DeleteSensorHub(SensorHubId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.hardwareService.DeleteSensorHub(SensorHubId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetSensorHubListPaged();
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  selectedHubSensorlist: SensorViewModel[] = [];
  MapModel(isEdit: boolean, obj: SensorHubViewModel = new SensorHubViewModel(), Sensors: SensorViewModel[] = []) {

    // this.selectedTemplateId = 0;

    // this.GetSensorHubFarmDDL();

    if (isEdit) {
      this.isEditMode = true;
      this.manageSensorHubDto.id = obj.id;
      this.manageSensorHubDto.manufacturerId = obj.manufacturerId;
      this.manageSensorHubDto.modelId = obj.modelId;
      this.manageSensorHubDto.channel = obj.channel;
      this.manageSensorHubDto.channelTitle = obj.channelTitle;
      this.manageSensorHubDto.supplyVoltage = obj.supplyVoltage;
      this.manageSensorHubDto.supportedProtocol = obj.supportedProtocol;
      this.manageSensorHubDto.ipRating = obj.ipRating;
      this.manageSensorHubDto.operatingTemprature = obj.operatingTemprature;
      this.manageSensorHubDto.operatingHumidity = obj.operatingHumidity;
      this.manageSensorHubDto.ambientPressure = obj.ambientPressure;
      this.manageSensorHubDto.description = obj.description;
      this.manageSensorHubDto.farmId = obj.farmId;
      this.manageSensorHubDto.houseId = obj.houseId;
      this.manageSensorHubDto.deviceId = obj.deviceId;

      this.selectedHubSensorlist = Sensors;
    }
    else {
      this.isEditMode = false;
      this.manageSensorHubDto = new ManageSensorHubDto();
    }

    this.manageSensorHubModal.LoadOnChangeData();
  }

  MapModelSensorMapping(isEdit: boolean, obj: SensorViewModel = new SensorViewModel()) {
      if (isEdit) {
        this.isEditMode = true;
        this.manageSensorDto.id = obj.id;
        this.manageSensorDto.sensorTypeId = obj.sensorTypeId;
        this.manageSensorDto.description = obj.description;
        this.manageSensorDto.min = obj.min;
        this.manageSensorDto.max = obj.max;
        this.manageSensorDto.offsetValue = obj.offsetValue;
        this.manageSensorDto.tolerance = obj.tolerance;
        this.manageSensorDto.calculation = obj.calculation;
        this.manageSensorDto.constantValue = obj.constantValue;
        this.manageSensorDto.alertDuration = obj.alertDuration;
        this.manageSensorDto.alertEnabled = obj.alertEnabled;
        this.manageSensorDto.apiSymbol = obj.apiSymbol;
  
        this.manageSensorDto.farmId = obj.farmId;
        this.manageSensorDto.houseId = obj.houseId;
        this.manageSensorDto.sensorHubId = obj.sensorHubId;
      }
      else {
        this.isEditMode = false;
        this.manageSensorDto = new ManageSensorDto();
      }
  
      this.manageSensorModal.LoadOnChangeData();
    }

  OnFilterChange(Type: string) {
    if (Type == 'Farm') {
      this.GetHouseDDL();
    }

    this.GetSensorHubListPaged();
  }

  GetFarmDDL() {
    this.farmDDL = [];
    this.commonService.GetFarmDDL('Only-Configured').subscribe(res => {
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


  // GetSensorHubTemplateListPaged(Page: number = 1, PageSize: number = 1000000) {
  //   this.templatePaginationFilters.pageNumber = Page;
  //   this.templatePaginationFilters.pageSize = PageSize;
  //   this.templatePaginationFilters.searchTerm = '';
  //   this.settingService.GetSensorHubTemplateListPaged(this.templatePaginationFilters).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.sensorHubTemplates = res.data.list;
  //     }
  //     else {
  //       this.notify.showError(res.message)
  //     }
  //   });
  // }

  // isTemplateSelected: boolean = false;
  // selectedTemplateId: number = 0;
  // MapSensorTemplateData() {
    
  //   if (this.selectedTemplateId != 0) {
  //     this.isTemplateSelected = true;

  //     let template: SensorHubTemplateViewModel = new SensorHubTemplateViewModel();

  //     template = this.sensorHubTemplates.find(t => t.id == this.selectedTemplateId)!;

  //     this.manageSensorHubDto.manufacturerId = template.manufacturerId;
  //     this.manageSensorHubDto.modelId = template.modelId;
  //     this.manageSensorHubDto.supplyVoltage = template.supplyVoltage;
  //     this.manageSensorHubDto.supportedProtocol = template.supportedProtocol;
  //     this.manageSensorHubDto.ipRating = template.ipRating;
  //     this.manageSensorHubDto.operatingTemprature = template.operatingTemprature;
  //     this.manageSensorHubDto.operatingHumidity = template.operatingHumidity;
  //     this.manageSensorHubDto.ambientPressure = template.ambientPressure;
  //   }
  //   else {
  //     this.isTemplateSelected = false;

  //     this.manageSensorHubDto = new ManageSensorHubDto()
  //   }
  // }

  // GetSensorHubFarmDDL() {
  //   this.sensorHubFarmDDL = [];
  //   this.commonService.GetFarmDDL().subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorHubFarmDDL = res.data;

  //       this.GetSensorHubHouseDDL();
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // GetSensorHubHouseDDL() {
  //   this.sensorHubHouseDDL = [];
  //   this.commonService.GetHouseDDL(this.manageSensorHubDto.farmId).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorHubHouseDDL = res.data;

  //       this.GetUnConfiguredChannelDDL();
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // GetUnConfiguredChannelDDL() {
  //   this.sensorHubChannelDDL = [];
  //   this.commonService.GetUnConfiguredChannelDDL(this.manageSensorHubDto.houseId).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorHubChannelDDL = res.data;

  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // CreateDescription() {

  //   if (this.manageSensorHubDto.houseId != 0 && (this.manageSensorHubDto.channelTitle != undefined && this.manageSensorHubDto.channelTitle != '')) {

  //     const farm = this.sensorHubFarmDDL.find(f => f.id == this.manageSensorHubDto.farmId)!.title;
  //     const house = this.sensorHubHouseDDL.find(ho => ho.id == this.manageSensorHubDto.houseId)!.title;

  //     this.manageSensorHubDto.description = farm + ' - ' + house + ' - ' + this.manageSensorHubDto.channelTitle;
  //   }
  //   else {
  //     this.manageSensorHubDto.description = '';
  //   }

  // }

  ManageSensorHubResponseGetter(res: ResponseBase) {
    if (res.statusCode == HttpStatusCode.Ok) {
      this.alertService.showSuccess(res.message);

      this.GetSensorHubListPaged();

      this.loader.Hide();

      const modalElement = this.SensorHubModal.nativeElement;
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement)
        || new (window as any).bootstrap.Modal(modalElement);
      modal.hide();
    }
    else {
      this.alertService.showError(res.message);
      this.loader.Hide();
    }
  }

  ManageSensorResponseGetter(res: ResponseBase) {
    if (res.statusCode == HttpStatusCode.Ok) {
      this.alertService.showSuccess(res.message);

      this.GetSensorHubListPaged();

      this.loader.Hide();

      const modalElement = this.mappingModal.nativeElement;
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement)
        || new (window as any).bootstrap.Modal(modalElement);
      modal.hide();
    }
    else {
      this.alertService.showError(res.message);
      this.loader.Hide();
    }
  }

  // Validation(): boolean {
  //   if (!this.isEditMode && this.selectedTemplateId == 0) {
  //     this.notify.showWarning("Kindly select template");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channel == undefined) {
  //     this.notify.showWarning("Channel is required");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channel.trim() == '') {
  //     this.notify.showWarning("Channel is required");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channel.length > 50) {
  //     this.notify.showWarning("Channel can have 50 characters max");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channelTitle == undefined) {
  //     this.notify.showWarning("Channel title is required");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channelTitle.trim() == '') {
  //     this.notify.showWarning("Channel title is required");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.channelTitle.length > 100) {
  //     this.notify.showWarning("Channel title can have 100 characters max");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.farmId == 0) {
  //     this.notify.showWarning("Kindly select farm");
  //     return false;
  //   }
  //   if (this.manageSensorHubDto.houseId == 0) {
  //     this.notify.showWarning("Kindly select house");
  //     return false;
  //   }

  //   return true;
  // }
}

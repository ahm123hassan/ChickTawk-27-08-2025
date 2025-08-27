import { Component, ElementRef, ViewChild } from '@angular/core';
import { Utils } from '../../core/helpers/Utils';
import { PaginationFiltersForWorkingSensor, PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { WorkingSensorViewModel } from '../../core/models/Hardware/WorkingSensorViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { SensorViewModel } from '../../core/models/Hardware/SensorViewModel';
import { ManageSensorDto } from '../../core/models/Hardware/ManageSensorDto';
import Swal from 'sweetalert2';
import { SensorTemplateViewModel } from '../../core/models/Setting/SensorTemplateViewModel';
import { SettingService } from '../../core/services/setting.service';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { ManageSensorModal } from '../../shared/manage-sensor-modal/manage-sensor-modal';

@Component({
  selector: 'app-sensor',
  standalone: false,
  templateUrl: './sensor.html',
  styleUrl: './sensor.css'
})
export class Sensor {
  @ViewChild('SensorModal') mappingModal!: ElementRef;
  @ViewChild('manageSensorModal') manageSensorModal!: ManageSensorModal;

  constructor(
    private hardwareService: HardwareService,
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersForWorkingSensor = new PaginationFiltersForWorkingSensor();

  sensors: SensorViewModel[] = [];

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  hubDDL: DropdownList[] = [];
  sensorTypeDDL: DropdownList[] = [];

  manageSensorDto: ManageSensorDto = new ManageSensorDto();

  sensorFarmDDL: DropdownList[] = [];
  sensorHouseDDL: DropdownList[] = [];
  sensorHubDDL: DropdownList[] = [];

  templatePaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();
  sensorTemplates: SensorTemplateViewModel[] = [];

  ngOnInit() {
    this.GetSensorListPaged();

    this.GetFarmDDL();
    this.GetSensorTypeDDL();

    // this.GetSensorTemplateListPaged();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.hardwareService.GetSensorListPaged(this.paginationFilters).subscribe(res => {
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
    this.GetSensorListPaged(page);
  }

  OnFilterChange(Type: string) {
    if (Type == 'Farm') {
      this.GetHouseDDL();
      this.GetHubDDL();  //urgent change testing required
    }
    else if (Type == 'House') {
      this.GetHubDDL();
    }

    this.GetSensorListPaged();
  }

  // GetSensorTemplateListPaged(Page: number = 1, PageSize: number = 1000000) {
  //   this.templatePaginationFilters.pageNumber = Page;
  //   this.templatePaginationFilters.pageSize = PageSize;
  //   this.templatePaginationFilters.searchTerm = '';
  //   this.settingService.GetSensorTemplateListPaged(this.templatePaginationFilters).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.sensorTemplates = res.data.list;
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

  //     let template: SensorTemplateViewModel = new SensorTemplateViewModel();

  //     template = this.sensorTemplates.find(t => t.id == this.selectedTemplateId)!;

  //     this.manageSensorDto.sensorTypeId = template.sensorTypeId;
  //     this.manageSensorDto.min = template.min;
  //     this.manageSensorDto.max = template.max;
  //     this.manageSensorDto.tolerance = template.tolerance;
  //     this.manageSensorDto.calculation = template.calculation;
  //     this.manageSensorDto.constantValue = template.constantValue;
  //     this.manageSensorDto.alertDuration = template.alertDuration;
  //     this.manageSensorDto.alertEnabled = template.alertEnabled;
  //   }
  //   else {
  //     this.isTemplateSelected = false;

  //     this.manageSensorDto = new ManageSensorDto()
  //   }
  // }

  // ManageSensor() {

  //   if (this.Validation()) {
  //     this.loader.Show();
  //     // this.manageSensorDto.deviceId = this.deviceDetailWithHubAndSensors.deviceDetail.id;
  //     this.hardwareService.ManageSensor(this.manageSensorDto).subscribe(res => {
  //       if (res.statusCode == HttpStatusCode.Ok) {
  //         this.alertService.showSuccess(res.message);

  //         this.GetSensorListPaged();

  //         this.loader.Hide();

  //         const modalElement = this.mappingModal.nativeElement;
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

  DeleteSensor(SensorMappingId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.hardwareService.DeleteSensor(SensorMappingId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetSensorListPaged();
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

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


  // GetSensorFarmDDL() {
  //   this.sensorFarmDDL = [];
  //   this.commonService.GetFarmDDL().subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorFarmDDL = res.data;

  //       this.GetSensorHouseDDL();
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // GetSensorHouseDDL() {
  //   this.sensorHouseDDL = [];
  //   this.commonService.GetHouseDDL(this.manageSensorDto.farmId).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorHouseDDL = res.data;

  //       this.GetSensorHubDDL();
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // GetSensorHubDDL() {
  //   this.sensorHubDDL = [];
  //   this.commonService.GetHubDDL(this.manageSensorDto.houseId).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {

  //       this.sensorHubDDL = res.data;
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  // CreateDescription() {

  //   if (this.manageSensorDto.sensorHubId != 0) {

  //     const farm = this.sensorFarmDDL.find(f => f.id == this.manageSensorDto.farmId)!.title;
  //     const house = this.sensorHouseDDL.find(ho => ho.id == this.manageSensorDto.houseId)!.title;
  //     const hub = this.sensorHubDDL.find(hu => hu.id == this.manageSensorDto.sensorHubId)!.title;

  //     this.manageSensorDto.description = farm + ' - ' + house + ' - ' + hub;
  //   }
  //   else {
  //     this.manageSensorDto.description = '';
  //   }

  // }

  MapModel(isEdit: boolean, obj: SensorViewModel = new SensorViewModel()) {

    // this.selectedTemplateId = 0;

    // this.GetSensorFarmDDL();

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

  ManageSensorResponseGetter(res: ResponseBase) {
    if (res.statusCode == HttpStatusCode.Ok) {
      this.alertService.showSuccess(res.message);

      this.GetSensorListPaged();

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
 
  //   if (this.manageSensorDto.offsetValue == undefined) {
  //     this.notify.showWarning("Offset value is required");
  //     return false;
  //   }
  //   if (this.manageSensorDto.tolerance < 0 || this.manageSensorDto.tolerance > 100) {
  //     this.notify.showWarning("Tolerance percentage is invalid");
  //     return false;
  //   }

  //   if (this.manageSensorDto.farmId == 0) {
  //     this.notify.showWarning("Kindly select farm");
  //     return false;
  //   }
  //   if (this.manageSensorDto.houseId == 0) {
  //     this.notify.showWarning("Kindly select house");
  //     return false;
  //   }
  //   if (this.manageSensorDto.sensorHubId == 0) {
  //     this.notify.showWarning("Kindly select sensor hub");
  //     return false;
  //   }

  //   return true;
  // }
}

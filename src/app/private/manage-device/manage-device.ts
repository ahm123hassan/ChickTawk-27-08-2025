import { Component, ElementRef, ViewChild } from '@angular/core';
import { ManageDeviceDto } from '../../core/models/Hardware/ManageDeviceDto';
import { DropdownList, DropdownStringList } from '../../core/models/Common/DropdownList';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { HttpStatusCode } from '@angular/common/http';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { DeviceViewModel } from '../../core/models/Hardware/DeviceViewModel';
import { DeviceDetailWithHubAndSensorsViewModel } from '../../core/models/Hardware/HubAndSensorsViewModel';
import { SensorViewModel } from '../../core/models/Hardware/SensorViewModel';
import { ManageSensorDto } from '../../core/models/Hardware/ManageSensorDto';
import { DeviceTemplateViewModel } from '../../core/models/Setting/DeviceTemplateViewModel';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SettingService } from '../../core/services/setting.service';
import { ManageSensorModal } from '../../shared/manage-sensor-modal/manage-sensor-modal';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { SensorHubViewModel } from '../../core/models/Hardware/SensorHubViewModel';
import { ManageSensorHubDto } from '../../core/models/Hardware/ManageSensorHubDto';
import { ManageSensorHubModal } from '../../shared/manage-sensor-hub-modal/manage-sensor-hub-modal';
import { DeviceAttributeViewModel } from '../../core/models/Hardware/DeviceAttributeViewModel';

@Component({
  selector: 'app-manage-device',
  standalone: false,
  templateUrl: './manage-device.html',
  styleUrl: './manage-device.css'
})
export class ManageDevice {
  @ViewChild('mappingModal') mappingModal!: ElementRef;

  @ViewChild('SensorHubModal') SensorHubModal!: ElementRef;
  @ViewChild('manageSensorHubModal') manageSensorHubModal!: ManageSensorHubModal;

  @ViewChild('manageSensorModal') manageSensorModal!: ManageSensorModal;

  constructor(
    private hardwareService: HardwareService,
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
    private route: ActivatedRoute,
    private router: Router,
  ) {
    route.params.subscribe(param => {
      this.controllerIdentifier = param['identifier'];
    })
  }

  isControllerEdit: boolean = false;
  controllerIdentifier: string = '';

  isEditMode = false;

  manageDeviceDto: ManageDeviceDto = new ManageDeviceDto();


  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  timezoneDDL: DropdownList[] = [];

  macAddressDDL: DropdownStringList[] = [];

  selectedTemplateId: number = 0;

  deviceDetailWithHubAndSensors: DeviceDetailWithHubAndSensorsViewModel = new DeviceDetailWithHubAndSensorsViewModel();

  manageSensorDto: ManageSensorDto = new ManageSensorDto();

  expandedChannels: boolean[] = [];


  sensorTypeDDL: DropdownList[] = [];

  ngOnInit() {

    if (this.controllerIdentifier != undefined && this.controllerIdentifier != '') {

      this.isControllerEdit = true;

      this.GetDeviceDetailWithHubAndSensorsByIdentifier();

    }
    else {
      this.GetFarmDDL();
    }

    this.GetTimezoneDDL();
    this.GetSensorTypeDDL();
    this.GetMacAddressDDL();

    this.GetDeviceTemplateListPaged();
  }

  ManageDevice() {

    if (this.Validation()) {
      this.loader.Show();
      this.hardwareService.ManageDevice(this.manageDeviceDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.notify.showSuccess(res.message);
          this.loader.Hide();

          if (!this.isControllerEdit) {
            setTimeout(() => {
              this.router.navigate(['/manage-controller/', res.data]);
            }, 2000);
          }


        }
        else {
          this.alertService.showError(res.message);
          this.loader.Hide();
        }
      });
    }

  }

  GetDeviceDetailWithHubAndSensorsByIdentifier() {
    this.loader.Show();
    this.hardwareService.GetDeviceDetailWithHubAndSensorsByIdentifier(this.controllerIdentifier).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.deviceDetailWithHubAndSensors = res.data;

        this.MapModel(this.deviceDetailWithHubAndSensors.deviceDetail);

        this.GetFarmDDL(true);

        this.loader.Hide();
      }
      else {
        this.notify.showError(res.message);
        this.loader.Hide();
      }
    });
  }

  templatePaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();
  deviceTemplates: DeviceTemplateViewModel[] = [];
  GetDeviceTemplateListPaged(Page: number = 1, PageSize: number = 1000000) {
    this.templatePaginationFilters.pageNumber = Page;
    this.templatePaginationFilters.pageSize = PageSize;
    this.templatePaginationFilters.searchTerm = '';
    this.settingService.GetDeviceTemplateListPaged(this.templatePaginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.deviceTemplates = res.data.list;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  isTemplateSelected: boolean = false;
  selectedDeviceTemplateId: number = 0;
  MapDeviceTemplateData() {

    if (this.selectedDeviceTemplateId != 0) {
      this.isTemplateSelected = true;

      let template: DeviceTemplateViewModel = new DeviceTemplateViewModel();

      template = this.deviceTemplates.find(t => t.id == this.selectedDeviceTemplateId)!;

      this.manageDeviceDto.brand = template.brand;
      this.manageDeviceDto.model = template.model;
      this.manageDeviceDto.timezoneId = template.timezoneId;
      // this.manageDeviceDto.latitude = template.latitude;
      // this.manageDeviceDto.longitude = template.longitude;
      // this.manageDeviceDto.reportingInterval = template.reportingInterval;
      this.manageDeviceDto.active = template.active;
    }
    else {
      this.isTemplateSelected = false;

      this.manageDeviceDto = new ManageDeviceDto()
    }
  }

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
            this.GetDeviceDetailWithHubAndSensorsByIdentifier();
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  GetFarmDDL(LoadHouseDDL: boolean = false) {
    this.farmDDL = [];
    this.commonService.GetFarmDDL().subscribe(res => {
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

  GetSensorTypeDDL() {
    this.commonService.GetSensorTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetMacAddressDDL() {
    this.commonService.GetMacAddressDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.macAddressDDL = res.data;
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

  manageSensorHubDto: ManageSensorHubDto = new ManageSensorHubDto();
  selectedHubSensorlist: SensorViewModel[] = [];
  MapSensorHubModel(isEdit: boolean, obj: SensorHubViewModel = new SensorHubViewModel(), sensors: SensorViewModel[] = []) {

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

      this.selectedHubSensorlist = sensors;
    }
    else {
      this.isEditMode = false;
      this.manageSensorHubDto = new ManageSensorHubDto();

      this.manageSensorHubDto.farmId = this.manageDeviceDto.farmId;
      this.manageSensorHubDto.houseId = this.manageDeviceDto.houseId;
      this.manageSensorHubDto.deviceId = this.manageDeviceDto.id!;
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

  ManageSensorHubResponseGetter(res: ResponseBase) {
    if (res.statusCode == HttpStatusCode.Ok) {
      this.alertService.showSuccess(res.message);

      this.GetDeviceDetailWithHubAndSensorsByIdentifier();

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

      this.GetDeviceDetailWithHubAndSensorsByIdentifier();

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

  deviceAttributes: DeviceAttributeViewModel[] = [];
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

  Validation(): boolean {

    if (this.manageDeviceDto.farmId == undefined || this.manageDeviceDto.farmId == 0) {
      this.notify.showWarning("Please select farm");
      return false;
    }
    if (this.manageDeviceDto.houseId == undefined || this.manageDeviceDto.houseId == 0) {
      this.notify.showWarning("Please select house");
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
    // if (this.manageDeviceDto.macAddress.length > 25) {
    //   this.notify.showWarning("Mac Address can have 25 characters max");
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
    // if (this.manageDeviceDto.reportingInterval == undefined) {
    //   this.notify.showWarning("Reporting interval is required");
    //   return false;
    // }
    // if (this.manageDeviceDto.reportingInterval < 1 || this.manageDeviceDto.reportingInterval > 60) {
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

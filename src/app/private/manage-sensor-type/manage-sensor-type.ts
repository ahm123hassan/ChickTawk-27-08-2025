import { Component, ElementRef, ViewChild } from '@angular/core';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SettingService } from '../../core/services/setting.service';
import { ManageSensorTypeDto } from '../../core/models/Setting/ManageSensorTypeDto';
import { SensorTypeViewModel } from '../../core/models/Setting/SensorTypeViewModel';

@Component({
  selector: 'app-manage-sensor-type',
  standalone: false,
  templateUrl: './manage-sensor-type.html',
  styleUrl: './manage-sensor-type.css'
})
export class ManageSensorType {

  @ViewChild('sensorModal') sensorModal!: ElementRef;

  constructor(
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  apiUrl = Utils.GetApiUrl();

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  manageSensorModal = false;
  sensors: SensorTypeViewModel[] = [];
  manageSensorTypeDto: ManageSensorTypeDto = new ManageSensorTypeDto();

  sensorCategoryDDL: DropdownList[] = [];
  unitDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetSensorTypeListPaged();

    this.GetSensorCategoryDDL();
    this.GetUnitDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorTypeListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetSensorTypeListPaged(this.paginationFilters).subscribe(res => {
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
    this.GetSensorTypeListPaged(page);
  }


  ManageSensorType() {

    if (this.Validation()) {

      this.loader.Show();
      this.manageSensorTypeDto.frontPictureUrl = this.showImageUrlsSensor[0];
      this.manageSensorTypeDto.backPictureUrl = this.showImageUrlsSensor[1];

      this.settingService.ManageSensorType(this.manageSensorTypeDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetSensorTypeListPaged(this.pageNumber);

          this.manageSensorModal = false;
          this.loader.Hide();

          const modalElement = this.sensorModal.nativeElement;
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

  GetSensorCategoryDDL() {
    this.commonService.GetSensorCategoryDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorCategoryDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetUnitDDL() {
    this.commonService.GetUnitDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.unitDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  TriggerFileInput() {
    const fileInput = document.getElementById('fileInput') as HTMLInputElement;
    fileInput.click();
  }

  response: ResponseBase = new ResponseBase();

  selectedSensorImage: any = [];
  imageSrcSensor: string | ArrayBuffer | null = '';
  imageUrlsSensor: string[] = [];
  showImageUrlsSensor: string[] = [];
  imagesArraySensor: string[] = [];
  removeImagesSensor: string[] = [];
  OnSensorImageSelect(e: any) {

    const files = (e.target as HTMLInputElement).files;

    if (files && files.length > 0) {
      const filePromises: Promise<void>[] = [];

      for (let i = 0; i < files.length; i++) {
        const selectedFile = files[i];
        this.selectedSensorImage.push(files[i]);

        if (Utils.IsValidProfilePic(selectedFile)) {
          const filePromise = new Promise<void>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (event) => {
              this.imageUrlsSensor.push(event.target!.result as string);
              resolve();
            };
            reader.onerror = (error) => {
              this.notify.showError('Error reading file');
              reject();
            };
            reader.readAsDataURL(selectedFile);
          });

          filePromises.push(filePromise);
        } else {
          this.notify.showError('JPG and PNG Files are allowed.');
        }
      }

      // Wait for all files to be processed before calling the upload method
      Promise.all(filePromises)
        .then(() => {
          if (this.imageUrlsSensor.length > 0) {
            this.UploadSensorAsync().then(UploadResponse => {
              if (UploadResponse.statusCode === HttpStatusCode.Ok) {
                this.notify.showSuccess(UploadResponse.message);

                this.selectedSensorImage = [];
              } else {
                this.notify.showError(UploadResponse.message);
              }
            });
          } else {
            this.notify.showError('No valid image URLs found.');
          }
        })
        .catch(() => {
          this.notify.showError('There was an error processing some files.');
        });
    }
  }


  async UploadSensorAsync(): Promise<ResponseBase> {

    const formData = new FormData();
    // if ((this.imageUrlsSensor.length + this.showImageUrlsSensor.length) == 2) {
    for (const file of this.selectedSensorImage) {
      formData.append("images", file);
    }

    try {
      const res = await this.commonService.UploadSensorImages(formData).toPromise();

      if (res!.statusCode === HttpStatusCode.Ok) {
        this.imagesArraySensor = res!.data;
        this.showImageUrlsSensor = [...this.showImageUrlsSensor, ...res!.data];
        this.response = res!;
      } else {
        this.notify.showError(res!.message);
        this.response = res!;
      }
    } catch (error) {
    }
    // }
    // else {
    //   this.response.message = 'Kindly provide 2 images.';
    // }

    return this.response;
  }

  RemoveSensorImage(index: number) {

    this.showImageUrlsSensor.splice(index, 1);
    this.imageUrlsSensor.splice(index, 1);
    let fileArray = Array.from(this.selectedSensorImage);
    fileArray.splice(index, 1);
    this.selectedSensorImage = fileArray;

  }

  MapModel(isEdit: boolean, obj: SensorTypeViewModel = new SensorTypeViewModel()) {

    this.showImageUrlsSensor = [];

    if (isEdit) {

      this.manageSensorTypeDto.id = obj.id;
      this.manageSensorTypeDto.name = obj.name;
      this.manageSensorTypeDto.sensorCategoryId = obj.sensorCategoryId;
      this.manageSensorTypeDto.inputUnitId = obj.inputUnitId;
      this.manageSensorTypeDto.displayUnitId = obj.displayUnitId;
      this.manageSensorTypeDto.supplier = obj.supplier;
      this.manageSensorTypeDto.apiSymbol = obj.apiSymbol;
      this.manageSensorTypeDto.comments = obj.comments;
      this.manageSensorTypeDto.sortOrder = obj.sortOrder;
      this.manageSensorTypeDto.isActive = obj.isActive;
      this.manageSensorTypeDto.isDisplayOnDashboard = obj.isDisplayOnDashboard;
      if (obj.frontPictureUrl != '' && obj.backPictureUrl != '') {
        this.showImageUrlsSensor.push(obj.frontPictureUrl);
        this.showImageUrlsSensor.push(obj.backPictureUrl);
      }
    }
    else {
      this.isEditMode = false;
      this.manageSensorTypeDto = new ManageSensorTypeDto();
    }
  }

  Validation(): boolean {

    if (this.manageSensorTypeDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorTypeDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageSensorTypeDto.name.length > 50) {
      this.notify.showWarning("Name can have 50 characters max");
      return false;
    }
    if (this.manageSensorTypeDto.sensorCategoryId == 0) {
      this.notify.showWarning("Sensor category is required");
      return false;
    }
    if (this.manageSensorTypeDto.supplier == undefined) {
      this.notify.showWarning("Supplier is required");
      return false;
    }
    if (this.manageSensorTypeDto.supplier.trim() == '') {
      this.notify.showWarning("Supplier is required");
      return false;
    }
    if (this.manageSensorTypeDto.supplier.length > 50) {
      this.notify.showWarning("Supplier can have 50 characters max");
      return false;
    }
    if (!this.manageSensorTypeDto.isDisplayOnDashboard && this.manageSensorTypeDto.apiSymbol == undefined) {
      this.notify.showWarning("Band is required");
      return false;
    }
    
    if (!this.manageSensorTypeDto.isDisplayOnDashboard && this.manageSensorTypeDto.apiSymbol != undefined) {

      if (this.manageSensorTypeDto.apiSymbol.trim() == '') {
        this.notify.showWarning("Band is required");
        return false;
      }
      if (Number(this.manageSensorTypeDto.apiSymbol.trim()) == 0) {
        this.notify.showWarning("Band cannot be 0");
        return false;
      }
      if (this.manageSensorTypeDto.apiSymbol.length > 50) {
        this.notify.showWarning("Band can have 50 characters max");
        return false;
      }
    }

    if (this.manageSensorTypeDto.comments.length > 100) {
      this.notify.showWarning("Comments can have 100 characters max");
      return false;
    }
    if (this.showImageUrlsSensor.length != 2) {
      this.notify.showWarning("Kindly provide 2 sensor images");
      return false;
    }

    return true;
  }
}

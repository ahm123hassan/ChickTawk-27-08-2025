import { Component, ElementRef, ViewChild } from '@angular/core';
import { SettingService } from '../../core/services/setting.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SensorRangeDetailViewModel } from '../../core/models/Setting/SensorRangeDetailViewModel';
import { ManageSensorRangeDetailDto } from '../../core/models/Setting/ManageSensorRangeDetailDto';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import { ManageSensorRangeDurationDto } from '../../core/models/Setting/ManageSensorRangeDurationDto';
import { SensorRangeDurationViewModel } from '../../core/models/Setting/SensorRangeDurationViewModel';
import { BirdTypeViewModel } from '../../core/models/Common/BirdTypeViewModel';
import { DropdownList } from '../../core/models/Common/DropdownList';

@Component({
  selector: 'app-manage-sensor-range',
  standalone: false,
  templateUrl: './manage-sensor-range.html',
  styleUrl: './manage-sensor-range.css'
})
export class ManageSensorRange {
  @ViewChild('sensorRangeDurationModal') sensorRangeDurationModal!: ElementRef;
  @ViewChild('sensorRangeDetailModal') sensorRangeDetailModal!: ElementRef;

  constructor(
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ];

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  isEditMode: boolean = false;
  manageSensorRangeDurationDto: ManageSensorRangeDurationDto = new ManageSensorRangeDurationDto();
  sensorDurations: SensorRangeDurationViewModel[] = [];
  birdTypeDDL: BirdTypeViewModel[] = [];
  sensorTypeDDL: DropdownList[] = [];

  rangeDetailPaginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  // manageSensorRangeDetailDto: ManageSensorRangeDetailDto = new ManageSensorRangeDetailDto();
  sensorRangeDetails: SensorRangeDetailViewModel[] = [];
  manageSensorRangeDetailDto: ManageSensorRangeDetailDto[] = [];


  ngOnInit() {
    this.GetSensorRangeDurationListPaged();

    this.GetBirdTypeDDL();
    this.GetSensorTypeDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetSensorRangeDurationListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetSensorRangeDurationListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorDurations = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    this.pageNumber = page;
    this.GetSensorRangeDurationListPaged(page);
  }

  ManageSensorRangeDuration() {

    if (this.Validation()) {
      this.loader.Show();
      this.manageSensorRangeDurationDto.sensorRangeDetails = this.manageSensorRangeDetailDto;
      this.settingService.ManageSensorRangeDuration(this.manageSensorRangeDurationDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetSensorRangeDurationListPaged();

          this.loader.Hide();

          const modalElement = this.sensorRangeDurationModal.nativeElement;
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

  GetSensorRangeDetailListPaged(SensorRangeDurationId: number, Page: number = 1, PageSize: number = 10000000) {
    this.rangeDetailPaginationFilters.id = SensorRangeDurationId;

    this.rangeDetailPaginationFilters.pageNumber = Page;
    this.rangeDetailPaginationFilters.pageSize = PageSize;
    this.rangeDetailPaginationFilters.searchTerm = '';
    this.settingService.GetSensorRangeDetailListPaged(this.rangeDetailPaginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorRangeDetails = res.data.list;
        this.totalRecords = res.data.totalRecords;

        if (this.sensorRangeDetails && this.sensorRangeDetails.length > 0) {
          this.manageSensorRangeDetailDto = this.sensorRangeDetails.map(x => ({
            id: x.id,
            minValue: x.minValue,
            maxValue: x.maxValue,
            dayFrom: x.dayFrom,
            dayTo: x.dayTo,
            loginUserId: 0
          }));
        }
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  AddRangeRow() {
    this.manageSensorRangeDetailDto.push(new ManageSensorRangeDetailDto());
  }

  RemoveRangeDetailRow(index: number) {
    this.manageSensorRangeDetailDto.splice(index, 1);
  }

  DeleteRangeDetailRow(SensorRangeDetailId: number, index: number){
    this.loader.Show();
    this.settingService.DeleteSensorRangeDetail(SensorRangeDetailId).subscribe(res => {
      if(res.statusCode == HttpStatusCode.Ok){
        this.loader.Hide();
        this.notify.showSuccess(res.message)
        this.manageSensorRangeDetailDto.splice(index, 1);
      }
      else{
        this.notify.showError(res.message);
        this.loader.Hide();
      }
    });
  }

  MapModel(isEdit: boolean, obj: SensorRangeDurationViewModel = new SensorRangeDurationViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageSensorRangeDurationDto.id = obj.id;
      this.manageSensorRangeDurationDto.birdTypeId = obj.birdTypeId;
      this.manageSensorRangeDurationDto.sensorTypeId = obj.sensorTypeId;
      this.manageSensorRangeDurationDto.from = obj.from;
      this.manageSensorRangeDurationDto.to = obj.to;
      this.manageSensorRangeDurationDto.allYear = obj.allYear;

      this.manageSensorRangeDetailDto = [];
      this.GetSensorRangeDetailListPaged(obj.id);
    }
    else {
      this.isEditMode = false;
      this.manageSensorRangeDurationDto = new ManageSensorRangeDurationDto();
      this.manageSensorRangeDetailDto = [];
    }
  }

  GetBirdTypeDDL() {
    this.commonService.GetBirdTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.birdTypeDDL = res.data;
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

  OnAllYearChange() {
    if (this.manageSensorRangeDurationDto.allYear) {
      this.manageSensorRangeDurationDto.from = 1;
      this.manageSensorRangeDurationDto.to = 12;
    }
    else {
      this.manageSensorRangeDurationDto.from = 0;
      this.manageSensorRangeDurationDto.to = 0;
    }
  }

  Validation(): boolean {

    if (this.manageSensorRangeDurationDto.birdTypeId == 0) {
      this.notify.showWarning("Bird type is required");
      return false;
    }
    if (this.manageSensorRangeDurationDto.sensorTypeId == 0) {
      this.notify.showWarning("Sensor type is required");
      return false;
    }
    if (this.manageSensorRangeDurationDto.from == 0) {
      this.notify.showWarning("From month is required");
      return false;
    }
    if (this.manageSensorRangeDurationDto.to == 0) {
      this.notify.showWarning("To month is required");
      return false;
    }
    if (Number(this.manageSensorRangeDurationDto.from) > Number(this.manageSensorRangeDurationDto.to)) {
      this.notify.showWarning("From month cannot be greater than to month");
      return false;
    }
    if (this.manageSensorRangeDetailDto.length == 0) {
      this.notify.showWarning("Add atleast 1 range");
      return false;
    }
    var rangeValidate = this.ValidateSensorRanges(this.manageSensorRangeDetailDto);
    if (!rangeValidate.isValid) {
      this.notify.showWarning(rangeValidate.message);
      return false;
    }

    return true;
  }

  ValidateSensorRanges(ranges: ManageSensorRangeDetailDto[]): { isValid: boolean, message: string } {
    if (!ranges || ranges.length === 0) {
      return { isValid: false, message: "No ranges provided." };
    }

    // Sort ranges by dayFrom
    const sorted = [...ranges].sort((a, b) => a.dayFrom - b.dayFrom);

    for (let i = 0; i < sorted.length; i++) {
      const curr = sorted[i];

      // Check valid interval (from <= to)
      if (curr.dayFrom > curr.dayTo) {
        return {
          isValid: false,
          message: `Invalid range: dayFrom (${curr.dayFrom}) is greater than dayTo (${curr.dayTo}).`
        };
      }

      if (i > 0) {
        const prev = sorted[i - 1];

        // Overlap check
        if (curr.dayFrom <= prev.dayTo) {
          return {
            isValid: false,
            message: `Overlap detected between ranges (${prev.dayFrom}-${prev.dayTo}) and (${curr.dayFrom}-${curr.dayTo}).`
          };
        }

        // Gap check
        if (curr.dayFrom !== prev.dayTo + 1) {
          return {
            isValid: false,
            message: `Gap detected: next range should start from ${prev.dayTo + 1}, but found ${curr.dayFrom}.`
          };
        }
      }
    }

    return { isValid: true, message: "All ranges are valid and continuous." };
  }

  // ValidateSensorRanges(ranges: ManageSensorRangeDetailDto[]): boolean {
  //   if (!ranges || ranges.length === 0) return false;

  //   // Sort ranges by dayFrom
  //   const sorted = [...ranges].sort((a, b) => a.dayFrom - b.dayFrom);

  //   for (let i = 0; i < sorted.length; i++) {
  //     const curr = sorted[i];

  //     // Each range must have dayFrom <= dayTo
  //     if (curr.dayFrom > curr.dayTo) return false;

  //     if (i > 0) {
  //       const prev = sorted[i - 1];

  //       // They must be continuous (prev.dayTo + 1 === curr.dayFrom)
  //       if (prev.dayTo + 1 !== curr.dayFrom) return false;
  //     }
  //   }

  //   return true;
  // }
}

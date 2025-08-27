import { Component, ElementRef, ViewChild } from '@angular/core';
import { ManageUnitDto } from '../../core/models/Hardware/ManageUnitDto';
import { HardwareService } from '../../core/services/hardware.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import { CommonService } from '../../core/services/common.service';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { UnitViewModel } from '../../core/models/Hardware/UnitViewModel';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { SettingService } from '../../core/services/setting.service';

@Component({
  selector: 'app-manage-unit',
  standalone: false,
  templateUrl: './manage-unit.html',
  styleUrl: './manage-unit.css'
})
export class ManageUnit {
  @ViewChild('unitModal') unitModal!: ElementRef;

  constructor(
    private settingService: SettingService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  isEditMode: boolean = false;
  manageUnitDto: ManageUnitDto = new ManageUnitDto();
  units: UnitViewModel[] = [];

  unitTypeDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetUnitListPaged();

    this.GetUnitTypeDDL();
  }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetUnitListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.settingService.GetUnitListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.units = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    this.pageNumber = page;
    this.GetUnitListPaged(page);
  }

  ManageUnit() {

    if (this.Validation()) {
      this.loader.Show();
      this.settingService.ManageUnit(this.manageUnitDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetUnitListPaged();

          this.loader.Hide();

          const modalElement = this.unitModal.nativeElement;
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

  GetUnitTypeDDL() {
    this.commonService.GetUnitTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.unitTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: UnitViewModel = new UnitViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageUnitDto.id = obj.id;
      this.manageUnitDto.code = obj.code;
      this.manageUnitDto.name = obj.name;
      this.manageUnitDto.typeId = obj.typeId;
      this.manageUnitDto.description = obj.description;
    }
    else{
      this.isEditMode = false;
      this.manageUnitDto = new ManageUnitDto();
    }
  }

  Validation(): boolean {

    if (this.manageUnitDto.code == undefined) {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageUnitDto.code.trim() == '') {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageUnitDto.code.length > 20) {
      this.notify.showWarning("Code can have 20 characters max");
      return false;
    }
    if (this.manageUnitDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageUnitDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageUnitDto.name.length > 100) {
      this.notify.showWarning("Name can have 100 characters max");
      return false;
    }
    if (this.manageUnitDto.typeId == 0) {
      this.notify.showWarning("Type is required");
      return false;
    }
    if (this.manageUnitDto.description.length > 500) {
      this.notify.showWarning("Description can have 500 characters max");
      return false;
    }

    return true;
  }

}

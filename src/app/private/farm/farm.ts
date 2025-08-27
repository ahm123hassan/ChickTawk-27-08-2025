import { Component, ElementRef, ViewChild } from '@angular/core';
import { ManageFarmDto } from '../../core/models/Company/ManageFarmDto';
import { FarmViewModel } from '../../core/models/Company/FarmViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { CompanyService } from '../../core/services/company.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFilterForFarmList, PaginationFiltersWithIdAndIdentifier } from '../../core/models/General/PaginationFilters';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { Utils } from '../../core/helpers/Utils';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { UtilityStrings } from '../../core/enums/EnumGeneral';
import { Router } from '@angular/router';
import { HouseViewModel } from '../../core/models/Company/HouseViewModel';

@Component({
  selector: 'app-farm',
  standalone: false,
  templateUrl: './farm.html',
  styleUrl: './farm.css'
})
export class Farm {
  @ViewChild('manageFarmModal') manageFarmModal!: ElementRef;

  constructor(
    private companyService: CompanyService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
    private router: Router,
  ) { }


  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFilterForFarmList = new PaginationFilterForFarmList();

  manageFarmDto: ManageFarmDto = new ManageFarmDto();
  farms: FarmViewModel[] = [];

  productionTypeDDL: DropdownList[] = [];

  houses: HouseViewModel[] = [];

  ngOnInit() {
    this.GetFarmListPaged();

    this.GetProductionTypeDDL();
  }

  // isInfiniteDataLoading = false;
  // pageNumber: number = 1;
  // pageSize: number = Utils.GetInfiniteScrollGlobalPageSize();
  // GetFarmListPaged(Page: number = 1) {
  //   this.pageNumber = Page;
  //   if(this.pageNumber == 1){
  //     this.farms = [];
  //   }

  //   this.paginationFilters.pageNumber = Page;
  //   this.paginationFilters.pageSize = this.pageSize;
  //   this.paginationFilters.searchTerm = '';

  //   this.isInfiniteDataLoading = true;
  //   this.companyService.GetFarmListPaged(this.paginationFilters).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.totalRecords = res.data.totalRecords;

  //       this.farms = [...this.farms, ...res.data.list];

  //       if (res.data.list.length == this.pageSize) {
  //           this.pageNumber ++;
  //       }

  //       this.isInfiniteDataLoading = false;
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //       this.isInfiniteDataLoading = false;
  //     }
  //   });
  // }

  // OnScroll(){
  //    if (this.farms.length < this.totalRecords && !this.isInfiniteDataLoading) {
  //     this.GetFarmListPaged(this.pageNumber);
  //   }
  // }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetFarmListPaged(Page: number = 1, PageSize: number = this.pageSize) {
    this.paginationFilters.pageNumber= this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    // this.paginationFilters.searchTerm = '';
    this.paginationFilters.sortColumn = this.sortColumn;
    this.paginationFilters.sortOrder = this.sortOrder;
    this.companyService.GetFarmListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.farms = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetFarmListPaged(page);
  }

  sortColumn: string = 'Id'; // default column
  sortOrder: 'ASC' | 'DESC' = 'DESC'; // default order

  onSort(column: string) {
    if (this.sortColumn === column) {
      // Same column clicked — toggle order
      this.sortOrder = this.sortOrder === 'ASC' ? 'DESC' : 'ASC';
    } else {
      // New column clicked — start with ASC
      this.sortColumn = column;
      this.sortOrder = 'ASC';
    }

    // Call your API with new sort params
    this.GetFarmListPaged(this.pageNumber);
  }

  ManageFarm() {

    if (this.Validation()) {
      this.loader.Show();
      this.companyService.ManageFarm(this.manageFarmDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetFarmListPaged();

          this.loader.Hide();

          const modalElement = this.manageFarmModal.nativeElement;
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

  paginationFilterForHouse: PaginationFiltersWithIdAndIdentifier = new PaginationFiltersWithIdAndIdentifier();
  GetHouseListPaged(Identifier: string, Page: number = 1, PageSize: number = 1000000) {

    this.paginationFilterForHouse.identifier = Identifier;

    this.paginationFilterForHouse.pageNumber = this.pageNumber = Page;
    this.paginationFilterForHouse.pageSize = PageSize;
    // this.paginationFilters.searchTerm = '';
    this.companyService.GetHouseListPaged(this.paginationFilterForHouse).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houses = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  GetProductionTypeDDL() {
    this.commonService.GetProductionTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.productionTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: FarmViewModel = new FarmViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageFarmDto.id = obj.id;
      this.manageFarmDto.code = obj.code;
      this.manageFarmDto.name = obj.name;
      this.manageFarmDto.description = obj.description;
      this.manageFarmDto.establishedYear = obj.establishedYear;
      this.manageFarmDto.location = obj.location;
      this.manageFarmDto.productionTypeId = obj.productionTypeId;
      this.manageFarmDto.isActive = obj.isActive;
      this.manageFarmDto.effective = obj.effective;
      this.manageFarmDto.expiration = obj.expiration;
      this.manageFarmDto.contactPerson = obj.contactPerson;
      this.manageFarmDto.taxType = obj.taxType;
      this.manageFarmDto.federalTaxNumber = obj.federalTaxNumber;

      this.houses = [];
      this.GetHouseListPaged(obj.identifier);
    }
    else {
      this.isEditMode = false;
      this.manageFarmDto = new ManageFarmDto();
      this.houses = [];
    }
  }

  NavigateToHouses(obj: FarmViewModel){
    var data = {
      farmName: obj.name,
      farmLocation: obj.location
    }

    LocalStorageHelper.SetObject(UtilityStrings[UtilityStrings.farmDetailForHouses], data);

    this.router.navigate(['/house',obj.identifier]);
  }

  Validation(): boolean {

    if (this.manageFarmDto.code == undefined) {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageFarmDto.code.trim() == '') {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageFarmDto.code.length > 50) {
      this.notify.showWarning("Code can have 50 characters max");
      return false;
    }
    if (this.manageFarmDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageFarmDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageFarmDto.name.length > 200) {
      this.notify.showWarning("Name can have 200 characters max");
      return false;
    }
    if (this.manageFarmDto.description == undefined) {
      this.notify.showWarning("Description is required");
      return false;
    }
    if (this.manageFarmDto.description.trim() == '') {
      this.notify.showWarning("Description is required");
      return false;
    }
    if (this.manageFarmDto.description.length > 500) {
      this.notify.showWarning("Description can have 500 characters max");
      return false;
    }
    const currentYear = new Date().getFullYear();
    if (this.manageFarmDto.establishedYear < 1900 || this.manageFarmDto.establishedYear > currentYear) {
      this.notify.showWarning("Kindly add valid year");
      return false;
    }
    if (this.manageFarmDto.location == undefined) {
      this.notify.showWarning("Location is required");
      return false;
    }
    if (this.manageFarmDto.location.trim() == '') {
      this.notify.showWarning("Location is required");
      return false;
    }
    if (this.manageFarmDto.location.length > 300) {
      this.notify.showWarning("Location can have 300 characters max");
      return false;
    }
    if (this.manageFarmDto.productionTypeId == 0) {
      this.notify.showWarning("Kindly select production type");
      return false;
    }

    return true;
  }

}



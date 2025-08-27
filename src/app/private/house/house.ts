import { Component, ElementRef, ViewChild } from '@angular/core';
import { ManageHouseDto } from '../../core/models/Company/ManageHouseDto';
import { HouseViewModel } from '../../core/models/Company/HouseViewModel';
import { CompanyService } from '../../core/services/company.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId, PaginationFiltersWithIdAndIdentifier } from '../../core/models/General/PaginationFilters';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import { ActivatedRoute } from '@angular/router';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { UtilityStrings } from '../../core/enums/EnumGeneral';

@Component({
  selector: 'app-house',
  standalone: false,
  templateUrl: './house.html',
  styleUrl: './house.css'
})
export class House {
  @ViewChild('manageHouseModal') manageHouseModal!: ElementRef;

  constructor(
    private companyService: CompanyService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
    private route: ActivatedRoute,
  ) {
    route.params.subscribe(param => {
      this.farmIdentifier = param['identifier'];
    })
  }

  farmIdentifier: string = '';

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithIdAndIdentifier = new PaginationFiltersWithIdAndIdentifier();

  manageHouseDto: ManageHouseDto = new ManageHouseDto();
  houses: HouseViewModel[] = [];

  houseTypeDDL: DropdownList[] = [];

  selectedFarmName: string = '';
  selectedFarmLocation: string = '';

  ngOnInit() {
    var farmData = LocalStorageHelper.GetObject(UtilityStrings[UtilityStrings.farmDetailForHouses]);

    this.selectedFarmName = farmData.farmName;
    this.selectedFarmLocation = farmData.farmLocation;

    this.GetHouseListPaged();

    this.GetHouseTypeDDL();
  }

  // isInfiniteDataLoading = false;
  // pageNumber: number = 1;
  // pageSize: number = Utils.GetInfiniteScrollGlobalPageSize();
  // GetHouseListPaged(Page: number = 1) {
  //   this.pageNumber = Page;
  //   if (this.pageNumber == 1) {
  //     this.houses = [];
  //   }

  //   this.paginationFilters.identifier = this.farmIdentifier;

  //   this.paginationFilters.pageNumber = Page;
  //   this.paginationFilters.pageSize = this.pageSize;
  //   this.paginationFilters.searchTerm = '';
  //   this.companyService.GetHouseListPaged(this.paginationFilters).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.totalRecords = res.data.totalRecords;

  //       this.houses = [...this.houses, ...res.data.list];

  //       if (res.data.list.length == this.pageSize) {
  //         this.pageNumber++;
  //       }

  //       this.isInfiniteDataLoading = false;
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //       this.isInfiniteDataLoading = false;
  //     }
  //   });
  // }

  // OnScroll() {
  //   if (this.houses.length < this.totalRecords && !this.isInfiniteDataLoading) {
  //     this.GetHouseListPaged(this.pageNumber);
  //   }
  // }

  pageNumber: number = 1;
  pageSize: number = Utils.GetGlobalPageSize();
  GetHouseListPaged(Page: number = 1, PageSize: number = this.pageSize) {

    this.paginationFilters.identifier = this.farmIdentifier;

    this.paginationFilters.pageNumber = this.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    // this.paginationFilters.searchTerm = '';
    this.companyService.GetHouseListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houses = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  OnPageChange(page: number): void {
    // this.pageNumber = page;
    this.GetHouseListPaged(page);
  }

  ManageHouse() {

    if (this.Validation()) {
      this.loader.Show();
      this.companyService.ManageHouse(this.manageHouseDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetHouseListPaged();

          this.loader.Hide();

          const modalElement = this.manageHouseModal.nativeElement;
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

  GetHouseTypeDDL() {
    this.commonService.GetHouseTypeDDL(this.farmIdentifier).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: HouseViewModel = new HouseViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageHouseDto.id = obj.id;
      this.manageHouseDto.code = obj.code;
      this.manageHouseDto.name = obj.name;
      this.manageHouseDto.typeId = obj.typeId;
      this.manageHouseDto.bigBirdCapacity = obj.bigBirdCapacity;
      this.manageHouseDto.smallBirdCapacity = obj.smallBirdCapacity;
      this.manageHouseDto.buildYear = obj.buildYear;
      this.manageHouseDto.isActive = obj.isActive;
      this.manageHouseDto.farmIdentifier = this.farmIdentifier;
    }
    else {
      this.isEditMode = false;
      this.manageHouseDto = new ManageHouseDto();
      this.manageHouseDto.farmIdentifier = this.farmIdentifier;
    }
  }

  Validation(): boolean {

    if (this.manageHouseDto.code == undefined) {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageHouseDto.code.trim() == '') {
      this.notify.showWarning("Code is required");
      return false;
    }
    if (this.manageHouseDto.code.length > 50) {
      this.notify.showWarning("Code can have upto 50 alphanumeric characters");
      return false;
    }
    if (this.manageHouseDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageHouseDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageHouseDto.name.length > 200) {
      this.notify.showWarning("Name can have 200 characters max");
      return false;
    }
    if (this.manageHouseDto.typeId == 0) {
      this.notify.showWarning("Kindly select type");
      return false;
    }
    if (this.manageHouseDto.bigBirdCapacity < 1) {
      this.notify.showWarning("Big bird capacity cannot be less than 1");
      return false;
    }
    if (this.manageHouseDto.bigBirdCapacity > 1000000000) {
      this.notify.showWarning("Big bird capacity cannot be greater than 1000000000");
      return false;
    }
    if (this.manageHouseDto.smallBirdCapacity < 1) {
      this.notify.showWarning("Small bird capacity cannot be less than 1");
      return false;
    }
    if (this.manageHouseDto.smallBirdCapacity > 1000000000) {
      this.notify.showWarning("Small bird capacity cannot be greater than 1000000000");
      return false;
    }
    const currentYear = new Date().getFullYear();
    if (this.manageHouseDto.buildYear < 1900 || this.manageHouseDto.buildYear > currentYear) {
      this.notify.showWarning("Kindly add valid year");
      return false;
    }

    return true;
  }

}

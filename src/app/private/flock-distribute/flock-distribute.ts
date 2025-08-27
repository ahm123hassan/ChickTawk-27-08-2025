import { Component, ElementRef, ViewChild } from '@angular/core';
import { FlockService } from '../../core/services/flock.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { DistributionViewModel } from '../../core/models/Flock/DistributionViewModel';
import { ManageDistributionDto } from '../../core/models/Flock/ManageDistributionDto';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { Utils } from '../../core/helpers/Utils';
import { HttpStatusCode } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-flock-distribute',
  standalone: false,
  templateUrl: './flock-distribute.html',
  styleUrl: './flock-distribute.css'
})
export class FlockDistribute {
  @ViewChild('distributionModal') distributionModal!: ElementRef;

  constructor(
    private flockService: FlockService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  distributions: DistributionViewModel[] = [];
  manageDistributionDto: ManageDistributionDto = new ManageDistributionDto();

  flockDDL: DropdownList[] = [];
  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  hubDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetDistributionListPaged(1, 10000000);

    //this.GetFlockDDL();
    //this.GetFarmDDL();
  }

  GetDistributionListPaged(Page: number = 1, PageSize: number = Utils.GetGlobalPageSize()) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.flockService.GetDistributionListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.distributions = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  ManageDistribution() {

    if (this.Validation()) {
      this.loader.Show();
      this.flockService.ManageDistribution(this.manageDistributionDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetDistributionListPaged(1, 10000000);

          this.loader.Hide();

          const modalElement = this.distributionModal.nativeElement;
          const modal = (window as any).bootstrap.Modal.getInstance(modalElement)
            || new (window as any).bootstrap.Modal(modalElement);
          modal.hide();

          this.GetFlockDDL();
        }
        else {
          this.alertService.showError(res.message);
          this.loader.Hide();
        }
      });
    }

  }

  DeleteDistribution(DistributionId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.flockService.DeleteDistribution(DistributionId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetDistributionListPaged(1, 10000000);
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  GetFlockDDL() {
    this.flockDDL = [];
    this.commonService.GetFlockDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.flockDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetFarmDDL() {
    this.farmDDL = [];
    this.commonService.GetFarmDDL('Only-Configured').subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.farmDDL = res.data;

        this.GetHouseDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetHouseDDL() {
    this.houseDDL = [];
    this.commonService.GetHouseDDL(this.manageDistributionDto.farmId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: DistributionViewModel = new DistributionViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageDistributionDto.id = obj.id;
      this.manageDistributionDto.flockId = obj.flockId;
      this.manageDistributionDto.farmId = obj.farmId;
      this.manageDistributionDto.houseId = obj.houseId;
      this.manageDistributionDto.birdCount = obj.birdCount;
      this.manageDistributionDto.distributionDate = obj.distributionDate.toString().split('T')[0];

      this.GetFlockDDL();
      this.GetFarmDDL();
    }
    else {
      this.isEditMode = false;
      this.manageDistributionDto = new ManageDistributionDto();

      this.GetFlockDDL();
      this.GetFarmDDL();
    }
  }

  Validation(): boolean {

    if (this.manageDistributionDto.flockId == 0) {
      this.notify.showWarning("Kindly select flock");
      return false;
    }
    if (this.manageDistributionDto.farmId == 0) {
      this.notify.showWarning("Kindly select farm");
      return false;
    }
    if (this.manageDistributionDto.houseId == 0) {
      this.notify.showWarning("Kindly select house");
      return false;
    }
    if (this.manageDistributionDto.birdCount < 1) {
      this.notify.showWarning("Bird count cannot be less than 1");
      return false;
    }
    if (this.manageDistributionDto.distributionDate == undefined) {
      this.notify.showWarning("Placement date is required");
      return false;
    }
    if (this.manageDistributionDto.distributionDate == '') {
      this.notify.showWarning("Placement date is required");
      return false;
    }

    return true;
  }
}

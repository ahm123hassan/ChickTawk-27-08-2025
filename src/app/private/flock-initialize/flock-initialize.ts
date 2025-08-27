import { Component, ElementRef, ViewChild } from '@angular/core';
import { InitializeViewModel } from '../../core/models/Flock/InitializeViewModel';
import { FlockService } from '../../core/services/flock.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { ManageInitializeDto } from '../../core/models/Flock/ManageInitializeDto';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import Swal from 'sweetalert2';
import { BirdTypeViewModel } from '../../core/models/Common/BirdTypeViewModel';

@Component({
  selector: 'app-flock-initialize',
  standalone: false,
  templateUrl: './flock-initialize.html',
  styleUrl: './flock-initialize.css'
})
export class FlockInitialize {
  @ViewChild('manageInitializeModal') manageInitializeModal!: ElementRef;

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

  flocks: InitializeViewModel[] = [];
  manageInitializeDto: ManageInitializeDto = new ManageInitializeDto();

  birdTypeDDL: BirdTypeViewModel[] = [];
  breedTypeDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetInitializeListPaged(1, 10000000);

    this.GetBirdTypeDDL();
    this.GetBreedTypeDDL();
  }

  GetInitializeListPaged(Page: number = 1, PageSize: number = Utils.GetGlobalPageSize()) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.flockService.GetInitializeListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.flocks = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  ManageInitialize() {

    if (this.Validation()) {
      this.loader.Show();
      this.flockService.ManageInitialize(this.manageInitializeDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetInitializeListPaged(1, 10000000);

          this.loader.Hide();

          const modalElement = this.manageInitializeModal.nativeElement;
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

  DeleteInitialize(FlockId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.flockService.DeleteInitialize(FlockId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetInitializeListPaged(1, 10000000);
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  OnBirdTypeSelect() {
    
    if (this.manageInitializeDto.birdTypeId != 0) {
      this.manageInitializeDto.birdCount = this.birdTypeDDL.find(x => x.id == this.manageInitializeDto.birdTypeId)?.birdCount!;
    }
    else{
      this.manageInitializeDto.birdCount = 0;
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

  GetBreedTypeDDL() {
    this.commonService.GetBreedTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.breedTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: InitializeViewModel = new InitializeViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageInitializeDto.id = obj.id;
      this.manageInitializeDto.birdTypeId = obj.birdTypeId;
      this.manageInitializeDto.breedTypeId = obj.breedTypeId;
      this.manageInitializeDto.birdCount = obj.birdCount;
      this.manageInitializeDto.placementDate = obj.placementDate.toString().split('T')[0];
    }
    else {
      this.isEditMode = false;
      this.manageInitializeDto = new ManageInitializeDto();
    }
  }

  Validation(): boolean {

    if (this.manageInitializeDto.birdTypeId == 0) {
      this.notify.showWarning("Kindly select bird type");
      return false;
    }
    if (this.manageInitializeDto.breedTypeId == 0) {
      this.notify.showWarning("Kindly select breed type");
      return false;
    }
    // if (this.manageInitializeDto.breed == undefined) {
    //   this.notify.showWarning("Breed is required");
    //   return false;
    // }
    // if (this.manageInitializeDto.breed.trim() == '') {
    //   this.notify.showWarning("Breed is required");
    //   return false;
    // }
    // if (this.manageInitializeDto.breed.length > 50) {
    //   this.notify.showWarning("Breed can have 50 characters max");
    //   return false;
    // }
    if (this.manageInitializeDto.birdCount < 1) {
      this.notify.showWarning("Bird count cannot be less than 1");
      return false;
    }
    debugger
    if (this.manageInitializeDto.placementDate == undefined) {
      this.notify.showWarning("Placement date is required");
      return false;
    }
    if (this.manageInitializeDto.placementDate == '') {
      this.notify.showWarning("Placement date is required");
      return false;
    }


    return true;
  }
}

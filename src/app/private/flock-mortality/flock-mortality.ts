import { Component, ElementRef, ViewChild } from '@angular/core';
import { LoaderService } from '../../core/services/loader.service';
import { CommonService } from '../../core/services/common.service';
import { AlertService } from '../../core/services/alert.service';
import { NotificationService } from '../../core/services/notification.service';
import { FlockService } from '../../core/services/flock.service';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { ManageMortalityDto } from '../../core/models/Flock/ManageMortalityDto';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { MortalityViewModel } from '../../core/models/Flock/MortalityViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';

type NewType = DropdownList[];

@Component({
  selector: 'app-flock-mortality',
  standalone: false,
  templateUrl: './flock-mortality.html',
  styleUrl: './flock-mortality.css'
})
export class FlockMortality {
  @ViewChild('mortalityModal') mortalityModal!: ElementRef;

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

  mortalityList: MortalityViewModel[] = [];
  manageMortalityDto: ManageMortalityDto = new ManageMortalityDto();

  batchDDL: DropdownList[] = [];
  mortalityCauseDDL: NewType = [];

  ngOnInit() {
    this.GeMortalityListPaged(1, 10000000);

    this.GetBatchDDL();
    this.GetMortalityCauseDDL();
  }

  GeMortalityListPaged(Page: number = 1, PageSize: number = Utils.GetGlobalPageSize()) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.flockService.GeMortalityListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.mortalityList = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  ManageMortality() {

    if (this.Validation()) {
      this.loader.Show();
      this.flockService.ManageMortality(this.manageMortalityDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GeMortalityListPaged(1, 10000000);

          this.loader.Hide();

          const modalElement = this.mortalityModal.nativeElement;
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

  GetBatchDDL() {
    this.commonService.GetBatchDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.batchDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetMortalityCauseDDL() {
    this.commonService.GetMortalityCauseDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.mortalityCauseDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: MortalityViewModel = new MortalityViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageMortalityDto.id = obj.id;
      this.manageMortalityDto.mortalityDate = obj.mortalityDate.toString().split('T')[0];
      this.manageMortalityDto.distributionId = obj.distributionId;
      this.manageMortalityDto.mortalityCount = obj.mortalityCount;
      this.manageMortalityDto.mortalityCauseId = obj.mortalityCauseId;
      this.manageMortalityDto.notes = obj.notes;
      
    }
    else {
      this.isEditMode = false;
      this.manageMortalityDto = new ManageMortalityDto();
    }
  }

  Validation(): boolean {

    if (this.manageMortalityDto.mortalityDate == undefined) {
      this.notify.showWarning("Mortality date is required");
      return false;
    }
    if (this.manageMortalityDto.mortalityDate == '') {
      this.notify.showWarning("Mortality date is required");
      return false;
    }
    if (this.manageMortalityDto.distributionId == 0) {
      this.notify.showWarning("Kindly select batch");
      return false;
    }
    if (this.manageMortalityDto.mortalityCount < 1) {
      this.notify.showWarning("Mortality count canot be less than 1");
      return false;
    }
    if (this.manageMortalityDto.mortalityCauseId == 0) {
      this.notify.showWarning("Kindly select cause");
      return false;
    }
    if (this.manageMortalityDto.notes.length > 200) {
      this.notify.showWarning("Notes can have 200 characters max");
      return false;
    }
    

    return true;
  }
}

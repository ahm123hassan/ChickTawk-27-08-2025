import { Component, ElementRef, ViewChild } from '@angular/core';
import { HarvestDistributionDto } from '../../core/models/Flock/HarvestDistributionDto';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { DistributionViewModel } from '../../core/models/Flock/DistributionViewModel';
import { LoaderService } from '../../core/services/loader.service';
import { AlertService } from '../../core/services/alert.service';
import { NotificationService } from '../../core/services/notification.service';
import { FlockService } from '../../core/services/flock.service';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';

@Component({
  selector: 'app-flock-harvest',
  standalone: false,
  templateUrl: './flock-harvest.html',
  styleUrl: './flock-harvest.css'
})
export class FlockHarvest {
  @ViewChild('harvestModal') harvestModal!: ElementRef;

  constructor(
    private flockService: FlockService,
    private notify: NotificationService,
    private alertService: AlertService,
    private loader: LoaderService,
  ) { }

  isEditMode = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  distributions: DistributionViewModel[] = [];
  harvestDistributionDto: HarvestDistributionDto = new HarvestDistributionDto();

  batchNumber: string = '';
  mortalityRate: number = 100;
  birdCount: number = 0;

  ngOnInit() {
    this.GetDistributionListPaged(1, 10000000);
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

  HarvestDistribution() {

    if (this.Validation()) {
      this.loader.Show();
      this.flockService.HarvestDistribution(this.harvestDistributionDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetDistributionListPaged(1, 10000000);

          this.loader.Hide();

          const distribution = this.distributions.find(d => d.id === this.harvestDistributionDto.distributionId);
          if (distribution) {
            distribution.isHarvested = true;
          }

          const modalElement = this.harvestModal.nativeElement;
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

  MapValue(DistributionId: number, FinalBirdCount: number, BatchNumber: string, BirdCount: number) {
    this.harvestDistributionDto.distributionId = DistributionId;
    this.harvestDistributionDto.finalBirdCount = FinalBirdCount;
    this.batchNumber = BatchNumber;
    this.birdCount = BirdCount;

    this.CalculateMortality();
  }

  CalculateMortality() {
    this.mortalityRate = ((this.birdCount - this.harvestDistributionDto.finalBirdCount) * 100.00) / this.birdCount;
  }

  Validation(): boolean {

    if (this.harvestDistributionDto.harvestDate == undefined) {
      this.notify.showWarning("Harvest date is required");
      return false;
    }
    if (this.harvestDistributionDto.harvestDate == '') {
      this.notify.showWarning("Harvest date is required");
      return false;
    }
    if (this.harvestDistributionDto.finalBirdCount < 0) {
      this.notify.showWarning("Final bird count cannot be in negative");
      return false;
    }
    if (this.harvestDistributionDto.finalBirdCount > this.birdCount) {
      this.notify.showWarning("Final bird count cannot be greater than bird count");
      return false;
    }
    if (this.harvestDistributionDto.averageWeight <= 0) {
      this.notify.showWarning("Average weight is invalid");
      return false;
    }

    return true;
  }

}

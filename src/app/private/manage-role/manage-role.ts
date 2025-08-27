import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';
import { ScreenAccessViewModel } from '../../core/models/Auth/ScreenAccessViewModel';
import { ManageRoleDto } from '../../core/models/Auth/ManageRoleDto';
import { RoleViewModel } from '../../core/models/Auth/RoleViewModel';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import { HouseAccessViewModel } from '../../core/models/Auth/HouseAccessViewModel';
import { LoaderService } from '../../core/services/loader.service';
import Swal from 'sweetalert2';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { FarmAndHouseAccessViewModel } from '../../core/models/Auth/FarmAndHouseAccessViewModel';

@Component({
  selector: 'app-manage-role',
  standalone: false,
  templateUrl: './manage-role.html',
  styleUrl: './manage-role.css'
})
export class ManageRole {
  @ViewChild('roleModal') roleModal!: ElementRef;

  constructor(
    private authService: AuthService,
    private notify: NotificationService,
    private alertService: AlertService,
    private loader: LoaderService,
    private cdr: ChangeDetectorRef,
  ) { }

  isEditMode: boolean = false;

  roles: RoleViewModel[] = [];
  manageRoleDto: ManageRoleDto = new ManageRoleDto();

  screenAccessList: ScreenAccessViewModel[] = [];
  farmAndHouseAccessList: FarmAndHouseAccessViewModel[] = [];
  houseAccessList: HouseAccessViewModel[] = [];

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  selectAllFarmAndHouseAccess: boolean = false;

  ngOnInit() {
    this.GetRoleListPaged(1, 10000000);
    this.GetScreenAccessList();
    this.GetFarmAndHouseAccessList();
    //this.GetHouseAccessList();
  }

  GetRoleListPaged(Page: number = 1, PageSize: number = Utils.GetGlobalPageSize()) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';

    this.loader.Show();
    this.authService.GetRoleListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.roles = res.data.list;
        this.totalRecords = res.data.totalRecords;

        this.loader.Hide();
      }
      else {
        this.notify.showError(res.message)
        this.loader.Hide();
      }
    });
  }

  GetScreenAccessList() {
    this.authService.GetScreenAccessList().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.screenAccessList = res.data;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  GetFarmAndHouseAccessList() {
    this.authService.GetFarmAndHouseAccessList().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.farmAndHouseAccessList = res.data;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  GetHouseAccessList() {
    this.authService.GetHouseAccessList().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseAccessList = res.data;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }
  ManageRole() {
    if (this.Validation()) {
      this.loader.Show();
      this.authService.ManageRole(this.manageRoleDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetRoleListPaged(1, 10000000);

          this.loader.Hide();

          const modalElement = this.roleModal.nativeElement;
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

  DeleteRole(RoleId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.authService.DeleteRole(RoleId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetRoleListPaged(1, 10000000);
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  MapModel(isEdit: boolean, obj: RoleViewModel = new RoleViewModel()) {
    this.loader.Show();
    if (isEdit) {
      this.manageRoleDto.id = obj.id;
      this.manageRoleDto.name = obj.name;
      this.manageRoleDto.description = obj.description;
      this.manageRoleDto.screenAccessList = obj.screenAccessList;
      this.manageRoleDto.farmAndHouseAccessList = obj.farmAndHouseAccessList;
    }
    else {
      this.manageRoleDto = new ManageRoleDto();
      this.manageRoleDto.screenAccessList = this.screenAccessList;
      this.manageRoleDto.farmAndHouseAccessList = this.farmAndHouseAccessList;
    }
    this.loader.Hide();
  }

  OnFarmToggle(farm: FarmAndHouseAccessViewModel) {
    const checked = farm.hasAccess;

    if (farm.houses && farm.houses.length > 0) {
      farm.houses.forEach(h => h.hasAccess = checked);
    }
  }

  OnHouseToggle(farm: FarmAndHouseAccessViewModel) {
    const allChecked = farm.houses.every(h => h.hasAccess);
    farm.hasAccess = allChecked;
  }

  OnSelectAllFarmAndHouseAccessChange() {
    this.loader.Show(); // show loader first

    // Yield to browser to render the loader before heavy loop
    setTimeout(() => {
      // Detach Angular change detection temporarily
      this.cdr.detach();

      const selected = this.selectAllFarmAndHouseAccess;

      this.manageRoleDto.farmAndHouseAccessList.forEach(farm => {
        farm.hasAccess = selected;
        farm.houses?.forEach(h => h.hasAccess = selected);
      });

      // Reattach and trigger change detection
      this.cdr.reattach();
      this.cdr.detectChanges();

      this.loader.Hide(); // hide after work is done
    }, 0);
  }

  // OnSelectAllFarmAndHouseAccessChange() {

  //   // Detach change detection temporarily
  //   this.cdr.detach();

  //   this.manageRoleDto.farmAndHouseAccessList.forEach(farm => {
  //     farm.hasAccess = this.selectAllFarmAndHouseAccess;

  //     if (farm.houses && farm.houses.length > 0) {
  //       farm.houses.forEach(h => h.hasAccess = this.selectAllFarmAndHouseAccess);
  //     }
  //   });

  //   // Reattach and manually trigger
  //   this.cdr.reattach();
  //   this.cdr.detectChanges();

  // }

  Validation(): boolean {

    if (this.manageRoleDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageRoleDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageRoleDto.name.length > 100) {
      this.notify.showWarning("Name can have 100 characters max");
      return false;
    }
    if (this.manageRoleDto.description == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageRoleDto.description.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageRoleDto.description.length > 200) {
      this.notify.showWarning("Comments can have 200 characters max");
      return false;
    }

    return true;
  }

  GetCommaSeperatedAccessList(permissions: ScreenAccessViewModel[]): string {
    if (!permissions || permissions.length === 0) return '';

    const names = permissions
      .filter(p => p.hasAccess)
      .map(p => p.name);

    const fullText = names.join(', ');

    // return fullText.length > 100 ? fullText.slice(0, 100) + '...' : fullText;
    return fullText;
  }
}

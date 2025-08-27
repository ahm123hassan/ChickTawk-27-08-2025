import { Component, ElementRef, ViewChild } from '@angular/core';
import { UserViewModel } from '../../core/models/User/UserViewModel';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { ManageUserDto } from '../../core/models/User/ManageUserDto';
import { PaginationFiltersWithId } from '../../core/models/General/PaginationFilters';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { AlertService } from '../../core/services/alert.service';
import { CommonService } from '../../core/services/common.service';
import { LoaderService } from '../../core/services/loader.service';
import { HttpStatusCode } from '@angular/common/http';
import { Utils } from '../../core/helpers/Utils';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-user',
  standalone: false,
  templateUrl: './manage-user.html',
  styleUrl: './manage-user.css'
})
export class ManageUser {
  @ViewChild('userModal') userModal!: ElementRef;

  constructor(
    private authService: AuthService,
    private notify: NotificationService,
    private alertService: AlertService,
    private commonService: CommonService,
    private loader: LoaderService,
  ) { }

  isEditMode: boolean = false;

  totalRecords: number = 0;
  paginationFilters: PaginationFiltersWithId = new PaginationFiltersWithId();

  users: UserViewModel[] = [];
  manageUserDto: ManageUserDto = new ManageUserDto();
  confirmPassword: string = '';

  roleDDL: DropdownList[] = [];

  statusList = [
    { id: true, title: 'Active' },
    { id: false, title: 'Inactive' }
  ];

  ngOnInit() {
    this.GetUserListPaged(1, 10000000);

    this.GetRoleDDL();
  }

  GetUserListPaged(Page: number = 1, PageSize: number = Utils.GetGlobalPageSize()) {
    this.paginationFilters.pageNumber = Page;
    this.paginationFilters.pageSize = PageSize;
    this.paginationFilters.searchTerm = '';
    this.authService.GetUserListPaged(this.paginationFilters).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.users = res.data.list;
        this.totalRecords = res.data.totalRecords;
      }
      else {
        this.notify.showError(res.message)
      }
    });
  }

  ManageUnit() {

    if (this.Validation()) {
      this.loader.Show();
      this.authService.ManageUser(this.manageUserDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.alertService.showSuccess(res.message);

          this.GetUserListPaged(1, 10000000);

          this.loader.Hide();

          const modalElement = this.userModal.nativeElement;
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

  DeleteUser(UserId: number) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#198754',
      confirmButtonText: 'Yes, proceed'
    }).then((result) => {
      if (result.isConfirmed) {

        this.authService.DeleteUser(UserId).subscribe(res => {
          if (res.statusCode == HttpStatusCode.Ok) {
            this.alertService.showSuccess(res.message);
            this.GetUserListPaged(1, 10000000);
          }
          else {
            this.alertService.showError(res.message);
          }
        });

      }
    })

  }

  GetRoleDDL() {
    this.commonService.GetRoleDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.roleDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  MapModel(isEdit: boolean, obj: UserViewModel = new UserViewModel()) {
    if (isEdit) {
      this.isEditMode = true;
      this.manageUserDto.id = obj.id;
      this.manageUserDto.email = obj.email;
      this.manageUserDto.userName = obj.userName;
      this.manageUserDto.password = obj.password;
      this.confirmPassword = obj.password;
      this.manageUserDto.roleId = obj.roleId;
      this.manageUserDto.isActive = obj.isActive;
    }
    else {
      this.isEditMode = false;
      this.manageUserDto = new ManageUserDto();
      this.confirmPassword = '';
    }
  }

  Validation(): boolean {

    if (this.manageUserDto.userName == undefined) {
      this.notify.showWarning("Username is required");
      return false;
    }
    if (this.manageUserDto.userName.trim() == '') {
      this.notify.showWarning("Username is required");
      return false;
    }
    if (this.manageUserDto.userName.length > 200) {
      this.notify.showWarning("Username can have 200 characters max");
      return false;
    }
    if (this.manageUserDto.email == undefined) {
      this.notify.showWarning("Email is required");
      return false;
    }
    if (this.manageUserDto.email.trim() == '') {
      this.notify.showWarning("Email is required");
      return false;
    }
    if (this.manageUserDto.email.length > 200) {
      this.notify.showWarning("Email can have 200 characters max");
      return false;
    }
    if (!this.ValidateEmail(this.manageUserDto.email)) {
      this.notify.showWarning("Kindly add valid email");
      return false;
    }
    if (this.manageUserDto.roleId == 0) {
      this.notify.showWarning("Kindly select role");
      return false;
    }
    if (this.manageUserDto.password == undefined) {
      this.notify.showWarning("Password is required");
      return false;
    }
    if (this.manageUserDto.password.trim() == '') {
      this.notify.showWarning("Password is required");
      return false;
    }
    if (!this.ValidatePassword(this.manageUserDto.password)) {
      this.notify.showWarning("Password must have at least 1 uppercase, 1 lowercase, 1 number, 1 special character, and be at least 8 characters long");
      return false;
    }
    if (this.confirmPassword == undefined) {
      this.notify.showWarning("Confirm password is required");
      return false;
    }
    if (this.confirmPassword.trim() == '') {
      this.notify.showWarning("Confirm password is required");
      return false;
    }
    if (this.manageUserDto.password != this.confirmPassword) {
      this.notify.showWarning("Password and confirm password must match");
      return false;
    }

    return true;
  }

  ValidateEmail(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  ValidatePassword(password: string): boolean {
    const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    return passwordPattern.test(password);
  }
}

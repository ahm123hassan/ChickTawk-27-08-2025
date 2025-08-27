import { Component } from '@angular/core';
import { Utils } from '../../core/helpers/Utils';
import { ResponseBase } from '../../core/models/General/ResponseBase';
import { CommonService } from '../../core/services/common.service';
import { HttpStatusCode } from '@angular/common/http';
import { NotificationService } from '../../core/services/notification.service';
import { ManageCompanyDto } from '../../core/models/Company/ManageCompanyDto';
import { CompanyService } from '../../core/services/company.service';
import { DropdownList } from '../../core/models/Common/DropdownList';
import { AlertService } from '../../core/services/alert.service';

@Component({
  selector: 'app-company',
  standalone: false,
  templateUrl: './company.html',
  styleUrl: './company.css'
})
export class Company {

  constructor(
    private companyService: CompanyService,
    private commonService: CommonService,
    private notify: NotificationService,
    private alertService: AlertService,
  ) { }

  apiUrl = Utils.GetApiUrl();

  logoPreview: string | ArrayBuffer | null = null;
  selectedImage: any;
  response: ResponseBase = new ResponseBase();

  manageCompanyDto: ManageCompanyDto = new ManageCompanyDto();

  countryDDL: DropdownList[] = [];
  stateDDL: DropdownList[] = [];

  ngOnInit() {
    this.GetCompanyDetail();

  }

  GetCompanyDetail() {
    this.companyService.GetCompanyDetail().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {

        this.manageCompanyDto = res.data;

        if (this.manageCompanyDto.logoImageUrl != undefined && this.manageCompanyDto.logoImageUrl != null && this.manageCompanyDto.logoImageUrl != '') {
          this.logoPreview = this.apiUrl + this.manageCompanyDto.logoImageUrl;
        }

        this.GetCountryDDL(true);
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  ManageCompany() {
    if (this.Validation()) {
      if (this.selectedImage) {
        this.SaveChangesWithImage();
      }
      else {
        this.SaveChanges();
      }
    }
  }

  SaveChangesWithImage() {
    this.UploadLogoAsync().then(UploadResponse => {
      if (UploadResponse.statusCode == HttpStatusCode.Ok) {
        this.SaveChanges();
      }
      else {
        this.notify.showError(UploadResponse.message);
      }
    });
  }

  SaveChanges() {
    this.companyService.ManageCompany(this.manageCompanyDto).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.alertService.showSuccess(res.message);
      }
      else {
        this.alertService.showError(res.message);
      }
    });
  }

  GetCountryDDL(LoadStateDDL: boolean = false) {
    this.countryDDL = [];
    this.commonService.GetCountryDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.countryDDL = res.data;

        if (LoadStateDDL) {
          this.GetStateDDL();
        }
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetStateDDL(ResetState: boolean = false) {
    if(ResetState){
      this.manageCompanyDto.stateId = 0;
    }
    this.stateDDL = [];
    this.commonService.GetStateDDL(this.manageCompanyDto.countryId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.stateDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }


  TriggerLogoUpload(): void {
    const fileInput = document.getElementById('logoInput') as HTMLInputElement;
    fileInput?.click();
  }

  OnLogoSelected(event: Event): void {
    var files = (<HTMLInputElement>event.target);
    if (files.files && files.files[0]) {
      const _selectedFile = files.files[0];
      if (Utils.IsValidProfilePic(_selectedFile)) {
        this.selectedImage = files.files[0];
        const reader = new FileReader();
        reader.onload = e => this.logoPreview = reader.result;
        reader.readAsDataURL(_selectedFile);
      }
      else {
        this.notify.showWarning('Only JPG and PNG Files are allowed.');
      }

    }
    else {
      this.selectedImage = null;
    }
  }

  async UploadLogoAsync(): Promise<ResponseBase> {

    const formData = new FormData();
    formData.append("image", this.selectedImage);

    try {
      const res = await this.commonService.UploadCompanyLogo(formData).toPromise();

      if (res!.statusCode === HttpStatusCode.Ok) {
        this.manageCompanyDto.logoImageUrl = res!.data;
        this.response = res!;
      } else {
        this.notify.showError(res!.message);
        this.response = res!;
      }
    } catch (error) {
      console.log(error);
    }


    return this.response;
  }

  Validation(): boolean {

    if (this.logoPreview == '' || this.logoPreview == undefined) {
      this.notify.showWarning('Logo image is required');
      return false;
    }
    if (this.manageCompanyDto.name == undefined) {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageCompanyDto.name.trim() == '') {
      this.notify.showWarning("Name is required");
      return false;
    }
    if (this.manageCompanyDto.name.length > 100) {
      this.notify.showWarning("Name can have 100 characters max");
      return false;
    }
    if (this.manageCompanyDto.address1 == undefined) {
      this.notify.showWarning("Address is required");
      return false;
    }
    if (this.manageCompanyDto.address1.trim() == '') {
      this.notify.showWarning("Address is required");
      return false;
    }
    if (this.manageCompanyDto.address1.length > 150) {
      this.notify.showWarning("Address 1 can have 150 characters max");
      return false;
    }
    if (this.manageCompanyDto.address2.length > 150) {
      this.notify.showWarning("Address 2 can have 150 characters max");
      return false;
    }
    if (this.manageCompanyDto.countryId == 0) {
      this.notify.showWarning("Kindly select country");
      return false;
    }
    if (this.manageCompanyDto.stateId == 0) {
      this.notify.showWarning("Kindly select state");
      return false;
    }
    if (this.manageCompanyDto.city == undefined) {
      this.notify.showWarning("City is required");
      return false;
    }
    if (this.manageCompanyDto.city.trim() == '') {
      this.notify.showWarning("City is required");
      return false;
    }
    if (this.manageCompanyDto.city.length > 100) {
      this.notify.showWarning("City can have 100 characters max");
      return false;
    }
    if (this.manageCompanyDto.phone == undefined) {
      this.notify.showWarning("Phone number is required");
      return false;
    }
    if (this.manageCompanyDto.phone.trim() == '') {
      this.notify.showWarning("Phone number is required");
      return false;
    }
    if (this.manageCompanyDto.phone.length > 20) {
      this.notify.showWarning("Phone number can have 20 characters max");
      return false;
    }
    if (this.manageCompanyDto.zip == undefined) {
      this.notify.showWarning("Zip is required");
      return false;
    }
    if (this.manageCompanyDto.zip.trim() == '') {
      this.notify.showWarning("Zip is required");
      return false;
    }
    if (this.manageCompanyDto.zip.length > 10) {
      this.notify.showWarning("Zip can have 10 characters max");
      return false;
    }
    if (this.manageCompanyDto.email == undefined) {
      this.notify.showWarning("Email is required");
      return false;
    }
    if (this.manageCompanyDto.email.trim() == '') {
      this.notify.showWarning("Email is required");
      return false;
    }
    if (this.manageCompanyDto.email.length > 100) {
      this.notify.showWarning("Email can have 100 characters max");
      return false;
    }
    if (!this.ValidateEmail(this.manageCompanyDto.email)) {
      this.notify.showWarning("Kindly add valid email");
      return false;
    }
    if (this.manageCompanyDto.contactPerson == undefined) {
      this.notify.showWarning("Contact person is required");
      return false;
    }
    if (this.manageCompanyDto.contactPerson.trim() == '') {
      this.notify.showWarning("Contact person is required");
      return false;
    }
    if (this.manageCompanyDto.contactPerson.length > 100) {
      this.notify.showWarning("Contact person can have 100 characters max");
      return false;
    }
    if (this.manageCompanyDto.contactEmail == undefined) {
      this.notify.showWarning("Contact email is required");
      return false;
    }
    if (this.manageCompanyDto.contactEmail.trim() == '') {
      this.notify.showWarning("Contact email is required");
      return false;
    }
    if (this.manageCompanyDto.contactEmail.length > 100) {
      this.notify.showWarning("Contact email can have 100 characters max");
      return false;
    }
    if (!this.ValidateEmail(this.manageCompanyDto.contactEmail)) {
      this.notify.showWarning("Kindly add valid contact email");
      return false;
    }
    if (this.manageCompanyDto.contactPhone == undefined) {
      this.notify.showWarning("Contact phone number is required");
      return false;
    }
    if (this.manageCompanyDto.contactPhone.trim() == '') {
      this.notify.showWarning("Contact phone number is required");
      return false;
    }
    if (this.manageCompanyDto.contactPhone.length > 20) {
      this.notify.showWarning("Contact phone number can have 20 characters max");
      return false;
    }

    return true;
  }

  ValidateEmail(email: string): boolean {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

}

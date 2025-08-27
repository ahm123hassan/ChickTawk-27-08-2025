import { Component } from '@angular/core';
import { LoginDto } from '../../core/models/Auth/LoginDto';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { HttpStatusCode } from '@angular/common/http';
import { UserInfo } from '../../core/models/User/UserInfo';
import { UtilityStrings } from '../../core/enums/EnumGeneral';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { Router } from '@angular/router';
import { LoaderService } from '../../core/services/loader.service';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(
    private authService: AuthService,
    private notify: NotificationService,
    private router: Router,
    private loader: LoaderService,
  ) { }

  loginDto: LoginDto = new LoginDto();
  userInfo: UserInfo = new UserInfo();

  ngOnInit() {

  }

  Login() {
    if (this.Validation()) {
      this.loader.Show();
      this.authService.Login(this.loginDto).subscribe(res => {
        if (res.statusCode == HttpStatusCode.Ok) {
          this.userInfo = res.data;

          LocalStorageHelper.Remove(UtilityStrings[UtilityStrings.currentUserChickTawk]);
          LocalStorageHelper.SetObject(UtilityStrings[UtilityStrings.currentUserChickTawk], this.userInfo);

          this.loader.Hide();

          this.notify.showSuccess(res.message);

          this.router.navigate(['/dashboard'])
        }
        else {
          this.notify.showError(res.message);
          this.loader.Hide();
        }
      });
    }
  }

  Validation(): boolean {

    if (this.loginDto.email == undefined) {
      this.notify.showWarning("Username or Email is required");
      return false;
    }
    if (this.loginDto.email.trim() == '') {
      this.notify.showWarning("Username or Email is required");
      return false;
    }
    if (this.loginDto.email.length > 500) {
      this.notify.showWarning("Username or Email can have 500 characters max");
      return false;
    }
    if (this.loginDto.password == undefined) {
      this.notify.showWarning("Password is required");
      return false;
    }
    if (this.loginDto.password.trim() == '') {
      this.notify.showWarning("Password is required");
      return false;
    }
    if (this.loginDto.password.length > 200) {
      this.notify.showWarning("Password can have 200 characters max");
      return false;
    }


    return true;
  }

}

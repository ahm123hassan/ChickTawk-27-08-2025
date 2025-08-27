import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuViewModel } from '../../core/models/Auth/MenuViewModel';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { HttpStatusCode } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserInfo } from '../../core/models/User/UserInfo';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

  constructor(
    private authservice: AuthService,
    private notify: NotificationService
  ) { }

  menus: MenuViewModel[] = [];
  userInfo: UserInfo = LocalStorageHelper.GetJsonParsedCurrentUser();

  isLogin: boolean = false;

  ngOnInit() {
    if (this.userInfo.id != undefined && this.userInfo.id != 0) {
      this.isLogin = true;

      this.GetUserMenuByUserId();

    }
  }

  GetUserMenuByUserId() {
    this.authservice.GetUserMenuByUserId().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.menus = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  Logout() {
    this.authservice.Logout();
    location.reload();
  }
}

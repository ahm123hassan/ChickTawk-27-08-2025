import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { UserInfo } from '../../core/models/User/UserInfo';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { MenuViewModel } from '../../core/models/Auth/MenuViewModel';
import { HttpStatusCode } from '@angular/common/http';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-public-header',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './public-header.html',
  styleUrl: './public-header.css'
})
export class PublicHeader {

  constructor(
    private authservice: AuthService,
    private notify: NotificationService,
  ){}

  userInfo: UserInfo = LocalStorageHelper.GetJsonParsedCurrentUser();
  isLogin: boolean = false;

  menus: MenuViewModel[] = [];

  ngOnInit(){
    if(this.userInfo.id != undefined && this.userInfo.id != 0){
      this.isLogin = true;

      this.GetUserMenuByUserId();
    }
  }

  GetUserMenuByUserId() {
    this.authservice.GetUserMenuByUserId().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.menus = res.data;
      }
      else{
        this.notify.showError(res.message);
      }
    });
  }

  Logout(){
    this.authservice.Logout();
    location.reload();
  }
}

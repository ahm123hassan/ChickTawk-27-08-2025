import { Component } from '@angular/core';
import { DropdownList, DropdownStringList } from '../../core/models/Common/DropdownList';
import { CommonService } from '../../core/services/common.service';
import { NotificationService } from '../../core/services/notification.service';
import { HttpStatusCode } from '@angular/common/http';
import { DashboardFilterDto } from '../../core/models/Dashboard/DahsboardFilterDto';
import { DashboardViewModel } from '../../core/models/Dashboard/DashboardViewModel';
import { DashboardService } from '../../core/services/dashboard.service';
import { LoaderService } from '../../core/services/loader.service';
import { DashboardDetailDto } from '../../core/models/Dashboard/DashboardDetailDto';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { UtilityStrings } from '../../core/enums/EnumGeneral';
import { Router } from '@angular/router';
import { NavigationTrackerService } from '../../core/services/navigation-tracker.service';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(
    private dashboardService: DashboardService,
    private notify: NotificationService,
    private commonService: CommonService,
    private loader: LoaderService,
    private router: Router,
    private navTracker: NavigationTrackerService
  ) { }

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  sensorTypeDDL: DropdownList[] = [];
  houseSectionDDL: DropdownStringList[] = [];

  // controllerDDL: DropdownList[] = [];


  dashboardFilterDto: DashboardFilterDto = new DashboardFilterDto();
  dashboardData: DashboardViewModel[] = [];

  isLoading: boolean = false

  ngOnInit() {

    if (this.navTracker.previousUrl?.startsWith('/dashboard-detail')) {

      this.dashboardDetailDto = LocalStorageHelper.GetObject(UtilityStrings[UtilityStrings.dashboardDetailFilters])

      this.dashboardFilterDto.farmId = this.dashboardDetailDto.farmId;
      this.dashboardFilterDto.houseId = this.dashboardDetailDto.houseId;
      this.dashboardFilterDto.channel = this.dashboardDetailDto.channel;
      this.dashboardFilterDto.sensorId = this.dashboardDetailDto.SensorTypeId;

    }

    LocalStorageHelper.Remove(UtilityStrings[UtilityStrings.dashboardDetailFilters]);

    this.GetDashboardData();

    this.GetFarmDDL();
    this.GetSensorTypeDDL();


  }

  GetDashboardData() {
    this.loader.Show();
    this.dashboardFilterDto.currentDateTime = new Date().toLocaleString('sv-SE').replace('T', ' ');
    this.dashboardService.GetDashboardData(this.dashboardFilterDto).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.dashboardData = res.data;
        this.loader.Hide();
      }
      else {
        this.notify.showError(res.message);
        this.loader.Hide();
      }
    });
  }

  RefreshReadings() {
    //this.dashboardFilterDto = new DashboardFilterDto();
    this.GetDashboardData();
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
    //this.dashboardFilterDto.houseId = 0;
    this.houseDDL = [];
    this.commonService.GetHouseDDL(this.dashboardFilterDto.farmId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseDDL = res.data;

        this.GetHouseSectionDDL();
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  GetHouseSectionDDL() {
    //this.dashboardFilterDto.channel = '';
    this.houseSectionDDL = [];
    this.commonService.GetHouseSectionDDL(this.dashboardFilterDto.houseId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseSectionDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  // GetControllerDDL() {
  //   this.dashboardFilterDto.controllerId = 0;
  //   this.controllerDDL = [];
  //   this.commonService.GetControllerDDL(this.dashboardFilterDto.farmId, this.dashboardFilterDto.houseId).subscribe(res => {
  //     if (res.statusCode == HttpStatusCode.Ok) {
  //       this.controllerDDL = res.data;
  //     }
  //     else {
  //       this.notify.showError(res.message);
  //     }
  //   });
  // }

  GetSensorTypeDDL() {
    this.sensorTypeDDL = [];
    this.commonService.GetSensorTypeDDL().subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.sensorTypeDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

  OnFilterChange(Type: string) {
    if (Type == 'Farm') {
      this.GetHouseDDL();
      this.GetHouseSectionDDL();  //urgent change testing required
    }
    else if (Type == 'House') {
      this.GetHouseSectionDDL();
    }

    this.GetDashboardData();
  }

  dashboardDetailDto: DashboardDetailDto = new DashboardDetailDto();
  OpenDashboardDetail(WidgetSensorTypeId: number, LastRecordTimestamp: string | undefined, WidgetChannel: string = '') {
    const selectedFarm = this.farmDDL.find(farm => farm.id == this.dashboardFilterDto.farmId);
    const selectedFarmTitle = selectedFarm ? selectedFarm.title : 'All';

    const selectedHouse = this.houseDDL.find(house => house.id == this.dashboardFilterDto.houseId);
    const selectedHouseTitle = selectedHouse ? selectedHouse.title : 'All';

    const selectedChannel = this.houseSectionDDL.find(channel => channel.id == this.dashboardFilterDto.channel);
    const selectedChannelTitle = selectedChannel ? selectedChannel.title : 'All';

    const widgetChannel = this.houseSectionDDL.find(channel => channel.id == (WidgetChannel != '' ? WidgetChannel : this.dashboardFilterDto.channel));
    const widgetChannelTitle = widgetChannel ? widgetChannel.title : 'All';

    const selectedSensorType = this.sensorTypeDDL.find(sensorType => sensorType.id == this.dashboardFilterDto.sensorId);
    const selectedSensorTypeTitle = selectedSensorType ? selectedSensorType.title : 'All';

    const widgetSensorType = this.sensorTypeDDL.find(sensorType => sensorType.id == WidgetSensorTypeId);
    const widgetSensorTypeTitle = widgetSensorType ? widgetSensorType.title : 'All';

    this.dashboardDetailDto.farmId = this.dashboardFilterDto.farmId;
    this.dashboardDetailDto.houseId = this.dashboardFilterDto.houseId;

    this.dashboardDetailDto.channel = this.dashboardFilterDto.channel;
    this.dashboardDetailDto.widgetChannel = WidgetChannel != '' ? WidgetChannel : this.dashboardFilterDto.channel;

    this.dashboardDetailDto.SensorTypeId = this.dashboardFilterDto.sensorId;
    this.dashboardDetailDto.widgetSensorTypeId = WidgetSensorTypeId;

    this.dashboardDetailDto.farmName = selectedFarmTitle;
    this.dashboardDetailDto.houseName = selectedHouseTitle;

    this.dashboardDetailDto.channelName = selectedChannelTitle;
    this.dashboardDetailDto.widgetChannelName = widgetChannelTitle;

    this.dashboardDetailDto.SensorTypeName = selectedSensorTypeTitle;
    this.dashboardDetailDto.widgetSensorTypeName = widgetSensorTypeTitle;

    this.dashboardDetailDto.lastRecordTimestamp = LastRecordTimestamp;

    LocalStorageHelper.SetObject(UtilityStrings[UtilityStrings.dashboardDetailFilters], this.dashboardDetailDto)

    this.router.navigate(['/dashboard-detail']);
  }

}

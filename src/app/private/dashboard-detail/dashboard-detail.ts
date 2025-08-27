import { Component, ElementRef, ViewChild } from '@angular/core';
import { DashboardDetailViewModel } from '../../core/models/Dashboard/DashboardDetailViewModel';
import { Chart, registerables } from 'chart.js';
import { DashboardDetailDto } from '../../core/models/Dashboard/DashboardDetailDto';
import { DashboardService } from '../../core/services/dashboard.service';
import { NotificationService } from '../../core/services/notification.service';
import { LoaderService } from '../../core/services/loader.service';
import { DashboardDetailFilterDto } from '../../core/models/Dashboard/DashboardDetailFilterDto';
import { HttpStatusCode } from '@angular/common/http';
import { LocalStorageHelper } from '../../core/helpers/LocalStorageHelper';
import { UtilityStrings } from '../../core/enums/EnumGeneral';
import { DropdownList, DropdownStringList } from '../../core/models/Common/DropdownList';
import { CommonService } from '../../core/services/common.service';

declare var $: any;

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard-detail',
  standalone: false,
  templateUrl: './dashboard-detail.html',
  styleUrl: './dashboard-detail.css'
})
export class DashboardDetail {
  @ViewChild('sensorChartCanvas', { static: true }) sensorChartCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('dataTable', { static: false }) dataTable!: ElementRef;

  chart: Chart | null = null;
  dataTableInstance: any;


  constructor(
    private dashboardService: DashboardService,
    private commonService: CommonService,
    private notify: NotificationService,
    private loader: LoaderService,
  ) {
    this.dashboardDetailDto = LocalStorageHelper.GetObject(UtilityStrings[UtilityStrings.dashboardDetailFilters])
  }

  dashboardDetailFilterDto: DashboardDetailFilterDto = new DashboardDetailFilterDto();

  dashboardDetailData: DashboardDetailViewModel[] = [];
  dashboardDetailDataZoneWise: DashboardDetailViewModel[] = [];

  dashboardDetailDto: DashboardDetailDto = new DashboardDetailDto();

  farmDDL: DropdownList[] = [];
  houseDDL: DropdownList[] = [];
  houseSectionDDL: DropdownStringList[] = [];

  sensorTypeDDL: DropdownList[] = [];


  ngOnInit(): void {

    this.GetDashboardDetailData();
    this.GetDashboardDetailDataZoneWise();

    this.GetFarmDDL();
    this.GetSensorTypeDDL();

  }

  xAxis: string[] = [];
  yAxis: number[] = [];
  thresholds: string = '';
  unit: string = '';

  GetDashboardDetailData() {

    this.loader.Show();
    this.dashboardDetailFilterDto.farmId = this.dashboardDetailDto.farmId;
    this.dashboardDetailFilterDto.houseId = this.dashboardDetailDto.houseId;
    this.dashboardDetailFilterDto.channel = this.dashboardDetailDto.widgetChannel;
    this.dashboardDetailFilterDto.sensorId = this.dashboardDetailDto.widgetSensorTypeId;

    this.dashboardDetailFilterDto.currentDateTime = new Date().toLocaleString('sv-SE').replace('T', ' ');
    this.dashboardService.GetDashboardDetailData(this.dashboardDetailFilterDto).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.dashboardDetailData = res.data;

        this.MapData(this.dashboardDetailData);

        this.loader.Hide();
      }
      else {
        this.notify.showError(res.message);
        this.loader.Hide();
      }
    });
  }

  GetDashboardDetailDataZoneWise() {

    // this.loader.Show();
    this.dashboardDetailFilterDto.farmId = this.dashboardDetailDto.farmId;
    this.dashboardDetailFilterDto.houseId = this.dashboardDetailDto.houseId;
    this.dashboardDetailFilterDto.channel = this.dashboardDetailDto.widgetChannel;
    this.dashboardDetailFilterDto.sensorId = this.dashboardDetailDto.widgetSensorTypeId;

    this.dashboardDetailFilterDto.currentDateTime = new Date().toLocaleString('sv-SE').replace('T', ' ');

    // ✅ Always destroy previous table first
    if (this.dataTableInstance) {
      this.dataTableInstance.destroy();
      this.dataTableInstance = null;
    }

    // ✅ Clear the table data before assigning new data
    this.dashboardDetailDataZoneWise = [];
    this.dashboardService.GetDashboardDetailDataZoneWise(this.dashboardDetailFilterDto).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.dashboardDetailDataZoneWise = res.data;

        // ✅ Only initialize if new data exists
        if (this.dashboardDetailDataZoneWise.length > 0) {
          setTimeout(() => this.initializeDataTable(), 300);
        }

      }
      else {
        this.notify.showError(res.message);
      }
    });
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
    this.commonService.GetHouseDDL(this.dashboardDetailDto.farmId).subscribe(res => {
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
    this.commonService.GetHouseSectionDDL(this.dashboardDetailDto.houseId).subscribe(res => {
      if (res.statusCode == HttpStatusCode.Ok) {
        this.houseSectionDDL = res.data;
      }
      else {
        this.notify.showError(res.message);
      }
    });
  }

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
      this.dashboardDetailDto.houseId = 0;
      this.dashboardDetailDto.widgetChannel = '';
      this.GetHouseDDL();
      this.GetHouseSectionDDL();  //urgent change testing required
    }
    else if (Type == 'House') {
      this.dashboardDetailDto.widgetChannel = '';
      this.GetHouseSectionDDL();
    }

    this.GetDashboardDetailData();

    this.GetDashboardDetailDataZoneWise();

    this.OpenDashboardDetail();
  }

  OpenDashboardDetail() {
    const selectedFarm = this.farmDDL.find(farm => farm.id == this.dashboardDetailDto.farmId);
    const selectedFarmTitle = selectedFarm ? selectedFarm.title : 'All';

    const selectedHouse = this.houseDDL.find(house => house.id == this.dashboardDetailDto.houseId);
    const selectedHouseTitle = selectedHouse ? selectedHouse.title : 'All';

    const selectedChannel = this.houseSectionDDL.find(channel => channel.id == this.dashboardDetailDto.widgetChannel);
    const selectedChannelTitle = selectedChannel ? selectedChannel.title : 'All';

    const widgetChannel = this.houseSectionDDL.find(channel => channel.id == this.dashboardDetailDto.widgetChannel);
    const widgetChannelTitle = widgetChannel ? widgetChannel.title : 'All';

    const selectedSensorType = this.sensorTypeDDL.find(sensorType => sensorType.id == this.dashboardDetailDto.widgetSensorTypeId);
    const selectedSensorTypeTitle = selectedSensorType ? selectedSensorType.title : 'All';

    const widgetSensorType = this.sensorTypeDDL.find(sensorType => sensorType.id == this.dashboardDetailDto.widgetSensorTypeId);
    const widgetSensorTypeTitle = widgetSensorType ? widgetSensorType.title : 'All';

    this.dashboardDetailDto.farmId = this.dashboardDetailDto.farmId;
    this.dashboardDetailDto.houseId = this.dashboardDetailDto.houseId;

    this.dashboardDetailDto.channel = this.dashboardDetailDto.widgetChannel;
    this.dashboardDetailDto.widgetChannel = this.dashboardDetailDto.widgetChannel;

    this.dashboardDetailDto.SensorTypeId = this.dashboardDetailDto.widgetSensorTypeId;
    this.dashboardDetailDto.widgetSensorTypeId = this.dashboardDetailDto.widgetSensorTypeId;

    this.dashboardDetailDto.farmName = selectedFarmTitle;
    this.dashboardDetailDto.houseName = selectedHouseTitle;

    this.dashboardDetailDto.channelName = selectedChannelTitle;
    this.dashboardDetailDto.widgetChannelName = widgetChannelTitle;

    this.dashboardDetailDto.SensorTypeName = selectedSensorTypeTitle;
    this.dashboardDetailDto.widgetSensorTypeName = widgetSensorTypeTitle;

    LocalStorageHelper.SetObject(UtilityStrings[UtilityStrings.dashboardDetailFilters], this.dashboardDetailDto)
  }

  initializeDataTable() {
    // Destroy old DataTable instance if exists
    // if (this.dataTableInstance) {
    //   this.dataTableInstance.destroy();
    //   this.dataTableInstance = null;
    // }


    this.dataTableInstance = $(this.dataTable.nativeElement).DataTable({
      paging: false,
      searching: true,
      ordering: true,
      order: [],
      // pageLength: 100,
      // lengthChange: true,
      // lengthMenu: [[10, 25, 50, 100], [10, 25, 50, 100]]
    });
  }

  ngOnDestroy(): void {
    if (this.dataTableInstance) {
      this.dataTableInstance.destroy();
    }
  }


  MapData(data: DashboardDetailViewModel[]) {

    this.xAxis = this.dashboardDetailData.map(d => d.label);
    this.yAxis = this.dashboardDetailData.map(d => d.value);

    const totalMin = this.dashboardDetailData.reduce((sum, d) => sum + d.minValue, 0);
    const totalMax = this.dashboardDetailData.reduce((sum, d) => sum + d.maxValue, 0);
    const count = this.dashboardDetailData.length;

    const avgMin = count > 0 ? totalMin / count : 0;
    const avgMax = count > 0 ? totalMax / count : 0;

    
    this.unit = this.dashboardDetailData[0]?.unit ?? '';

    this.thresholds = `Thresholds: Min ${avgMin.toFixed(0)} ${this.unit}, Max ${avgMax.toFixed(0)} ${this.unit}`;


    this.renderChart();
  }

  renderChart(): void {
    const ctx = this.sensorChartCanvas.nativeElement.getContext('2d');

    if (!ctx) return;

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: this.xAxis, // X-axis (time)
        datasets: [{
          label: `${this.dashboardDetailDto.widgetSensorTypeName} Readings`,
          data: this.yAxis, // Y-axis (values)
          borderColor: 'rgb(54, 162, 235)',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          tension: 0.3,
          fill: true
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            title: {
              display: true,
              text: `${this.dashboardDetailDto.widgetSensorTypeName} (${this.unit})`
            }
          },
          x: {
            title: {
              display: true,
              text: 'Time'
            }
          }
        },
        plugins: {
          title: {
            display: true,
            text: this.thresholds
          }
        }
      }
    });
  }

}

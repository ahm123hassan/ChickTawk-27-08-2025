import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrivateRoutingModule } from './private-routing-module';
import { FormsModule } from '@angular/forms';
import { Dashboard } from './dashboard/dashboard';
import { Company } from './company/company';
import { Farm } from './farm/farm';
import { Device } from './device/device';
import { DashboardDetail } from './dashboard-detail/dashboard-detail';
import { ManageUnit } from './manage-unit/manage-unit';
import { ManageRole } from './manage-role/manage-role';
import { ManageUser } from './manage-user/manage-user';
import { FlockInitialize } from './flock-initialize/flock-initialize';
import { FlockDistribute } from './flock-distribute/flock-distribute';
import { FlockHarvest } from './flock-harvest/flock-harvest';
import { FlockMortality } from './flock-mortality/flock-mortality';
import { House } from './house/house';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';
import { NgxPaginationModule } from 'ngx-pagination';
import { ManageDevice } from './manage-device/manage-device';
import { WorkingSensorHubs } from './working-sensor-hubs/working-sensor-hubs';
import { WorkingSensors } from './working-sensors/working-sensors';
import { ManageSensorType } from './manage-sensor-type/manage-sensor-type';
import { SensorHub } from './sensor-hub/sensor-hub';
import { ManageDeviceTemplate } from './manage-device-template/manage-device-template';
import { ManageSensorHubTemplate } from './manage-sensor-hub-template/manage-sensor-hub-template';
import { Sensor } from './sensor/sensor';
import { ManageSensorTemplate } from './manage-sensor-template/manage-sensor-template';
import { SharedModule } from '../shared/shared-module';
import { ManageSensorRange } from './manage-sensor-range/manage-sensor-range';


@NgModule({
  declarations: [
    Dashboard,
    DashboardDetail,
    Company,
    Farm,
    House,
    FlockInitialize,
    FlockDistribute,
    FlockHarvest,
    FlockMortality,
    Device,
    ManageDevice,
    SensorHub,
    Sensor,
    ManageDeviceTemplate,
    ManageSensorHubTemplate,
    ManageSensorTemplate,
    ManageSensorRange,
    ManageUnit,
    ManageSensorType,
    ManageRole,
    ManageUser,
    WorkingSensorHubs,
    WorkingSensors,
  ],
  imports: [
    CommonModule,
    FormsModule,
    PrivateRoutingModule,
    SharedModule,
    InfiniteScrollModule,
    NgxPaginationModule,
  ]
})
export class PrivateModule { }

import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { MainLayout } from '../layout/main-layout/main-layout';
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
import { ManageDevice } from './manage-device/manage-device';
import { WorkingSensors } from './working-sensors/working-sensors';
import { WorkingSensorHubs } from './working-sensor-hubs/working-sensor-hubs';
import { ManageSensorType } from './manage-sensor-type/manage-sensor-type';
import { SensorHub } from './sensor-hub/sensor-hub';
import { ManageDeviceTemplate } from './manage-device-template/manage-device-template';
import { ManageSensorHubTemplate } from './manage-sensor-hub-template/manage-sensor-hub-template';
import { ManageSensorTemplate } from './manage-sensor-template/manage-sensor-template';
import { Sensor } from './sensor/sensor';
import { ManageSensorRange } from './manage-sensor-range/manage-sensor-range';

const routes: Routes = [
  {
    path: '',
    component: MainLayout, // Shared layout
    children: [
      // { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: Dashboard, data: { title: 'Dashboard' } },
      { path: 'dashboard-detail', component: DashboardDetail, data: { title: 'Dashboard Detail' } },
      { path: 'company', component: Company, data: { title: 'Company' } },
      { path: 'farm', component: Farm, data: { title: 'Farm' } },
      { path: 'house/:identifier', component: House, data: { title: 'House' } },
      { path: 'flock-initialize', component: FlockInitialize, data: { title: 'Flock Initialize' } },
      { path: 'flock-distribute', component: FlockDistribute, data: { title: 'Flock Distribution' } },
      { path: 'flock-harvest', component: FlockHarvest, data: { title: 'Flock Harvest' } },
      { path: 'flock-mortality', component: FlockMortality, data: { title: 'Flock Mortality' } },

      { path: 'controllers', component: Device, data: { title: 'Controllers' } },
      { path: 'manage-controller', component: ManageDevice, data: { title: 'Manage Controller' } },
      { path: 'manage-controller/:identifier', component: ManageDevice, data: { title: 'Manage Controller' } },
      { path: 'sensor-hubs', component: SensorHub, data: { title: 'Sensor Hubs' } },
      { path: 'sensors', component: Sensor, data: { title: 'Sensors' } },

      { path: 'manage-controller-templates', component: ManageDeviceTemplate, data: { title: 'Manage Controller Template' } },
      { path: 'manage-sensor-hub-templates', component: ManageSensorHubTemplate, data: { title: 'Manage Sensor Hub Template' } },
      { path: 'manage-sensor-templates', component: ManageSensorTemplate, data: { title: 'Manage Sensor Template' } },

      { path: 'manage-unit', component: ManageUnit, data: { title: 'Unit Of Measure' } },
      { path: 'manage-sensor-range', component: ManageSensorRange, data: { title: 'Sensor Range Management' } },
      { path: 'manage-sensor-type', component: ManageSensorType, data: { title: 'Sensor Type' } },
      { path: 'manage-role', component: ManageRole, data: { title: 'Role Management' } },
      { path: 'manage-user', component: ManageUser, data: { title: 'User Management' } },
      { path: 'working-sensors', component: WorkingSensors, data: { title: 'Sensor' } },
      { path: 'working-sensor-hubs', component: WorkingSensorHubs, data: { title: 'Sensor Hubs' } },


      // add more private routes here
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PrivateRoutingModule { }

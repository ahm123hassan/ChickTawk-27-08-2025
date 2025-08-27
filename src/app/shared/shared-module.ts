import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedRoutingModule } from './shared-routing-module';
import { Loader } from './loader/loader';
import { ManageSensorModal } from './manage-sensor-modal/manage-sensor-modal';
import { FormsModule } from '@angular/forms';
import { ManageSensorHubModal } from './manage-sensor-hub-modal/manage-sensor-hub-modal';


@NgModule({
  declarations: [
    Loader,
    ManageSensorModal,
    ManageSensorHubModal,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedRoutingModule
  ],
  exports: [
    Loader,
    ManageSensorModal,
    ManageSensorHubModal,
  ]
})
export class SharedModule { }

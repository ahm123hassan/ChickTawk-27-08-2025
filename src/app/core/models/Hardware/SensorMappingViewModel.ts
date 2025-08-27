import { DeviceViewModel } from "./DeviceViewModel";

export class SensorMappingViewModal {
    deviceDetail: DeviceViewModel = new DeviceViewModel();
    sensorMappings: SensorMappingModel[] = [];
}

export class SensorMappingModel {
    id: number = 0;
    sensorId: number = 0;
    sensorName: string = '';
    label: string = '';
    channel: string = '';
    description: string = '';
    manufacturerName: string = '';
    modelName: string = '';
    min: number = 0;
    max: number = 0;
    calibrationValue: number = 0;
    constantValue: number = 0;
    expression: string = '';
    tolerance: number = 0;
    alertDuration: number = 0;
    alarmEnabled: boolean = false;
    templateId: number = 0;
}
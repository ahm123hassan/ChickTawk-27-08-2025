import { DeviceViewModel } from "./DeviceViewModel";
import { SensorMappingModel } from "./SensorMappingViewModel";

export class SensorDeviceViewModel {
    channel: string = '';
    channelTitle: string = '';
    description: string = '';
    manufacturerName: string = '';
    modelName: string = '';
    sensorMappings: SensorMappingModel[] = [];
}

export class SensorDeviceMappingViewModal {
    deviceDetail: DeviceViewModel = new DeviceViewModel();
    sensorDeviceMappings: SensorDeviceViewModel[] = [];
}
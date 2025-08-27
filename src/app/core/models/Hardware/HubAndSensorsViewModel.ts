import { DeviceViewModel } from "./DeviceViewModel";
import { SensorHubViewModel } from "./SensorHubViewModel";
import { SensorViewModel } from "./SensorViewModel";

export class HubAndSensorsViewModel {
    sensorHub: SensorHubViewModel = new SensorHubViewModel();
    sensors: SensorViewModel[] = [];
}

export class DeviceDetailWithHubAndSensorsViewModel {
    deviceDetail: DeviceViewModel = new DeviceViewModel();
    hubAndSensors: HubAndSensorsViewModel[] = [];
}
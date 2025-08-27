import { SensorHubViewModel } from "./SensorHubViewModel";
import { SensorMappingModel } from "./SensorMappingViewModel";

export class TemplateSensorMappingViewModel {
    templateDetail: SensorHubViewModel = new SensorHubViewModel();
    sensorMappings: SensorMappingModel[] = [];
}
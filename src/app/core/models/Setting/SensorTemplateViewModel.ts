export class SensorTemplateViewModel {
    id: number = 0;
    identifier: string = '';
    name: string = '';
    sensorTypeId: number = 0;
    sensorTypeName: string = '';
    min: number = 0;
    max: number = 0;
    constantValue: number = 0;
    calculation: string = '';
    tolerance: number = 0;
    alertDuration: number = 0;
    alertEnabled: boolean = false;
}
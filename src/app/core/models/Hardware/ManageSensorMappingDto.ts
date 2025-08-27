export class ManageSensorMappingDto {
    id: number  = 0;
    sensorId: number = 0;
    label: string = '';
    min: number = 0;
    max: number = 0;
    calibrationValue: number = 0;
    tolerance: number = 0;
    expression: string = '';
    constantValue: number = 0;
    alertDuration: number = 0;
    alarmEnabled: boolean = false;
    templateId: number = 0;
    deviceId: number = 0;
}
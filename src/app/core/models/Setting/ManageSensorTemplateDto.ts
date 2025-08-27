export class ManageSensorTemplateDto {
    id: number = 0;
    name: string = '';
    sensorTypeId: number = 0;
    min: number = 0;
    max: number = 0;
    constantValue: number = 0;
    calculation: string = '';
    tolerance: number = 0;
    alertDuration: number = 0;
    alertEnabled: boolean = false;
    loginUserId: number = 0;
}
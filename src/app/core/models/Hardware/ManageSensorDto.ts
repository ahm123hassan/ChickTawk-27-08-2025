export class ManageSensorDto {
    id: number | undefined;
    sensorTypeId: number = 0;
    description: string = '';
    min: number = 0;
    max: number = 0;
    offsetValue: number = 0;
    tolerance: number = 0;
    calculation: string = '';
    constantValue: number = 0;
    alertDuration: number = 0;
    alertEnabled: boolean = false;
    apiSymbol: string = '';
    farmId: number = 0;
    houseId: number = 0;
    sensorHubId: number = 0;
    loginUserId: number = 0;
}
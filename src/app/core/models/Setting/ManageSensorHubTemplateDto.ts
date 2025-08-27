export class ManageSensorHubTemplateDto {
    id: number | undefined;
    name: string = '';
    manufacturerId: number = 0;
    modelId: number = 0;
    supplyVoltage: string = '';
    supportedProtocol: string = '';
    ipRating: string = '';
    operatingTemprature: string = '';
    operatingHumidity: string = '';
    ambientPressure: string = '';
    loginUserId: number = 0;
}
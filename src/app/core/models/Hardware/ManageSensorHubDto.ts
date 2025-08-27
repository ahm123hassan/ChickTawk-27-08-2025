export class ManageSensorHubDto {
    id: number | undefined;
    manufacturerId: number = 0;
    modelId: number = 0;
    channel: string = '';
    channelTitle: string = '';
    supplyVoltage: string = '';
    supportedProtocol: string = '';
    ipRating: string = '';
    operatingTemprature: string = '';
    operatingHumidity: string = '';
    ambientPressure: string = '';
    description: string = '';
    farmId: number = 0;
    houseId: number = 0;
    deviceId: number = 0;
    loginUserId: number = 0;
}
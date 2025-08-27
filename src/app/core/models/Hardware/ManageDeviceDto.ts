export class ManageDeviceDto {
    id: number | undefined;
    name: string | undefined;
    title: string | undefined;
    brand: string | undefined;
    model: string | undefined;
    macAddress: string = '';
    farmId: number = 0;
    houseId: number = 0;
    timezoneId: number = 113;
    // reportingInterval: number | undefined;
    // latitude: number | undefined;
    // longitude: number | undefined;
    active: boolean = false;
}
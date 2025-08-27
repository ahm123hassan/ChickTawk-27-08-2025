export class DashboardDetailDto {
    farmId: number = 0;
    farmName: string = '';

    houseId: number = 0;
    houseName: string = '';

    channel: string = '';
    channelName: string = '';
    widgetChannel: string = '';
    widgetChannelName: string = '';

    SensorTypeId: number = 0;
    SensorTypeName: string = '';
    widgetSensorTypeId: number = 0;
    widgetSensorTypeName: string = '';

    lastRecordTimestamp: string | undefined;
}
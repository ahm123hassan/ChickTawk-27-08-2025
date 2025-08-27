export class DashboardViewModel {
    sensorTypeId: number = 0;
    channel: string = '';
    label: string = '';
    unit: string = '';
    recordCount: number = 0;
    avgValue: number = 0;
    minValue: number = 0;
    maxValue: number = 0;
    lastRecordTimestamp: string | undefined;
    status: string = '';
    htmlClass: string = '';
    icon: string = '';
}
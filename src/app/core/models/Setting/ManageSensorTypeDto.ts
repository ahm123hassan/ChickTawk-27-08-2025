export class ManageSensorTypeDto {
    id: number = 0;
    name: string = '';
    sensorCategoryId: number = 0;
    inputUnitId: number = 0;
    displayUnitId: number = 0;
    supplier: string = '';
    comments: string = '';
    sortOrder: number = 0;
    frontPictureUrl: string = '';
    backPictureUrl: string = '';
    userId: number = 0;
    companyId: number = 0;
    apiSymbol: string | undefined;
    isActive: boolean = true;
    isDisplayOnDashboard: boolean = true;
}
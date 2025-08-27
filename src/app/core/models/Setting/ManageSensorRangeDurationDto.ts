import { ManageSensorRangeDetailDto } from "./ManageSensorRangeDetailDto";

export class ManageSensorRangeDurationDto {
    id: number = 0;
    birdTypeId: number = 0;
    sensorTypeId: number = 0;
    from: number = 0;
    to: number = 0;
    allYear: boolean = false;
    loginUserId: number = 0;
    sensorRangeDetails: ManageSensorRangeDetailDto[] = [];
}
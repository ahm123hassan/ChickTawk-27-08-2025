import { FarmAndHouseAccessViewModel } from "./FarmAndHouseAccessViewModel";
import { HouseAccessViewModel } from "./HouseAccessViewModel";
import { ScreenAccessViewModel } from "./ScreenAccessViewModel";

export class RoleViewModel {
    id: number = 0;
    name: string = '';
    description: string = '';
    screenAccessList: ScreenAccessViewModel[] = [];
    farmAndHouseAccessList: FarmAndHouseAccessViewModel[] = [];
    // houseAccessList: HouseAccessViewModel[] = [];
}
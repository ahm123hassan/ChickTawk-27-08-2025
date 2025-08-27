import { HouseAccessViewModel } from "./HouseAccessViewModel";

export class FarmAndHouseAccessViewModel {
  farmId: number = 0;
  farmName: string = '';
  hasAccess: boolean = false; // Will be computed
  houses: HouseAccessViewModel[] = [];
}
export class PaginationFilters {
  pageNumber: number | undefined;
  pageSize: number | undefined;
  searchTerm: string | undefined;
}

export class PaginationFiltersWithDate extends PaginationFilters {
  searchDate: string | undefined;
}

export class PaginationFiltersWithDateRange extends PaginationFilters {
  fromDate: string | undefined;
  toDate: string | undefined;
}

export class PaginationFiltersWithId extends PaginationFilters {
  id: number | undefined;
}

export class PaginationFiltersWithIdAndIdentifier extends PaginationFilters {
  id: number | undefined;
  identifier: string | undefined;
}

export class PaginationFiltersWithIdAndFilterId extends PaginationFilters {
  id: number | undefined;
  filterId: number = 0;
}

export class PaginationFiltersForWorkingSensorHub extends PaginationFilters {
  id: number | undefined;
  farmId: number = 0;
  houseId: number = 0;
}

export class PaginationFiltersForWorkingSensor extends PaginationFilters {
  id: number | undefined;
  farmId: number = 0;
  houseId: number = 0;
  hubId: number = 0;
  sensorTypeId: number = 0;
}

export class PaginationFilterForFarmList extends PaginationFiltersWithIdAndFilterId {
  sortColumn: string | undefined;
  sortOrder: string | undefined;
}
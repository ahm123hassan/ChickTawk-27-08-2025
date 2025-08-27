export class ResponseBase {
    statusCode: number = 0;
    statusMessage: string = '';
    message: string = '';
    data: any;
}
export class PagedListResponse {
    list: any | null;
    totalRecords: number = 0;
}
export class MenuViewModel {
    id: number = 0;
    name: string = '';
    route: string = '';
    parentId: number = 0;
    displayOrder: number = 0;
    children: MenuViewModel[]= [];
}
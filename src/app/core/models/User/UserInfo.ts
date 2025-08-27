// export class UserInfo {
//     id: number = 0;
//     identifier: string = '';
//     firstName: string = '';
//     lastName: string = '';
//     userName: string = '';
//     email: string = '';
//     profilePictureUrl: string = '';
//     dateOfBirth: string = '';
//     address: string = '';
//     userTypeId: number = 0;
//     userTypeName: string = '';
//     genderId: number = 0;
//     createdOn: string = '';
//     createdBy: number = 0;
//     updatedOn: string = '';
//     updatedBy: number = 0;
//     isActive: boolean = false;
//     isVerified: boolean = false;
//     authToken: string = '';
// }

export class UserInfo {
    id: number = 0;
    identifier: string = '';
    email: string = '';
    userName: string = '';
    companyId: number = 0;
    isActive: boolean = false;
    isDeleted: boolean = false;
    authToken: string = '';
}
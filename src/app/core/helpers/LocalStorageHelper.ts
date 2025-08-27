import { UtilityStrings } from "../enums/EnumGeneral";

export class LocalStorageHelper {

    public static GetJsonParsedCurrentUser(): any {
        return JSON.parse(localStorage.getItem(UtilityStrings[UtilityStrings.currentUserChickTawk]) || '{}');
    }
    public static SetValue(key: string, value: any): any {
        localStorage.setItem(key, value);

    }
    public static GetValue(key: string): string {
        return localStorage.getItem(key)?.toString()!;
    }
    public static SetObject(key: string, object: any): any {
        LocalStorageHelper.Remove(key);
        localStorage.setItem(key, JSON.stringify(object));
    }
    public static GetObject(key: string): any {
        return JSON.parse(localStorage.getItem(key) || '{}');
    }
    public static IsNull(obj: any): any {
        return Object.keys(obj).length === 0;
    }
    public static Remove(key: string): any {
        localStorage.removeItem(key);
    }
}
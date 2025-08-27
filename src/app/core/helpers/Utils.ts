import { AbstractControl } from "@angular/forms";
import { environment } from "../../../environments/environment";
import { fileTypeEnum } from "../enums/EnumGeneral";



declare var $: any;
export class Utils {
  public static readonly GlobalPageSize: number = 50;
  public static readonly itemPerpage: number = 10;
  public static readonly StoryBlockPerpage: number = 6;

  // private static readonly secretKey = 'qwertyuiopasdfghjklzxcvbnm123456'; // Replace with a secure key
  // public static encrypt(text: string): string {
  //   const encrypted = CryptoJS.AES.encrypt(text, this.secretKey).toString();
  //   return encrypted;
  // }

  // public static decrypt(encryptedText: string): string {
  //   const decrypted = CryptoJS.AES.decrypt(encryptedText, this.secretKey).toString(CryptoJS.enc.Utf8);
  //   return decrypted;
  // }

  // public static encrypt(text: string): string {
  //   const encrypted = CryptoJS.AES.encrypt(text, this.secretKey, {
  //     mode: CryptoJS.mode.ECB,
  //     padding: CryptoJS.pad.Pkcs7
  //   }).toString();
  //   return encrypted;
  // }

  // public static decrypt(encryptedText: string): string {
  //   const decrypted = CryptoJS.AES.decrypt(encryptedText, this.secretKey, {
  //     mode: CryptoJS.mode.ECB,
  //     padding: CryptoJS.pad.Pkcs7
  //   });
  //   return decrypted.toString(CryptoJS.enc.Utf8);
  // }



  public static customPasswordValidator(control: AbstractControl) {
    if (!control.value) {
      // If the control is empty, consider it valid (use a required validator if needed).
      return null;
    }
    //Password should have atleast 8 characters, one uppercase letter,one lowercase letter, one digit and one special character from the set [@$!%*?&#]
    const regexPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@\$!%*?&#])[A-Za-z\d@\$!%*?&#]{8,}$/;

    if (!regexPattern.test(control.value)) {
      // If the control value doesn't match the pattern, return an error.
      return { customPasswordValidator: true };
    }

    // Control value is valid.
    return null;
  }

  public static matchPassword(control: AbstractControl) {
    if (control.parent?.value.password != control.value) {
      return { matchPassword: true }
    }
    return null
  }

  public static onlyDigitsPresent(control: AbstractControl) {
    const regexPattern = /^(\d{1,2}(\.\d{1,2})?|100)$/;
    if (!regexPattern.test(control.value)) {
      return { onlyDigitsPresent: true }
    }
    return null
  }

  public static noNumbersOnlyValidator(control: AbstractControl) {
    if (control.value && /^\d+$/.test(control.value)) {
      return { numbersOnly: true };
    }
    return null;
  }

  public static allowOnlyAlphabets(control: AbstractControl) {
    if (control.value && /^[A-Za-z]+$/.test(control.value)) {
      return null; // Valid input (only alphabets)
    }
    return { onlyAlphabets: true }; // Invalid input (contains numbers or other characters)
  }

  public static emailPatternValidator(control: AbstractControl) {
    if (!control.value) {
      // If the control is empty, consider it valid (use a required validator if needed).
      return null;
    }

    const regexPattern = /.+@.+\..+/;

    if (!regexPattern.test(control.value)) {
      // If the control value doesn't match the pattern, return an error.
      return { invalidEmailPattern: true };
    }

    // Control value is valid.
    return null;
  }

  public static validateEmail(str: string): boolean {
    var re = new RegExp(/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
    if (re.test(str)) {
      return true;
    }

    return false;
  };

  public static disableButton(event: any, message: string): string {
    event.target.disabled = true;
    return message;
  }
  public static enableButton(event: any, message: string): string {
    event.target.disabled = false;
    return message;
  }
  public static GetCurrentDate(): any {
    var date = new Date();
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
    var today = year + "-" + month + "-" + day;
    return today;
  }

  public static GetGlobalPageSize(): any {
    return environment.globalPageSize;
  }
  public static GetGlobalPageSizeArray(): any {
    return environment.globalPageSizeArray;
  }
  public static GetInfiniteScrollGlobalPageSize(): any {
    return environment.globalInfiniteScrollPageSize;
  }
  public static GetApiUrl(): any {
    return environment.apiUrl;
  }

  public static locationOption(): any {
    return {
      types: [],
      componentRestrictions: { country: 'US' }
    }

  }
  public static GetDateOnly(DateWithTime: any): any {
    var tempVar = DateWithTime.split('T');
    var correctDate;
    correctDate = tempVar[0];
    return correctDate;
  }
  public static ShowLoader() {
    $('.loader').show();
  }
  public static HideLoader() {
    $('.loader').hide();
  }
  public static destroyDatatableGrid(): any {
    try {
      $('table').DataTable().destroy();
    }
    catch (err) {
    }
  }

  public static loadDatatableGrid(): any {

    $('table').DataTable({
      // retrieve: true,
      paging: false,
      searching: false,
      language: {
        "emptyTable": "No data available"
      }
    });
  }
  public static DatePickerConfig(): any {
    return {
      firstDayOfWeek: 'su',
      monthFormat: 'MMM, YYYY',
      disableKeypress: false,
      allowMultiSelect: false,
      closeOnSelect: undefined,
      closeOnSelectDelay: 100,
      onOpenDelay: 0,
      weekDayFormat: 'ddd',
      appendTo: document.body,
      drops: 'down',
      opens: 'right',
      showNearMonthDays: true,
      showWeekNumbers: false,
      enableMonthSelector: true,
      format: "DD MMM,YYYY",
      yearFormat: 'YYYY',
      showGoToCurrent: true,
      dayBtnFormat: 'DD',
      monthBtnFormat: 'MMM',
      hours12Format: 'hh',
      hours24Format: 'HH',
      meridiemFormat: 'A',
      minutesFormat: 'mm',
      minutesInterval: 1,
      secondsFormat: 'ss',
      secondsInterval: 1,
      showSeconds: false,
      showTwentyFourHours: true,
      timeSeparator: ':',
      multipleYearsNavigateBy: 10,
      showMultipleYearsNavigation: false,
      locale: 'zh-cn',
      // min:'2017-08-29 15:50',
      // minTime:'2017-08-29 15:50'
    };

  }
  public static DateTimePickerConfig(): any {
    return {
      firstDayOfWeek: 'su',
      monthFormat: 'MMM, YYYY',
      disableKeypress: false,
      allowMultiSelect: false,
      closeOnSelect: undefined,
      closeOnSelectDelay: 100,
      onOpenDelay: 0,
      weekDayFormat: 'ddd',
      appendTo: document.body,
      drops: 'down',
      opens: 'right',
      showNearMonthDays: true,
      showWeekNumbers: false,
      enableMonthSelector: true,
      format: "YYYY-MM-DD hh:mm a",
      yearFormat: 'YYYY',
      showGoToCurrent: true,
      dayBtnFormat: 'DD',
      monthBtnFormat: 'MMM',
      hours12Format: 'hh',
      hours24Format: 'HH',
      meridiemFormat: 'A',
      minutesFormat: 'mm',
      minutesInterval: 1,
      secondsFormat: 'ss',
      secondsInterval: 1,
      showSeconds: false,
      showTwentyFourHours: false,
      timeSeparator: ':',
      multipleYearsNavigateBy: 10,
      showMultipleYearsNavigation: false,
      locale: 'en',
      // min:'2017-08-29 15:50',
      // minTime:'2017-08-29 15:50'
    };

  }
  public static TimePickerConfig(): any {
    return {
      firstDayOfWeek: 'su',
      monthFormat: 'MMM, YYYY',
      disableKeypress: false,
      allowMultiSelect: false,
      closeOnSelect: undefined,
      closeOnSelectDelay: 100,
      onOpenDelay: 0,
      weekDayFormat: 'ddd',
      appendTo: document.body,
      drops: 'down',
      opens: 'right',
      showNearMonthDays: true,
      showWeekNumbers: false,
      enableMonthSelector: true,
      format: "hh:mm a",
      yearFormat: 'YYYY',
      showGoToCurrent: true,
      dayBtnFormat: 'DD',
      monthBtnFormat: 'MMM',
      hours12Format: 'hh',
      hours24Format: 'HH',
      meridiemFormat: 'A',
      minutesFormat: 'mm',
      minutesInterval: 15,
      secondsFormat: 'ss',
      secondsInterval: 1,
      showSeconds: false,
      showTwentyFourHours: false,
      timeSeparator: ':',
      multipleYearsNavigateBy: 10,
      showMultipleYearsNavigation: false,
      locale: 'en',
      // min:'2017-08-29 15:50',
      // minTime:'2017-08-29 15:50'
    };

  }

  public static MultiDatePickerConfig(): any {
    return {
      firstDayOfWeek: 'su',
      monthFormat: 'DD-MM-YYYY',
      disableKeypress: false,
      allowMultiSelect: true,
      closeOnSelect: undefined,
      closeOnSelectDelay: 100,
      onOpenDelay: 0,
      weekDayFormat: 'DD',
      appendTo: document.body,
      drops: 'down',
      opens: 'right',
      showNearMonthDays: true,
      showWeekNumbers: false,
      enableMonthSelector: true,
      format: "MM-DD-YYYY",
      yearFormat: 'YYYY',
      showGoToCurrent: true,
      multipleYearsNavigateBy: 10,
      showMultipleYearsNavigation: false,
      locale: 'en',
      openOnClick: true,
      openOnFocus: false,
    };

  }

  public static calculateDiff(startDate: Date, endDate: Date) {
    let currentDate = new Date(endDate);
    let dateSent = new Date(startDate);
    return Math.floor((Date.UTC(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate()) - Date.UTC(dateSent.getFullYear(), dateSent.getMonth(), dateSent.getDate())) / (1000 * 60 * 60 * 24));
  }
  public static getPaymentPkg(from: Date, to: Date): number {
    var datediffernce = this.calculateDiff(from, to);
    if (datediffernce < 30 && datediffernce >= 7) {
      return 2;
    }
    else if (datediffernce >= 30) {
      return 3;
    } else {
      return 1;
    }
  }
  moneyFormat(price: number, sign = '$') {
    const pieces = parseFloat(price.toString()).toFixed(2).split('')
    let ii = pieces.length - 3
    while ((ii -= 3) > 0) {
      pieces.splice(ii, 0, ',')
    }
    return sign + pieces.join('')
  }
  private static validateDescriptionWithSplit(splt: string, isDescriptionValid: Boolean, description: string): Boolean {
    if (isDescriptionValid) {
      description.split(splt).forEach(childObj => {
        if (isDescriptionValid) {
          isDescriptionValid = !new RegExp("(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})").test(description)
        }
        if (isDescriptionValid) {
          isDescriptionValid = !new RegExp("\\w+([-+.]\\w+)*@\\w+([-.]\\w+)*\\.\\w+([-.]\\w+)*").test(childObj)
        }

        if (isDescriptionValid) {
          isDescriptionValid = !(!isNaN(Number(childObj)) && childObj.length > 4)
        }
      });;
    }
    return isDescriptionValid;
  }

  public static validatePersonalInformation(description: string): Boolean {
    let isDescriptionValid: Boolean = true;
    if (description === null) {

      return isDescriptionValid;
    }
    //this.isDescriptionValid =   new RegExp("(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})").test(this.objTrailer.description)
    if (description?.includes(".com")) {

      isDescriptionValid = false;
    }
    if (description?.includes("-")) {

      description = description?.replace(/-/gi, '')
    }
    if (description?.includes(")")) {

      description = description?.replace(/\)/gi, '')
    }
    if (description?.includes("(")) {

      description = description?.replace(/\(/gi, '')
    }
    if (description?.includes("*")) {

      description = description?.replace(/\*/gi, '')
    }
    if (description?.includes("#")) {

      description = description?.replace(/\#/gi, '')
    }
    if (description?.includes("[")) {

      description = description?.replace(/\[/gi, '')
    }
    if (description?.includes("]")) {

      description = description?.replace(/\]/gi, '')
    }
    if (isDescriptionValid) {

      isDescriptionValid = !new RegExp("\\w+([-+.]\\w+)*@\\w+([-.]\\w+)*\\.\\w+([-.]\\w+)*").test(description)

      if (isDescriptionValid) {
        isDescriptionValid = !(!isNaN(Number(description)) && description.length > 4)
      }
      // Email validation
      isDescriptionValid = Utils.validateDescriptionWithSplit(' ', isDescriptionValid, description);
      isDescriptionValid = Utils.validateDescriptionWithSplit(')', isDescriptionValid, description);
      isDescriptionValid = Utils.validateDescriptionWithSplit('-', isDescriptionValid, description);
      //this.isDescriptionValid =  !new RegExp("\w+([-+.']\w+)*@\w+([-.]\w+)*\.\w+([-.]\w+)*").test(this.objTrailer.description)
    }
    return isDescriptionValid
  }
  public static genUniqueId(): string {
    const dateStr = Date
      .now()
      .toString(36); // convert num to base 36 and stringify

    const randomStr = Math
      .random()
      .toString(36)
      .substring(2, 8); // start at index 2 to skip decimal point

    return `${dateStr}-${randomStr}`;
  }
  public static HomelocationOption(): any {
    return {
      types: ['(cities)'],
      componentRestrictions: { country: 'US' }
    }

  }

  public static toggleSideBar(): any {

    $("body").toggleClass("sidebar-enable"), 992 <= $(window).width() ? $("body").toggleClass("vertical-collpsed") : $("body").removeClass("vertical-collpsed")

  }
  public static toggleNavBar(): any {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      $("body").toggleClass("sidebar-enable")
    }


  }
  public static Round(num: number, places: number) {
    const factor = 10 ** places;
    return Math.round(num * factor) / factor;
  };
  /* public static buildVersion() {
    return environment.buildVersion;

  } */
  public static vidArray: string[] = ["mp4", "blob", "webm", "mov", "wmv", "avi", "avchd", "flv", "m4v", "f4v", "mkv", "3gp", "f4a"]
  public static imgArray: string[] = ["jpeg", "png", "jpg", "bmp", "gif", "webp"]
  public static docArray: string[] = ["pdf", "docx", "doc", "pptx", "pptm", "ppt", "potx", "potm", "pot", "thmx", "ppsx", "ppsm", "txt", "odt", "xls", "xlsx", "ods"]
  public static audarray: string[] = ["mp3", "wav", "aac", "m4a", "flac", "WMA"]

  public static CheckIsDocValid(fileName: string, fileType: fileTypeEnum): boolean {
    const fileExtension = fileName.split('.').pop()!;
    if (fileType === 1) {
      return this.imgArray.includes(fileExtension.toLowerCase())
    } else if (fileType === 2) {
      return this.vidArray.includes(fileExtension)
    } else if (fileType === 3) {
      return this.docArray.includes(fileExtension)
    } else if (fileType === 4) {
      return this.docArray.includes(fileExtension)
    } else {
      return false
    }
  }

  public static IsValidProfilePic(_selectedFile: any): boolean {
    if (_selectedFile.type == 'image/jpg' || _selectedFile.type == 'image/jpeg' || _selectedFile.type == 'image/png') {
      return true;
    }
    return false;
  }

}

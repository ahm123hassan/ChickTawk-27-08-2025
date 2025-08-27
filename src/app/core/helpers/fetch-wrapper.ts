import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, Observable, retry, throwError } from 'rxjs';
import { LocalStorageHelper } from './LocalStorageHelper';
import { environment } from '../../../environments/environment';
import { UserInfo } from '../models/User/UserInfo';
import { ResponseBase } from '../models/General/ResponseBase';
import { UtilityStrings } from '../enums/EnumGeneral';
import { NotificationService } from '../services/notification.service';
import { LoaderService } from '../services/loader.service';


@Injectable({
    providedIn: 'root'
})
export class FetchWrapper {
    private currentUserSubject: BehaviorSubject<UserInfo | null>;
    private _router: Router;         
    public currentUser: Observable<UserInfo | null> = new Observable<UserInfo | null>();

    constructor(
        private notify: NotificationService,
        private loader: LoaderService,
        private http: HttpClient, 
        private router: Router,
    ) {
        this._router = router;
        this.handleError = this.handleError.bind(this);
        this.currentUserSubject = new BehaviorSubject<UserInfo | null>(LocalStorageHelper.GetJsonParsedCurrentUser());
        this.currentUser = this.currentUserSubject.asObservable();
    }

    httpOptions(): HttpHeaders {
        return new HttpHeaders({
            "Content-Type": "application/json",
            Authorization: `Bearer ${this.getCurrentUser === null
                ? ""
                : (this.getCurrentUser().authToken)
                }`   
        })

    }


    httpFormOptions(): HttpHeaders {
        return new HttpHeaders({
            Authorization: `Bearer ${this.getCurrentUser === null ? "" : this.getCurrentUser().authToken}`
        });
    }

    getCurrentUser() {
        let jsonObj: any = LocalStorageHelper.GetJsonParsedCurrentUser();
        let fObj: UserInfo = <UserInfo>jsonObj;
        return fObj;

    }

    handleError(error: HttpErrorResponse) {
        
        if (error.error instanceof ErrorEvent) {
            // A client-side or network error occurred. Handle it accordingly.
            console.error('An error occurred:', error.error.message);
            this.notify.showError('An error occurred: ' + error.error.message);
            this.loader.Hide()

        }
        else if (error.status == 401) {
            LocalStorageHelper.Remove(UtilityStrings[UtilityStrings.currentUserChickTawk]);
            this.loader.Hide()
            localStorage.clear();
            this.notify.showWarning("Kindly login to continue");
            this._router.navigate(['/']);

        }else if(error.error.statusCode === 400 && error.error.message.includes('Valid')){
            this.loader.Hide()
            this.notify.showWarning(error.error.message)
        }
        
        else {
            // The backend returned an unsuccessful response code.
            // The response body may contain clues as to what went wrong,
            console.error(
                `Backend returned code ${error.status}, ` +
                `body was: ${error.error}`);
            this.notify.showError(error.error ? 'An error occurred' : 'An error occurred : ' + error?.error?.title);
            this.loader.Hide()

        }
        // return an observable with a user-facing error message
        return throwError(
            error);
    };



    GetRequest(url: string): Observable<ResponseBase> {
        return this.http
            .get<ResponseBase>(`${environment.apiUrl}` + url, { headers: (this.httpOptions()) })
            .pipe(
                retry(2),
                catchError(this.handleError)
            )
    }
    PostRequest(url: string, data: any = '{}'): Observable<ResponseBase> {
        return this.http
            .post<ResponseBase>(`${environment.apiUrl}` + url, JSON.stringify(data), { headers: (this.httpOptions()) })
            .pipe(
                retry(2),
                catchError(this.handleError)
            )
    }



    PostFormRequest(url: string, data: any): Observable<any> {
        return this.http
            .post<ResponseBase>(`${environment.apiUrl}` + url, data, { headers: (this.httpFormOptions()) })
            .pipe(
                retry(2),
                catchError(this.handleError)
            )
    }

}

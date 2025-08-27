import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  private _loading = new BehaviorSubject<boolean>(false);
  public readonly isLoading$ = this._loading.asObservable();

  Show(message: string = 'Loading...') {
    this._loading.next(true);
  }

  Hide() {
    this._loading.next(false);
  }
}

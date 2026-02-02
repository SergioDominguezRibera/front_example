import { Injectable } from '@angular/core';
import { ApiService } from 'core/api-service/api-rest.service';
import { Observable, ReplaySubject } from 'rxjs';
import { tap } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class MainPageServices {

  private _serviceRes: ReplaySubject<any> = new ReplaySubject<any>(1);

  /**
   * Constructor
   */
  constructor(private _httpClient: ApiService) { }

  getData(): Observable<any> {
    return this._httpClient.get('api/v1/user').pipe(
      tap((data) => {
        this._serviceRes.next(data);
      })
    );
  }
}

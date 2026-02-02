import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from 'environments/environment';

@Injectable({
    providedIn: 'root'
})
export class ApiService {

  API_BASE = environment.API_BASE;

  constructor(
    private http: HttpClient
  ) { }

  get(path: string): Observable<HttpResponse<any>> {
    return this.http.get<any>(this.API_BASE + path);
  }

  post(path: any, data: any): Observable<HttpResponse<any>> {
    return this.http.post<any>(this.API_BASE + path, data);
  }

  put(path: string, data: any): Observable<HttpResponse<any>> {
    return this.http.put<any>(this.API_BASE + path, data);
  }

  patch(path: string, data: any): Observable<HttpResponse<any>> {
    return this.http.patch<any>(this.API_BASE + path, data);
  }

  delete(path: string): Observable<HttpResponse<any>> {
    return this.http.delete<any>(this.API_BASE + path);
  }
}

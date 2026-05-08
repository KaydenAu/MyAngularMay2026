import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Data } from './data';

@Injectable({
  providedIn: 'root',
})

export class Api {
  // private baseURL: string = 'https://myexpressapr2026-production-fc39.up.railway.app/api'; // Go to railway for api
  public baseURL: string = 'http://localhost:3000/api';
  constructor(
    private http: HttpClient,
    private dataService: Data
  ){};

  httpGet(path: string){
    let headers = {headers: new HttpHeaders};
    let fullURL: string = this.baseURL + path;
    return new Promise((resolve, reject) => {
      this.http.get(fullURL, headers).subscribe({
        next: (response: any) => {resolve(response)},
        error: (error: any) => {reject(error)}
      });
    });
  };

  httpPost(path: string, payload:any, method?:string){
    let fullURL: string = this.baseURL + path;
    let headers = {headers: new HttpHeaders};
    // let token: string = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OCwiZW1haWwiOiJzaXRpQGdtYWlsLmNvbSIsImlhdCI6MTc3ODE0NTEzNCwiZXhwIjoxNzc4MTQ4NzM0fQ.P3nMcYGi4sFU3E8hYL_omCPDv5y12gb4wk6q8I6ELWs';
    let token: string = this.dataService.loadStorage('TOKEN');
    let user: any = this.dataService.loadStorage('USER');
    let isFormData = payload instanceof FormData;

    if(user){
      if (isFormData){
        payload.append('user_id', user.id);
      } else {
        payload = {...payload, user_id: user.id};
      }
      
    }
    
    if(token){
      headers = {headers: new HttpHeaders({
        Authorization: `Bearer ${token}`
      })};
    }
    
    return new Promise((resolve, reject) => {
      if(method == 'put'){
        this.http.put(fullURL, payload, headers).subscribe({
          next: (response: any) => {resolve(response)},
          error: (error: any) => {reject(error)}
        });
      } else {
        this.http.post(fullURL, payload, headers).subscribe({
          next: (response: any) => {resolve(response)},
          error: (error: any) => {reject(error)}
        });
      }
    });
  };

  httpDelete(path: string){
    let headers = {headers: new HttpHeaders};
    let fullURL: string = this.baseURL + path;
    return new Promise((resolve, reject) => {
      this.http.delete(fullURL, headers).subscribe({
        next: (response: any) => {resolve(response)},
        error: (error: any) => {reject(error)}
      });
    });
  };

}
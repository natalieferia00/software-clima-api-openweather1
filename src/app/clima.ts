import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClimaService {
  private apiKey = '2dd8f592f5980abe8d32f46ddfef7920';

  constructor(private http: HttpClient) { }

  getClima(ciudad: string): Observable<any> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&appid=${this.apiKey}`;
    return this.http.get(url);
  }
}

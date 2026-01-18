import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  constructor(private http: HttpClient) {}

  getCoordinates(city: string) {
    return this.http.get<any>(
      `${environment.geocodingApi}?name=${city}&count=1`
    );
  }

  getWeather(lat: number, lon: number) {
    return this.http.get<any>(
      `${environment.weatherApi}?latitude=${lat}&longitude=${lon}&current_weather=true`
    );
  }
}

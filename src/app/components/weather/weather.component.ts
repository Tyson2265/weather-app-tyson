import { Component, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent {
  city = '';
  loading = false;
  error = '';
  weather: any;

  constructor(
    private weatherService: WeatherService,
    private zone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  search() {
    if (!this.city.trim()) {
      this.error = 'Please enter a location.';
      return;
    }

    this.loading = true;
    this.error = '';
    this.weather = null;

    this.weatherService.getCoordinates(this.city).subscribe({
      next: geo => {
        this.zone.run(() => {
          if (!geo.results?.length) {
            this.error = 'Location not found.';
            this.loading = false;
            this.cdr.detectChanges();
            return;
          }
        });

        const loc = geo.results[0];
        this.weatherService.getWeather(loc.latitude, loc.longitude).subscribe({
          next: data => {
            this.zone.run(() => {
               this.weather = {
                  location: `${loc.name} , ${loc.country}`,
                  temperature: data.current_weather.temperature,
                  windSpeed: data.current_weather.windspeed,
                  weatherCode: data.current_weather.weathercode,
                  time: data.current_weather.time
                };
              this.loading = false;
              this.cdr.detectChanges();
            });
          },
          error: () => {
            this.zone.run(() => {
              this.error = 'Failed to fetch weather data.';
              this.loading = false;
              this.cdr.detectChanges();
            });
          }
        });
      },
      error: () => {
        this.zone.run(() => {
          this.error = 'Geocoding failed.';
          this.loading = false;
          this.cdr.detectChanges();
        });
      }
    });
  }
  getWeatherDescription(code: number): string {
    const map: Record<number, string> = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Fog',
      48: 'Light fog',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      80: 'Rain showers',
      95: 'Thunderstorm'
    };
    return map[code] ?? `Code ${code}`;
  }
}

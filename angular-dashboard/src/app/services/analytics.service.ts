import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface AnalyticsMetrics {
  totalVisits: number;
  averageLoadTime: number;
  bounceRate: number;
  visitsByLocation: LocationVisit[];
  visitsByDevice: DeviceVisit[];
  visitsByOS: OSVisit[];
  visitsByBrowser: BrowserVisit[];
  topPages: PageVisit[];
}

export interface LocationVisit {
  latitude: number;
  longitude: number;
  visitCount: number;
}

export interface DeviceVisit {
  deviceType: string;
  visitCount: number;
}

export interface OSVisit {
  operatingSystem: string;
  visitCount: number;
}

export interface BrowserVisit {
  browser: string;
  visitCount: number;
}

export interface PageVisit {
  pageUrl: string;
  visitCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getMetrics(): Observable<AnalyticsMetrics> {
    return this.http.get<AnalyticsMetrics>(`${this.apiUrl}/metrics`)
    .pipe(map((response: any) => response.data));
  }

  getHealthStatus(): Observable<any> {
    return this.http.get(`${this.apiUrl}/health`)
    .pipe(map((response: any) => response.data));
  }
}

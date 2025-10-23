import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Map, tileLayer, marker, icon, LatLng, LatLngTuple } from 'leaflet';
import { LeafletModule } from '@bluehalo/ngx-leaflet';

@Component({
  selector: 'app-map-visualization',
  standalone: true,
  imports: [CommonModule, LeafletModule],
  templateUrl: './map-visualization.component.html',
  styleUrl: './map-visualization.component.scss'
})
export class MapVisualizationComponent implements OnInit, OnDestroy {
  @Input() locationData: any[] = [];
  
  mapOptions = {
    layers: [
      tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      })
    ],
    zoom: 2,
    center: [20, 0] as LatLngTuple
  };

  layers: any[] = [];
  map: Map | undefined;

  ngOnInit() {
    this.updateMapLayers();
  }

  ngOnDestroy() {
    if (this.map) {
      this.map.remove();
    }
  }

  onMapReady(map: Map) {
    this.map = map;
    this.updateMapLayers();
  }

  updateMapLayers() {
    this.layers = [
      tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }),
      ...this.locationData.map(location => {
        const visitCount = location.visitCount;
        const markerSize = Math.max(10, Math.min(30, visitCount / 10));
        
        return marker([location.latitude, location.longitude], {
          icon: icon({
            iconSize: [markerSize, markerSize],
            iconAnchor: [markerSize / 2, markerSize / 2],
            popupAnchor: [0, -markerSize / 2],
            iconUrl: this.getMarkerIcon(visitCount),
            shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
            shadowSize: [41, 41],
            shadowAnchor: [12, 41]
          })
        }).bindPopup(`
          <div class="popup-content">
            <h6>Ubicación</h6>
            <p><strong>Lat:</strong> ${location.latitude.toFixed(4)}</p>
            <p><strong>Lng:</strong> ${location.longitude.toFixed(4)}</p>
            <p><strong>Visitas:</strong> ${visitCount}</p>
          </div>
        `);
      })
    ];
  }

  private getMarkerIcon(visitCount: number): string {
    const intensity = Math.min(1, visitCount / 100);
    const hue = 120 - (intensity * 120);
    return `data:image/svg+xml;base64,${btoa(`
      <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="10" r="8" fill="hsl(${hue}, 70%, 50%)" stroke="white" stroke-width="2"/>
      </svg>
    `)}`;
  }
}

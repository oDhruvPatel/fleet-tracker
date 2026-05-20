import { Component, Input, OnChanges, AfterViewInit, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shipment } from '../../services/shipment.service';
import * as L from 'leaflet';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  template: `<div id="map" class="map-container"></div>`,
  styles: [`.map-container { height: 400px; width: 100%; border-radius: 8px; z-index: 1; }`],
})
export class MapComponent implements AfterViewInit, OnChanges {
  @Input() shipments: Shipment[] = [];
  private map!: L.Map;
  private markersLayer = L.layerGroup();

  private statusColors: Record<string, string> = {
    'pending': '#f59e0b',
    'in-transit': '#3b82f6',
    'delivered': '#22c55e',
    'delayed': '#ef4444',
    'cancelled': '#a855f7',
  };

  ngAfterViewInit(): void {
    this.initMap();
    this.updateMarkers();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['shipments'] && this.map) {
      this.updateMarkers();
    }
  }

  private initMap(): void {
    this.map = L.map('map').setView([39.8283, -98.5795], 4);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(this.map);

    this.markersLayer.addTo(this.map);
  }

  private updateMarkers(): void {
    this.markersLayer.clearLayers();

    this.shipments.forEach((s) => {
      if (s.currentLocation?.lat && s.currentLocation?.lng) {
        const color = this.statusColors[s.status] || '#3b82f6';

        const icon = L.divIcon({
          className: 'custom-marker',
          html: `<div style="
            background: ${color};
            width: 14px; height: 14px;
            border-radius: 50%;
            border: 3px solid white;
            box-shadow: 0 2px 6px rgba(0,0,0,0.4);
          "></div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

        const marker = L.marker([s.currentLocation.lat, s.currentLocation.lng], { icon });

        marker.bindPopup(`
          <div style="font-family: Inter, sans-serif; min-width: 160px;">
            <strong>${s.trackingNumber}</strong><br/>
            <span style="text-transform: capitalize; color: ${color}; font-weight: 600;">${s.status}</span><br/>
            <small>${s.origin} → ${s.destination}</small><br/>
            <small>Carrier: ${s.carrier}</small>
          </div>
        `);

        this.markersLayer.addLayer(marker);
      }
    });
  }
}

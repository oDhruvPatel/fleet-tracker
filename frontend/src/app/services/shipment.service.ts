import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Shipment {
  _id: string;
  trackingNumber: string;
  origin: string;
  destination: string;
  status: 'pending' | 'in-transit' | 'delivered' | 'delayed' | 'cancelled';
  currentLocation: { lat: number; lng: number };
  estimatedDelivery: string;
  carrier: string;
  weight: number;
  notes: string;
  createdBy?: { _id: string; username: string };
  createdAt: string;
  updatedAt: string;
}

@Injectable({ providedIn: 'root' })
export class ShipmentService {
  private apiUrl = 'http://localhost:5000/api/shipments';

  constructor(private http: HttpClient) {}

  getShipments(status?: string, search?: string): Observable<Shipment[]> {
    let params = new HttpParams();
    if (status && status !== 'all') {
      params = params.set('status', status);
    }
    if (search) {
      params = params.set('search', search);
    }
    return this.http.get<Shipment[]>(this.apiUrl, { params });
  }

  getShipment(id: string): Observable<Shipment> {
    return this.http.get<Shipment>(`${this.apiUrl}/${id}`);
  }

  createShipment(data: Partial<Shipment>): Observable<Shipment> {
    return this.http.post<Shipment>(this.apiUrl, data);
  }

  updateShipment(id: string, data: Partial<Shipment>): Observable<Shipment> {
    return this.http.put<Shipment>(`${this.apiUrl}/${id}`, data);
  }

  deleteShipment(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}

import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ShipmentService, Shipment } from '../../services/shipment.service';

@Component({
  selector: 'app-shipment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './shipment-form.component.html',
  styleUrls: ['./shipment-form.component.css'],
})
export class ShipmentFormComponent implements OnInit {
  @Input() shipment: Shipment | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  formData = {
    trackingNumber: '',
    origin: '',
    destination: '',
    status: 'pending' as string,
    lat: 0,
    lng: 0,
    estimatedDelivery: '',
    carrier: '',
    weight: 0,
    notes: '',
  };

  isSubmitting = false;
  errorMessage = '';

  constructor(private shipmentService: ShipmentService) {}

  ngOnInit(): void {
    if (this.shipment) {
      this.formData = {
        trackingNumber: this.shipment.trackingNumber,
        origin: this.shipment.origin,
        destination: this.shipment.destination,
        status: this.shipment.status,
        lat: this.shipment.currentLocation.lat,
        lng: this.shipment.currentLocation.lng,
        estimatedDelivery: this.shipment.estimatedDelivery?.split('T')[0] || '',
        carrier: this.shipment.carrier,
        weight: this.shipment.weight,
        notes: this.shipment.notes,
      };
    }
  }

  onSubmit(): void {
    this.isSubmitting = true;
    this.errorMessage = '';

    const payload: any = {
      trackingNumber: this.formData.trackingNumber,
      origin: this.formData.origin,
      destination: this.formData.destination,
      status: this.formData.status,
      currentLocation: { lat: this.formData.lat, lng: this.formData.lng },
      estimatedDelivery: this.formData.estimatedDelivery,
      carrier: this.formData.carrier,
      weight: this.formData.weight,
      notes: this.formData.notes,
    };

    const request$ = this.shipment
      ? this.shipmentService.updateShipment(this.shipment._id, payload)
      : this.shipmentService.createShipment(payload);

    request$.subscribe({
      next: () => {
        this.isSubmitting = false;
        this.saved.emit();
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Failed to save shipment';
        this.isSubmitting = false;
      },
    });
  }

  onClose(): void {
    this.close.emit();
  }
}

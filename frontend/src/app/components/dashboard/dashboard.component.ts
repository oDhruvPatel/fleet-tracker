import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ShipmentService, Shipment } from '../../services/shipment.service';
import { ShipmentListComponent } from '../shipment-list/shipment-list.component';
import { MapComponent } from '../map/map.component';
import { ShipmentFormComponent } from '../shipment-form/shipment-form.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, ShipmentListComponent, MapComponent, ShipmentFormComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  shipments: Shipment[] = [];
  filteredShipments: Shipment[] = [];
  selectedStatus = 'all';
  isLoading = true;
  showForm = false;
  editingShipment: Shipment | null = null;

  stats = {
    total: 0,
    inTransit: 0,
    delivered: 0,
    delayed: 0,
  };

  constructor(
    public authService: AuthService,
    private shipmentService: ShipmentService
  ) {}

  ngOnInit(): void {
    this.loadShipments();
  }

  loadShipments(): void {
    this.isLoading = true;
    this.shipmentService.getShipments().subscribe({
      next: (data) => {
        this.shipments = data;
        this.filteredShipments = data;
        this.calculateStats();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load shipments', err);
        this.isLoading = false;
      },
    });
  }

  calculateStats(): void {
    this.stats.total = this.shipments.length;
    this.stats.inTransit = this.shipments.filter((s) => s.status === 'in-transit').length;
    this.stats.delivered = this.shipments.filter((s) => s.status === 'delivered').length;
    this.stats.delayed = this.shipments.filter((s) => s.status === 'delayed').length;
  }

  onFilterChange(status: string): void {
    this.selectedStatus = status;
    if (status === 'all') {
      this.filteredShipments = this.shipments;
    } else {
      this.filteredShipments = this.shipments.filter((s) => s.status === status);
    }
  }

  onAddNew(): void {
    this.editingShipment = null;
    this.showForm = true;
  }

  onEdit(shipment: Shipment): void {
    this.editingShipment = shipment;
    this.showForm = true;
  }

  onDelete(id: string): void {
    if (confirm('Are you sure you want to delete this shipment?')) {
      this.shipmentService.deleteShipment(id).subscribe({
        next: () => this.loadShipments(),
        error: (err) => console.error('Delete failed', err),
      });
    }
  }

  onFormClose(): void {
    this.showForm = false;
    this.editingShipment = null;
  }

  onFormSaved(): void {
    this.showForm = false;
    this.editingShipment = null;
    this.loadShipments();
  }

  logout(): void {
    this.authService.logout();
  }
}

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Shipment } from '../../services/shipment.service';

@Component({
  selector: 'app-shipment-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './shipment-list.component.html',
  styleUrls: ['./shipment-list.component.css'],
})
export class ShipmentListComponent {
  @Input() shipments: Shipment[] = [];
  @Input() isAdmin = false;
  @Input() isLoading = false;
  @Output() edit = new EventEmitter<Shipment>();
  @Output() delete = new EventEmitter<string>();

  onEdit(shipment: Shipment): void {
    this.edit.emit(shipment);
  }

  onDelete(id: string): void {
    this.delete.emit(id);
  }
}

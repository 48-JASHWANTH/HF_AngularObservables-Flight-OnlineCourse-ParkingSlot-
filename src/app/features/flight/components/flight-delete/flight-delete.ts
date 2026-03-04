import { Component, inject, Input } from '@angular/core';
import { FlightService } from '../../services/flight-service';

@Component({
  selector: 'app-flight-delete',
  imports: [],
  templateUrl: './flight-delete.html',
  styleUrl: './flight-delete.css',
})
export class FlightDelete {
  @Input() id!: number;
  private fservice:FlightService=inject(FlightService);
  removeFlight(id: number): void {
    this.fservice.removeFlight(id);
  }
}

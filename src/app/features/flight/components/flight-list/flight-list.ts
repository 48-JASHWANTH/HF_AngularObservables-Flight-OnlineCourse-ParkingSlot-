import { Component, inject, OnInit } from '@angular/core';
import { FlightService, Flight} from '../../services/flight-service';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FlightDelete } from "../flight-delete/flight-delete";
import { FlightAdd } from "../flight-add/flight-add";
import { Router } from '@angular/router';

@Component({
  selector: 'app-flight-list',
  imports: [CommonModule, FlightDelete],
  templateUrl: './flight-list.html',
  styleUrl: './flight-list.css',
})
export class FlightList{
  public fservice:FlightService=inject(FlightService);
  private router:Router=inject(Router);
  ngOnInit(): void {
    this.fservice.getAllFlights();
  }
  
  goToAddFlight(): void {
    this.router.navigate(['/flights/add']);
  }

  goToUpdateFlight(flight:Flight):void{
    this.router.navigate(['/flights/update'], { state: { flight: flight } });
  }
}

import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Flight, FlightService } from '../../services/flight-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-flight-edit',
  imports: [FormsModule],
  templateUrl: './flight-edit.html',
  styleUrl: './flight-edit.css',
})
export class FlightEdit implements OnInit{
  public flight:Flight={id:0,source:"",destination:"",departureDate:"",departureTime:""};
  private router = inject(Router)
  private fservice:FlightService = inject(FlightService);

  ngOnInit(): void {
    const state = window.history.state;
    if (state?.flight) {
      this.flight = state.flight;
      if (this.flight.departureDate) {
        this.flight.departureDate = this.flight.departureDate.split('T')[0];
      }
    }
  }

  updateFlight(){
    this.fservice.updateFlight(this.flight,this.flight.id);
    this.router.navigate([''])
  }
}

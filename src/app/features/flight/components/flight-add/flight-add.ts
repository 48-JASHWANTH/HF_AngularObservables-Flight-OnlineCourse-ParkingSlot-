import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FlightService,Flight, FlightReq } from '../../services/flight-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-flight-add',
  imports: [FormsModule],
  templateUrl: './flight-add.html',
  styleUrl: './flight-add.css',
})
export class FlightAdd {
public flight:FlightReq={source:"",destination:"",departureDate:"",departureTime:""};
private router = inject(Router)
private fservice:FlightService = inject(FlightService);

addFlight(){
  this.fservice.addFlight(this.flight);
  this.router.navigate(['/'])
}
}

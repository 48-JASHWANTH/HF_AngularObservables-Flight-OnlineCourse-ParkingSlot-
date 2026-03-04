import { Time } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable,inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Flight{
    id:number;
    source:string;
    destination:string
    departureDate:string;
    departureTime:string;
}

export interface FlightReq{
    source:string;
    destination:string
    departureDate:string;
    departureTime:string;
}

@Injectable({
  providedIn: 'root',
})
export class FlightService {
  private url:string='http://localhost:8080/flights';
  private httpClient: HttpClient=inject(HttpClient); 
  private flightsSubject: BehaviorSubject<Flight[]> = new BehaviorSubject<Flight[]>([]);
  public flights$ = this.flightsSubject.asObservable();

  getAllFlights():void{
     this.httpClient.get<Flight[]>(this.url).subscribe({
      next:(flights)=>{
        console.log("Flights fetched successfully:", flights);
        this.flightsSubject.next(flights);
      },
      error:(error)=>{
        console.error("Error fetching flights:", error);
      },
      complete:()=>{
        console.log("Flight fetching completed.");
      }
    })
  }

  removeFlight(id: number): void {
    this.httpClient.delete(`${this.url}/${id}`).subscribe({
      next: () => {
        console.log(`Flight with id ${id} removed successfully.`);
        this.getAllFlights(); 
      },
      error: (error) => {
        console.error("Error removing flight:", error);
      },
      complete: () => {
        console.log(`Flight removal process completed for id ${id}.`);
      }
    });
  }

  addFlight(flight:FlightReq):void{
    this.httpClient.post<Flight>(this.url,flight).subscribe({
      next:(f)=>{
        console.log("New Flight added successfully",f);
        this.getAllFlights();
      },
      error:(error)=>{
        console.log("Error adding flight",error);
      },
      complete:()=>{
        console.log("Flight adding process completed!!!")
      }
    })
  }

  updateFlight(flight:Flight,id:number):void{
    this.httpClient.put<Flight>(`${this.url}/${id}`,flight).subscribe({
      next:(f)=>{
        console.log("Flight updated successfully",f);
        this.getAllFlights();
      },
      error:(e)=>{
        console.log("Error updating flight",e)
      },
      complete:()=>{
        console.log("Flight updating process completed!!!")
      }
    })
  }
}

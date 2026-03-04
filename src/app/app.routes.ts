import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        "path":"flights",
        "loadComponent":() => import('./features/flight/components/flight-list/flight-list').then((m)=>m.FlightList) 
    },
    {
        "path":"flights/add",
        "loadComponent":() => import('./features/flight/components/flight-add/flight-add').then((m)=>m.FlightAdd) 
    },
    {
        "path":"flights/update",
        "loadComponent":() => import('./features/flight/components/flight-edit/flight-edit').then((m)=>m.FlightEdit)
    },
    {
        "path":"",
        "loadComponent":()=>import('./features/flight/components/flight-list/flight-list').then((m)=>m.FlightList) 
    }
];

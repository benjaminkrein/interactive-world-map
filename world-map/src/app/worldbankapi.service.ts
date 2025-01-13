import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class WorldbankapiService {
    
  constructor(private http: HttpClient) {}

  getCountry(id: string) {
    return this.http.get<any[]>(`https://api.worldbank.org/v2/country/${id}?format=json`)
  }
}
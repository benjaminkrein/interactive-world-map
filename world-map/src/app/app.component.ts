import { Component } from '@angular/core';
import { WorldmapComponent } from "./worldmap/worldmap.component";
import { CountrydataComponent } from "./countrydata/countrydata.component";
import { WorldbankapiService } from './worldbankapi.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [WorldmapComponent, CountrydataComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent{
  
  countryData: any;

  constructor(private worldbankapiService: WorldbankapiService) {}

  mapClick($event: any){
    let data = $event[1][0]
    this.countryData = {
      name:data['name'],
      capitalCity:data['capitalCity'],
      region:data['region']['value'],
      income:data['incomeLevel']['value'],
      latitude:data['latitude'],
      longitude:data['longitude']
    }
  }
}
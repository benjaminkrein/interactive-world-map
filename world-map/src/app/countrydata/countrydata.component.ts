import { Component, Input } from '@angular/core';
import { WorldbankapiService } from '../worldbankapi.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-countrydata',
  imports: [CommonModule],
  templateUrl: './countrydata.component.html',
  styleUrl: './countrydata.component.css'
})

export class CountrydataComponent{
  @Input() countryData: any;

  constructor(private worldbankapiService: WorldbankapiService){}

}
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { WorldbankapiService } from '../worldbankapi.service';

@Component({
  selector: 'app-worldmap',
  imports: [],
  templateUrl: './worldmap.component.html',
  styleUrl: './worldmap.component.css'
})
export class WorldmapComponent {
  title = 'Interactive World Map';
  
  @Output() resultEmitter = new EventEmitter<any>();
  
  constructor(private worldbankapiService: WorldbankapiService) {}

  getDetails(event: MouseEvent) {
    const details = (event.target as SVGElement).id;
    this.worldbankapiService.getCountry(details).subscribe((data)=>{
      this.resultEmitter.emit(data)
    })
  }
}

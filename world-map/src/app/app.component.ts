import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WorldmapComponent } from "./worldmap/worldmap.component";
import { CountrydataComponent } from "./countrydata/countrydata.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WorldmapComponent, CountrydataComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Interactive World Map';


}
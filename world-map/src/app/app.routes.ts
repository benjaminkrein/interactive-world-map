import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { WorldmapComponent } from './worldmap/worldmap.component';

export const routes: Routes = [
    { path: '', redirectTo: '/worldmap', pathMatch: 'full' },
    { path: '**', redirectTo: '/worldmap' },
];

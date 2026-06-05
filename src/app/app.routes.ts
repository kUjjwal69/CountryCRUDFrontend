import { Routes } from '@angular/router';
import { CountryComponent } from './components/country/country.component';
import { StateComponent } from './components/state/state.component';
import { CityComponent } from './components/city/city.component';

export const routes: Routes = [
  { path: '', redirectTo: 'countries', pathMatch: 'full' },
  { path: 'countries', component: CountryComponent },
  { path: 'states', component: StateComponent },
  { path: 'cities', component: CityComponent }
];

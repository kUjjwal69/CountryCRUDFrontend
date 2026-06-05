import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CityService } from '../../services/city.service';
import { StateService } from '../../services/state.service';
import { City, State } from '../../models/models';

@Component({
  selector: 'app-city',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './city.component.html'
})
export class CityComponent implements OnInit {
  cities: City[] = [];
  states: State[] = [];
  formData: City = { cityId: 0, cityName: '', stateId: 0 };
  isEditing = false;
  message = '';
  isError = false;

  constructor(private cityService: CityService, private stateService: StateService) {}

  ngOnInit(): void {
    this.loadCities();
    this.stateService.getAll().subscribe(data => this.states = data);
  }

  loadCities() {
    this.cityService.getAll().subscribe({
      next: data => this.cities = data,
      error: () => this.showMessage('Failed to load cities', true)
    });
  }

  saveCity() {
    if (!this.formData.cityName || !this.formData.stateId) {
      this.showMessage('All fields are required', true);
      return;
    }
    if (this.isEditing) {
      this.cityService.update(this.formData.cityId, this.formData).subscribe({
        next: () => { this.showMessage('City updated'); this.loadCities(); this.resetForm(); },
        error: () => this.showMessage('Update failed', true)
      });
    } else {
      this.cityService.add(this.formData).subscribe({
        next: () => { this.showMessage('City added'); this.loadCities(); this.resetForm(); },
        error: () => this.showMessage('Add failed', true)
      });
    }
  }

  editCity(c: City) {
    this.formData = { ...c };
    this.isEditing = true;
  }

  deleteCity(id: number) {
    if (!confirm('Delete this city?')) return;
    this.cityService.delete(id).subscribe({
      next: () => { this.showMessage('City deleted'); this.loadCities(); },
      error: () => this.showMessage('Delete failed', true)
    });
  }

  getStateName(stateId: number): string {
    return this.states.find(s => s.stateId === stateId)?.stateName ?? '-';
  }

  resetForm() {
    this.formData = { cityId: 0, cityName: '', stateId: 0 };
    this.isEditing = false;
  }

  showMessage(msg: string, isError = false) {
    this.message = msg;
    this.isError = isError;
    setTimeout(() => this.message = '', 3000);
  }
}

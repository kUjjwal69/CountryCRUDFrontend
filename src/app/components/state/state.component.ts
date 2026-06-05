import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StateService } from '../../services/state.service';
import { CountryService } from '../../services/country.service';
import { State, Country } from '../../models/models';

@Component({
  selector: 'app-state',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './state.component.html'
})
export class StateComponent implements OnInit {
  states: State[] = [];
  countries: Country[] = [];
  formData: State = { stateId: 0, stateName: '', countryId: 0 };
  isEditing = false;
  message = '';
  isError = false;

  constructor(private stateService: StateService, private countryService: CountryService) {}

  ngOnInit(): void {
    this.loadStates();
    this.countryService.getAll().subscribe(data => this.countries = data);
  }

  loadStates() {
    this.stateService.getAll().subscribe({
      next: data => this.states = data,
      error: () => this.showMessage('Failed to load states', true)
    });
  }

  saveState() {
    if (!this.formData.stateName || !this.formData.countryId) {
      this.showMessage('All fields are required', true);
      return;
    }
    if (this.isEditing) {
      this.stateService.update(this.formData.stateId, this.formData).subscribe({
        next: () => { this.showMessage('State updated'); this.loadStates(); this.resetForm(); },
        error: () => this.showMessage('Update failed', true)
      });
    } else {
      this.stateService.add(this.formData).subscribe({
        next: () => { this.showMessage('State added'); this.loadStates(); this.resetForm(); },
        error: () => this.showMessage('Add failed', true)
      });
    }
  }

  editState(s: State) {
    this.formData = { ...s };
    this.isEditing = true;
  }

  deleteState(id: number) {
    if (!confirm('Delete this state?')) return;
    this.stateService.delete(id).subscribe({
      next: () => { this.showMessage('State deleted'); this.loadStates(); },
      error: () => this.showMessage('Delete failed', true)
    });
  }

  getCountryName(countryId: number): string {
    return this.countries.find(c => c.countryId === countryId)?.countryName ?? '-';
  }

  resetForm() {
    this.formData = { stateId: 0, stateName: '', countryId: 0 };
    this.isEditing = false;
  }

  showMessage(msg: string, isError = false) {
    this.message = msg;
    this.isError = isError;
    setTimeout(() => this.message = '', 3000);
  }
}

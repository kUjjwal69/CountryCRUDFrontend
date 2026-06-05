import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../services/country.service';
import { Country } from '../../models/models';

@Component({
  selector: 'app-country',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './country.component.html'
})
export class CountryComponent implements OnInit {
  countries: Country[] = [];
  formData: Country = { countryId: 0, countryName: '', countryCode: '' };
  isEditing = false;
  message = '';
  isError = false;

  constructor(private countryService: CountryService) {}

  ngOnInit(): void {
    this.loadCountries();
  }

  loadCountries() {
    this.countryService.getAll().subscribe({
      next: data => this.countries = data,
      error: () => this.showMessage('Failed to load countries', true)
    });
  }

  saveCountry() {
    if (!this.formData.countryName || !this.formData.countryCode) {
      this.showMessage('All fields are required', true);
      return;
    }
    if (this.isEditing) {
      this.countryService.update(this.formData.countryId, this.formData).subscribe({
        next: () => { this.showMessage('Country updated'); this.loadCountries(); this.resetForm(); },
        error: () => this.showMessage('Update failed', true)
      });
    } else {
      this.countryService.add(this.formData).subscribe({
        next: () => { this.showMessage('Country added'); this.loadCountries(); this.resetForm(); },
        error: () => this.showMessage('Add failed', true)
      });
    }
  }

  editCountry(c: Country) {
    this.formData = { ...c };
    this.isEditing = true;
  }

  deleteCountry(id: number) {
    if (!confirm('Delete this country?')) return;
    this.countryService.delete(id).subscribe({
      next: () => { this.showMessage('Country deleted'); this.loadCountries(); },
      error: () => this.showMessage('Delete failed', true)
    });
  }

  resetForm() {
    this.formData = { countryId: 0, countryName: '', countryCode: '' };
    this.isEditing = false;
  }

  showMessage(msg: string, isError = false) {
    this.message = msg;
    this.isError = isError;
    setTimeout(() => this.message = '', 3000);
  }
}

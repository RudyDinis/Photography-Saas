import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { BusinessSettings } from '../../../../data/dashboard.models';

@Component({
  imports: [FormsModule],
  selector: 'app-settings',
  styleUrl: './settings.scss',
  templateUrl: './settings.html',
})
export class Settings {
  readonly data = inject(DashboardDataService);
  settings: BusinessSettings = { ...this.data.businessSettings() };
  saved = false;

  save() {
    this.data.updateBusinessSettings({ ...this.settings });
    this.saved = true;
  }
}

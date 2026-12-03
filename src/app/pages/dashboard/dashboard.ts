import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { DashboardDataService } from '../../data/dashboard-data.service';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly data = inject(DashboardDataService);
  readonly storageCapacity = computed(() => {
    const storage = this.data.storage();
    return storage.includedGb + storage.extraPackages * storage.packageSizeGb;
  });
}

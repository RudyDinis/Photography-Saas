import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-storage',
  styleUrl: './storage.scss',
  templateUrl: './storage.html',
})
export class Storage {
  readonly data = inject(DashboardDataService);
  readonly selectedPackages = signal(1);
  readonly added = signal(false);
  readonly currentCapacity = computed(() => {
    const storage = this.data.storage();
    return storage.includedGb + storage.extraPackages * storage.packageSizeGb;
  });
  readonly selectedStorageGb = computed(
    () => this.selectedPackages() * this.data.storage().packageSizeGb,
  );
  readonly proposedCapacity = computed(() => this.currentCapacity() + this.selectedStorageGb());
  readonly availableGb = computed(() =>
    Math.max(0, this.currentCapacity() - this.data.storage().usedGb),
  );
  readonly usagePercent = computed(() =>
    Math.min(100, (this.data.storage().usedGb / this.currentCapacity()) * 100),
  );

  changePackageCount(change: number) {
    this.selectedPackages.update((count) => Math.max(1, count + change));
    this.added.set(false);
  }

  addStorage() {
    this.data.addStoragePackages(this.selectedPackages());
    this.added.set(true);
  }
}

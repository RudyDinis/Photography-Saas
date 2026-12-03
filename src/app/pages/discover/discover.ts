import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Header } from '../../components/header/header';
import { DashboardDataService } from '../../data/dashboard-data.service';
import { DiscoverDataService } from '../../data/discover-data.service';

@Component({
  imports: [FormsModule, Header],
  selector: 'app-discover',
  styleUrl: './discover.scss',
  templateUrl: './discover.html',
})
export class Discover {
  readonly data = inject(DiscoverDataService);
  readonly dashboard = inject(DashboardDataService);
  readonly categories = ['Tous', 'Mariage', 'Portrait', 'Famille', 'Immobilier', 'Corporate'];
  selectedCategory = 'Tous';
  search = '';

  get filteredPhotographers() {
    const query = this.search.trim().toLocaleLowerCase('fr');
    const hasPublishedGallery = this.dashboard
      .galleries()
      .some((gallery) => gallery.showInShowcase);
    const profile = this.dashboard.showcaseProfile();
    return this.data
      .photographers()
      .map((photographer) =>
        photographer.id === 'lea-martin'
          ? {
              ...photographer,
              name: profile.displayName,
              category: profile.speciality,
              city: profile.city,
            }
          : photographer,
      )
      .filter((photographer) => {
        if (photographer.id === 'lea-martin' && !hasPublishedGallery) return false;
        const categories = photographer.category
          .split(',')
          .map((category) => category.trim().toLocaleLowerCase('fr'));
        const matchesCategory =
          this.selectedCategory === 'Tous' ||
          categories.includes(this.selectedCategory.toLocaleLowerCase('fr'));
        const matchesQuery =
          !query ||
          `${photographer.name} ${photographer.category} ${photographer.city}`
            .toLocaleLowerCase('fr')
            .includes(query);
        return matchesCategory && matchesQuery;
      });
  }
}

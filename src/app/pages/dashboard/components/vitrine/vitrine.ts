import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { Gallery, ShowcaseProfile } from '../../../../data/dashboard.models';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-vitrine',
  styleUrl: './vitrine.scss',
  templateUrl: './vitrine.html',
})
export class Vitrine {
  readonly data = inject(DashboardDataService);
  profile: ShowcaseProfile = { ...this.data.showcaseProfile() };
  saved = false;

  save() {
    this.data.updateShowcaseProfile({ ...this.profile });
    this.saved = true;
  }

  setGalleryVisibility(gallery: Gallery, visible: boolean) {
    this.data.updateGallery({ ...gallery, showInShowcase: visible });
  }
}

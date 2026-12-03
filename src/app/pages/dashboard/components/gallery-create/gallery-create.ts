import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';

@Component({
  imports: [FormsModule],
  selector: 'app-gallery-create',
  styleUrl: './gallery-create.scss',
  templateUrl: './gallery-create.html',
})
export class GalleryCreate {
  private readonly data = inject(DashboardDataService);
  private readonly router = inject(Router);
  galleryName = '';
  expirationMonths = 12;

  createGallery() {
    const gallery = this.data.addGallery({
      name: this.galleryName,
      photoCount: 0,
      status: 'Brouillon',
      color: '#c9a98e',
      expirationMonths: Number(this.expirationMonths),
      favoriteLimit: 30,
      downloadAllowed: true,
    });
    void this.router.navigate(['/dashboard/galleries', gallery.id]);
  }
}

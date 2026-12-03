import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { Gallery } from '../../../../data/dashboard.models';

@Component({
  imports: [FormsModule],
  selector: 'app-gallery-editor',
  styleUrl: './gallery-editor.scss',
  templateUrl: './gallery-editor.html',
})
export class GalleryEditor {
  private readonly route = inject(ActivatedRoute);
  readonly data = inject(DashboardDataService);
  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  readonly gallery = computed(() =>
    this.data.galleries().find((item) => item.id === this.routeParams().get('id')),
  );
  readonly draft = signal<Gallery | null>(null);
  saved = false;

  constructor() {
    effect(() => {
      const gallery = this.gallery();
      this.draft.set(gallery ? { ...gallery } : null);
    });
  }

  updatePassword(password: string) {
    this.draft.update((gallery) => (gallery ? { ...gallery, password } : gallery));
  }

  updateExpiration(months: string) {
    this.draft.update((gallery) =>
      gallery ? { ...gallery, expirationMonths: Number(months) } : gallery,
    );
  }

  updateFavoriteLimit(limit: number) {
    this.draft.update((gallery) => (gallery ? { ...gallery, favoriteLimit: limit } : gallery));
  }

  updateDownloadAllowed(allowed: boolean) {
    this.draft.update((gallery) => (gallery ? { ...gallery, downloadAllowed: allowed } : gallery));
  }

  save() {
    const gallery = this.draft();
    if (!gallery) return;
    this.data.updateGallery(gallery);
    this.saved = true;
  }
}

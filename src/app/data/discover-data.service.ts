import { Injectable, signal } from '@angular/core';
import discoverSeed from './discover-data.json';
import { DiscoverPhotographer } from './discover.models';

@Injectable({ providedIn: 'root' })
export class DiscoverDataService {
  readonly photographers = signal<DiscoverPhotographer[]>(discoverSeed.photographers);
}

import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';

@Component({
  imports: [RouterLink],
  selector: 'app-galleries',
  styleUrl: './galleries.scss',
  templateUrl: './galleries.html',
})
export class Galleries {
  readonly data = inject(DashboardDataService);
}

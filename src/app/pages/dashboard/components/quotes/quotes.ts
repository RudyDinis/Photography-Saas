import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';

@Component({
  imports: [RouterLink],
  selector: 'app-quotes',
  styleUrl: './quotes.scss',
  templateUrl: './quotes.html',
})
export class Quotes {
  readonly data = inject(DashboardDataService);

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

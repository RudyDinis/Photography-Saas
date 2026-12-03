import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(readonly data: DashboardDataService) {}

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

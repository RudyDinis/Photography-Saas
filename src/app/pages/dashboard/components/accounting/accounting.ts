import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';
import { downloadCsv } from '../../../../utils/csv';

@Component({
  imports: [FormsModule],
  selector: 'app-accounting',
  styleUrl: './accounting.scss',
  templateUrl: './accounting.html',
})
export class Accounting {
  readonly data = inject(DashboardDataService);
  exportMonth = '2026-11';

  download() {
    const rows = [
      ['Numéro', 'Client', 'Montant', 'Échéance', 'Statut'],
      ...this.data
        .invoices()
        .map((invoice) => [
          invoice.number,
          invoice.client,
          formatEuro(invoice.amount),
          invoice.due,
          invoice.status,
        ]),
    ];
    downloadCsv(rows, `export-comptable-${this.exportMonth}.csv`);
  }

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

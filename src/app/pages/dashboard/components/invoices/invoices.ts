import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';

@Component({
  imports: [FormsModule],
  selector: 'app-invoices',
  styleUrl: './invoices.scss',
  templateUrl: './invoices.html',
})
export class Invoices {
  readonly data = inject(DashboardDataService);
  showAddForm = false;
  newInvoice = { client: '', amount: 0, due: '' };

  addInvoice(form: NgForm) {
    if (!this.showAddForm || form.invalid) return;
    const number = `F-${String(16 + this.data.invoices().length).padStart(3, '0')}`;
    this.data.addInvoice({ ...this.newInvoice, number, status: 'Envoyée' });
    this.newInvoice = { client: '', amount: 0, due: '' };
    this.showAddForm = false;
  }

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

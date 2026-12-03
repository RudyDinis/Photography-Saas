import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';

@Component({
  imports: [FormsModule],
  selector: 'app-quote-editor',
  styleUrl: './quote-editor.scss',
  templateUrl: './quote-editor.html',
})
export class QuoteEditor {
  readonly data = inject(DashboardDataService);
  quoteSent = false;
  client = 'Camille Dupont';

  get quoteTotal() {
    return this.data.quoteLines().reduce((total, line) => total + line.quantity * line.price, 0);
  }

  addQuoteLine() {
    this.data.addQuoteLine({ name: '', quantity: 1, price: 0 });
  }

  removeQuoteLine(index: number) {
    this.data.removeQuoteLine(index);
  }

  sendQuote() {
    if (this.quoteSent) return;
    const number = `D-${String(17 + this.data.quotes().length - 5).padStart(3, '0')}`;
    this.data.addQuote({
      number,
      client: this.client,
      amount: this.quoteTotal,
      date: new Intl.DateTimeFormat('fr-FR', { day: '2-digit', month: 'short' }).format(new Date()),
      status: 'Envoyé',
    });
    this.quoteSent = true;
  }

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

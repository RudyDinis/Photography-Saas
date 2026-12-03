import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';
import { downloadCsv } from '../../../../utils/csv';

@Component({
  imports: [FormsModule],
  selector: 'app-clients',
  styleUrl: './clients.scss',
  templateUrl: './clients.html',
})
export class Clients {
  readonly data = inject(DashboardDataService);
  clientSearch = '';
  showAddForm = false;
  newClient = { name: '', email: '' };

  get filteredClients() {
    const query = this.clientSearch.trim().toLocaleLowerCase('fr');
    return this.data
      .clients()
      .filter((client) => `${client.name} ${client.email}`.toLocaleLowerCase('fr').includes(query));
  }

  addClient(form: NgForm) {
    if (!this.showAddForm || form.invalid) return;
    this.data.addClient(this.newClient);
    this.newClient = { name: '', email: '' };
    this.showAddForm = false;
  }

  exportClients() {
    const rows = [
      ['Client', 'Email', 'Projets', 'Facturé'],
      ...this.data
        .clients()
        .map((client) => [
          client.name,
          client.email,
          String(client.projects),
          formatEuro(client.billed),
        ]),
    ];
    downloadCsv(rows, 'clients.csv');
  }

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

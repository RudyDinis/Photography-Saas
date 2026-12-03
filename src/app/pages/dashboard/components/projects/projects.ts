import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { formatEuro } from '../../../../utils/currency';

@Component({
  imports: [FormsModule],
  selector: 'app-projects',
  styleUrl: './projects.scss',
  templateUrl: './projects.html',
})
export class Projects {
  readonly data = inject(DashboardDataService);
  showAddForm = false;
  newProject = { name: '', client: '', date: '', amount: 0 };

  addProject(form: NgForm) {
    if (!this.showAddForm || form.invalid) return;
    this.data.addProject({ ...this.newProject, status: 'Demande' });
    this.newProject = { name: '', client: '', date: '', amount: 0 };
    this.showAddForm = false;
  }

  formatEuro(amount: number) {
    return formatEuro(amount);
  }
}

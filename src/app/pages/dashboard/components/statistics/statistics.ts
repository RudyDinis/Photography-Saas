import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DashboardDataService } from '../../../../data/dashboard-data.service';
import { AnalyticsPeriod } from '../../../../data/dashboard.models';
import { downloadCsv } from '../../../../utils/csv';

type AnalyticsRange = '7' | '30' | '90';

@Component({
  imports: [FormsModule],
  selector: 'app-statistics',
  styleUrl: './statistics.scss',
  templateUrl: './statistics.html',
})
export class Statistics {
  readonly data = inject(DashboardDataService);
  readonly range = signal<AnalyticsRange>('30');
  readonly period = computed(() => this.data.analytics().periods[this.range()]);
  readonly chartPoints = computed(() => this.buildChartPoints(this.period().visitsByDay));
  readonly chartArea = computed(() => `0,170 ${this.chartPoints()} 520,170`);

  private buildChartPoints(values: number[]) {
    const max = Math.max(...values);
    return values
      .map((value, index) => {
        const x = (index / (values.length - 1)) * 520;
        const y = 160 - (value / max) * 145;
        return `${x},${y}`;
      })
      .join(' ');
  }

  export() {
    const period: AnalyticsPeriod = this.period();
    downloadCsv(
      [
        ['Indicateur', 'Valeur'],
        ['Visites de galeries', String(period.galleryVisits)],
        ['Téléchargements', String(period.downloads)],
        ['Favoris choisis', String(period.favorites)],
        ['Visites de ma vitrine', String(period.storefrontVisits)],
      ],
      `statistiques-${this.range()}-jours.csv`,
    );
  }
}

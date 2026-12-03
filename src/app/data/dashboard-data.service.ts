import { Injectable, signal } from '@angular/core';
import dashboardSeed from './dashboard-data.json';
import {
  BusinessSettings,
  Client,
  DashboardAnalytics,
  DashboardStats,
  DashboardTask,
  Gallery,
  Invoice,
  Project,
  Quote,
  QuoteLine,
  ShowcaseProfile,
  StorageData,
} from './dashboard.models';

@Injectable({ providedIn: 'root' })
export class DashboardDataService {
  readonly stats = signal<DashboardStats>(dashboardSeed.stats);
  readonly analytics = signal<DashboardAnalytics>(dashboardSeed.analytics);
  readonly tasks = signal<DashboardTask[]>(dashboardSeed.tasks);
  readonly clients = signal<Client[]>(dashboardSeed.clients);
  readonly projects = signal<Project[]>(dashboardSeed.projects);
  readonly galleries = signal<Gallery[]>(dashboardSeed.galleries);
  readonly quotes = signal<Quote[]>(dashboardSeed.quotes);
  readonly quoteLines = signal<QuoteLine[]>(dashboardSeed.quoteLines);
  readonly invoices = signal<Invoice[]>(dashboardSeed.invoices);
  readonly businessSettings = signal<BusinessSettings>(dashboardSeed.businessSettings);
  readonly showcaseProfile = signal<ShowcaseProfile>(dashboardSeed.showcaseProfile);
  readonly storage = signal<StorageData>(dashboardSeed.storage);

  addClient(client: Pick<Client, 'name' | 'email'>): Client {
    const newClient: Client = {
      id: crypto.randomUUID(),
      projects: 0,
      billed: 0,
      ...client,
    };
    this.clients.update((clients) => [...clients, newClient]);
    return newClient;
  }

  addProject(project: Omit<Project, 'id'>): Project {
    const newProject = { id: crypto.randomUUID(), ...project };
    this.projects.update((projects) => [...projects, newProject]);
    return newProject;
  }

  addGallery(gallery: Omit<Gallery, 'id'>): Gallery {
    const newGallery = { id: crypto.randomUUID(), ...gallery };
    this.galleries.update((galleries) => [...galleries, newGallery]);
    return newGallery;
  }

  updateGallery(gallery: Gallery) {
    this.galleries.update((galleries) =>
      galleries.map((current) => (current.id === gallery.id ? gallery : current)),
    );
  }

  addQuote(quote: Omit<Quote, 'id'>): Quote {
    const newQuote = { id: crypto.randomUUID(), ...quote };
    this.quotes.update((quotes) => [...quotes, newQuote]);
    return newQuote;
  }

  addInvoice(invoice: Omit<Invoice, 'id'>): Invoice {
    const newInvoice = { id: crypto.randomUUID(), ...invoice };
    this.invoices.update((invoices) => [...invoices, newInvoice]);
    return newInvoice;
  }

  addQuoteLine(line: QuoteLine) {
    this.quoteLines.update((lines) => [...lines, line]);
  }

  removeQuoteLine(index: number) {
    this.quoteLines.update((lines) => lines.filter((_, lineIndex) => lineIndex !== index));
  }

  updateBusinessSettings(settings: BusinessSettings) {
    this.businessSettings.set(settings);
  }

  updateShowcaseProfile(profile: ShowcaseProfile) {
    this.showcaseProfile.set(profile);
  }

  addStoragePackages(quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1) {
      throw new RangeError('La quantité de stockage doit être un entier positif.');
    }

    this.storage.update((storage) => ({
      ...storage,
      extraPackages: storage.extraPackages + quantity,
    }));
  }
}

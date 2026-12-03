export interface DashboardStats {
  monthlyRevenue: number;
  revenueChangePercent: number;
  toCollect: number;
  pendingQuotes: number;
  activeGalleries: number;
  galleriesExpiring: number;
  paidThisMonth: number;
  invoicesOverdue: number;
}

export interface AnalyticsPeriod {
  galleryVisits: number;
  galleryVisitsChange: number;
  downloads: number;
  downloadsChange: number;
  favorites: number;
  favoriteGalleryCount: number;
  storefrontVisits: number;
  storefrontVisitsChange: number;
  visitsByDay: number[];
}

export interface DashboardAnalytics {
  periods: Record<'7' | '30' | '90', AnalyticsPeriod>;
  topGalleries: Array<{ name: string; views: number }>;
}

export interface DashboardTask {
  label: string;
  action?: string;
  url?: string;
  status?: string;
  statusType?: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  projects: number;
  billed: number;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  status: string;
  date: string;
  amount: number;
}

export interface Gallery {
  id: string;
  name: string;
  photoCount: number;
  views?: number;
  expiresInDays?: number;
  status: string;
  color: string;
  password?: string;
  expirationMonths?: number;
  favoriteLimit?: number;
  downloadAllowed?: boolean;
  category?: string;
  favorites?: number;
  showInShowcase?: boolean;
}

export interface Quote {
  id: string;
  number: string;
  client: string;
  amount: number;
  date: string;
  status: string;
}

export interface QuoteLine {
  name: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  id: string;
  number: string;
  client: string;
  amount: number;
  due: string;
  status: string;
}

export interface BusinessSettings {
  businessName: string;
  siret: string;
  address: string;
  vat: string;
  iban: string;
  lateFees: string;
}

export interface ShowcaseProfile {
  displayName: string;
  speciality: string;
  city: string;
  bio: string;
  acceptsQuoteRequests: boolean;
}

export interface StorageData {
  usedGb: number;
  includedGb: number;
  extraPackages: number;
  packageSizeGb: number;
  packageMonthlyPrice: number;
  largestGalleries: Array<{ name: string; sizeGb: number }>;
}

export interface DashboardData {
  stats: DashboardStats;
  analytics: DashboardAnalytics;
  tasks: DashboardTask[];
  clients: Client[];
  projects: Project[];
  galleries: Gallery[];
  quotes: Quote[];
  quoteLines: QuoteLine[];
  invoices: Invoice[];
  businessSettings: BusinessSettings;
  showcaseProfile: ShowcaseProfile;
  storage: StorageData;
}

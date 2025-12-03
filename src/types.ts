export enum OrderStatus {
  PENDING = 'Pendiente',
  IN_PROGRESS = 'En Reparación',
  COMPLETED = 'Completado',
  DELIVERED = 'Entregado',
  CANCELLED = 'Cancelado'
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
}

export interface Device {
  brand: string;
  model: string;
  imei: string;
  color: string;
  password?: string;
  pattern?: string;
  condition: string;
}

export interface Checklist {
  turnsOn: boolean;
  brokenScreen: boolean;
  touchWorks: boolean;
  buttonsWork: boolean;
  camerasWork: boolean;
  audioWorks: boolean;
  chargingWorks: boolean;
  signalWorks: boolean;
  hasLiquidDamage: boolean;
}

export interface Order {
  id: string;
  date: string;
  customer: Customer;
  device: Device;
  checklist: Checklist;
  accessories: string[];
  problemDescription: string;
  diagnosis?: string; 
  estimatedCost: number;
  finalCost?: number;
  status: OrderStatus;
  technicianNotes?: string;
  aiAnalysis?: string; 
}

export interface CompanySettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  taxId: string;
  currencySymbol: string;
  logoCircular: string; 
  logoRectangular: string; 
  securityPin: string;
}

export interface DashboardStats {
  weeklyRevenue: Array<{ name: string; value: number }>;
  monthlyRevenue: Array<{ name: string; value: number }>;
  pendingOrders: number;
  completedOrders: number;
}
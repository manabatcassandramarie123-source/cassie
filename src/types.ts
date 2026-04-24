// Types for the POS System

export interface StockItem {
  id: string;
  name: string;
  price: number;
  onStock: number;
  received: number;
  released: number;
}

export interface OrderItem {
  id: string;
  itemId: string;
  itemName: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface Transaction {
  id: string;
  date: string;
  items: OrderItem[];
  customer: string;
  paymentTerm: 'Cash' | 'Credit';
  grandTotal: number;
  totalWeight: number;
}

export interface LogEntry {
  id: string;
  dateTime: string;
  itemName: string;
  type: 'RECEIVE' | 'SALE';
  quantity: number;
  price: number;
}

export interface Customer {
  id: string;
  name: string;
}
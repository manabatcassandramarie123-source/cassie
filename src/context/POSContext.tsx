import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { type StockItem, type OrderItem, type Transaction, type LogEntry, type Customer } from '../types';

// Initial stock data
const initialStock: StockItem[] = [
  { id: '1', name: 'Siomai', price: 25, onStock: 10.0, received: 0, released: 0 },
  { id: '2', name: 'Siopao', price: 20, onStock: 9.0, received: 0, released: 0 },
  { id: '3', name: 'Fries', price: 30, onStock: 6.7, received: 0, released: 0 },
  { id: '4', name: 'Burger', price: 45, onStock: 2.0, received: 0, released: 0 },
];

// Initial customers
const initialCustomers: Customer[] = [
  { id: '1', name: 'Walk-in Customer' },
  { id: '2', name: 'John Doe' },
  { id: '3', name: 'Jane Smith' },
  { id: '4', name: 'Mike Johnson' },
];

interface POSContextType {
  stock: StockItem[];
  orderItems: OrderItem[];
  transactions: Transaction[];
  logs: LogEntry[];
  customers: Customer[];
  selectedCustomer: string;
  paymentTerm: 'Cash' | 'Credit';
  addOrderItem: (itemId: string, quantity: number) => void;
  removeOrderItem: (itemId: string) => void;
  clearOrder: () => void;
  setSelectedCustomer: (customerId: string) => void;
  setPaymentTerm: (term: 'Cash' | 'Credit') => void;
  checkout: () => void;
  addStockReceive: (itemId: string, quantity: number) => void;
}

const POSContext = createContext<POSContextType | undefined>(undefined);

export const POSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [stock, setStock] = useState<StockItem[]>(initialStock);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<string>('1');
  const [paymentTerm, setPaymentTerm] = useState<'Cash' | 'Credit'>('Cash');

  const addOrderItem = (itemId: string, quantity: number) => {
    const item = stock.find(s => s.id === itemId);
    if (!item) return;

    const existingIndex = orderItems.findIndex(oi => oi.itemId === itemId);
    
    if (existingIndex >= 0) {
      const updated = [...orderItems];
      updated[existingIndex].quantity += quantity;
      updated[existingIndex].subtotal = updated[existingIndex].quantity * updated[existingIndex].price;
      setOrderItems(updated);
    } else {
      const newItem: OrderItem = {
        id: Date.now().toString(),
        itemId: item.id,
        itemName: item.name,
        price: item.price,
        quantity,
        subtotal: item.price * quantity,
      };
      setOrderItems([...orderItems, newItem]);
    }
  };

  const removeOrderItem = (itemId: string) => {
    setOrderItems(orderItems.filter(oi => oi.itemId !== itemId));
  };

  const clearOrder = () => {
    setOrderItems([]);
    setSelectedCustomer('1');
    setPaymentTerm('Cash');
  };

  const checkout = () => {
    if (orderItems.length === 0) return;

    const grandTotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
    const totalWeight = orderItems.reduce((sum, item) => sum + item.quantity, 0);

    const transaction: Transaction = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: [...orderItems],
      customer: initialCustomers.find((c: Customer) => c.id === selectedCustomer)?.name || 'Walk-in Customer',
      paymentTerm,
      grandTotal,
      totalWeight,
    };

    setTransactions([transaction, ...transactions]);

    // Update stock and create logs
    const now = new Date();
    const dateTimeStr = now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const newLogs: LogEntry[] = orderItems.map(item => ({
      id: Date.now().toString() + item.itemId,
      dateTime: dateTimeStr,
      itemName: item.itemName,
      type: 'SALE' as const,
      quantity: -item.quantity,
      price: item.price,
    }));

    setLogs([...newLogs, ...logs]);

    // Update stock released
    setStock(stock.map(s => {
      const orderItem = orderItems.find(oi => oi.itemId === s.id);
      if (orderItem) {
        return {
          ...s,
          onStock: s.onStock - orderItem.quantity,
          released: s.released + orderItem.quantity,
        };
      }
      return s;
    }));

    clearOrder();
  };

  const addStockReceive = (itemId: string, quantity: number) => {
    const now = new Date();
    const dateTimeStr = now.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const item = stock.find(s => s.id === itemId);
    if (!item) return;

    const log: LogEntry = {
      id: Date.now().toString(),
      dateTime: dateTimeStr,
      itemName: item.name,
      type: 'RECEIVE',
      quantity,
      price: item.price,
    };

    setLogs([log, ...logs]);

    setStock(stock.map(s => {
      if (s.id === itemId) {
        return {
          ...s,
          onStock: s.onStock + quantity,
          received: s.received + quantity,
        };
      }
      return s;
    }));
  };

  return (
    <POSContext.Provider value={{
      stock,
      orderItems,
      transactions,
      logs,
      customers: initialCustomers,
      selectedCustomer,
      paymentTerm,
      addOrderItem,
      removeOrderItem,
      clearOrder,
      setSelectedCustomer,
      setPaymentTerm,
      checkout,
      addStockReceive,
    }}>
      {children}
    </POSContext.Provider>
  );
};

export const usePOS = () => {
  const context = useContext(POSContext);
  if (!context) {
    throw new Error('usePOS must be used within a POSProvider');
  }
  return context;
};
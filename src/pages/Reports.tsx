import React from 'react';
import { usePOS } from '../context/POSContext';

const Reports: React.FC = () => {
  const { transactions, stock } = usePOS();

  // Calculate sales breakdown
  const totalRevenue = transactions.reduce((sum, tx) => sum + tx.grandTotal, 0);
  const totalCOGS = transactions.reduce((_cogsSum, tx) => {
    return tx.items.reduce((itemCost, item) => {
      const stockItem = stock.find(s => s.id === item.itemId);
      return itemCost + (stockItem ? stockItem.price * item.quantity * 0.6 : 0);
    }, 0);
  }, 0);
  const profit = totalRevenue - totalCOGS;

  // Calculate stock movement
  const totalReceived = stock.reduce((sum, item) => sum + item.received, 0);
  const totalReleased = stock.reduce((sum, item) => sum + item.released, 0);
  const currentStock = stock.reduce((sum, item) => sum + item.onStock, 0);

  return (
    <div className="p-4 space-y-4">
      {/* Sales Breakdown */}
      <div className="border-2 border-deep-black bg-white">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">SALES BREAKDOWN</h3>
          <p className="text-xs text-primary-blue font-semibold">REVENUE, COGS, & PROFIT</p>
        </div>
        <div className="p-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-deep-black pb-2">
              <span className="font-semibold text-deep-black">TOTAL REVENUE</span>
              <span className="font-bold text-success-green">PHP {totalRevenue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-deep-black pb-2">
              <span className="font-semibold text-deep-black">TOTAL COGS</span>
              <span className="font-bold text-alert-red">PHP {totalCOGS.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-bold text-deep-black">PROFIT</span>
              <span className={`font-bold text-xl ${profit >= 0 ? 'text-success-green' : 'text-alert-red'}`}>
                PHP {profit.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Movement */}
      <div className="border-2 border-deep-black bg-white">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">STOCK MOVEMENT</h3>
          <p className="text-xs text-primary-blue font-semibold">LEDGE FOLDING & RECONCILIATION</p>
        </div>
        <div className="p-4">
          <div className="space-y-3">
            <div className="flex justify-between items-center border-b border-deep-black pb-2">
              <span className="font-semibold text-deep-black">TOTAL RECEIVED</span>
              <span className="font-bold text-success-green">+{totalReceived.toFixed(1)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-deep-black pb-2">
              <span className="font-semibold text-deep-black">TOTAL RELEASED</span>
              <span className="font-bold text-alert-red">-{totalReleased.toFixed(1)}</span>
            </div>
            <div className="flex justify-between items-center pt-2">
              <span className="font-bold text-deep-black">CURRENT STOCK</span>
              <span className="font-bold text-xl text-primary-blue">{currentStock.toFixed(1)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
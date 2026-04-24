import React from 'react';
import { Link } from 'react-router-dom';
import { usePOS } from '../context/POSContext';

const Dashboard: React.FC = () => {
  const { transactions } = usePOS();

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
  const dayStr = today.toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="p-4">
      {/* Greeting */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-deep-black">HELLO, DEMO</h2>
        <p className="text-primary-blue font-semibold">{dateStr}, {dayStr.toUpperCase()}</p>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link
          to="/selling"
          className="bg-primary-orange text-white font-bold text-center py-6 px-4 border-2 border-deep-black shadow-lg hover:opacity-90 transition-opacity"
        >
          SELLING
        </Link>
        <Link
          to="/inventory"
          className="bg-primary-orange text-white font-bold text-center py-6 px-4 border-2 border-deep-black shadow-lg hover:opacity-90 transition-opacity"
        >
          STOCK INVENTORY
        </Link>
      </div>

      {/* Sales Transaction Table */}
      <div className="border-2 border-deep-black">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">SALES TRANSACTION</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-light-gray border-b-2 border-deep-black">
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">ITEMS</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">KGS SOLD</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">SALES</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center text-light-gray font-semibold">
                    NO TRANSACTIONS RECORDED TODAY
                  </td>
                </tr>
              ) : (
                transactions.map((tx) => (
                  <tr key={tx.id} className="border-b border-deep-black">
                    <td className="px-4 py-2 text-deep-black">
                {tx.items.map((item) => item.itemName).join(', ')}
                    </td>
                    <td className="px-4 py-2 text-deep-black">{tx.totalWeight.toFixed(1)}</td>
                    <td className="px-4 py-2 text-primary-orange font-bold">PHP {tx.grandTotal.toFixed(2)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
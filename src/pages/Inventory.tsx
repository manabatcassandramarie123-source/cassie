import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const Inventory: React.FC = () => {
  const { stock, addStockReceive } = usePOS();
  const [selectedItem, setSelectedItem] = useState<string>('');
  const [receiveQuantity, setReceiveQuantity] = useState<string>('');

  const handleReceive = () => {
    const qty = parseInt(receiveQuantity);
    if (selectedItem && qty > 0) {
      addStockReceive(selectedItem, qty);
      setSelectedItem('');
      setReceiveQuantity('');
    }
  };

  return (
    <div className="p-4">
      {/* Stock Receive Form */}
      <div className="border-2 border-deep-black mb-6 p-4 bg-white">
        <h3 className="font-bold text-deep-black mb-4 uppercase">Stock In / Receive</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block font-bold text-deep-black mb-1">SELECT ITEM</label>
            <select
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
            >
              <option value="">SELECT</option>
              {stock.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block font-bold text-deep-black mb-1">QUANTITY</label>
            <input
              type="number"
              placeholder="Enter quantity"
              value={receiveQuantity}
              onChange={(e) => setReceiveQuantity(e.target.value)}
              className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
            />
          </div>
        </div>
        <button
          onClick={handleReceive}
          disabled={!selectedItem}
          className="w-full bg-success-green text-white font-bold py-2 px-4 border-2 border-deep-black hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          + RECEIVE STOCK
        </button>
      </div>

      {/* Stock Inventory Table */}
      <div className="border-2 border-deep-black">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">STOCK INVENTORY</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-light-gray border-b-2 border-deep-black">
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">ITEMS</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">ON STOCK</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-success-green">RECEIVED</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-alert-red">RELEASED</th>
              </tr>
            </thead>
            <tbody>
              {stock.map((item) => (
                <tr key={item.id} className="border-b border-deep-black">
                  <td className="px-4 py-2 text-deep-black font-semibold">{item.name}</td>
                  <td className="px-4 py-2 text-deep-black font-bold">{item.onStock.toFixed(1)}</td>
                  <td className="px-4 py-2 text-success-green font-semibold">{item.received.toFixed(1)}</td>
                  <td className="px-4 py-2 text-alert-red font-semibold">{item.released.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Inventory;
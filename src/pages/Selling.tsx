import React, { useState } from 'react';
import { usePOS } from '../context/POSContext';

const Selling: React.FC = () => {
  const {
    stock,
    orderItems,
    customers,
    selectedCustomer,
    paymentTerm,
    addOrderItem,
    removeOrderItem,
    clearOrder,
    setSelectedCustomer,
    setPaymentTerm,
    checkout,
  } = usePOS();

  const [selectedItem, setSelectedItem] = useState<string>('');
  const [quantity, setQuantity] = useState<string>('');
  
  const getTodayDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };
  
  const [transactionDate, setTransactionDate] = useState<string>(getTodayDateString());

  const grandTotal = orderItems.reduce((sum, item) => sum + item.subtotal, 0);
  const totalWeight = orderItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAdd = () => {
    const qty = parseInt(quantity);
    if (selectedItem && qty > 0) {
      addOrderItem(selectedItem, qty);
      setSelectedItem('');
      setQuantity('');
    }
  };

  const handleCheckout = () => {
    if (orderItems.length > 0) {
      checkout();
    }
  };

  return (
    <div className="p-4">
      {/* Transaction Date (Clickable) */}
      <div className="mb-4">
        <label className="block font-bold text-deep-black mb-1">TRANSACTION DATE</label>
        <input
          type="date"
          value={transactionDate}
          onChange={(e) => setTransactionDate(e.target.value)}
          className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black cursor-pointer"
        />
      </div>

      {/* Item Selection */}
      <div className="mb-4">
        <label className="block font-bold text-deep-black mb-1">ENTER ITEMS TO SELL</label>
        <select
          value={selectedItem}
          onChange={(e) => setSelectedItem(e.target.value)}
          className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
        >
          <option value="">SELECT ITEM</option>
          {stock.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name} - PHP {item.price}
            </option>
          ))}
        </select>
      </div>

      {/* Quantity Input */}
      <div className="mb-4">
        <label className="block font-bold text-deep-black mb-1">NO. OF PIECES TO SELL</label>
        <input
          type="number"
          placeholder="Enter quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
        />
      </div>

      {/* Subtotal Display */}
      <div className="mb-4 bg-deep-black text-white px-4 py-3 border-2 border-deep-black">
        <span className="font-bold">SUBTOTAL: </span>
        <span className="font-bold">PHP {grandTotal.toFixed(2)}</span>
      </div>

      {/* Add Button */}
      <button
        onClick={handleAdd}
        disabled={!selectedItem}
        className="w-full bg-primary-orange text-white font-bold py-3 px-4 border-2 border-deep-black mb-6 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        + ADD
      </button>

      {/* Customer Info */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block font-bold text-deep-black mb-1">CUSTOMER</label>
          <select
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
            className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
          >
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-bold text-deep-black mb-1">PAYMENT TERM</label>
          <select
            value={paymentTerm}
            onChange={(e) => setPaymentTerm(e.target.value as 'Cash' | 'Credit')}
            className="w-full px-3 py-2 bg-white border-2 border-deep-black font-semibold text-deep-black"
          >
            <option value="Cash">Cash</option>
            <option value="Credit">Credit</option>
          </select>
        </div>
      </div>

      {/* Order Summary Table */}
      <div className="border-2 border-deep-black mb-6">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">ORDER SUMMARY</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-light-gray border-b-2 border-deep-black">
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">ITEM</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">QTY</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">PRICE</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">SUBTOTAL</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black"></th>
              </tr>
            </thead>
            <tbody>
              {orderItems.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-4 text-center text-light-gray font-semibold">
                    NO ITEMS ADDED
                  </td>
                </tr>
              ) : (
                orderItems.map((item) => (
                  <tr key={item.id} className="border-b border-deep-black">
                    <td className="px-4 py-2 text-deep-black font-semibold">{item.itemName}</td>
                    <td className="px-4 py-2 text-deep-black">{item.quantity}</td>
                    <td className="px-4 py-2 text-primary-orange">PHP {item.price}</td>
                    <td className="px-4 py-2 text-deep-black font-bold">PHP {item.subtotal.toFixed(2)}</td>
                    <td className="px-4 py-2">
                      <button
                        onClick={() => removeOrderItem(item.itemId)}
                        className="text-alert-red font-bold hover:underline"
                      >
                        X
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {orderItems.length > 0 && (
              <tfoot>
                <tr className="bg-light-gray">
                  <td colSpan={3} className="px-4 py-2 font-bold text-deep-black text-right">GRAND TOTAL:</td>
                  <td className="px-4 py-2 font-bold text-deep-black">PHP {grandTotal.toFixed(2)}</td>
                  <td></td>
                </tr>
                <tr className="bg-light-gray">
                  <td colSpan={3} className="px-4 py-2 font-bold text-deep-black text-right">TOTAL WEIGHT:</td>
                  <td className="px-4 py-2 font-bold text-deep-black">{totalWeight.toFixed(1)} PCS</td>
                  <td></td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={clearOrder}
          className="bg-white text-deep-black font-bold py-3 px-4 border-2 border-deep-black hover:bg-light-gray"
        >
          CANCEL
        </button>
        <button
          onClick={handleCheckout}
          disabled={orderItems.length === 0}
          className="bg-primary-orange text-white font-bold py-3 px-4 border-2 border-deep-black hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          CHECKOUT
        </button>
      </div>
    </div>
  );
};

export default Selling;
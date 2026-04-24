import React from 'react';
import { usePOS } from '../context/POSContext';

const Logs: React.FC = () => {
  const { logs } = usePOS();

  return (
    <div className="p-4">
      {/* Logs Table */}
      <div className="border-2 border-deep-black">
        <div className="bg-light-gray px-4 py-2 border-b-2 border-deep-black">
          <h3 className="font-bold text-deep-black uppercase">ACTIVITY LOGS</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-light-gray border-b-2 border-deep-black">
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">DATE/TIME</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">ITEMS</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">TYPE</th>
                <th className="px-4 py-2 text-left font-bold text-sm text-deep-black">QTY</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-light-gray font-semibold">
                    NO LOGS RECORDED
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="border-b border-deep-black">
                    <td className="px-4 py-2 text-deep-black text-sm">{log.dateTime}</td>
                    <td className="px-4 py-2">
                      <div className="text-deep-black font-semibold">{log.itemName}</div>
                      <div className="text-primary-orange text-sm">PHP {log.price}</div>
                    </td>
                    <td className="px-4 py-2">
                      <span
                        className={`px-2 py-1 text-xs font-bold border ${
                          log.type === 'RECEIVE'
                            ? 'bg-success-green text-white border-deep-black'
                            : 'bg-alert-red text-white border-deep-black'
                        }`}
                      >
                        {log.type}
                      </span>
                    </td>
                    <td className="px-4 py-2 font-bold">
                      <span className={log.quantity > 0 ? 'text-success-green' : 'text-alert-red'}>
                        {log.quantity > 0 ? '+' : ''}{log.quantity.toFixed(1)}
                      </span>
                    </td>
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

export default Logs;
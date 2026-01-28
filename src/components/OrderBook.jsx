import React from 'react';

const OrderBook = ({ data, darkMode }) => {
  const { bids, asks } = data;
  
  const maxBidAmount = Math.max(...bids.map(([, amount]) => amount));
  const maxAskAmount = Math.max(...asks.map(([, amount]) => amount));
  
  const formatPrice = (price) => {
    return price.toFixed(2);
  };
  
  const formatAmount = (amount) => {
    return amount.toFixed(3);
  };
  
  const calculateTotal = (price, amount) => {
    return (price * amount).toFixed(2);
  };

  const spread = asks[0]?.[0] - bids[0]?.[0];
  const spreadPercentage = ((spread / bids[0]?.[0]) * 100).toFixed(4);

  return (
    <div className="h-full flex flex-col space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
          Order Book
        </h3>
        <div className="text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-gray-500 dark:text-gray-400">Spread:</span>
            <span className="font-bold text-accent">${spread?.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500 dark:text-gray-400">Spread %:</span>
            <span className="font-bold text-accent">{spreadPercentage}%</span>
          </div>
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-3 gap-2 text-xs font-bold mb-2 text-gray-500 dark:text-gray-400">
          <div>Price (USDT)</div>
          <div>Amount (BTC)</div>
          <div>Total</div>
        </div>
        
        <div className="space-y-1">
          {/* Asks */}
          {asks.slice().reverse().slice(0, 8).map(([price, amount], index) => (
            <div key={`ask-${index}`} className="relative group">
              <div 
                className="absolute inset-0 bg-red-500 opacity-10 group-hover:opacity-20 transition-opacity rounded"
                style={{ width: `${(amount / maxAskAmount) * 100}%` }}
              />
              <div className="relative grid grid-cols-3 gap-2 text-xs py-1 hover:bg-red-500/10 rounded transition-colors">
                <div className="text-red-500 font-bold">{formatPrice(price)}</div>
                <div className="text-gray-600 dark:text-gray-400">{formatAmount(amount)}</div>
                <div className="text-gray-600 dark:text-gray-400">{calculateTotal(price, amount)}</div>
              </div>
            </div>
          ))}
          
          {/* Current Price */}
          <div className="border-t-2 border-b-2 border-gray-300 dark:border-gray-600 py-2 my-2 bg-gradient-to-r from-green-50 to-red-50 dark:from-green-900/20 dark:to-red-900/20">
            <div className="text-center font-bold text-lg">
              {formatPrice((bids[0]?.[0] + asks[0]?.[0]) / 2)}
            </div>
          </div>
          
          {/* Bids */}
          {bids.slice(0, 8).map(([price, amount], index) => (
            <div key={`bid-${index}`} className="relative group">
              <div 
                className="absolute inset-0 bg-green-500 opacity-10 group-hover:opacity-20 transition-opacity rounded"
                style={{ width: `${(amount / maxBidAmount) * 100}%` }}
              />
              <div className="relative grid grid-cols-3 gap-2 text-xs py-1 hover:bg-green-500/10 rounded transition-colors">
                <div className="text-green-500 font-bold">{formatPrice(price)}</div>
                <div className="text-gray-600 dark:text-gray-400">{formatAmount(amount)}</div>
                <div className="text-gray-600 dark:text-gray-400">{calculateTotal(price, amount)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Order Book Summary */}
      <div className="grid grid-cols-2 gap-4 text-xs">
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg border border-green-200 dark:border-green-700">
          <div className="text-green-600 dark:text-green-400 font-bold mb-1">Total Bids</div>
          <div className="text-green-900 dark:text-green-300 font-bold">
            {bids.reduce((sum, [, amount]) => sum + amount, 0).toFixed(3)} BTC
          </div>
        </div>
        <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-700">
          <div className="text-red-600 dark:text-red-400 font-bold mb-1">Total Asks</div>
          <div className="text-red-900 dark:text-red-300 font-bold">
            {asks.reduce((sum, [, amount]) => sum + amount, 0).toFixed(3)} BTC
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderBook;

import React, { useEffect } from 'react';

const RecentTrades = ({ trades, darkMode }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };
  
  const formatPrice = (price) => {
    return price.toFixed(2);
  };
  
  const formatAmount = (amount) => {
    return amount.toFixed(4);
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Recent Trades</h3>
      </div>
      
      <div className="flex-1 overflow-hidden">
        <div className="grid grid-cols-3 gap-2 text-xs font-semibold mb-2 text-gray-500 dark:text-gray-400">
          <div>Price (USDT)</div>
          <div>Amount (BTC)</div>
          <div>Time</div>
        </div>
        
        <div className="space-y-1 overflow-y-auto max-h-80">
          {trades.map((trade, index) => (
            <div 
              key={trade.time || index}
              className={`grid grid-cols-3 gap-2 text-xs py-1 ${
                trade.type === 'buy' ? 'text-green-500' : 'text-red-500'
              }`}
            >
              <div className="font-medium">{formatPrice(trade.price)}</div>
              <div className="text-gray-600 dark:text-gray-400">{formatAmount(trade.amount)}</div>
              <div className="text-gray-500 dark:text-gray-500">
                {formatTime(trade.time)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecentTrades;

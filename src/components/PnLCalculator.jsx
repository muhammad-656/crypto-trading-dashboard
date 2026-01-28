import React, { useState, useEffect } from 'react';

const PnLCalculator = ({ darkMode, balance, transactions }) => {
  const [positions, setPositions] = useState([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const calculatePositions = () => {
      const trades = transactions.filter(t => t.type === 'buy' || t.type === 'sell');
      const positionMap = {};
      
      trades.forEach(trade => {
        const currency = trade.currency;
        if (!positionMap[currency]) {
          positionMap[currency] = {
            currency,
            totalBought: 0,
            totalSold: 0,
            avgBuyPrice: 0,
            avgSellPrice: 0,
            currentBalance: balance[currency] || 0,
            totalCost: 0,
            totalRevenue: 0
          };
        }
        
        const position = positionMap[currency];
        
        if (trade.type === 'buy') {
          position.totalBought += Math.abs(trade.amount);
          position.totalCost += Math.abs(trade.amount * (trade.avgPrice || 1));
          position.avgBuyPrice = position.totalCost / position.totalBought;
        } else if (trade.type === 'sell') {
          position.totalSold += Math.abs(trade.amount);
          position.totalRevenue += Math.abs(trade.amount * (trade.avgPrice || 1));
          position.avgSellPrice = position.totalRevenue / position.totalSold;
        }
      });
      
      const mockPrices = {
        'BTC': 43250,
        'ETH': 2650,
        'BNB': 312.50,
        'USDT': 1.0
      };
      
      Object.values(positionMap).forEach(position => {
        const currentPrice = mockPrices[position.currency] || 1;
        position.currentValue = position.currentBalance * currentPrice;
        position.totalValue = position.totalBought * currentPrice;
        position.totalCost = position.totalBought * position.avgBuyPrice;
        position.unrealizedPnL = position.currentValue - position.totalCost;
        position.realizedPnL = position.totalRevenue - (position.totalSold * position.avgBuyPrice);
        position.totalPnL = position.unrealizedPnL + position.realizedPnL;
        position.roi = position.totalCost > 0 ? (position.totalPnL / position.totalCost) * 100 : 0;
      });
      
      setPositions(Object.values(positionMap).filter(p => p.currency !== 'USDT'));
    };
    
    calculatePositions();
  }, [balance, transactions]);

  const formatCurrency = (value, currency = '') => {
    if (currency === 'USDT' || value > 1) {
      return `$${value.toFixed(2)}`;
    }
    return value.toFixed(4);
  };

  const totalPnL = positions.reduce((sum, pos) => sum + pos.totalPnL, 0);
  const totalROI = positions.reduce((sum, pos) => sum + pos.roi, 0) / (positions.length || 1);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">P&L Calculator</h3>
        <button
          onClick={() => setShowDetails(!showDetails)}
          className={`text-sm px-3 py-1 rounded ${
            darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
          }`}
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      </div>
      
      <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}>
        <div className="text-center">
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">Total P&L</div>
          <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
            {totalPnL >= 0 ? '+' : ''}{formatCurrency(totalPnL)}
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            ROI: {totalROI >= 0 ? '+' : ''}{totalROI.toFixed(2)}%
          </div>
        </div>
      </div>
      
      {showDetails && (
        <div className="space-y-3">
          {positions.map((position) => (
            <div
              key={position.currency}
              className={`p-3 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-100'}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{position.currency}</span>
                <span className={`text-sm ${position.totalPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {position.totalPnL >= 0 ? '+' : ''}{formatCurrency(position.totalPnL)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Balance:</span>
                  <span className="ml-1">{position.currentBalance.toFixed(4)}</span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Value:</span>
                  <span className="ml-1">{formatCurrency(position.currentValue)}</span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Avg Buy:</span>
                  <span className="ml-1">{formatCurrency(position.avgBuyPrice)}</span>
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Unrealized:</span>
                  <span className={`ml-1 ${position.unrealizedPnL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {position.unrealizedPnL >= 0 ? '+' : ''}{formatCurrency(position.unrealizedPnL)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      <div className="text-xs text-gray-500 dark:text-gray-400">
        <p>• Unrealized P&L: Profit/loss on current holdings</p>
        <p>• Realized P&L: Profit/loss from completed trades</p>
        <p>• ROI: Return on Investment percentage</p>
      </div>
    </div>
  );
};

export default PnLCalculator;

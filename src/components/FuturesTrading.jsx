import React, { useState } from 'react';

const FuturesTrading = ({ darkMode, balance, updateBalance, addNotification }) => {
  const [positionType, setPositionType] = useState('long');
  const [orderType, setOrderType] = useState('market');
  const [leverage, setLeverage] = useState(10);
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('43250.00');
  const [positions, setPositions] = useState([
    {
      symbol: 'BTC/USDT',
      type: 'long',
      size: 0.1,
      entryPrice: 42500,
      markPrice: 43250,
      pnl: 75.00,
      roe: '1.76%',
      leverage: 10
    },
    {
      symbol: 'ETH/USDT',
      type: 'short',
      size: 2.0,
      entryPrice: 2680,
      markPrice: 2650,
      pnl: 60.00,
      roe: '1.12%',
      leverage: 5
    }
  ]);

  const calculateMargin = () => {
    if (!amount) return 0;
    const orderPrice = orderType === 'market' ? 43250 : parseFloat(price);
    return (parseFloat(amount) * orderPrice) / leverage;
  };

  const calculateLiquidationPrice = () => {
    if (!amount) return 0;
    const orderPrice = orderType === 'market' ? 43250 : parseFloat(price);
    const maintenanceMarginRate = 0.005;
    if (positionType === 'long') {
      return orderPrice * (1 - (1 / leverage) + maintenanceMarginRate);
    } else {
      return orderPrice * (1 + (1 / leverage) - maintenanceMarginRate);
    }
  };

  const handleOpenPosition = () => {
    if (!amount || parseFloat(amount) <= 0) {
      addNotification('Please enter a valid amount', 'error');
      return;
    }

    const margin = calculateMargin();
    if (balance.USDT < margin) {
      addNotification('Insufficient margin', 'error');
      return;
    }

    const newPosition = {
      symbol: 'BTC/USDT',
      type: positionType,
      size: parseFloat(amount),
      entryPrice: orderType === 'market' ? 43250 : parseFloat(price),
      markPrice: 43250,
      pnl: 0,
      roe: '0.00%',
      leverage: leverage
    };

    setPositions([newPosition, ...positions]);
    updateBalance('USDT', -margin);
    addNotification(
      `${positionType === 'long' ? '🟢 Long' : '🔴 Short'} position opened: ${amount} BTC at ${newPosition.entryPrice}`,
      'success'
    );
    setAmount('');
  };

  const handleClosePosition = (index) => {
    const position = positions[index];
    const pnl = position.pnl;
    setPositions(positions.filter((_, i) => i !== index));
    updateBalance('USDT', pnl + (position.size * position.entryPrice) / position.leverage);
    addNotification(
      `Position closed: PnL $${pnl.toFixed(2)}`,
      pnl >= 0 ? 'success' : 'error'
    );
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
        Futures Trading
      </h2>

      {/* Open Positions */}
      <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border">
        <h3 className="text-lg font-bold mb-4">Open Positions</h3>
        {positions.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">No open positions</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left py-2">Symbol</th>
                  <th className="text-left py-2">Type</th>
                  <th className="text-right py-2">Size</th>
                  <th className="text-right py-2">Entry</th>
                  <th className="text-right py-2">Mark</th>
                  <th className="text-right py-2">PnL</th>
                  <th className="text-right py-2">ROE</th>
                  <th className="text-right py-2">Leverage</th>
                  <th className="text-center py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((position, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-3 font-semibold">{position.symbol}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded text-xs font-bold ${
                        position.type === 'long' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {position.type.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 text-right">{position.size}</td>
                    <td className="py-3 text-right">${position.entryPrice.toFixed(2)}</td>
                    <td className="py-3 text-right">${position.markPrice.toFixed(2)}</td>
                    <td className={`py-3 text-right font-bold ${position.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      ${position.pnl.toFixed(2)}
                    </td>
                    <td className={`py-3 text-right font-bold ${position.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {position.roe}
                    </td>
                    <td className="py-3 text-right">{position.leverage}x</td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleClosePosition(index)}
                        className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition-colors"
                      >
                        Close
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* New Position Form */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border">
          <h3 className="text-lg font-bold mb-4">Open Position</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">Position Type</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setPositionType('long')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all duration-200 ${
                    positionType === 'long'
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  🟢 Long
                </button>
                <button
                  onClick={() => setPositionType('short')}
                  className={`flex-1 py-3 rounded-xl font-bold transition-all duration-200 ${
                    positionType === 'short'
                      ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  🔴 Short
                </button>
              </div>
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">Order Type</label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setOrderType('market')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                    orderType === 'market'
                      ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-lg shadow-accent/30'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Market
                </button>
                <button
                  onClick={() => setOrderType('limit')}
                  className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all duration-200 ${
                    orderType === 'limit'
                      ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-lg shadow-accent/30'
                      : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Limit
                </button>
              </div>
            </div>

            {orderType === 'limit' && (
              <div>
                <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">Price</label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-2 focus:ring-accent focus:border-transparent ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  }`}
                  placeholder="0.00"
                />
              </div>
            )}

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">Size (BTC)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-2 focus:ring-accent focus:border-transparent ${
                  darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                }`}
                placeholder="0.0000"
              />
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">
                Leverage: {leverage}x
              </label>
              <input
                type="range"
                min="1"
                max="125"
                step="1"
                value={leverage}
                onChange={(e) => setLeverage(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>1x</span>
                <span>25x</span>
                <span>50x</span>
                <span>75x</span>
                <span>100x</span>
                <span>125x</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl">
                <div className="text-gray-600 dark:text-gray-400">Margin</div>
                <div className="font-bold text-lg">${calculateMargin().toFixed(2)}</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl">
                <div className="text-gray-600 dark:text-gray-400">Liquidation Price</div>
                <div className="font-bold text-lg">${calculateLiquidationPrice().toFixed(2)}</div>
              </div>
            </div>

            <button
              onClick={handleOpenPosition}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg ${
                positionType === 'long'
                  ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-500/30'
                  : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-red-500/30'
              }`}
            >
              {positionType === 'long' ? '🟢 Open Long' : '🔴 Open Short'}
            </button>
          </div>
        </div>

        {/* Market Info */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border">
            <h3 className="text-lg font-bold mb-4">Market Info</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Mark Price</span>
                <span className="font-bold">$43,250.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Index Price</span>
                <span className="font-bold">$43,248.50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Funding Rate</span>
                <span className="font-bold text-green-500">0.01%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Next Funding</span>
                <span className="font-bold">2h 45m</span>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border">
            <h3 className="text-lg font-bold mb-4">Account Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Available Balance</span>
                <span className="font-bold">${balance.USDT.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Position Margin</span>
                <span className="font-bold">
                  ${positions.reduce((sum, pos) => sum + (pos.size * pos.entryPrice) / pos.leverage, 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Unrealized PnL</span>
                <span className={`font-bold ${positions.reduce((sum, pos) => sum + pos.pnl, 0) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  ${positions.reduce((sum, pos) => sum + pos.pnl, 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FuturesTrading;

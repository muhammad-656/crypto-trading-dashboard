import React, { useState } from 'react';

const SpotTrading = ({ selectedPair, currentPrice, balance, updateBalance, darkMode, addNotification }) => {
  const [orderType, setOrderType] = useState('market');
  const [side, setSide] = useState('buy');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState(currentPrice?.toFixed(2) || '');
  const [orderHistory, setOrderHistory] = useState([]);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  
  const baseCurrency = selectedPair.split('/')[0];
  const quoteCurrency = selectedPair.split('/')[1];
  
  const calculateTotal = () => {
    if (!amount) return 0;
    const orderPrice = orderType === 'market' ? currentPrice : parseFloat(price);
    return parseFloat(amount) * orderPrice;
  };
  
  const handlePlaceOrder = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      addNotification('Please enter a valid amount', 'error');
      return;
    }
    
    const total = calculateTotal();
    const orderPrice = orderType === 'market' ? currentPrice : parseFloat(price);
    
    setIsPlacingOrder(true);
    
    // Simulate order processing
    setTimeout(() => {
      try {
        if (side === 'buy') {
          if (balance[quoteCurrency] < total) {
            addNotification('Insufficient balance', 'error');
            setIsPlacingOrder(false);
            return;
          }
          updateBalance(quoteCurrency, -total);
          updateBalance(baseCurrency, parseFloat(amount));
        } else {
          if (balance[baseCurrency] < parseFloat(amount)) {
            addNotification('Insufficient balance', 'error');
            setIsPlacingOrder(false);
            return;
          }
          updateBalance(baseCurrency, -parseFloat(amount));
          updateBalance(quoteCurrency, total);
        }
        
        const newOrder = {
          id: Date.now(),
          type: orderType,
          side,
          amount: parseFloat(amount),
          price: orderPrice,
          total,
          timestamp: new Date().toLocaleString(),
          status: 'filled'
        };
        
        setOrderHistory([newOrder, ...orderHistory]);
        setAmount('');
        addNotification(
          `${side.toUpperCase()} order placed successfully! ${side === 'buy' ? '🟢' : '🔴'} ${parseFloat(amount)} ${baseCurrency}`,
          'success'
        );
      } catch (error) {
        addNotification('Order failed. Please try again.', 'error');
      } finally {
        setIsPlacingOrder(false);
      }
    }, 1000);
  };
  
  const setPercentage = (percentage) => {
    if (side === 'buy') {
      const maxAmount = balance[quoteCurrency] / (orderType === 'market' ? currentPrice : parseFloat(price));
      setAmount((maxAmount * percentage / 100).toFixed(4));
    } else {
      setAmount((balance[baseCurrency] * percentage / 100).toFixed(4));
    }
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      <h3 className="text-xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
        Spot Trading
      </h3>
      
      <div className="flex space-x-2">
        <button
          onClick={() => setSide('buy')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 ${
            side === 'buy'
              ? 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'
              : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🟢 Buy {baseCurrency}
        </button>
        <button
          onClick={() => setSide('sell')}
          className={`flex-1 py-3 rounded-xl font-bold transition-all duration-200 transform hover:scale-105 ${
            side === 'sell'
              ? 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/30'
              : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          🔴 Sell {baseCurrency}
        </button>
      </div>
      
      <div className="space-y-4">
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
          <div className="animate-slide-up">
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
          <label className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2 block">Amount ({baseCurrency})</label>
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
          
          <div className="flex space-x-2 mt-3">
            {[25, 50, 75, 100].map((percent) => (
              <button
                key={percent}
                onClick={() => setPercentage(percent)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all duration-200 transform hover:scale-105 ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                }`}
              >
                {percent}%
              </button>
            ))}
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-xl border border-blue-200 dark:border-blue-700">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Total</span>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              ${calculateTotal().toFixed(2)} {quoteCurrency}
            </span>
          </div>
        </div>
        
        <button
          onClick={handlePlaceOrder}
          disabled={isPlacingOrder}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 shadow-lg ${
            side === 'buy'
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
              : 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-red-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
          }`}
        >
          {isPlacingOrder ? (
            <div className="flex items-center justify-center space-x-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </div>
          ) : (
            <>
              {side === 'buy' ? '🟢' : '🔴'} {side === 'buy' ? 'Buy' : 'Sell'} {baseCurrency}
            </>
          )}
        </button>
        
        <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Available {baseCurrency}:</span>
            <span className="font-bold text-gray-900 dark:text-white">{balance[baseCurrency].toFixed(4)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Available {quoteCurrency}:</span>
            <span className="font-bold text-gray-900 dark:text-white">{balance[quoteCurrency].toFixed(2)}</span>
          </div>
        </div>
      </div>
      
      {orderHistory.length > 0 && (
        <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
          <h4 className="text-sm font-bold mb-3 text-gray-600 dark:text-gray-400">Order History</h4>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {orderHistory.slice(0, 5).map((order) => (
              <div key={order.id} className="bg-gray-50 dark:bg-gray-800 p-2 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className={`text-sm font-bold ${order.side === 'buy' ? 'text-green-500' : 'text-red-500'}`}>
                    {order.side === 'buy' ? '🟢' : '🔴'} {order.side.toUpperCase()} {order.amount} {baseCurrency}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{order.timestamp}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SpotTrading;

import React, { useState, useEffect } from 'react';

const Watchlist = ({ darkMode, onSelectPair }) => {
  const [watchlist, setWatchlist] = useState([
    { symbol: 'BTC/USDT', price: 43250.00, change: 2.5, volume: '1.2B', favorite: true },
    { symbol: 'ETH/USDT', price: 2650.00, change: -1.2, volume: '890M', favorite: true },
    { symbol: 'BNB/USDT', price: 312.50, change: 0.8, volume: '234M', favorite: false },
    { symbol: 'SOL/USDT', price: 98.75, change: 5.2, volume: '567M', favorite: true },
    { symbol: 'ADA/USDT', price: 0.58, change: -0.5, volume: '123M', favorite: false },
    { symbol: 'XRP/USDT', price: 0.62, change: 1.8, volume: '456M', favorite: false },
  ]);

  const [alerts, setAlerts] = useState([]);
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const [alertPrice, setAlertPrice] = useState('');
  const [alertType, setAlertType] = useState('above');

  useEffect(() => {
    const savedWatchlist = localStorage.getItem('watchlist');
    const savedAlerts = localStorage.getItem('priceAlerts');
    
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist));
    }
    
    if (savedAlerts) {
      setAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  const toggleFavorite = (index) => {
    const newWatchlist = [...watchlist];
    newWatchlist[index].favorite = !newWatchlist[index].favorite;
    setWatchlist(newWatchlist);
    localStorage.setItem('watchlist', JSON.stringify(newWatchlist));
  };

  const addAlert = () => {
    if (!selectedSymbol || !alertPrice) return;
    
    const newAlert = {
      id: Date.now(),
      symbol: selectedSymbol,
      price: parseFloat(alertPrice),
      type: alertType,
      active: true,
      createdAt: new Date().toISOString()
    };
    
    const newAlerts = [...alerts, newAlert];
    setAlerts(newAlerts);
    localStorage.setItem('priceAlerts', JSON.stringify(newAlerts));
    
    setShowAlertModal(false);
    setSelectedSymbol('');
    setAlertPrice('');
  };

  const removeAlert = (alertId) => {
    const newAlerts = alerts.filter(alert => alert.id !== alertId);
    setAlerts(newAlerts);
    localStorage.setItem('priceAlerts', JSON.stringify(newAlerts));
  };

  const formatPrice = (price) => {
    return price < 1 ? price.toFixed(4) : price.toFixed(2);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Watchlist</h3>
        <button
          onClick={() => setShowAlertModal(true)}
          className={`px-3 py-1 rounded text-sm ${
            darkMode ? 'bg-yellow-500 text-black' : 'bg-yellow-400 text-black'
          } font-semibold`}
        >
          + Alert
        </button>
      </div>
      
      <div className="space-y-2">
        {watchlist.filter(item => item.favorite).map((item, index) => (
          <div
            key={item.symbol}
            onClick={() => onSelectPair && onSelectPair(item.symbol)}
            className={`p-3 rounded-lg cursor-pointer transition-colors ${
              darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(watchlist.indexOf(item));
                  }}
                  className="text-yellow-500"
                >
                  {item.favorite ? '★' : '☆'}
                </button>
                <span className="font-medium">{item.symbol}</span>
              </div>
              <div className="text-right">
                <div className="font-semibold">${formatPrice(item.price)}</div>
                <div className={`text-sm ${item.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {item.change >= 0 ? '+' : ''}{item.change}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {alerts.length > 0 && (
        <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
          <h4 className="text-sm font-semibold mb-2">Price Alerts</h4>
          <div className="space-y-2">
            {alerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="flex justify-between items-center text-xs">
                <div>
                  <span className="font-medium">{alert.symbol}</span>
                  <span className="ml-2">
                    {alert.type === 'above' ? '↑' : '↓'} ${formatPrice(alert.price)}
                  </span>
                </div>
                <button
                  onClick={() => removeAlert(alert.id)}
                  className="text-red-500 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {showAlertModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`p-6 rounded-lg ${darkMode ? 'bg-dark-surface' : 'bg-white'} w-80`}>
            <h3 className="text-lg font-semibold mb-4">Set Price Alert</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500 dark:text-gray-400">Symbol</label>
                <select
                  value={selectedSymbol}
                  onChange={(e) => setSelectedSymbol(e.target.value)}
                  className={`w-full mt-1 px-3 py-2 rounded border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                >
                  <option value="">Select symbol</option>
                  {watchlist.map(item => (
                    <option key={item.symbol} value={item.symbol}>
                      {item.symbol}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="text-sm text-gray-500 dark:text-gray-400">Alert Type</label>
                <div className="flex space-x-2 mt-1">
                  <button
                    onClick={() => setAlertType('above')}
                    className={`flex-1 py-2 rounded text-sm ${
                      alertType === 'above'
                        ? 'bg-green-500 text-white'
                        : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    Above
                  </button>
                  <button
                    onClick={() => setAlertType('below')}
                    className={`flex-1 py-2 rounded text-sm ${
                      alertType === 'below'
                        ? 'bg-red-500 text-white'
                        : darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    Below
                  </button>
                </div>
              </div>
              
              <div>
                <label className="text-sm text-gray-500 dark:text-gray-400">Price</label>
                <input
                  type="number"
                  value={alertPrice}
                  onChange={(e) => setAlertPrice(e.target.value)}
                  className={`w-full mt-1 px-3 py-2 rounded border ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  placeholder="0.00"
                />
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={() => setShowAlertModal(false)}
                  className={`flex-1 py-2 rounded ${
                    darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                  }`}
                >
                  Cancel
                </button>
                <button
                  onClick={addAlert}
                  className="flex-1 py-2 bg-yellow-500 text-black rounded font-semibold"
                >
                  Set Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Watchlist;

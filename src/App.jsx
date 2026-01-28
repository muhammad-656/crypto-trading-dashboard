import React, { useState, useEffect } from 'react';
import './style.css';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import TradingView from './components/TradingView';
import OrderBook from './components/OrderBook';
import RecentTrades from './components/RecentTrades';
import SpotTrading from './components/SpotTrading';
import FuturesTrading from './components/FuturesTrading';
import Watchlist from './components/Watchlist';
import PnLCalculator from './components/PnLCalculator';
import QuickStats from './components/QuickStats';
import MarketOverview from './components/MarketOverview';
import Settings from './components/Settings';
import Auth from './components/Auth';
import NotificationToast from './components/NotificationToast';
import { useWebSocket } from './hooks/useWebSocket';
import { useWallet } from './hooks/useWallet';
import { useNotifications } from './hooks/useNotifications';
import { useAuth } from './hooks/useAuth';

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedPair, setSelectedPair] = useState('BTC/USDT');
  const [activeTab, setActiveTab] = useState('trading');
  const [isLoading, setIsLoading] = useState(true);
  const { priceData, orderBookData, recentTrades } = useWebSocket(selectedPair);
  const { balance, updateBalance, transactions } = useWallet();
  const { notifications, addNotification, removeNotification } = useNotifications();
  const { user, isAuthenticated, login, logout } = useAuth();

  useEffect(() => {
    // Only show loading if user is not authenticated
    if (isAuthenticated) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        addNotification(`Welcome back, ${user.firstName || 'Trader'}! 🚀`, 'success', 4000);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleSelectPair = (pair) => {
    setSelectedPair(pair);
    addNotification(`Switched to ${pair}`, 'info', 2000);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'futures') {
      addNotification('Welcome to Futures Trading! 🚀', 'info', 3000);
    } else if (tab === 'settings') {
      addNotification('Settings panel opened', 'info', 2000);
    }
  };

  const handleLogout = () => {
    logout();
    addNotification('Logged out successfully. See you soon! 👋', 'info', 3000);
  };

  // Show Auth component if not authenticated
  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <Auth 
          darkMode={darkMode} 
          onLogin={login} 
          addNotification={addNotification}
        />
        {notifications.map(notification => (
          <NotificationToast
            key={notification.id}
            message={notification.message}
            type={notification.type}
            duration={notification.duration}
            onClose={() => removeNotification(notification.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-gradient-to-br from-dark-bg to-gray-900 dark:from-dark-bg dark:to-gray-900 flex items-center justify-center z-50">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 animate-pulse-slow">
              <div className="w-full h-full bg-gradient-to-r from-accent to-accent-hover rounded-full flex items-center justify-center">
                <span className="text-3xl">🚀</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">CryptoExchange</h2>
            <p className="text-gray-400">Loading your trading dashboard...</p>
          </div>
        </div>
      )}
      
      {/* Notifications */}
      {notifications.map(notification => (
        <NotificationToast
          key={notification.id}
          message={notification.message}
          type={notification.type}
          duration={notification.duration}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
      
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg dark:to-gray-900 text-gray-900 dark:text-gray-100 min-h-screen overflow-y-auto">
        <div className="flex">
          <Sidebar darkMode={darkMode} activeTab={activeTab} setActiveTab={handleTabChange} />
          
          <div className="flex-1 flex flex-col min-h-screen">
            <TopBar 
              selectedPair={selectedPair}
              priceData={priceData}
              darkMode={darkMode}
              setDarkMode={setDarkMode}
              user={user}
              onLogout={handleLogout}
            />
            
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 animate-fade-in pb-20">
              {activeTab === 'trading' ? (
                <>
                  <div className="lg:col-span-2 space-y-6">
                    <QuickStats darkMode={darkMode} balance={balance} priceData={priceData} />
                    
                    <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 h-96 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300 hover:scale-[1.01]">
                      <TradingView data={priceData} darkMode={darkMode} />
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 h-96 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                        <OrderBook data={orderBookData} darkMode={darkMode} />
                      </div>
                      
                      <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 h-96 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                        <RecentTrades trades={recentTrades} darkMode={darkMode} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                      <SpotTrading 
                        selectedPair={selectedPair}
                        currentPrice={priceData.currentPrice}
                        balance={balance}
                        updateBalance={updateBalance}
                        darkMode={darkMode}
                        addNotification={addNotification}
                      />
                    </div>
                  </div>
                </>
              ) : activeTab === 'futures' ? (
                <div className="lg:col-span-3">
                  <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                    <FuturesTrading 
                      darkMode={darkMode}
                      balance={balance}
                      updateBalance={updateBalance}
                      addNotification={addNotification}
                    />
                  </div>
                </div>
              ) : activeTab === 'markets' ? (
                <div className="lg:col-span-3">
                  <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                    <MarketOverview 
                      darkMode={darkMode} 
                      onSelectPair={handleSelectPair}
                    />
                  </div>
                </div>
              ) : activeTab === 'watchlist' ? (
                <div className="lg:col-span-3">
                  <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                    <Watchlist 
                      darkMode={darkMode} 
                      onSelectPair={handleSelectPair}
                    />
                  </div>
                </div>
              ) : activeTab === 'settings' ? (
                <div className="lg:col-span-3">
                  <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border hover:shadow-xl transition-all duration-300">
                    <Settings 
                      darkMode={darkMode}
                      setDarkMode={setDarkMode}
                      addNotification={addNotification}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

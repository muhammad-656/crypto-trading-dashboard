import React, { useState, useEffect } from 'react';

const Settings = ({ darkMode, setDarkMode, addNotification }) => {
  const [activeSection, setActiveSection] = useState('general');
  const [settings, setSettings] = useState({
    language: 'en',
    currency: 'USD',
    timezone: 'UTC',
    theme: darkMode ? 'dark' : 'light',
    notifications: {
      priceAlerts: true,
      orderUpdates: true,
      newsUpdates: false,
      emailNotifications: true
    },
    trading: {
      defaultOrderType: 'market',
      confirmOrders: true,
      showOrderBook: true,
      depth: 10
    },
    privacy: {
      showBalance: true,
      hideSmallBalances: false,
      twoFactorAuth: false
    },
    api: {
      enabled: false,
      apiKey: '',
      apiSecret: '',
      permissions: ['read']
    }
  });

  useEffect(() => {
    const savedSettings = localStorage.getItem('tradingSettings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const saveSettings = () => {
    localStorage.setItem('tradingSettings', JSON.stringify(settings));
    addNotification('Settings saved successfully!', 'success');
  };

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const updateGeneralSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const menuItems = [
    { id: 'general', label: 'General', icon: '⚙️' },
    { id: 'notifications', label: 'Notifications', icon: '🔔' },
    { id: 'trading', label: 'Trading', icon: '💹' },
    { id: 'privacy', label: 'Privacy', icon: '🔒' },
    { id: 'api', label: 'API', icon: '🔑' },
    { id: 'account', label: 'Account', icon: '👤' }
  ];

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Language</label>
        <select
          value={settings.language}
          onChange={(e) => updateGeneralSetting('language', e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="en">English</option>
          <option value="zh">中文</option>
          <option value="es">Español</option>
          <option value="fr">Français</option>
          <option value="ja">日本語</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Display Currency</label>
        <select
          value={settings.currency}
          onChange={(e) => updateGeneralSetting('currency', e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
          <option value="CNY">CNY</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Timezone</label>
        <select
          value={settings.timezone}
          onChange={(e) => updateGeneralSetting('timezone', e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="UTC">UTC</option>
          <option value="EST">EST</option>
          <option value="PST">PST</option>
          <option value="CST">CST</option>
          <option value="IST">IST</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Theme</label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="light"
              checked={!darkMode}
              onChange={() => {
                setDarkMode(false);
                updateGeneralSetting('theme', 'light');
              }}
              className="mr-2"
            />
            <span>Light Mode</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="dark"
              checked={darkMode}
              onChange={() => {
                setDarkMode(true);
                updateGeneralSetting('theme', 'dark');
              }}
              className="mr-2"
            />
            <span>Dark Mode</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-4">
      {Object.entries(settings.notifications).map(([key, value]) => (
        <div key={key} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div>
            <p className="font-semibold capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {key === 'priceAlerts' && 'Get notified when prices reach your targets'}
              {key === 'orderUpdates' && 'Receive updates about your order status'}
              {key === 'newsUpdates' && 'Stay updated with market news'}
              {key === 'emailNotifications' && 'Receive notifications via email'}
            </p>
          </div>
          <button
            onClick={() => updateSetting('notifications', key, !value)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              value ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                value ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      ))}
    </div>
  );

  const renderTradingSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Default Order Type</label>
        <select
          value={settings.trading.defaultOrderType}
          onChange={(e) => updateSetting('trading', 'defaultOrderType', e.target.value)}
          className={`w-full px-4 py-2 rounded-lg border ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
          }`}
        >
          <option value="market">Market</option>
          <option value="limit">Limit</option>
          <option value="stop-loss">Stop Loss</option>
          <option value="take-profit">Take Profit</option>
        </select>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div>
            <p className="font-semibold">Confirm Orders</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Show confirmation dialog before placing orders</p>
          </div>
          <button
            onClick={() => updateSetting('trading', 'confirmOrders', !settings.trading.confirmOrders)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.trading.confirmOrders ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.trading.confirmOrders ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <div>
            <p className="font-semibold">Show Order Book</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Display order book depth</p>
          </div>
          <button
            onClick={() => updateSetting('trading', 'showOrderBook', !settings.trading.showOrderBook)}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              settings.trading.showOrderBook ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                settings.trading.showOrderBook ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Order Book Depth: {settings.trading.depth}
          </label>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={settings.trading.depth}
            onChange={(e) => updateSetting('trading', 'depth', parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );

  const renderPrivacySettings = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div>
          <p className="font-semibold">Show Balance</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Display your account balance</p>
        </div>
        <button
          onClick={() => updateSetting('privacy', 'showBalance', !settings.privacy.showBalance)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings.privacy.showBalance ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.privacy.showBalance ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div>
          <p className="font-semibold">Hide Small Balances</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Hide assets with balance less than $10</p>
        </div>
        <button
          onClick={() => updateSetting('privacy', 'hideSmallBalances', !settings.privacy.hideSmallBalances)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings.privacy.hideSmallBalances ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.privacy.hideSmallBalances ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div>
          <p className="font-semibold">Two-Factor Authentication</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Add an extra layer of security</p>
        </div>
        <button
          onClick={() => updateSetting('privacy', 'twoFactorAuth', !settings.privacy.twoFactorAuth)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings.privacy.twoFactorAuth ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.privacy.twoFactorAuth ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>
    </div>
  );

  const renderAPISettings = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <div>
          <p className="font-semibold">Enable API Access</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Allow programmatic access to your account</p>
        </div>
        <button
          onClick={() => updateSetting('api', 'enabled', !settings.api.enabled)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            settings.api.enabled ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              settings.api.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {settings.api.enabled && (
        <>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">API Key</label>
            <input
              type="password"
              value={settings.api.apiKey}
              onChange={(e) => updateSetting('api', 'apiKey', e.target.value)}
              placeholder="Enter your API key"
              className={`w-full px-4 py-2 rounded-lg border ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">API Secret</label>
            <input
              type="password"
              value={settings.api.apiSecret}
              onChange={(e) => updateSetting('api', 'apiSecret', e.target.value)}
              placeholder="Enter your API secret"
              className={`w-full px-4 py-2 rounded-lg border ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'
              }`}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Permissions</label>
            <div className="space-y-2">
              {['read', 'trade', 'withdraw'].map((permission) => (
                <label key={permission} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={settings.api.permissions.includes(permission)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        updateSetting('api', 'permissions', [...settings.api.permissions, permission]);
                      } else {
                        updateSetting('api', 'permissions', settings.api.permissions.filter(p => p !== permission));
                      }
                    }}
                    className="mr-2"
                  />
                  <span className="capitalize">{permission}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderAccountSettings = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
        <h4 className="font-bold text-yellow-800 dark:text-yellow-200 mb-2">Account Information</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Account Type:</span>
            <span className="font-semibold">Verified</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Member Since:</span>
            <span className="font-semibold">January 2024</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">Verification Level:</span>
            <span className="font-semibold text-green-600 dark:text-green-400">Level 2</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <button className="w-full px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors">
          Export Trading History
        </button>
        <button className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
          Download Account Statement
        </button>
        <button className="w-full px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'trading':
        return renderTradingSettings();
      case 'privacy':
        return renderPrivacySettings();
      case 'api':
        return renderAPISettings();
      case 'account':
        return renderAccountSettings();
      default:
        return renderGeneralSettings();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-accent to-accent-hover bg-clip-text text-transparent">
          Settings
        </h2>
        <button
          onClick={saveSettings}
          className="px-6 py-2 bg-gradient-to-r from-accent to-accent-hover text-white rounded-lg hover:shadow-lg transition-all duration-200 transform hover:scale-105"
        >
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  activeSection === item.id
                    ? 'bg-gradient-to-r from-accent to-accent-hover text-white shadow-lg shadow-accent/30'
                    : darkMode 
                      ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-card dark:shadow-card-dark border border-gray-200 dark:border-dark-border">
            <h3 className="text-xl font-bold mb-6 capitalize">{activeSection} Settings</h3>
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;

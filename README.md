# Crypto Trading Dashboard

A professional cryptocurrency trading dashboard built with React, Vite, and Tailwind CSS, inspired by Binance.

## 🚀 Features

### Core Trading Features
- **Real-time Price Updates** - Live market data simulation
- **Advanced Charting** - Candlestick, line, and area charts with multiple timeframes
- **Order Book** - Real-time bid/ask order book with depth visualization
- **Recent Trades** - Live trade feed with price movements
- **Spot Trading** - Market and limit order placement with balance management
- **Futures Trading** - Leverage trading with position management
- **Market Overview** - Comprehensive market data with search and filtering

### User Experience
- **Authentication System** - Login/signup with session management
- **Dark/Light Mode** - Beautiful theme switching
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Notifications** - Real-time alerts and order updates
- **Settings Panel** - Comprehensive user preferences
- **Watchlist** - Favorite trading pairs management
- **PnL Calculator** - Profit and loss tracking

### Technical Features
- **Modern UI/UX** - Beautiful gradients, animations, and micro-interactions
- **Real-time WebSocket Simulation** - Live data updates
- **Local Storage** - Persistent user data and settings
- **Component Architecture** - Modular, reusable React components
- **Tailwind CSS** - Professional styling with custom themes

## 🛠️ Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS v3.4.0 with custom configuration
- **Charts**: Custom SVG-based trading charts
- **State Management**: React hooks and context
- **Build Tool**: Vite with PostCSS and Autoprefixer

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/muhammad-656/crypto-trading-dashboard.git
cd crypto-trading-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🎯 Usage

### First Time Setup
1. **Create an Account**: Use any email and password to register
2. **Login**: Access your trading dashboard
3. **Explore**: Navigate through different sections using the sidebar

### Trading Features
- **Spot Trading**: Place market and limit orders
- **Futures Trading**: Use leverage for advanced trading
- **Market Analysis**: View charts and market data
- **Portfolio Management**: Track your balances and PnL

### Customization
- **Settings**: Configure preferences, notifications, and API access
- **Themes**: Switch between light and dark modes
- **Watchlist**: Add your favorite trading pairs

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Auth.jsx         # Authentication component
│   ├── Sidebar.jsx      # Navigation sidebar
│   ├── TopBar.jsx       # Header with user menu
│   ├── TradingView.jsx  # Advanced charting
│   ├── MarketOverview.jsx # Market data display
│   ├── SpotTrading.jsx  # Spot trading interface
│   ├── FuturesTrading.jsx # Futures trading
│   ├── OrderBook.jsx    # Order book display
│   ├── RecentTrades.jsx # Recent trades feed
│   ├── Watchlist.jsx    # Favorites management
│   ├── PnLCalculator.jsx # PnL calculator
│   ├── Settings.jsx     # User settings
│   └── NotificationToast.jsx # Notifications
├── hooks/               # Custom React hooks
│   ├── useWebSocket.js  # WebSocket simulation
│   ├── useWallet.js     # Wallet management
│   ├── useNotifications.js # Notification system
│   └── useAuth.js       # Authentication
├── data/                # Static data
│   └── marketData.js    # Market data and pairs
├── App.jsx              # Main application component
├── main.tsx             # Application entry point
└── style.css            # Global styles
```

## 🎨 Features in Detail

### Authentication
- User registration and login
- Session persistence
- Profile management
- Secure logout

### Trading Interface
- Real-time price updates
- Interactive charts with multiple indicators
- Order book with depth visualization
- Trade history and recent trades
- Balance management

### Advanced Features
- Futures trading with leverage
- PnL calculation and tracking
- Price alerts and notifications
- Market data export
- API management

### UI/UX Enhancements
- Smooth animations and transitions
- Hover effects and micro-interactions
- Professional color schemes
- Responsive grid layouts
- Custom scrollbars

## 🔧 Configuration

### Tailwind CSS
The project uses a custom Tailwind configuration with:
- Custom color schemes
- Extended animations
- Custom shadows and gradients
- Responsive breakpoints

### Environment Variables
Create a `.env` file for environment-specific configuration:
```env
VITE_API_URL=your_api_url
VITE_WS_URL=your_websocket_url
```

## 📱 Responsive Design

The dashboard is fully responsive and works on:
- **Desktop** (1200px+): Full-featured trading interface
- **Tablet** (768px-1199px): Optimized layout with collapsible sidebar
- **Mobile** (320px-767px): Touch-optimized interface

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by Binance trading interface
- Built with modern web technologies
- Icons and emojis from Unicode and Noto Color Emoji

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Check the documentation for common issues
- Review the code comments for implementation details

---

**Happy Trading! 🚀💰**

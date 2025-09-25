# Crypto Portfolio Tracker

A modern web application for tracking cryptocurrency trades and swaps built with Next.js, Prisma, and TypeScript.

## 🚀 Features

- **Token Swap Tracking**: Record trades between different cryptocurrencies
- **Multi-Currency Support**: Track prices in USD, EUR, and BTC
- **Comprehensive Data**: Store token symbols, blockchain networks, shares, and prices
- **Wallet Integration**: Associate trades with specific wallets
- **Responsive Design**: Clean, mobile-friendly interface with Tailwind CSS
- **Real-time Updates**: Instant form updates and data persistence

## 📋 Table of Contents

- [Installation](#installation)
- [Database](#database)
- [API](#api)
- [Components](#components)
- [Types](#types)
- [Pages](#pages)
- [Tech Stack](#tech-stack)

## 🛠️ Installation

### Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- Git

### Setup

1. **Clone the repository**
```bash
git clone https://github.com/5m1Ly/crypto-tracker.git
cd crypto-tracker
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Environment setup**
```bash
cp .env.example .env
```
Add your database URL to `.env`:
```env
DATABASE_URL="file:./dev.db"
```

4. **Database setup**
```bash
# Generate Prisma client
pnpm dlx prisma generate

# Run database migrations
pnpm dlx prisma migrate dev

# (Optional) View database in Prisma Studio
pnpm dlx prisma studio
```

5. **Start development server**
```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 🗄️ Database

### Schema Overview

The application uses **SQLite** with **Prisma ORM** for data persistence.

#### Trade Model
```prisma
model Trade {
  id String @id @default(cuid())
  
  // Input Token (what you're selling)
  inputTokenAbbr   String  // Token symbol (e.g., "USDT")
  inputTokenChain  String  // Blockchain (e.g., "Ethereum") 
  inputTokenShares Float   // Token quantity
  inputTokenUSD    Float   // USD price per token
  inputTokenEUR    Float   // EUR price per token
  inputTokenBTC    Float   // BTC price per token
  
  // Output Token (what you're buying)
  outputTokenAbbr   String  // Token symbol (e.g., "ETH")
  outputTokenChain  String  // Blockchain (e.g., "Ethereum")
  outputTokenShares Float   // Token quantity received
  outputTokenUSD    Float   // USD price per token
  outputTokenEUR    Float   // EUR price per token  
  outputTokenBTC    Float   // BTC price per token
  
  // Metadata
  wallet    String?  // Wallet identifier (optional)
  timestamp DateTime // Trade execution time
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### Database Operations

```bash
# Apply schema changes
pnpm dlx prisma migrate dev --name "migration_name"

# Reset database
pnpm dlx prisma migrate reset

# View data
pnpm dlx prisma studio
```

## 🔌 API

### Endpoints

#### GET `/api/trades`
Retrieve all trades, ordered by creation date (newest first).

**Response:**
```json
[
  {
    "id": "clq1...",
    "inputTokenAbbr": "USDT",
    "inputTokenChain": "Ethereum",
    "inputTokenShares": 1000,
    "inputTokenUSD": 1.00,
    "inputTokenEUR": 0.95,
    "inputTokenBTC": 0.000025,
    "outputTokenAbbr": "ETH", 
    "outputTokenChain": "Ethereum",
    "outputTokenShares": 0.4,
    "outputTokenUSD": 2500.00,
    "outputTokenEUR": 2375.00,
    "outputTokenBTC": 0.0625,
    "wallet": "MetaMask",
    "timestamp": "2025-09-25T14:30:00Z",
    "createdAt": "2025-09-25T14:35:00Z",
    "updatedAt": "2025-09-25T14:35:00Z"
  }
]
```

#### POST `/api/trades`
Create a new trade record.

**Request Body:**
```json
{
  "inputTokenAbbr": "USDT",
  "inputTokenChain": "Ethereum", 
  "inputTokenShares": "1000",
  "inputTokenUSD": "1.00",
  "inputTokenEUR": "0.95",
  "inputTokenBTC": "0.000025",
  "outputTokenAbbr": "ETH",
  "outputTokenChain": "Ethereum",
  "outputTokenShares": "0.4", 
  "outputTokenUSD": "2500.00",
  "outputTokenEUR": "2375.00",
  "outputTokenBTC": "0.0625",
  "wallet": "MetaMask",
  "date": "2025-09-25",
  "time": "14:30:00"
}
```

#### PUT `/api/trades/[id]`
Update an existing trade.

#### DELETE `/api/trades/[id]`
Delete a trade by ID.

## 🧩 Components

### Component Structure
```
src/
├── components/          # Reusable UI components (currently unused)
├── app/
│   ├── layout.tsx      # Root layout with global styles
│   ├── page.tsx        # Landing page  
│   └── trades/
│       └── page.tsx    # Main trades management interface
```

### Key Components

#### `TradesPage` (`/src/app/trades/page.tsx`)
The main application interface featuring:

- **Trade Form**: 8-column responsive grid for input/output token data
- **Trade List**: Table view of all recorded trades
- **CRUD Operations**: Create, read, update, delete functionality
- **Responsive Design**: Mobile-first approach with breakpoints

**Grid Layout:**
```
| col 1-2 | col 3-8 |
|---------|---------|  
| Symbol  | Shares  |
| Chain   | BTC|EUR|USD |
```

## 📘 Types

### Core Interfaces

#### `Trade` (`/src/types/trade.ts`)
```typescript
interface Trade {
  id: string;
  
  // Input Token
  inputTokenAbbr: string;
  inputTokenChain: string; 
  inputTokenShares: number;
  inputTokenUSD: number;
  inputTokenEUR: number;
  inputTokenBTC: number;
  
  // Output Token  
  outputTokenAbbr: string;
  outputTokenChain: string;
  outputTokenShares: number;
  outputTokenUSD: number;
  outputTokenEUR: number;
  outputTokenBTC: number;
  
  // Metadata
  wallet?: string | null;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}
```

#### `TradeFormData`
```typescript
interface TradeFormData {
  // Input Token (strings for form handling)
  inputTokenAbbr: string;
  inputTokenChain: string;
  inputTokenShares: string;
  inputTokenUSD: string;
  inputTokenEUR: string; 
  inputTokenBTC: string;
  
  // Output Token
  outputTokenAbbr: string;
  outputTokenChain: string;
  outputTokenShares: string;
  outputTokenUSD: string;
  outputTokenEUR: string;
  outputTokenBTC: string;
  
  // Metadata
  wallet?: string;
  date: string;      // YYYY-MM-DD format
  time: string;      // HH:MM:SS format
}
```

## 📄 Pages

### `/` - Landing Page
Basic welcome page with navigation to trades functionality.

### `/trades` - Trade Management
Comprehensive interface for managing cryptocurrency trades:

**Features:**
- **Form Sections:**
  - 📊 Swap Details (wallet, date, time) 
  - 📤 Input Token (what you're selling)
  - 📥 Output Token (what you're receiving)

- **Data Fields:**
  - Token symbols and blockchain networks
  - Precise share quantities  
  - Multi-currency pricing (USD, EUR, BTC)
  - Timestamp with date/time separation
  - Optional wallet identification

- **Trade History:**
  - Sortable table view
  - In-line edit/delete actions
  - Responsive design
  - Value calculations and formatting

## 🔧 Tech Stack

### Frontend
- **[Next.js 15.5.4](https://nextjs.org)** - React framework with App Router
- **[React 19.1.0](https://react.dev)** - UI library
- **[TypeScript 5](https://www.typescriptlang.org)** - Type-safe JavaScript
- **[Tailwind CSS 4](https://tailwindcss.com)** - Utility-first styling
- **[Turbopack](https://turbo.build/pack)** - Fast bundler for development

### Backend  
- **[Prisma 6.16.2](https://www.prisma.io)** - Type-safe database ORM
- **SQLite** - Lightweight database for development
- **Next.js API Routes** - Serverless API endpoints

### Development
- **[ESLint 9](https://eslint.org)** - Code linting
- **[pnpm](https://pnpm.io)** - Fast package manager
- **Prisma Studio** - Database management GUI

## 🚀 Deployment

### Build for Production
```bash
pnpm build
pnpm start
```

### Deploy to Vercel
This project is optimized for deployment on [Vercel](https://vercel.com):

1. Push code to GitHub
2. Import project in Vercel dashboard  
3. Set environment variables
4. Deploy automatically

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is private and proprietary.

---

**Built with ❤️ by [5m1Ly](https://github.com/5m1Ly)**

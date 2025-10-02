# Sales Dashboard

A professional sales analytics dashboard built with Next.js 15, featuring interactive data visualization and filtering capabilities. This application demonstrates modern React development practices with atomic component architecture and comprehensive data visualization.

## 🚀 Live Demo

**[View Live Application on Vercel](https://your-vercel-deployment-link.vercel.app)**

> **Note**: Replace the placeholder link above with your actual Vercel deployment URL after deployment.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Deployment](#deployment)
- [Architecture Decisions](#architecture-decisions)
- [Screenshots](#screenshots)
- [Contributing](#contributing)

## 📊 Overview

This dashboard provides comprehensive sales analytics for the years 2022-2024, featuring interactive charts, custom filtering, and responsive design. Built following atomic design principles, the application demonstrates professional React development practices with TypeScript, modern styling, and optimized performance.

### Key Capabilities
- **Interactive Data Visualization**: Bar, Line, and Pie charts using Recharts
- **Custom Filtering**: Sales threshold filtering with real-time updates
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Year-based Analysis**: Focus on 2022, 2023, and 2024 sales data
- **Professional UI/UX**: Clean, modern interface with Tailwind CSS

## ✨ Features

### Core Functionality
- **Multi-Chart Visualization**: Switch between Bar, Line, and Pie charts
- **Dynamic Year Selection**: View all years or filter by specific year (2022-2024)
- **Custom Sales Threshold**: Set minimum sales amount for data filtering
- **Real-time Updates**: Instant chart updates when filters change
- **Currency Formatting**: Professional USD currency display

### Technical Features
- **Server-Side Rendering**: Next.js 15 App Router with TypeScript
- **API Integration**: RESTful API endpoint for data fetching
- **Error Handling**: Comprehensive error states and loading indicators
- **Performance Optimized**: Code splitting and efficient re-rendering
- **Accessibility**: ARIA labels and keyboard navigation support

## 🛠 Tech Stack

### Frontend
- **Next.js 15.5.4** - React framework with App Router
- **React 19.1.0** - UI library with latest features
- **TypeScript 5** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework

### Data Visualization
- **Recharts 3.2.1** - Composable charting library
- **Responsive Charts** - Mobile-optimized visualizations

### Development Tools
- **Node.js 18+** - JavaScript runtime
- **npm/pnpm** - Package management
- **ESLint & Prettier** - Code quality and formatting

## 📋 Prerequisites

Before running this project, ensure you have the following installed:

- **Node.js**: Version 18.17.0 or higher
- **npm**: Version 9.6.7 or higher (or pnpm 8.0.0+)
- **Git**: For version control

### Verify Installation
```bash
node --version  # Should be 18.17.0+
npm --version   # Should be 9.6.7+
git --version   # Any recent version
```

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/my-dashboard.git
cd my-dashboard
```

### 2. Install Dependencies
```bash
# Using npm
npm install

# Or using pnpm (recommended)
pnpm install
```

### 3. Environment Setup
Create a `.env.local` file in the root directory:
```bash
# Optional: Add any environment variables here
NEXT_PUBLIC_APP_NAME=Sales Dashboard
```

### 4. Run Development Server
```bash
# Using npm
npm run dev

# Or using pnpm
pnpm dev
```

### 5. Access the Application
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
my-dashboard/
├── app/
│   ├── api/
│   │   └── sales/
│   │       └── route.ts          # API endpoint for sales data
│   ├── dashboard/
│   │   └── page.tsx              # Main dashboard page
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout component
│   └── page.tsx                  # Home page
├── public/
│   └── sales.json                # Sales data (2022-2024)
├── package.json                  # Dependencies and scripts
├── tailwind.config.js            # Tailwind configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

### Component Architecture
The application follows atomic design principles:

- **Atoms**: Basic UI elements (buttons, inputs, labels)
- **Molecules**: Simple combinations (filter controls, chart selectors)
- **Organisms**: Complex components (chart container, data table)
- **Templates**: Page layouts (dashboard layout)
- **Pages**: Complete views (dashboard page)

## 🔌 API Documentation

### GET /api/sales

Returns sales data for the years 2022-2024.

**Response Format:**
```json
[
  {
    "year": 2022,
    "total_sales": 3516979.54
  },
  {
    "year": 2023,
    "total_sales": 4724162.60
  },
  {
    "year": 2024,
    "total_sales": 1791486.71
  }
]
```

**Error Handling:**
- Returns 500 status code for file read errors
- Includes error message in response body

## 💻 Development

### Available Scripts

```bash
# Development server with Turbopack
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Type checking
npx tsc --noEmit

# Lint code
npx eslint . --ext .ts,.tsx
```

### Code Quality Standards

- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured for React and Next.js best practices
- **Prettier**: Consistent code formatting
- **Component Structure**: Atomic design principles
- **Error Handling**: Comprehensive error boundaries and states

## 🚀 Deployment

### Vercel Deployment (Recommended)

1. **Connect Repository**
   - Push code to GitHub
   - Connect repository to Vercel

2. **Configure Build Settings**
   ```bash
   Build Command: npm run build
   Output Directory: .next
   Install Command: npm install
   ```

3. **Environment Variables**
   - Add any required environment variables in Vercel dashboard

4. **Deploy**
   - Automatic deployment on git push
   - Manual deployment available

### Alternative Deployment Options

- **Netlify**: Similar process with different build settings
- **Railway**: Container-based deployment
- **Self-hosted**: Docker containerization

## 🏗 Architecture Decisions

### Why Next.js 15?
- **App Router**: Modern routing with improved performance
- **Server Components**: Better SEO and initial load times
- **Built-in Optimization**: Image optimization, code splitting
- **TypeScript Support**: First-class TypeScript integration

### Why Recharts?
- **React Native**: Built specifically for React
- **Responsive**: Automatic responsive behavior
- **Customizable**: Extensive customization options
- **Performance**: Optimized for large datasets

### Why Tailwind CSS?
- **Utility-First**: Rapid development with consistent design
- **Responsive**: Mobile-first responsive design
- **Customizable**: Easy theme customization
- **Performance**: Purged CSS for optimal bundle size

### State Management Approach
- **React Hooks**: useState and useEffect for local state
- **No External State Library**: Simple state management for this scope
- **Future Scalability**: Easy migration to Redux/Zustand if needed

## 📸 Screenshots

### Dashboard Overview
![Dashboard Main View](https://via.placeholder.com/800x400/4f46e5/ffffff?text=Sales+Dashboard+Main+View)

### Chart Types
![Bar Chart](https://via.placeholder.com/400x300/10b981/ffffff?text=Bar+Chart)
![Line Chart](https://via.placeholder.com/400x300/f59e0b/ffffff?text=Line+Chart)
![Pie Chart](https://via.placeholder.com/400x300/ef4444/ffffff?text=Pie+Chart)

### Mobile Responsive
![Mobile View](https://via.placeholder.com/300x600/8b5cf6/ffffff?text=Mobile+View)

> **Note**: Replace placeholder images above with actual screenshots of your application after deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For questions or support, please:
- Open an issue on GitHub
- Contact: [your-email@example.com]
- Documentation: [Link to detailed docs]

---

**Built with ❤️ using Next.js 15, TypeScript, and Tailwind CSS**

## 📊 Data Source

This project uses sales data aggregated from the **Sample Superstore** dataset available on Kaggle:
- **Dataset**: [Sample Superstore Dataset](https://www.kaggle.com/datasets/vivek468/superstore-dataset-final)
- **Data Processing**: Raw transaction data aggregated to yearly totals
- **Years Covered**: 2022, 2023, 2024
- **Data Format**: JSON file served via API endpoint

### Sample Data Structure
```json
[
  { "year": 2022, "total_sales": 3516979.54 },
  { "year": 2023, "total_sales": 4724162.60 },
  { "year": 2024, "total_sales": 1791486.71 }
]
```
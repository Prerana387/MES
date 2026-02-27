# MES Dashboard - Project Index

## 📋 Project Overview

**Project Name:** MES Dashboard (Manufacturing Execution System)  
**Technology Stack:** React + Vite  
**Version:** 0.0.0  
**Type:** Manufacturing Dashboard Application

### Purpose
A real-time manufacturing execution system dashboard that displays machine status, production counts, and operational metrics. The system is designed to monitor manufacturing equipment with live updates and visual status indicators.

---

## 🏗️ Project Structure

```
MES/
├── public/                 # Static assets
├── src/                    # Source code
│   ├── assets/            # Images, fonts, etc.
│   ├── components/        # React components
│   │   ├── MachineCard.jsx      # Machine status card component
│   │   ├── MachineCard.css      # Machine card styling
│   │   ├── Navbar.jsx           # Top navigation bar
│   │   ├── Navbar.css           # Navbar styling
│   │   ├── Sidebar.jsx          # Left sidebar navigation
│   │   └── Sidebar.css          # Sidebar styling
│   ├── data/              # Data files and mock data
│   ├── App.jsx            # Main application component
│   ├── App.css            # Main app styling
│   ├── main.jsx           # Application entry point
│   └── index.css          # Global styles
├── .gitignore             # Git ignore rules
├── eslint.config.js       # ESLint configuration
├── index.html             # HTML entry point
├── package.json           # Project dependencies
├── package-lock.json      # Locked dependencies
├── vite.config.js         # Vite configuration
└── README.md              # Project documentation
```

---

## 📦 Dependencies

### Production Dependencies
- **react** (^19.2.0) - UI library
- **react-dom** (^19.2.0) - React DOM rendering

### Development Dependencies
- **vite** (^7.3.1) - Build tool and dev server
- **@vitejs/plugin-react** (^5.1.1) - React plugin for Vite
- **eslint** (^9.39.1) - Code linting
- **eslint-plugin-react-hooks** (^7.0.1) - React hooks linting
- **eslint-plugin-react-refresh** (^0.4.24) - React refresh linting
- **@types/react** (^19.2.7) - React TypeScript definitions
- **@types/react-dom** (^19.2.3) - React DOM TypeScript definitions

---

## 🎯 Core Features

### Current Implementation
1. **Machine Status Display**
   - Real-time machine information cards
   - Machine name and image display
   - Production counter with live updates
   - Start/end timer tracking

2. **Navigation System**
   - Top navigation bar (Navbar)
   - Left sidebar for menu options
   - Responsive layout structure

3. **Dashboard Layout**
   - Grid-based machine card display
   - Flexible component architecture
   - Modern, clean UI design

### Planned Features (Based on Conversation History)
- Production count tracking
- Data visualization (graphs and pie charts)
- Detailed data information page
- Real-time data updates (hourly)
- Data filtering (last hour updates)
- Multiple machine monitoring

---

## 🔧 Component Architecture

### App.jsx (Main Component)
- **Purpose:** Root application component
- **Responsibilities:**
  - Layout orchestration
  - Component composition
  - Mock data management (temporary)
- **Child Components:** Navbar, Sidebar, MachineCard

### MachineCard Component
- **File:** `src/components/MachineCard.jsx`
- **Styling:** `src/components/MachineCard.css`
- **Props:**
  - `machineName` - Display name of the machine
  - `machineImage` - Machine image URL
  - `initialCounter` - Starting production count
- **Features:**
  - Live counter display
  - Timer functionality
  - Status indicators
  - Image rendering

### Navbar Component
- **File:** `src/components/Navbar.jsx`
- **Styling:** `src/components/Navbar.css`
- **Purpose:** Top navigation bar for the application

### Sidebar Component
- **File:** `src/components/Sidebar.jsx`
- **Styling:** `src/components/Sidebar.css`
- **Purpose:** Left navigation menu

---

## 🎨 Styling Architecture

### Global Styles
- **index.css** - Base styles, CSS variables, resets
- **App.css** - Main layout and container styles

### Component Styles
Each component has its own CSS file following the pattern:
- `ComponentName.jsx` → `ComponentName.css`

### Design System
- Modern, clean interface
- Responsive grid layout
- Card-based UI components
- Professional color scheme

---

## 🚀 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

---

## 📊 Data Flow

### Current State (Mock Data)
```javascript
const MOCK_MACHINE = {
  name: "CNC Milling Station A-1",
  image: "https://placehold.co/600x400/png?text=CNC+Machine+01",
  counter: 1250
};
```

### Future API Integration Points
Based on the provided JSON structure, the application will integrate with:
- Machine status API
- Real-time production data
- Machine image endpoints
- Run history and timestamps

---

## 🔄 Development Workflow

### Current Phase
✅ Project setup complete  
✅ Basic component structure implemented  
✅ Mock data integration  
✅ UI/UX foundation established  

### Next Steps
1. API integration for real machine data
2. Implement data visualization components
3. Add filtering and search functionality
4. Real-time update mechanism
5. Detailed machine information pages

---

## 📝 API Data Structure Reference

Based on the provided JSON, the expected data structure includes:

```javascript
{
  machine_id: "MACH-XXXXXXXX",
  machine_name: "press_machine_X",
  machine_image: "base64_encoded_image_string",
  ingest_path: "/press-XX",
  status: "RUNNING" | "STOPPED",
  current_run: {
    start_time: "ISO_8601_timestamp",
    total_count: number,
    last_activity_time: "ISO_8601_timestamp",
    end_time: "ISO_8601_timestamp" | null
  }
}
```

---

## 🛠️ Configuration Files

### vite.config.js
- Vite build configuration
- React plugin setup

### eslint.config.js
- Code quality rules
- React-specific linting
- Hook rules enforcement

### package.json
- Project metadata
- Dependencies management
- Script definitions

---

## 📚 Related Documentation

- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vite.dev/)
- [ESLint Documentation](https://eslint.org/)

---

## 🎯 Key Design Decisions

1. **Vite over Create React App**
   - Faster development server
   - Better build performance
   - Modern tooling

2. **Component-Based Architecture**
   - Reusable UI components
   - Separation of concerns
   - Easy maintenance and testing

3. **CSS Modules Approach**
   - Component-scoped styling
   - Prevents style conflicts
   - Better organization

4. **Mock Data First**
   - Develop UI independently
   - Easy to swap with real API
   - Faster prototyping

---

## 🔍 Quick Reference

### File Locations
- **Entry Point:** `src/main.jsx`
- **Root Component:** `src/App.jsx`
- **Components:** `src/components/`
- **Styles:** Component-specific CSS files
- **Assets:** `src/assets/`

### Development URLs
- **Dev Server:** `http://localhost:5173` (default Vite port)
- **Preview:** Available after `npm run build` and `npm run preview`

---

## 📅 Version History

### v0.0.0 (Current)
- Initial project setup
- Basic component structure
- Mock data integration
- Core UI implementation

---

## 🤝 Contributing Guidelines

1. Follow the existing component structure
2. Maintain CSS file naming conventions
3. Use ESLint rules for code quality
4. Test components with mock data before API integration
5. Keep components focused and reusable

---

**Last Updated:** February 9, 2026  
**Maintained By:** Project Team  
**Status:** Active Development

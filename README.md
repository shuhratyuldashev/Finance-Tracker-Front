# Finance Tracker

**A minimalist, designer-grade expense tracker built for speed and clarity.**

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

FinTrack is a sophisticated personal finance dashboard that balances high-performance data management with a premium UI/UX experience. Inspired by the **Vercel** and **Linear** aesthetic, it features a native dark mode, smooth micro-animations, and intuitive financial visualizations.

---

## ✨ Key Features

-   **🎯 Precision Tracking** – Effortlessly log income and expenses with a streamlined modal interface.
-   **🌓 Adaptive Theme** – Native support for Light and Dark modes with system preference detection.
-   **📊 Visual Insights** – Real-time data visualization using Chart.js (Doughnut & Pie charts).
-   **🔐 Secure Auth** – JWT-based authentication flow with protected dashboard routes.
-   **⚡ Performance First** – Built with Vite, Tailwind CSS, and optimized React hooks for zero-lag interactions.

---



## Tech Stack

-   **Frontend:** React 18 (TypeScript)
-   **Styling:** Tailwind CSS
-   **Icons:** Lucide React
-   **Charts:** Chart.js + React-Chartjs-2
-   **State & Logic:** Context API for Theme, Axios for API calls
-   **Backend (Required):** Express.js / Node.js API (running on `localhost:3000`)

---

## Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/yourusername/fintrack.git](https://github.com/yourusername/fintrack.git)
cd fintrack```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

## Project Structure
```Plaintext
src/
├── components/
│   ├── ui/             # Reusable atomic components
│   └── transactions/   # Feature-specific logic (Forms, Lists, Charts)
├── context/
│   └── ThemeProvider   # Dark/Light mode logic
├── pages/
│   ├── Auth            # Designer-grade Login/Register
│   └── Home            # The main dashboard
└── App.tsx             # Route management
```
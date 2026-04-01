# FinDash - Modern Finance Dashboard

A clean, modern, and responsive financial dashboard built with React, Tailwind CSS, and Recharts.

## Features

- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile.
- **Modern 3D UI**: Custom theme with "dark black" and "solid beige" color palette, featuring 3D-style shadows and transitions.
- **Summary Cards**: Real-time calculation of Total Balance, Income, and Expenses.
- **Interactive Charts**:
  - **Income vs Expenses Area Chart**: Visualize monthly trends.
  - **Category Distribution Pie Chart**: Understand spending habits.
- **Transaction Management**:
  - Search and filter transactions by type (Income/Expense).
  - Sort by date or amount.
  - Role-based access: Admins can add new transactions via a modal form.
- **Insights Section**: Automatic calculation of highest spending category, latest activity, and transaction counts.
- **Dark Mode**: Toggle between Dark (Black) and Light (Beige) themes.
- **Persistence**: Data and theme preferences are saved in `localStorage`.

## Tech Stack

- **React (Vite)**: Frontend framework.
- **Tailwind CSS**: Utility-first styling with custom theme variables.
- **Recharts**: Data visualization library.
- **Lucide React**: Icon set.
- **Motion (Framer Motion)**: Smooth animations and transitions.
- **Context API**: State management for transactions and roles.

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## Role-Based UI Simulation

- **Viewer**: Can view the dashboard, insights, and transactions.
- **Admin**: Can additionally add new transactions using the "Add Transaction" button.

Use the role switcher in the header to toggle between roles.

## Theme

The application uses a custom theme defined in `src/index.css`.
- **Primary Color**: Solid Beige (`#c29f70`)
- **Dark Mode**: Deep Black (`#0a0a0a`)
- **Light Mode**: Soft Beige (`#fdfaf6`)
- **3D Effect**: Custom shadows and active state transforms for a tactile feel.

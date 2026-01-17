# The Freedom Alpha 🦅

> "High-Signal Financial Intelligence for the Sovereign Individual."

A deployable financial dashboard tracking the correlation between the US Market (S&P 500) and the Taiwan Market (TAIEX), alongside a personal "Financial Freedom" progress bar.

## Features

- **Market Heat**: 30-day rolling Pearson correlation between $SPY and $EWT.
    - **Highly Coupled (>0.8)**: Warning status.
    - **Diversified (<0.3)**: Optimal status (Emerald Green).
- **Freedom Tracker**: Interactive progress bar for your "Walk Away" number.
- **Silicon Valley Midnight Theme**: Deep grays, high contrast, non-distractive UI.
- **Bento Grid Layout**: Responsive, clean, information-dense.
- **Isomorphic Data Fetching**: Server-side data gathering via `yahoo-finance2`.

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Data**: Yahoo Finance API
- **Deployment**: Vercel

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Deployment

Designed for one-click deployment on Vercel.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Ffreedom-alpha)

## License

MIT

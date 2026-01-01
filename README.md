# Reviewy - Premium Review Marketplace

A modern, responsive landing page for a review marketplace service built with Next.js, Radix UI, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern, Trustpilot-inspired design
- 📱 Fully mobile responsive
- 🎭 Smooth animations with Framer Motion
- 💰 Interactive pricing calculator with bulk discounts
- 🎯 Clean component architecture
- ⚡ Built with Next.js 14 and TypeScript
- 🎨 Styled with Tailwind CSS v3
- 🧩 UI components with Radix UI

## Pricing Structure

### Standard (Under 50 reviews)
- Normal Review: $10/review
- Verified Review: $15/review

### Bulk Discount (50+ reviews)
- Normal Review: $6/review
- Verified Review: $8/review

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **Icons**: Radix Icons

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/
│   │   └── button.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── WhyUs.tsx
│   ├── PricingCalculator.tsx
│   ├── HowItWorks.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── CTA.tsx
│   └── Footer.tsx
└── lib/
    └── utils.ts
```

## Deployment

This project is ready to be deployed on Vercel, Netlify, or any other Next.js hosting platform.

```bash
npm run build
```

## License

MIT


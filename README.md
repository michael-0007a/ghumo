# Ghumo

Ghumo is an AI travel planner that generates personalized day-by-day itineraries with smart budgeting and contextual local tips. Built with Next.js 14, TypeScript, Supabase, and Gemini.

## ✨ Features

- **AI-Powered Planning**: Intelligent itinerary generation
- **Personalized**: Tailored by trip type, budget, interests, preferences
- **Budget Tracking**: Indian Rupee (₹) cost estimates
- **User Authentication**: Secure accounts with Supabase
- **Responsive Design**: Great on desktop, tablet, mobile
- **Modern UI**: Framer Motion + Tailwind CSS animations

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, React 18
- **Styling**: Tailwind CSS, shadcn/ui
- **AI**: Google Gemini (direct)
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- Supabase account (free at supabase.com)
- Gemini API key (Google AI Studio)

## 🛠️ Installation

```bash
git clone <repository-url>
cd ghumo
npm install
cp env.example .env.local
npm run dev
```

Open http://localhost:3000

## 📁 Project Structure

```
ghumo/
  app/
  components/
  lib/
  public/
  README.md
```

## 💡 Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
GEMINI_API_KEY=your-gemini-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Deployment

Deploy to Vercel: connect repo, add env vars, `npm run build`.

## 📝 License

Proprietary – all rights reserved. Rename or adapt internally as needed.

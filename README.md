# AI Movie Insight Builder

A full-stack web application that takes a movie name or IMDb ID and displays detailed movie information along with AI-powered audience sentiment analysis.

## Highlights (Creativity & Beyond Requirements)

| Feature | Description |
|---|---|
| **Search by Movie Name** | Type any movie name — live autocomplete dropdown with poster thumbnails, powered by OMDB search API. Also accepts direct IMDb IDs. |
| **Typewriter Effect** | AI sentiment summary animates in character-by-character with a blinking cursor |
| **Animated Sentiment Gauge** | SVG semi-circle arc fills proportionally to confidence, color-coded by sentiment |
| **Keyboard Shortcut (⌘K)** | Instantly focuses the search bar — shown as a badge next to the input |
| **Dark / Light Mode** | Persistent theme toggle with smooth transitions across all UI elements |
| **Two-Phase Loading** | Movie details appear instantly while AI analysis loads in the background |
| **Review Scraping** | Automatically scrapes IMDb audience reviews to feed into the AI model |
| **Search History** | Recent searches saved in localStorage with poster thumbnails for quick re-access |

## Features

- **Movie Details**: Displays title, poster, cast, release year, rating, plot summary, awards, and ratings from multiple sources (IMDb, Rotten Tomatoes, Metacritic)
- **AI Sentiment Analysis**: Uses Groq (Llama 3.3 70B) to analyze audience reviews and provide sentiment classification (positive / mixed / negative), a summary, key themes, and a confidence score
- **Search by Name or ID**: Supports both movie name autocomplete and direct IMDb ID entry
- **Autocomplete Dropdown**: Live search suggestions with poster thumbnails as you type
- **Animated Sentiment Gauge**: SVG semi-circle gauge visualizing sentiment confidence
- **Typewriter Effect**: AI summary text animates in character-by-character
- **Keyboard Shortcut**: `⌘K` / `Ctrl+K` to instantly focus the search bar
- **Review Scraping**: Automatically retrieves audience reviews from IMDb to feed into the AI analysis
- **Search History**: Recent searches are saved locally for quick re-access
- **Dark / Light Mode**: Toggle between themes with a persistent preference
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Animations**: Smooth transitions and loading states powered by Framer Motion
- **Input Validation**: Validates input with clear error messages
- **Error Handling**: Graceful handling of network errors, invalid IDs, and API failures

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16 (App Router)** | Full-stack React framework with server-side API routes |
| **TypeScript** | Type safety and better developer experience |
| **Tailwind CSS v4** | Utility-first styling with responsive design |
| **Framer Motion** | Animations and smooth transitions |
| **OMDB API** | Movie metadata (title, cast, poster, ratings, plot) |
| **Groq API (Llama 3.3 70B)** | Audience sentiment analysis and summarization |
| **Jest + React Testing Library** | Unit testing |

### Why This Stack?

- **Next.js** provides both frontend and backend in one framework, eliminating the need for a separate Node.js server. The App Router offers modern React patterns (server components, route handlers).
- **TypeScript** ensures type safety across the full stack, catching errors at build time.
- **Tailwind CSS v4** enables rapid UI development with built-in responsive utilities — no separate CSS files needed.
- **Framer Motion** adds a premium feel through smooth animations without heavy configuration.
- **Groq (Llama 3.3 70B)** provides high-quality sentiment analysis with a free tier (14,400 requests/day) and fast inference times. Uses the OpenAI-compatible SDK for easy integration.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- An OMDB API key (free at https://www.omdbapi.com/apikey.aspx)
- A Groq API key (free at https://console.groq.com)

### Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd ai-movie-insight
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:
   ```
   OMDB_API_KEY=your_omdb_api_key_here
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Tests

```bash
npm test
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── movie/route.ts      # Movie details endpoint
│   │   ├── analyze/route.ts    # AI sentiment analysis endpoint
│   │   └── search/route.ts     # Movie name search/autocomplete endpoint
│   ├── globals.css             # Global styles (dark + light themes)
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main page (client component, state machine)
├── components/
│   ├── SearchBar.tsx           # Search input with autocomplete & ⌘K shortcut
│   ├── MovieCard.tsx           # Movie details display
│   ├── SentimentCard.tsx       # AI sentiment analysis display
│   ├── SentimentGauge.tsx      # Animated SVG semi-circle gauge
│   ├── TypewriterText.tsx      # Character-by-character text reveal animation
│   ├── ThemeToggle.tsx         # Dark/light mode toggle
│   ├── LoadingSkeleton.tsx     # Loading placeholder animations
│   └── RecentSearches.tsx      # Search history from localStorage
├── lib/
│   ├── omdb.ts                 # OMDB API + IMDb review scraping
│   ├── openai.ts               # Groq/Llama sentiment analysis (OpenAI SDK)
│   └── validation.ts           # IMDb ID validation utilities
├── types/
│   └── index.ts                # TypeScript interfaces
└── __tests__/
    ├── SearchBar.test.tsx      # SearchBar component tests
    └── validation.test.ts      # Validation utility tests
```

## Assumptions

- The OMDB API free tier (1,000 requests/day) is sufficient for this use case
- Groq's free tier (14,400 requests/day) is used; the Llama 3.3 70B model provides quality comparable to GPT-4 for sentiment analysis tasks
- IMDb review scraping may not always return results due to bot protection; the AI analysis gracefully falls back to using available rating data and metadata
- The app uses a dark theme by default as it aligns with the premium, modern design goal; light mode is available via the toggle
- Search history is stored in localStorage (client-side only, no persistence across devices)
- Movie name search resolves to the top OMDB result; for precision, users can enter the exact IMDb ID

## Deployment

Deployed on **Vercel**. Environment variables (`OMDB_API_KEY`, `GROQ_API_KEY`) are configured in the Vercel project settings.

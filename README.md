# Web Dashboard

A personal dashboard built with Next.js, TypeScript, and Tailwind CSS. Displays current weather, an inspirational quote, and a task manager — all in one clean, responsive page.

## Features

- **Weather Widget** — search any city and see temperature, feels-like, description, humidity, and wind speed (powered by OpenWeatherMap)
- **Quote Widget** — fetch a random inspirational quote on load or on demand (powered by quotable.io)
- **Task List** — add, complete, and delete tasks; persisted in `localStorage` with no backend required

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env.local` file in the project root:

```bash
OPENWEATHERMAP_API_KEY=your_api_key_here
```

Get a free API key at [openweathermap.org/api](https://openweathermap.org/api).

> **Note:** The weather widget shows a friendly error message if the key is missing, so the rest of the dashboard still works without it.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── weather/route.ts   # Proxies OpenWeatherMap API
│   │   └── quotes/route.ts    # Proxies quotable.io API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx               # Main dashboard page
├── components/
│   ├── WeatherWidget.tsx      # Weather display + city search
│   ├── QuoteWidget.tsx        # Random quote display
│   └── TaskList.tsx           # Add / complete / delete tasks
└── types/
    └── index.ts               # Shared TypeScript types
```

## Extending

- **Add more widgets** — create a new file in `src/components/` and import it in `page.tsx`
- **Persist tasks server-side** — replace the `localStorage` calls in `TaskList.tsx` with API calls to a database
- **Add more API routes** — add a new folder under `src/app/api/`
- **Change the default city** — update the initial state in `WeatherWidget.tsx`

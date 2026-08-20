# Social Media Dashboard

A responsive social media dashboard built with React and Vite. The dashboard presents follower totals and platform-specific engagement metrics for Facebook, Twitter, Instagram, and YouTube, with a persistent light and dark theme.

## Features

- Responsive dashboard layout for mobile and desktop screens
- Follower cards for four social platforms
- Overview grid with page views, likes, profile views, retweets, and total views
- Light and dark themes with a toggle in the header
- Uses the user's system color preference when no theme has been saved
- Persists the selected theme in `localStorage`
- Accessible theme switch with keyboard focus styling

## Built With

- React 19
- Vite
- Tailwind CSS 4
- CSS custom properties for theme and brand colors

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

Clone the repository, move into the project directory, and install the dependencies:

```bash
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Vite will print the local URL in the terminal, usually `http://localhost:5173`.

### Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Run ESLint with:

```bash
npm run lint
```

## Project Structure

```text
src/
├── App.jsx                    # Dashboard composition
├── contexts/                  # Theme context and provider
├── data/                      # Dashboard data
├── feature/dashboard/         # Follower and overview sections
├── hooks/                     # Reusable React hooks
└── ui/                        # Shared UI components
public/images/                 # Social platform icons
```

Dashboard content is currently defined in [`src/data/data.json`](src/data/data.json), making the displayed metrics easy to update without changing the component structure.

## Available Scripts

| Command           | Description                       |
| ----------------- | --------------------------------- |
| `npm run dev`     | Start the Vite development server |
| `npm run build`   | Build the app for production      |
| `npm run preview` | Preview the production build      |
| `npm run lint`    | Check the code with ESLint        |

## Acknowledgements

This project is based on the [Social Media Dashboard](https://www.frontendmentor.io/challenges/social-media-dashboard-with-theme-switcher-6oY8m8Z6) challenge from Frontend Mentor.

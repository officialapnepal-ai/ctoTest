# Gumpa - Tibetan Monastery Landing Page

A minimal and futuristic landing page for a Tibetan monastery (Gumpa) built with Laravel 12 and React.

## Tech Stack

- **Backend**: Laravel 12.44
- **Frontend**: React 19 with Inertia.js
- **Styling**: Tailwind CSS
- **Build Tool**: Vite 7.3
- **PHP**: 8.3.6
- **Database**: SQLite (default)

## Features

- 🏔️ Beautiful, minimal, and futuristic design
- 🎨 Tibetan-inspired color scheme (amber, orange, slate)
- 📱 Fully responsive layout
- ⚡ Fast page loads with Vite
- 🔐 Authentication system (Laravel Breeze)
- 🌙 Dark theme optimized
- ✨ Smooth animations and transitions
- 🧘 Sacred practices section
- 💫 Floating animations and gradient effects

## Installation

### Prerequisites

- PHP 8.2 or higher
- Composer
- Node.js 18+ and npm

### Setup Instructions

1. **Install PHP dependencies**:
   ```bash
   composer install
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. **Create database**:
   ```bash
   touch database/database.sqlite
   php artisan migrate
   ```

5. **Build assets**:
   ```bash
   npm run build
   ```

## Development

To start the development server:

1. **Start Laravel server** (in one terminal):
   ```bash
   php artisan serve
   ```

2. **Start Vite dev server** (in another terminal):
   ```bash
   npm run dev
   ```

3. Visit `http://localhost:8000` in your browser

## Production Build

To build for production:

```bash
npm run build
```

## Project Structure

```
├── app/                    # Laravel application code
├── resources/
│   ├── js/
│   │   ├── Pages/         # Inertia.js pages (including Welcome.jsx)
│   │   ├── Components/    # React components
│   │   └── Layouts/       # Layout components
│   └── css/               # CSS files
├── routes/                # Application routes
├── public/                # Public assets
└── database/             # Database migrations and seeders
```

## Design Elements

- **Colors**: Dark slate backgrounds with amber/orange accents representing Tibetan spirituality
- **Typography**: Light font weights for a minimal, zen-like feel
- **Animations**: Gentle floating and pulsing effects
- **Sections**:
  - Hero section with Tibetan script (གུམ་པ)
  - Sacred Practices (Meditation, Teachings, Community)
  - Inspirational quote section
  - Footer with monastery information

## Authentication

The application includes Laravel Breeze authentication:
- Login: `/login`
- Register: `/register`
- Dashboard: `/dashboard` (requires authentication)

## License

Open-sourced software.

---

**May all beings find peace. 🕉️**

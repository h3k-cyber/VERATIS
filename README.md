# VERATIS - Digital Security for Everyone

VERATIS is a professional security verification and continuous security monitoring platform for small businesses.

## Getting Started

### Prerequisites
- Node.js 18+ or Python 3.8+
- Supabase account

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` - Your Supabase publishable key
- `SUPABASE_SECRET_KEY` - Your Supabase secret key

### Development

```bash
npm run dev
```

The app will be available at http://localhost:3000.

### Build

```bash
npm run build
npm start
```

## Architecture

- **Frontend**: Next.js 16 (App Router), TypeScript, Tailwind CSS
- **Database**: Supabase PostgreSQL with Row Level Security
- **Auth**: Supabase Auth
- **Deployment**: Vercel-ready

## License

MIT// Vercel rebuild
// Force rebuild 1798157560

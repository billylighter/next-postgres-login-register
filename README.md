# Next.js Project

This is a Next.js application that uses PostgreSQL (Vercel Postgres) as the database.

## Requirements

Before you begin, ensure you have the following installed:

- Node.js (LTS recommended)
- npm
- A Vercel account (for PostgreSQL)

## Getting Started

Follow these steps to recreate and run the project locally.

### 1. Install Dependencies

Clone the repository and install all required dependencies:

```bash
npm install
```

## 2. Create PostgreSQL Database (Vercel)

1. Go to the **Vercel Dashboard**
2. Open your project (or create a new one)
3. Navigate to **Storage → Postgres**
4. Create a new PostgreSQL database
5. Copy the provided database credentials

## 3. Environment Variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

## 4. Run the Development Server

Start the local development server:

```bash
npm run dev
```
The application will be available at:
```bash
http://localhost:3000
```

## Development Notes

- The project uses **Next.js App Router**
- Database connection is configured for **Vercel Postgres**
- Environment variables are required for the application to function correctly

## Troubleshooting

- Ensure `.env.local` exists and contains valid PostgreSQL credentials
- Restart the development server after changing environment variables
- Verify the database is accessible from your IP if running locally

## License

This project is provided as-is for development and learning purposes.

Happy hacking 🚀


# Mysterio

A modern web application for creating and managing mystery games.

## Features

- **Authentication System**
  - Secure email/password authentication using Supabase Auth
  - Protected routes for authenticated users
  - User profile management
  - Account settings with password reset functionality

- **User Interface**
  - Modern, responsive design using Radix UI components
  - User-friendly navigation with dropdown menus
  - Form validation and error handling
  - Real-time feedback for user actions

## Tech Stack

- **Frontend Framework**: Next.js 15
- **Authentication**: Supabase Auth
- **UI Components**: Radix UI
- **Database**: Supabase
- **Styling**: Tailwind CSS

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Set up environment variables:
   Create a `.env` file with the following:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) with your browser

## Project Structure

```
frontend/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── settings/         # User settings page
│   ├── profile/         # User profile page
│   ├── create-game/    # Game creation page
│   └── ...
├── components/           # Reusable components
├── lib/                 # Utility functions and configurations
└── public/             # Static assets
```

## Security

- Environment variables are properly segregated between client and server
- Protected API routes with proper error handling
- Secure session management
- Server-side operations for sensitive actions

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

# NARR OS - Personal Operating System

![NARR OS](https://img.shields.io/badge/version-0.1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)

Unify your life in one place. NARR OS is a Personal Operating System that integrates Tasks, Finance, CRM, Habits, University, Calendar, and AI into a single, powerful platform.

## 🎯 Features

- **📊 Dashboard** - Centralized view of all your data
- **✅ Task Management** - Complete GTD system with priorities and tags
- **🎯 Habits** - Build and track habits with streaks
- **💰 Finance** - Budget management and expense tracking
- **👥 CRM** - Personal relationship management
- **🎓 University** - Course and grade tracking
- **📅 Calendar** - Google Calendar integration
- **🤖 AI Assistant** - Claude-powered intelligence
- **📱 Mobile** - Native iOS and Android apps via Capacitor
- **🌙 Dark Mode** - Beautiful dark theme support

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/narr-os.git
cd narr-os

# Install dependencies
npm install

# Setup environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase and Google OAuth credentials

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
narr-os/
├── src/
│   ├── app/              # Next.js App Router pages
│   ├── components/       # React components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities and helpers
│   ├── services/         # Business logic and API calls
│   ├── store/            # Zustand global state
│   ├── styles/           # Global CSS and Tailwind
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Helper functions
├── public/               # Static assets
├── docs/                 # Documentation
├── .env.local.example    # Environment variables template
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
└── next.config.js        # Next.js configuration
```

## 🛠️ Development

### Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting
npm run format:check

# Type checking
npm run type-check

# Run tests
npm run test

# Watch mode for tests
npm run test:watch

# Coverage report
npm run test:coverage
```

## 📋 Configuration

### Environment Variables

Create `.env.local` with the following:

```env
# Supabase (required)
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# Google OAuth (required)
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_client_id

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_ENV=development
```

### Supabase Setup

1. Create a Supabase project
2. Enable Google OAuth in Authentication > Providers
3. Configure the OAuth redirect URL
4. Copy your URL and Anon Key to `.env.local`

## 🎨 Design System

### Colors

- **Primary**: Sky Blue (`#0ea5e9`)
- **Secondary**: Purple (`#8b5cf6`)
- **Success**: Green (`#22c55e`)
- **Warning**: Amber (`#f59e0b`)
- **Danger**: Red (`#ef4444`)

### Typography

- **Font Family**: Inter (sans), Fira Code (mono)
- **Font Sizes**: xs to 9xl with consistent line heights

### Components

All UI components are built with shadcn/ui and are fully customizable.

## 🔐 Security

- Authentication via Google OAuth
- Row-Level Security (RLS) on Supabase
- HTTPS enforced
- Secure cookies (HTTPOnly, SameSite=Strict)
- Environment variables validation

## 📱 Mobile

The project is set up for mobile development using Capacitor:

```bash
# Build iOS app
npm run build:ios

# Build Android app
npm run build:android
```

## 🧪 Testing

```bash
# Run all tests
npm run test

# Run specific test file
npm test -- Button.test.tsx

# Watch mode
npm run test:watch

# Coverage
npm run test:coverage
```

## 📚 Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md)
- [Contributing Guide](./docs/CONTRIBUTING.md)
- [Development Guide](./docs/DEVELOPING.md)
- [Component Library](./docs/COMPONENTS.md)

## 🤝 Contributing

We welcome contributions! Please read our [Contributing Guide](./docs/CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

### Git Workflow

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open a Pull Request

### Code Standards

- TypeScript strict mode
- ESLint compliance
- Prettier formatting
- 100% type coverage
- Meaningful commit messages

## 📊 Project Status

**Current Phase**: 0 - Foundation

| Phase | Duration | Status | Deliverable |
|-------|----------|--------|-------------|
| 0 | 4 weeks | 🔄 In Progress | Project foundation, setup, auth |
| 1 | 4 weeks | ⏳ Planned | MVP - Dashboard, Tasks, Calendar |
| 2 | 4 weeks | ⏳ Planned | Core modules - Finance, CRM, Habits |
| 3 | 4 weeks | ⏳ Planned | AI Integration - Claude API |
| 4 | 4 weeks | ⏳ Planned | Polish & Mobile - iOS/Android |

## 🐛 Known Issues

None currently. Please report issues on GitHub.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Alexander**

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Supabase](https://supabase.com/)
- [shadcn/ui](https://ui.shadcn.com/)

---

Built with ❤️ by Alexander. © 2024 NARR OS. All rights reserved.

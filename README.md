# salmon-native-app

A React Native mobile app for iOS and Android, built with [Expo](https://expo.dev) SDK 58.

## Tech Stack

- **Framework**: React Native via [Expo](https://expo.dev) (SDK 58)
- **Language**: TypeScript (strict mode)
- **Linting**: ESLint with `eslint-config-expo` (flat config)
- **Formatting**: Prettier

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [Expo Go](https://expo.dev/client) app on your iOS or Android device (for development)

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Then scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Available Scripts

| Script | Description |
|---|---|
| `npm start` | Start the Expo dev server |
| `npm run android` | Start with Android target |
| `npm run ios` | Start with iOS target |
| `npm run web` | Start with web target |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run format` | Format all source files with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run type-check` | Run TypeScript compiler check |

## Project Structure

```
salmon-native-app/
├── assets/              # Static assets (icons, splash, images)
├── src/
│   ├── components/      # Reusable UI components
│   ├── screens/         # Screen-level components
│   ├── hooks/           # Custom React hooks
│   ├── utils/           # Utility functions
│   ├── constants/       # App-wide constants
│   └── types/           # TypeScript type definitions
├── App.tsx              # App entry component
├── index.ts             # App registration entry point
├── app.json             # Expo configuration
├── tsconfig.json        # TypeScript configuration
├── eslint.config.js     # ESLint flat config
└── .prettierrc          # Prettier config
```

## Security Audit

`npm audit` reports **13 vulnerabilities (2 moderate, 11 high)** in Expo SDK 58's
own transitive dependencies (`minimatch` via `@expo/fingerprint`, and `plist` via
`@expo/config-plugins`). The only available fix (`npm audit fix --force`) would
downgrade Expo to v52, which is a breaking change. These are development-time
toolchain dependencies and are tracked upstream by the Expo team.

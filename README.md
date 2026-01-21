# Smart Expense Tracker

A comprehensive mobile expense tracking application built with React Native and Expo, featuring real-time synchronization, visual analytics, and secure authentication.

## 🚨 IMPORTANT: Setup Required

**The TypeScript errors you see are NORMAL and EXPECTED!** 

They occur because dependencies haven't been installed yet. Run this to fix all errors:

```bash
npm install
npm start
```

See [setup.md](setup.md) for detailed explanation.

## Features

- 🔐 **Secure Authentication** - Firebase Auth integration
- 💰 **Expense Management** - Add, edit, delete, and categorize expenses
- 📊 **Visual Analytics** - Charts and insights using react-native-chart-kit
- 🔄 **Real-time Sync** - Data synchronization across devices
- 📱 **Cross-platform** - iOS and Android support via React Native
- 🎨 **Modern UI** - Clean, responsive design with React Native Paper

## Tech Stack

### Frontend (Mobile)
- React Native with Expo
- TypeScript
- React Navigation v6
- React Native Paper (UI components)
- React Native Chart Kit (data visualization)
- Firebase Authentication
- Axios (API client)
- AsyncStorage (local storage)

### Backend (Planned)
- Node.js with Express
- MySQL database
- JWT authentication
- RESTful API design

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`

### Installation

1. **Install dependencies** (this fixes all TypeScript errors):
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

3. **Run on your device**:
```bash
# iOS
npm run ios

# Android  
npm run android

# Web
npm run web
```

### Configuration

1. **Firebase Setup**:
   - Create a Firebase project
   - Enable Authentication with Email/Password
   - Copy your config to `src/config/firebase.ts`

2. **Environment Variables**:
```bash
cp .env.example .env
# Edit .env with your configuration
```

## Project Status

✅ **Complete React Native Frontend**
- Authentication screens with Firebase
- Expense management (CRUD operations)
- Navigation system (Stack + Tab)
- API service layer
- TypeScript types and interfaces
- Modern UI with React Native Paper
- Error handling and validation

🔄 **In Progress**
- Backend API implementation
- Analytics with charts
- Property-based testing

## Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (Auth, etc.)
├── navigation/         # Navigation configuration
├── screens/           # Screen components
│   ├── auth/         # Authentication screens
│   ├── expenses/     # Expense management screens
│   ├── analytics/    # Analytics and charts
│   └── profile/      # User profile screens
├── services/          # API services and business logic
├── types/            # TypeScript type definitions
├── utils/            # Utility functions and constants
└── config/           # Configuration files
```

## Key Features Implemented

### 🔐 Authentication System
- Firebase Auth integration
- Login/Register screens with validation
- Secure token management
- Persistent authentication state

### 💰 Expense Management
- Add new expenses with categories
- List expenses with search and filtering
- Edit and delete functionality
- Form validation and error handling

### 🎨 Modern UI/UX
- React Native Paper components
- Consistent theming system
- Responsive design
- Loading states and error boundaries

### 🔧 Developer Experience
- Full TypeScript support
- Path aliases for clean imports
- ESLint and Prettier configuration
- Jest testing setup

## Development

### Running Tests
```bash
npm test
```

### Building for Production
```bash
# iOS
expo build:ios

# Android
expo build:android
```

## Troubleshooting

### TypeScript Errors
If you see "Cannot find module" errors:
```bash
npm install  # This fixes all module resolution errors
```

### Metro Bundler Issues
```bash
npx expo start --clear  # Clear Metro cache
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Next Steps

- [ ] Complete backend API implementation
- [ ] Add analytics with react-native-chart-kit
- [ ] Implement offline synchronization
- [ ] Add property-based testing
- [ ] Push notifications
- [ ] Export functionality

## Support

For setup issues, see [setup.md](setup.md) or open an issue in the repository.
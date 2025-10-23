# AI Tutor Interface Prototype

A React-based MVP for an AI-powered tutoring platform built following the 4-prompt workflow methodology. This is a frontend-only prototype with mock data and local state management.

## Project Overview

**Problem Statement**: High school and college students struggle with understanding complex coursework concepts because traditional tutoring services are costly, have limited scheduling availability, and fail to adapt to individual learning styles and paces.

**Solution**: An AI tutor interface that provides instant, personalized, and adaptive learning support across multiple subjects, available 24/7 at no additional cost, with the ability to adjust explanations based on individual learning patterns.

## Features

### 1. Chat Interface
- Interactive chat with AI tutor
- Subject-specific conversations
- Real-time message exchange
- Message history and persistence

### 2. Learning Dashboard
- Progress tracking across subjects
- Performance metrics and statistics
- Visual charts and analytics
- Study session overview

### 3. Subject/Topic Selector
- Browse available learning subjects
- Switch between different academic areas
- Topic-specific AI responses
- Organized subject categories

### 4. User Profile Management
- Personal information settings
- Learning preferences
- Study statistics
- Profile customization

### 5. Session History
- View previous chat sessions
- Search and filter sessions
- Session management (view, delete)
- Detailed session analytics

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-tutor-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Technical Architecture

### Tech Stack
- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Context API + useReducer
- **Data Persistence**: localStorage
- **Charts**: Recharts
- **Icons**: React Icons

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── Navigation.tsx
│   ├── MessageBubble.tsx
│   ├── MessageList.tsx
│   ├── SubjectSelector.tsx
│   ├── ProgressChart.tsx
│   └── SessionCard.tsx
├── pages/              # Main page components
│   ├── ChatInterface.tsx
│   ├── Dashboard.tsx
│   ├── Profile.tsx
│   └── SessionHistory.tsx
├── context/            # Global state management
│   └── AppContext.tsx
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts
├── data/               # Mock data files
│   ├── mockSubjects.json
│   └── mockResponses.json
├── utils/              # Utility functions
│   └── localStorage.ts
├── types/              # TypeScript type definitions
│   └── index.ts
└── styles/             # Global styles
    └── globals.css
```

## Design System

### Color Palette
- **Primary**: Blue shades (#3b82f6, #2563eb, etc.)
- **Secondary**: Gray shades (#64748b, #334155, etc.)
- **Accent Colors**: Green, Purple, Orange for different UI elements

### Components
- Modern, clean design with rounded corners
- Consistent spacing and typography
- Responsive layout for all screen sizes
- Interactive hover states and transitions

## Mock Data

The application uses mock data for:
- **Subjects**: Maths, Science, History, English, CS
- **AI Responses**: Context-aware responses based on subject and topic
- **User Progress**: Simulated learning progress and statistics
- **Session History**: Sample chat sessions with realistic data

## State Management

### Global State (AppContext)
- Current subject and tab
- User profile information
- Message history
- Session data
- Subject list

### Local State
- Form inputs and UI interactions
- Component-specific state
- Temporary data (dropdowns, modals)

### Persistence
- All important data saved to localStorage
- Automatic data recovery on page refresh
- Graceful fallback for localStorage failures

## Testing

The application is designed for manual testing through UI interactions:

1. **Chat Functionality**
   - Send messages and receive AI responses
   - Switch between subjects
   - Verify message persistence

2. **Dashboard Features**
   - View progress charts and statistics
   - Check session history
   - Verify data accuracy

3. **Profile Management**
   - Update personal information
   - Modify preferences
   - Save and load settings

4. **Session History**
   - Create and view sessions
   - Search and filter functionality
   - Delete sessions

## Deployment

### Build for Production
```bash
npm run build
```

This creates a `build` folder with optimized production files.

### Deploy to Static Hosting
The built files can be deployed to any static hosting service:
- Vercel
- Netlify
- GitHub Pages
- AWS S3

## Development Notes

### Key Features Implemented
- Chat interface with AI responses
- Subject selection and switching
- Progress dashboard with charts
- User profile management
- Session history and management
- Responsive design
- Local data persistence
- Mock AI responses

### Future Enhancements
- Real AI API integration
- User authentication
- Advanced analytics
- Multi-user support
- Real-time notifications
- Offline functionality

## Contributing

This is a prototype project built following the 4-prompt workflow methodology. For contributions:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created as part of an educational assignment and is available for learning purposes.

## Support

For questions or support, please refer to the project documentation or contact the development team.

---

**Built with React, TypeScript, and Tailwind CSS**
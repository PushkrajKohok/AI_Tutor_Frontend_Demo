# Step 4: Cursor Scaffold Instructions

## Directory/File Structure Instructions

### Root Directory Structure
Create a React application with the following folder hierarchy:

**`/src`** - Main source code directory
- **`/components`** - Reusable UI components (Navigation, MessageBubble, SessionCard, etc.)
- **`/pages`** - Main page components (ChatInterface, Dashboard, Profile, SessionHistory)
- **`/context`** - React Context providers for global state management
- **`/hooks`** - Custom React hooks for state logic and side effects
- **`/data`** - Mock data files and JSON imports
- **`/utils`** - Utility functions, formatters, and helpers
- **`/types`** - TypeScript type definitions and interfaces
- **`/styles`** - Global styles and Tailwind configuration

### Component Organization
- **`/components`** should contain one file per component, named after the component (e.g., `Navigation.jsx`, `MessageBubble.jsx`)
- **`/pages`** should contain main page components that orchestrate multiple smaller components
- **`/context`** should contain context providers and reducers for global state
- **`/data`** should contain JSON files with mock data and sample responses

### File Naming Convention
- Use PascalCase for component files (e.g., `ChatInterface.jsx`)
- Use camelCase for utility files (e.g., `localStorage.js`)
- Use lowercase with hyphens for data files (e.g., `mock-subjects.json`)

## Boilerplate Setup Instructions

### Core Application Files

#### `src/App.jsx`
- Import React Router DOM for routing
- Import all main page components (ChatInterface, Dashboard, Profile, SessionHistory)
- Set up basic routing structure with Navigation component
- Initialize AppContext provider wrapping the entire app
- Include placeholder divs for each route with component names

#### `src/context/AppContext.jsx`
- Create React Context for global state management
- Include useReducer for complex state updates
- Define initial state object with user profile, messages, current subject, and sessions
- Export AppProvider component and useAppContext hook
- Add placeholder reducer actions for updating state

#### `src/components/Navigation.jsx`
- Create navigation bar component with tab buttons
- Accept currentTab prop and onTabChange callback
- Include placeholder buttons for Chat, Dashboard, Profile, History
- Style with Tailwind CSS classes for modern appearance
- Render active tab highlighting

#### `src/pages/ChatInterface.jsx`
- Create main chat interface component
- Import SubjectSelector and MessageList components
- Include message input field and send button
- Accept currentSubject and messages props
- Include placeholder for chat input handling

#### `src/components/SubjectSelector.jsx`
- Create dropdown component for subject selection
- Accept currentSubject, subjects array, and onSubjectChange props
- Include dropdown toggle state management
- Render list of available subjects with click handlers
- Style with Tailwind dropdown styling

#### `src/components/MessageList.jsx`
- Create scrollable message container component
- Accept messages array and currentSubject props
- Map over messages to render MessageBubble components
- Include auto-scroll functionality placeholder
- Style with Tailwind for chat appearance

#### `src/components/MessageBubble.jsx`
- Create individual message display component
- Accept message object and isUser boolean props
- Render message text, timestamp, and avatar styling
- Include conditional styling based on sender (user vs AI)
- Use Tailwind for bubble styling and alignment

#### `src/pages/Dashboard.jsx`
- Create learning dashboard page component
- Import ProgressChart components
- Accept userProgress, completedTopics, and performanceMetrics props
- Render progress charts and statistics cards
- Include placeholder for empty state handling

#### `src/components/ProgressChart.jsx`
- Create chart component using Recharts library
- Accept progressData array and chartType props
- Include placeholder for different chart types (Line, Bar, Pie)
- Style with Tailwind for consistent appearance

#### `src/pages/Profile.jsx`
- Create user profile management component
- Accept userProfile object and onProfileUpdate callback
- Include form fields for name, email, grade
- Add form validation and save functionality
- Style with Tailwind form components

#### `src/pages/SessionHistory.jsx`
- Create session history page component
- Accept sessions array, onSessionSelect, and onSessionDelete callbacks
- Render list of SessionCard components
- Include search and filter functionality placeholders
- Style with Tailwind list components

#### `src/components/SessionCard.jsx`
- Create individual session display component
- Accept session object, onSelect, and onDelete callbacks
- Render session title, date, message count
- Include action buttons for select and delete
- Style with Tailwind card components

### Data and Utility Files

#### `src/data/mockSubjects.json`
- Create JSON file with sample subject data
- Include subject IDs, names, and topic lists
- Provide realistic academic subjects (Math, Science, History, English)

#### `src/data/mockResponses.json`
- Create JSON file with sample AI responses
- Organize responses by subject and topic
- Include realistic tutoring responses and explanations

#### `src/types/index.js`
- Define TypeScript interfaces for UserProfile, Message, Session, ProgressData
- Export all type definitions for use across components
- Include JSDoc comments for better IDE support

#### `src/utils/localStorage.js`
- Create utility functions for localStorage operations
- Include functions for saving and loading user data
- Add error handling for localStorage failures
- Include data validation and fallback mechanisms

#### `src/hooks/useLocalStorage.js`
- Create custom hook for localStorage state management
- Include automatic saving and loading functionality
- Handle localStorage errors gracefully
- Provide fallback to in-memory state

### Styling and Configuration

#### `tailwind.config.js`
- Configure Tailwind CSS for the project
- Include custom color palette for AI tutor theme
- Add custom fonts and spacing configurations
- Set up responsive breakpoints

#### `src/styles/globals.css`
- Import Tailwind base, components, and utilities
- Add custom CSS variables for theme colors
- Include global styles for consistent appearance

## General Notes for Cursor

### Development Approach
- Keep everything lightweight and hackathon-ready for 3-hour build time
- No backend integration, authentication, or external API calls
- Use only React components, Context API, localStorage, and mock data
- Prioritize functionality over perfect styling initially

### State Management Strategy
- Use AppContext for global state (user profile, messages, sessions)
- Use local component state for UI interactions (form inputs, dropdowns)
- Persist important data to localStorage automatically
- Handle state updates through reducer actions

### Component Communication
- Pass data down through props from parent to child components
- Use callback functions for child-to-parent communication
- Avoid prop drilling by using Context for deeply nested data
- Keep components focused on single responsibilities

### Mock Data Integration
- Import mock data from JSON files in data directory
- Generate realistic AI responses based on current subject context
- Create sample user progress and session data
- Ensure all mock data is consistent and realistic

### Error Handling and Edge Cases
- Include basic error boundaries for component crashes
- Handle localStorage failures gracefully
- Provide meaningful empty states for all components
- Include loading states for better user experience

### Testing Strategy
- Focus on manual testing through UI interactions
- Ensure all user stories can be completed without backend
- Test localStorage persistence across page refreshes
- Verify responsive design on different screen sizes

### Performance Considerations
- Use React.memo for expensive components if needed
- Implement proper key props for list rendering
- Avoid unnecessary re-renders through proper state management
- Keep bundle size minimal with selective imports

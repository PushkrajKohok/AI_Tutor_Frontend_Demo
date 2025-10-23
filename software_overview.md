# Step 3: System Overview (Component Map)

## 1. Component List & Responsibilities

### App.jsx
- **Role**: Main application component with routing and global state
- **Inputs**: None (root component)
- **Outputs**: Renders entire application
- **State**: Global app state (user profile, current subject, session history)
- **Renders**: Router, Navigation, main content area

### Navigation.jsx
- **Role**: Top navigation bar with tabs for different sections
- **Inputs**: currentTab (string), onTabChange (function)
- **Outputs**: onTabChange events
- **State**: None (controlled by parent)
- **Renders**: Tab buttons for Chat, Dashboard, Profile, History

### ChatInterface.jsx
- **Role**: Main chat interface for AI tutor interactions
- **Inputs**: currentSubject (string), messages (array), onSendMessage (function)
- **Outputs**: onSendMessage events
- **State**: Local input state, typing indicator
- **Renders**: Subject selector, message list, input field, send button

### SubjectSelector.jsx
- **Role**: Dropdown to select and switch between subjects
- **Inputs**: currentSubject (string), subjects (array), onSubjectChange (function)
- **Outputs**: onSubjectChange events
- **State**: Local dropdown open/close state
- **Renders**: Dropdown button, subject list, current subject display

### MessageList.jsx
- **Role**: Displays chat messages in a scrollable container
- **Inputs**: messages (array), currentSubject (string)
- **Outputs**: None
- **State**: None (presentational)
- **Renders**: Message bubbles, timestamps, typing indicators

### MessageBubble.jsx
- **Role**: Individual message display component
- **Inputs**: message (object), isUser (boolean)
- **Outputs**: None
- **State**: None (presentational)
- **Renders**: Message text, avatar, timestamp, styling based on sender

### Dashboard.jsx
- **Role**: Learning progress and metrics display
- **Inputs**: userProgress (object), completedTopics (array), performanceMetrics (object)
- **Outputs**: None
- **State**: None (presentational)
- **Renders**: Progress charts, statistics cards, topic completion list

### ProgressChart.jsx
- **Role**: Visual representation of learning progress
- **Inputs**: progressData (array), chartType (string)
- **Outputs**: None
- **State**: None (presentational)
- **Renders**: Recharts components (Line, Bar, Pie charts)

### Profile.jsx
- **Role**: User profile management and settings
- **Inputs**: userProfile (object), onProfileUpdate (function)
- **Outputs**: onProfileUpdate events
- **State**: Local edit state, form validation
- **Renders**: Profile form, settings toggles, save button

### SessionHistory.jsx
- **Role**: Display and manage chat session history
- **Inputs**: sessions (array), onSessionSelect (function), onSessionDelete (function)
- **Outputs**: onSessionSelect, onSessionDelete events
- **State**: Local filter state, selected session
- **Renders**: Session list, search/filter controls, session details

### SessionCard.jsx
- **Role**: Individual session display in history list
- **Inputs**: session (object), onSelect (function), onDelete (function)
- **Outputs**: onSelect, onDelete events
- **State**: None (presentational)
- **Renders**: Session title, date, message count, action buttons

## 2. Interaction & Data Flow

### Parent/Child Relationships
- App → Navigation, ChatInterface, Dashboard, Profile, SessionHistory
- ChatInterface → SubjectSelector, MessageList
- MessageList → MessageBubble
- Dashboard → ProgressChart
- SessionHistory → SessionCard

### Props Flow
- App passes currentSubject, messages, userProfile to respective components
- ChatInterface passes currentSubject to SubjectSelector and MessageList
- MessageList passes individual messages to MessageBubble
- Dashboard passes progress data to ProgressChart
- SessionHistory passes session data to SessionCard

### State Ownership
- **App Context**: User profile, current subject, all messages, session history
- **Local Component State**: Form inputs, dropdown states, edit modes
- **localStorage**: Persistent user data, chat history, progress tracking

### Update Paths
1. User types message → ChatInterface updates input state → sends to App → App updates messages array → MessageList re-renders
2. User selects subject → SubjectSelector calls onSubjectChange → App updates currentSubject → ChatInterface re-renders with new context
3. User updates profile → Profile validates form → calls onProfileUpdate → App updates userProfile → localStorage persists data

## 3. Routing Map

### Routes
- `/` - Chat interface (default)
- `/dashboard` - Learning dashboard
- `/profile` - User profile
- `/history` - Session history

### Route Components
- `/` → ChatInterface with Navigation
- `/dashboard` → Dashboard with Navigation
- `/profile` → Profile with Navigation
- `/history` → SessionHistory with Navigation

### Route/Search Params
- No complex routing params needed for MVP
- Current tab state managed in App component
- Subject context passed via props

## 4. State Management Plan

### Context vs Local State
- **App Context**: Global app state (user, subjects, messages, sessions)
- **Local State**: Form inputs, UI interactions, temporary states

### Initial State Values
```javascript
const initialState = {
  currentSubject: 'Mathematics',
  messages: [],
  userProfile: { name: '', email: '', grade: '' },
  sessions: [],
  subjects: ['Mathematics', 'Science', 'History', 'English']
}
```

### Persistence Plan
- **localStorage keys**: 'ai-tutor-user', 'ai-tutor-messages', 'ai-tutor-sessions'
- **Mock data**: Imported JSON files for subjects, sample responses
- **Auto-save**: Profile changes and messages saved automatically

## 5. Mock Data & Types

### TypeScript Interfaces
```typescript
interface UserProfile {
  name: string;
  email: string;
  grade: string;
  preferences: {
    theme: 'light' | 'dark';
    notifications: boolean;
  };
}

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
  subject: string;
}

interface Session {
  id: string;
  title: string;
  subject: string;
  messages: Message[];
  createdAt: Date;
  duration: number;
}

interface ProgressData {
  subject: string;
  completedTopics: number;
  totalTopics: number;
  score: number;
  lastStudied: Date;
}
```

### Mock JSON Shapes
```json
// mockSubjects.json
[
  { "id": "math", "name": "Mathematics", "topics": ["Algebra", "Geometry", "Calculus"] },
  { "id": "science", "name": "Science", "topics": ["Physics", "Chemistry", "Biology"] }
]

// mockResponses.json
{
  "Mathematics": {
    "Algebra": ["Let me help you solve this equation...", "First, let's identify the variables..."]
  }
}
```

## 6. Key Flows (Step-by-Step)

### Flow 1: Send Message to AI Tutor
1. User types in ChatInterface input field
2. User clicks send button
3. ChatInterface calls onSendMessage with message text
4. App adds user message to messages array
5. App generates mock AI response based on current subject
6. App adds AI response to messages array
7. MessageList re-renders with new messages

### Flow 2: Switch Learning Subject
1. User clicks SubjectSelector dropdown
2. SubjectSelector shows available subjects
3. User selects new subject
4. SubjectSelector calls onSubjectChange with new subject
5. App updates currentSubject state
6. ChatInterface re-renders with subject-specific context
7. Mock responses adapt to new subject

### Flow 3: View Learning Dashboard
1. User clicks Dashboard tab in Navigation
2. App renders Dashboard component
3. Dashboard receives progress data from App context
4. ProgressChart components render with user's progress
5. Statistics cards display completed topics and scores

### Flow 4: Update User Profile
1. User clicks Profile tab in Navigation
2. Profile component loads with current user data
3. User modifies profile fields
4. Profile validates form data
5. User clicks save button
6. Profile calls onProfileUpdate with new data
7. App updates userProfile and saves to localStorage

### Flow 5: View Session History
1. User clicks History tab in Navigation
2. SessionHistory loads with saved sessions
3. User sees list of previous chat sessions
4. User clicks on a session
5. SessionHistory shows full conversation for that session
6. User can continue conversation or start new session

## 7. Edge Cases & Empty States

### Empty States
- **No messages**: "Start a conversation with your AI tutor!"
- **No sessions**: "No previous sessions found. Start chatting to create your first session!"
- **No progress data**: "Complete some topics to see your progress here."
- **Loading states**: Skeleton loaders for charts and lists

### Error Handling
- **Message send failure**: Toast notification with retry option
- **localStorage errors**: Fallback to in-memory state with warning
- **Invalid form data**: Inline validation messages
- **Network simulation**: Mock loading delays for realistic feel

### Component Responsibilities
- **ChatInterface**: Handles empty chat state and loading indicators
- **Dashboard**: Shows empty state when no progress data exists
- **Profile**: Handles form validation and error states
- **SessionHistory**: Manages empty history state and search results

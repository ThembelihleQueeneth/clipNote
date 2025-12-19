# 📝 ClipNotes - Secure Note Taking App
A secure, feature-rich note-taking application built with React Native and Expo. Organize your notes by categories, search efficiently, and manage your content with full CRUD functionality.

## ✨ Features

### 🔐 Authentication & User Management
- **User Registration**: Create account with email, username, and password
- **Secure Login**: Authenticate with credentials
- **Profile Management**: Update username and password
- **Protected Routing**: Automatic redirect based on auth status

### 📋 Notes Management (Full CRUD)
- **Create**: Add new notes with title, content, and category
- **Read**: View all notes with filtering by category
- **Update**: Edit existing notes with edit timestamp
- **Delete**: Remove notes with confirmation dialog

### 🗂️ Category System
- **Predefined Categories**: Work, Study, Personal
- **Visual Indicators**: Color-coded categories
- **Filtering**: View notes by specific category
- **Quick Access**: Category-based navigation

### 🔍 Advanced Features
- **Search Functionality**: Search across all note content
- **Sorting Options**: Sort by date (newest/oldest)
- **Real-time Filtering**: Instant results as you type
- **Character Counter**: Track note length

### 📱 User Experience
- **Clean UI**: Modern, intuitive interface
- **Responsive Design**: Works on all screen sizes
- **Pull-to-Refresh**: Update notes list
- **Loading States**: Smooth transitions
- **Error Handling**: Informative error messages

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/clipnotes.git
cd clipnotes
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Install Expo CLI globally (if not already installed)**
```bash
npm install -g expo-cli
```

4. **Install required Expo packages**
```bash
npx expo install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context
npx expo install async-storage @react-native-async-storage/async-storage
npx expo install react-native-vector-icons
npx expo install expo-secure-store
npx expo install react-native-uuid
```

5. **Start the development server**
```bash
npx expo start
```

## 📱 Running the App

### iOS
```bash
npx expo start --ios
# or scan QR code with Expo Go app
```

### Android
```bash
npx expo start --android
# or scan QR code with Expo Go app
```

### Web
```bash
npx expo start --web
```

## 📁 Project Structure

```
clipnotes/
├── app/                    # Main application screens
│   ├── (auth)/            # Authentication screens
│   │   ├── login.tsx      # Login screen
│   │   ├── register.tsx   # Registration screen
│   │   └── _layout.tsx    # Auth layout
│   ├── (tabs)/            # Tab-based navigation
│   │   ├── index.tsx      # Notes list screen
│   │   ├── profile.tsx    # Profile screen
│   │   └── _layout.tsx    # Tab layout
│   ├── (notes)/           # Note management
│   │   ├── add.tsx        # Add note screen
│   │   ├── edit.tsx       # Edit note screen
│   │   └── _layout.tsx    # Notes layout
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
│   ├── ProtectedRoute.tsx # Auth protection wrapper
│   └── NoteCard.tsx      # Note display component
├── utils/                 # Utility functions
│   ├── storage.ts        # AsyncStorage operations
│   └── auth.ts           # Authentication logic
├── types/                 # TypeScript definitions
│   └── index.ts          # Type declarations
├── assets/               # Images, fonts, icons
└── app.json              # Expo configuration
```

## 🔧 Key Components

### Authentication System
- **ProtectedRoute**: Wrapper component for auth-protected screens
- **Auth Utility**: Handles login, registration, and session management
- **Storage Utility**: Manages AsyncStorage operations for users and notes

### Note Management
- **NoteCard**: Displays individual notes with actions
- **Category Filter**: Visual category selection
- **Search Bar**: Real-time note searching
- **Sort Modal**: Date-based sorting options

### User Interface
- **Tab Navigation**: Bottom tab bar for main features
- **Stack Navigation**: Screen transitions
- **Modal Components**: For sorting and actions
- **Form Components**: Input validation and feedback

## 🛠️ Technical Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation
- **Storage**: AsyncStorage (local storage)
- **Icons**: React Native Vector Icons
- **Routing**: Expo Router (file-based routing)
- **UI**: React Native Components with custom styling

## 📦 Dependencies

### Core Dependencies
```json
"@react-navigation/native": "^6.1.9",
"@react-navigation/bottom-tabs": "^6.5.8",
"@react-navigation/stack": "^6.3.20",
"@react-native-async-storage/async-storage": "^1.21.0",
"react-native-vector-icons": "^10.0.0",
"react-native-uuid": "^2.0.1",
"expo": "~49.0.0",
"expo-router": "~2.0.0"
```

### Development Dependencies
```json
"@types/react": "~18.2.14",
"@types/react-native": "~0.72.0",
"typescript": "^5.1.3"
```

## 🔐 Security Notes

⚠️ **Important**: This app uses AsyncStorage for local data persistence. For production:

1. **Password Security**: Implement proper password hashing (bcrypt)
2. **Secure Storage**: Use expo-secure-store for sensitive data
3. **API Integration**: Connect to a backend server for data persistence
4. **Token Management**: Implement JWT or OAuth for authentication
5. **Data Encryption**: Encrypt notes before storage

## 📝 Usage Guide

### Creating an Account
1. Launch the app
2. Tap "Don't have an account? Register"
3. Enter email, username, and password
4. Tap "Create Account"

### Adding a Note
1. Tap the "+" button on the Notes screen
2. Enter note title (optional)
3. Select a category (Work, Study, Personal)
4. Write your note content
5. Tap "Save"

### Searching Notes
1. Use the search bar on the Notes screen
2. Type keywords to filter notes
3. Results update in real-time

### Editing a Note
1. Tap on any note to edit
2. Make your changes
3. Tap "Save" to update

### Deleting a Note
1. Long-press on a note
2. Select "Delete" from the menu
3. Confirm deletion

### Updating Profile
1. Go to the Profile tab
2. Tap the edit icon
3. Update username or password
4. Tap "Update Profile"

## 🎨 Customization

### Changing Colors
Edit the color values in the style sheets:
```typescript
// Primary color
primary: '#2196F3',

// Category colors
work: '#FF6B6B',
study: '#4ECDC4',
personal: '#95E1D3'
```

### Adding Categories
Update the `CATEGORIES` array in relevant files:
```typescript
const CATEGORIES = [
  { id: 'work', name: 'Work', icon: 'briefcase', color: '#FF6B6B' },
  { id: 'study', name: 'Study', icon: 'book', color: '#4ECDC4' },
  { id: 'personal', name: 'Personal', icon: 'user', color: '#95E1D3' },
  // Add new categories here
];
```

### Modifying Note Limits
Update character limits in `add.tsx` and `edit.tsx`:
```typescript
maxLength={100} // Title
maxLength={5000} // Content
```

## 🐛 Troubleshooting

### Common Issues

1. **App crashes on start**
   - Clear Expo cache: `expo start --clear`
   - Delete node_modules and reinstall

2. **Navigation errors**
   - Ensure all navigation packages are installed
   - Check route names match

3. **AsyncStorage not working**
   - Check AsyncStorage import
   - Verify storage permissions

4. **Icons not displaying**
   - Link vector icons: `npx react-native link react-native-vector-icons`
   - Restart development server

### Development Tips

- Use Expo Go app for quick testing
- Enable Hot Reload for faster development
- Check console logs in Expo DevTools
- Test on both iOS and Android simulators

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
---

**ClipNotes** - Your secure digital notebook for organized note-taking! 📚✨

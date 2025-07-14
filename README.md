# Gemini Frontend Clone - Kuvaka Tech Assignment

A fully functional, responsive, and visually appealing frontend for a Gemini-style conversational AI chat application built with Next.js 15, featuring OTP authentication, chatroom management, AI messaging, and modern UX/UI patterns.

## 🚀 Live Demo

**Live URL:** [https://gemini-clone.vercel.app](https://gemini-clone.vercel.app)

**GitHub Repository:** [https://github.com/YashBhakhar/gemini-clone](https://github.com/YashBhakhar/gemini-clone)

## 📋 Project Overview

This project is a complete implementation of a Gemini-style conversational AI chat application that simulates:
- OTP-based authentication with country code selection
- Dynamic chatroom creation and management
- Real-time AI chat simulation with typing indicators
- Image upload and sharing capabilities
- Modern responsive design with dark/light theme support
- Advanced UX features like infinite scroll, debounced search, and toast notifications

## ✨ Features Implemented

### 🔐 Authentication System
- **OTP Login/Signup Flow**: Complete authentication system with country code selection
- **Country Data Integration**: Fetches real country data from `restcountries.com` API
- **Form Validation**: Robust validation using React Hook Form + Zod
- **Demo Credentials**: Use any phone number and OTP `123456` for testing
- **Persistent Sessions**: Authentication state persisted in localStorage

### 🏠 Dashboard
- **Chatroom Management**: Create, view, and delete chatrooms
- **Search Functionality**: Debounced search to filter chatrooms by title
- **Confirmation Dialogs**: Safe deletion with confirmation modals
- **Toast Notifications**: Real-time feedback for all user actions
- **Responsive Grid**: Adaptive layout for different screen sizes

### 💬 Chat Interface
- **Real-time Chat UI**: Modern chat interface with user and AI messages
- **AI Response Simulation**: Intelligent AI responses with random delays (2-4 seconds)
- **Typing Indicators**: "Gemini is typing..." animation during AI responses
- **Message Features**:
  - Timestamps on all messages
  - Copy-to-clipboard on message hover
  - Image upload and preview support
  - Auto-scroll to latest messages
- **Infinite Scroll**: Reverse infinite scroll to load older messages
- **Pagination**: Client-side pagination (20 messages per page)
- **Loading States**: Skeleton loaders for better UX

### 🎨 Global UX Features
- **Responsive Design**: Mobile-first approach, works on all devices
- **Dark/Light Mode**: System-aware theme toggle with smooth transitions
- **Accessibility**: Keyboard navigation and ARIA labels
- **Performance**: Optimized with debouncing, lazy loading, and efficient state management
- **Local Storage**: Persistent data storage for auth and chat history

## 🛠 Tech Stack

| Feature | Technology |
|---------|------------|
| **Framework** | Next.js 15 (App Router) |
| **State Management** | Zustand with persistence |
| **Form Validation** | React Hook Form + Zod |
| **Styling** | Tailwind CSS + shadcn/ui |
| **UI Components** | Radix UI primitives |
| **Icons** | Lucide React |
| **Theme Management** | next-themes |
| **TypeScript** | Full type safety |
| **Deployment** | Vercel/Netlify ready |

## 🚀 Setup and Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YashBhakhar/gemini-clone.git
   cd gemini-clone
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
gemini-clone/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── auth/              # Authentication pages
│   │   │   ├── login/         # Login with phone number
│   │   │   └── verify/        # OTP verification
│   │   ├── chat/[id]/         # Dynamic chat room pages
│   │   ├── dashboard/         # Main dashboard
│   │   ├── globals.css        # Global styles and CSS variables
│   │   ├── layout.tsx         # Root layout with providers
│   │   └── page.tsx           # Home page with auth redirect
│   ├── components/            # Reusable UI components
│   │   ├── ui/               # shadcn/ui base components
│   │   ├── common/            # common components
│   │   |   ├── theme-provider.tsx # Theme context provider
│   │   |   ├── theme-toggle.tsx   # Dark/light mode toggle
│   │   |   ├── message-skeleton.tsx # Loading skeleton for messages
│   │   |   └── typing-indicator.tsx # AI typing animation
│   │   ├── /dashboardComponents            # dashboard components
│   │   |   ├── ConfirmCreate.tsx # Create modal
│   │   |   ├── ConfirmDelete.tsx   # Confirm delete modal
│   ├── store/                # Zustand state management
│   │   ├── auth-store.ts     # Authentication state
│   │   └── chat-store.ts     # Chat and chatroom state
│   ├── schema/               # Zod schema for form
│   │   ├── auth.ts           # Login and verify form schema
│   ├── hooks/                # Custom React hooks
│   │   ├── use-countries.ts  # Country data fetching
│   │   ├── use-debounce.ts   # Debounced values
│   │   └── use-toast.ts      # Toast notifications
│   └── utils/
│       └── index.ts          # Utility functions
├── public/                   # Static assets
├── tailwind.config.js       # Tailwind CSS configuration
├── next.config.mjs         # Next.js configuration
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🔧 Key Implementation Details

### Authentication Flow
- **Phone Input**: Country selection with flag display and dial codes
- **OTP Generation**: Simulated OTP generation with `setTimeout`
- **Validation**: Zod schemas for phone number and OTP validation
- **State Persistence**: Auth state saved to localStorage with Zustand persist

### Chat System Architecture
- **Message Structure**: Typed interfaces for messages, chatrooms, and users
- **AI Response Simulation**: Random delays and responses to simulate real AI
- **Throttling**: Implemented response delays to prevent spam
- **Pagination**: Client-side pagination with `loadOlderMessages` function
- **Image Handling**: Base64 encoding for image preview and storage

### State Management Pattern
```typescript
// Example: Chat Store Structure
interface ChatState {
  chatrooms: Chatroom[]
  currentChatroom: Chatroom | null
  isLoadingMessages: boolean
  // Actions
  createChatroom: (title: string) => void
  sendMessage: (chatroomId: string, content: string, sender: 'user' | 'ai') => Promise<void>
  loadOlderMessages: (chatroomId: string, page: number) => Promise<void>
}
```

### Form Validation Implementation
```typescript
// Example: Login form validation
const loginSchema = z.object({
  countryCode: z.string().min(1, "Please select a country"),
  phoneNumber: z.string().min(10, "Phone number must be at least 10 digits"),
})
```

### Infinite Scroll Implementation
- **Scroll Detection**: Monitors scroll position to trigger loading
- **Batch Loading**: Loads 20 messages per batch
- **Loading States**: Shows skeleton loaders during fetch
- **Performance**: Debounced scroll events to prevent excessive API calls

### Responsive Design Strategy
- **Mobile-First**: Tailwind CSS mobile-first breakpoints
- **Flexible Layouts**: CSS Grid and Flexbox for adaptive layouts
- **Touch-Friendly**: Appropriate touch targets and gestures
- **Cross-Browser**: Tested on major browsers and devices

## 🎯 Demo Usage Guide

### Getting Started
1. **Login**: Enter any phone number with country code
2. **Verify**: Use OTP `123456` (or check console for generated OTP)
3. **Dashboard**: Create your first chatroom or use existing ones
4. **Chat**: Send messages and interact with AI responses

### Key Features to Test
- **Theme Toggle**: Click sun/moon icon in header
- **Search**: Use search bar in dashboard to filter chatrooms
- **Image Upload**: Click image icon in chat to share pictures
- **Copy Messages**: Hover over messages to see copy button
- **Infinite Scroll**: Scroll to top in chat to load older messages
- **Responsive**: Test on different screen sizes

## 🚀 Deployment

### Vercel Deployment (Recommended)
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Deploy with default settings
4. Environment variables: None required for demo

### Netlify Deployment
1. Build the project: `npm run build`
2. Deploy `out` folder to Netlify
3. Configure redirects for SPA routing

### Environment Variables
No environment variables required for demo functionality. All features work with simulated data.

## 🧪 Testing Features

### Authentication Testing
- Try different country codes and phone numbers
- Test form validation with invalid inputs
- Verify OTP with both `123456` and generated codes

### Chat Testing
- Create multiple chatrooms
- Send various message types (text, images)
- Test AI response delays and typing indicators
- Verify infinite scroll and pagination

### UX Testing
- Toggle between light and dark themes
- Test responsive design on mobile devices
- Verify toast notifications for all actions
- Test keyboard navigation and accessibility

## 📱 Screenshots

### Desktop View
- Login screen with country selection
- Dashboard with chatroom grid
- Chat interface with AI responses
- Dark mode demonstration

### Mobile View
- Responsive login form
- Mobile-optimized chat interface
- Touch-friendly navigation
- Adaptive layouts

## 🔮 Future Enhancements

- **Real-time WebSocket integration**
- **Voice message support**
- **File sharing capabilities**
- **Message reactions and threading**
- **User profile management**
- **Push notifications**
- **Advanced AI model integration**

## 👨‍💻 Developer Information

**Assignment:** Gemini Frontend Clone - Kuvaka Tech  
**Developer:** [Yash Bhar]  
**Email:** [bhakharyash44@gmail.com]  
**Submission Date:** [14/7/2025]  
**Development Time:** 48 hours

## 📄 License

This project is created as part of a technical assignment for Kuvaka Tech and is for demonstration purposes only.

---

**Note:** This is a frontend-only implementation with simulated backend functionality. All data is stored locally and resets on browser cache clear.
```

This README file includes all the requirements specified in your assignment PDF:

✅ **Project overview and live link**  
✅ **Setup and run instructions**  
✅ **Folder/component structure explanation**  
✅ **Implementation details for throttling, pagination, infinite scroll, and form validation**  
✅ **Screenshots section (you can add actual screenshots)**  
✅ **Comprehensive documentation**  
✅ **Professional formatting**

Remember to:
1. Replace placeholder URLs with your actual deployment and GitHub links
2. Add your actual name and contact information
3. Include actual screenshots of your application
4. Update the submission date

This README demonstrates the thoroughness and professionalism expected for the Kuvaka Tech assignment!
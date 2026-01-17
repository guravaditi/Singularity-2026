# AXIS - AI-Powered Learning Platform

<div align="center">

![AXIS Logo](https://img.shields.io/badge/AXIS-AI%20Education-06b6d4?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJMMiAyMkgyMkwxMiAyWiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+)

**Next-generation AI-powered learning platform**  
*Intelligent Discovery • Deep Understanding • Personalized Education*

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Status](https://img.shields.io/badge/status-demo-success.svg)](https://github.com)

</div>

---

## 🌟 Overview

**AXIS** is a premium, futuristic education platform that leverages AI to provide personalized learning experiences. Built with a cinematic, tech-first aesthetic featuring glassmorphism UI, smooth animations, and intelligent features.

### ✨ Key Features

- 🤖 **AI Tutor** - Interactive chat-based learning assistant
- 🎴 **Smart Flashcards** - AI-generated cards with spaced repetition
- 🎮 **Learning Games** - Gamified quizzes and challenges
- 🔍 **Deep Search** - Intelligent topic exploration with knowledge graphs
- 🎨 **Premium Design** - Glassmorphism, dark/light themes, neon accents
- 💾 **Data Persistence** - All progress saved locally
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile

---

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or build tools required!

### Installation

1. **Clone or download** the AXIS project folder

2. **Open the application**:
   ```
   Simply open index.html in your web browser
   ```

3. **Start exploring**:
   - Navigate through the dashboard
   - Try the AI Tutor, Flashcards, Games, and Deep Search
   - Customize your profile and settings

---

## 📁 Project Structure

```
axis/
├── index.html              # Home/Dashboard page
├── profile.html            # User profile management
├── feedback.html           # Feedback submission
├── settings.html           # App settings and preferences
├── ai-tutor.html          # AI chat interface
├── flashcards.html        # Flashcard learning system
├── games.html             # Interactive learning games
├── deep-search.html       # Deep topic exploration
├── css/
│   └── styles.css         # Complete design system
├── js/
│   └── app.js             # Core application logic
└── README.md              # This file
```

---

## 🎨 Design System

### Color Palette

- **Dark Theme** (Default):
  - Background: `#0a0a0f`, `#13131a`, `#1a1a24`
  - Accent: Cyan (`#06b6d4`), Blue (`#0ea5e9`), Violet (`#8b5cf6`)
  
- **Light Theme**:
  - Background: `#f8f9fa`, `#ffffff`, `#e9ecef`
  - Maintains same accent colors

### Key Design Elements

- **Glassmorphism**: Backdrop blur with transparency
- **Neon Glows**: Subtle shadow effects on interactive elements
- **Smooth Animations**: 150-400ms transitions throughout
- **Gradient Backgrounds**: Animated radial gradients
- **Micro-interactions**: Hover effects, loading states, success animations

---

## 🔧 Features Breakdown

### 1. Home Dashboard
- Personalized welcome message
- Feature grid with 4 main modules
- Progress ring showing overall completion
- Learning streak counter
- Recent activity timeline

### 2. Profile Page
- Editable user information
- Accent color selector (4 options)
- Theme toggle (dark/light)
- Progress snapshot with statistics
- Avatar with initials

### 3. Feedback System
- 1-5 star rating with glow animation
- Feedback type categorization
- Multi-line message input
- Optional file upload
- Success confirmation with animation

### 4. Settings
- **Appearance**: Theme, accent color, motion toggle
- **AI Preferences**: Explanation style, response depth, tutor personality
- **Account & Security**: Password change, logout, delete account
- **Privacy & Data**: Personalization, clear history, data export

### 5. AI Tutor
- Chat-style interface
- Typing indicator animation
- Simulated AI responses
- Message history

### 6. Flashcards
- 3D flip animation
- 10 AI/ML topic cards
- Progress bar
- Navigation controls
- Completion tracking

### 7. Learning Games
- Game selection grid
- Interactive quiz with 5 questions
- Real-time scoring
- Correct/incorrect feedback
- Results celebration

### 8. Deep Search
- Search interface with suggestions
- Knowledge graph visualization
- Mock search results
- Related topics exploration
- Tag-based categorization

---

## 💾 Data Management

### LocalStorage Schema

All data is stored in `localStorage` under the key `axis_data`:

```javascript
{
  user: {
    userId: string,
    name: string,
    email: string,
    role: 'student' | 'teacher',
    avatar: string,
    preferredTheme: 'dark' | 'light',
    accentColor: 'cyan' | 'blue' | 'violet' | 'lime',
    aiPreferences: {
      explanationStyle: 'simple' | 'balanced' | 'detailed',
      responseDepth: 'short' | 'normal' | 'deep',
      tutorPersonality: 'friendly' | 'professional' | 'coach'
    },
    progress: {
      flashcardsCompleted: number,
      gamesPlayed: number,
      deepSearches: number,
      learningStreak: number,
      totalProgress: number
    },
    createdAt: timestamp,
    lastLogin: timestamp
  },
  feedback: [...],
  settings: {
    motionEnabled: boolean,
    personalizationEnabled: boolean
  }
}
```

---

## 🎯 Demo Flow (For Judges)

1. **Landing** → Open `index.html` to see the dashboard
2. **AI Tutor** → Click AI Tutor card or floating button, ask a question
3. **Flashcards** → Navigate to flashcards, flip through cards
4. **Games** → Play the Quick Quiz, complete all questions
5. **Profile** → Change theme to light mode, select new accent color
6. **Feedback** → Submit feedback with 5-star rating
7. **Settings** → Explore all settings sections
8. **Deep Search** → Search for a topic, view knowledge graph

---

## 🛠️ Customization

### Change Theme Colors

Edit `css/styles.css` and modify the CSS custom properties:

```css
:root {
  --accent-cyan: #06b6d4;
  --accent-blue: #0ea5e9;
  /* Add your custom colors */
}
```

### Add New Flashcards

Edit `flashcards.html` and add to the `flashcards` array:

```javascript
const flashcards = [
  { question: "Your question?", answer: "Your answer" },
  // Add more...
];
```

### Customize AI Responses

Edit `ai-tutor.html` and modify the `aiResponses` array.

---

## 📱 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 🔮 Future Enhancements

- [ ] Real AI integration (OpenAI, Anthropic)
- [ ] Backend database (Supabase, Firebase)
- [ ] User authentication
- [ ] Social learning features
- [ ] Advanced analytics dashboard
- [ ] Mobile app (React Native)
- [ ] Voice interaction
- [ ] AR/VR learning experiences

---

## 📄 License

This project is licensed under the MIT License.

---

## 👏 Acknowledgments

- Design inspiration: Modern SaaS platforms
- Icons: Emoji (Unicode)
- Fonts: Google Fonts (Inter)
- Built with: Pure HTML, CSS, JavaScript

---

## 📧 Contact

For questions or feedback about AXIS:
- Email: support@axis.ai (demo)
- GitHub: [Your Repository]

---

<div align="center">

**Made with ❤️ for the future of education**

*AXIS - Where Intelligence Meets Learning*

</div>

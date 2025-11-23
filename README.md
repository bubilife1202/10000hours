# Ten Thousand - 10,000 Hours Mastery Tracker

<div align="center">
  <h3>🎯 Track Your Journey to Mastery</h3>
  <p>A beautiful, gamified web application to track your 10,000 hours of deliberate practice</p>
</div>

## 📖 About

"Ten Thousand" is a self-improvement web application inspired by Malcolm Gladwell's **10,000-Hour Rule**. Track your skill development, visualize your progress with a GitHub-style heatmap, and stay motivated with a comprehensive leveling system.

### ✨ Key Features

- 📊 **GitHub-Style Contribution Graph** - Visualize your daily practice with a beautiful heatmap
- ⏱️ **Smart Timer System** - Choose between Stopwatch or Pomodoro (25/5) modes
- 🎮 **Gamification** - Level up from Novice to Legend as you progress
- 💾 **100% Client-Side** - All data stored locally in your browser
- 🌙 **Deep Dark Theme** - Easy on the eyes for long practice sessions
- 📱 **Mobile-First Design** - Perfect on any device
- 💪 **Multiple Skills** - Track as many skills as you want simultaneously
- 📦 **Export/Import** - Backup and restore your data anytime

## 🚀 Tech Stack

- **Framework:** React 18+ with Vite
- **Language:** TypeScript (Strict Mode)
- **State Management:** Zustand with persist middleware
- **Styling:** Tailwind CSS (Dark mode, Mobile-first)
- **Icons:** Lucide React
- **Visualization:** react-calendar-heatmap
- **Date Utils:** date-fns
- **Deploy:** GitHub Pages

## 🎯 Level System

| Level | Hours Required | Description |
|-------|---------------|-------------|
| 🌱 Novice | 0 - 100h | Just starting out |
| 📚 Apprentice | 100 - 1,000h | Learning the basics |
| 🎓 Practitioner | 1,000 - 3,000h | Getting serious |
| 💼 Expert | 3,000 - 5,000h | Highly skilled |
| 👑 Master | 5,000 - 10,000h | Nearly there |
| 🏆 Legend | 10,000h+ | Mastery achieved! |

## 🛠️ Installation & Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Deploy to GitHub Pages
npm run deploy
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Heatmap.tsx     # GitHub-style contribution graph
│   ├── Timer.tsx       # Stopwatch & Pomodoro timer
│   ├── SkillCard.tsx   # Individual skill tracking card
│   ├── ProgressBar.tsx # Main 10,000 hours progress
│   ├── AddSkillModal.tsx
│   ├── Settings.tsx
│   └── EmptyState.tsx
├── hooks/              # Custom React hooks
│   └── useTimer.ts
├── store/              # Zustand store
│   └── useStore.ts
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Utility functions
│   ├── levels.ts       # Level calculation logic
│   ├── date.ts         # Date formatting
│   └── cn.ts           # Classname utilities
├── App.tsx             # Main application
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## 💡 Usage

1. **Add a Skill** - Click "Add Skill" and name your practice area
2. **Start Practicing** - Use the timer (Stopwatch or Pomodoro mode)
3. **Track Progress** - Watch your heatmap fill up over time
4. **Level Up** - Progress through 6 levels on your way to 10,000 hours
5. **Export Data** - Never lose your progress with JSON backups

## 🎨 Design Philosophy

- **Zen Minimalism** - Clean, distraction-free interface
- **Dark Theme** - Reduce eye strain during long sessions
- **Mobile-First** - Touch-friendly buttons, responsive layout
- **GitHub Aesthetic** - Familiar, professional look

## 📊 Features Breakdown

### Heatmap Visualization
- Last 365 days of activity
- Color intensity based on daily hours (0-1h, 1-2h, 2-4h, 4+h)
- Hover tooltips with detailed breakdown by skill
- GitHub green color scale

### Timer Functionality
- **Stopwatch Mode:** Count up from zero
- **Pomodoro Mode:** 25 minutes focus, 5 minutes break
- Auto-save to daily logs when stopped
- Browser notifications for Pomodoro phase changes

### Data Management
- LocalStorage persistence
- Export entire dataset as JSON
- Import from previous backups
- Clear all data with confirmation

## 🔒 Privacy

All data is stored **locally in your browser**. No backend, no tracking, no data collection. Your practice history stays on your device.

## 📝 License

This project is open source and available for personal use.

## 🙏 Acknowledgments

- Inspired by Malcolm Gladwell's "Outliers: The Story of Success"
- GitHub contribution graph design
- The 10,000-hour rule concept

---

<div align="center">
  <p><strong>Start your mastery journey today! 🚀</strong></p>
  <p><em>"The expert in anything was once a beginner."</em></p>
</div>

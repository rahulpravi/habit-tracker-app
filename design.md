# Habit Tracker - Mobile App Design

## Overview

A clean, iOS-style habit tracking application that helps users build and maintain positive habits through daily logging, progress visualization, and motivational insights.

---

## Screen List

1. **Home Screen** — Daily habit overview with today's progress
2. **Habit List Screen** — Browse all habits with quick-add buttons
3. **Habit Detail Screen** — View habit history, statistics, and edit details
4. **Add/Edit Habit Screen** — Create or modify a habit with name, description, frequency, and color
5. **Statistics Screen** — Weekly/monthly progress charts and streaks
6. **Settings Screen** — App preferences and theme control

---

## Primary Content and Functionality

### Home Screen
- **Header**: "Today" with current date
- **Quick Stats**: Total habits, completed today, current streak
- **Habit Cards**: List of today's habits with toggle buttons (checkmark when completed)
- **Floating Action Button**: Quick add new habit
- **Pull-to-refresh**: Reload today's data

### Habit List Screen
- **Habit Grid/List**: All habits with color indicators, frequency labels, and completion status
- **Search/Filter**: Filter by name or status (active/inactive)
- **Add Button**: Create new habit
- **Swipe Actions**: Edit or delete habits (on iOS-style)

### Habit Detail Screen
- **Habit Header**: Name, color, description, frequency
- **Calendar View**: Last 30 days with completion dots (filled = completed, empty = missed)
- **Statistics**: Current streak, longest streak, completion percentage
- **Action Buttons**: Edit, Delete, Mark as complete

### Add/Edit Habit Screen
- **Name Input**: Habit title (e.g., "Morning Exercise")
- **Description Input**: Optional notes about the habit
- **Frequency Selector**: Daily, Weekly (select days), or Custom
- **Color Picker**: 8-10 preset colors for visual organization
- **Save/Cancel Buttons**: Bottom action buttons

### Statistics Screen
- **Weekly Chart**: Bar chart showing completion rate per day
- **Monthly Overview**: Heatmap-style calendar showing streaks
- **Top Habits**: Ranked list by completion percentage
- **Insights**: "You're on a 7-day streak!" or "Complete 2 more habits to reach 100%"

### Settings Screen
- **Theme Toggle**: Light/Dark mode
- **Notifications**: Enable/disable daily reminders
- **Export Data**: Download habit history as CSV
- **About**: App version and credits

---

## Key User Flows

### Flow 1: Create and Track a New Habit
1. User taps **"+"** button on Home Screen
2. Add/Edit Habit Screen opens
3. User enters name ("Morning Jog"), selects frequency (Daily), picks color (Blue)
4. User taps **Save**
5. Habit appears on Home Screen
6. User taps checkmark to mark as complete for today
7. Completion is recorded and streak counter increments

### Flow 2: View Habit Progress
1. User taps a habit card on Home Screen
2. Habit Detail Screen opens showing:
   - Last 30 days calendar with completion dots
   - Current streak (e.g., 5 days)
   - Completion percentage (e.g., 85%)
3. User can swipe left to see more history or tap **Edit** to modify

### Flow 3: Review Weekly Statistics
1. User taps **Statistics** tab
2. Weekly bar chart displays completion rate per day
3. User can see top habits and current insights
4. User taps a habit to drill down into detail

---

## Color Choices

**Primary Brand Colors:**
- **Primary Accent**: `#0a7ea4` (Teal) — Used for buttons, active states, and highlights
- **Success Green**: `#22C55E` — Completion checkmarks and positive feedback
- **Warning Orange**: `#F59E0B` — Missed habits or reminders

**Habit Color Palette** (for visual organization):
1. **Red**: `#EF4444`
2. **Orange**: `#F59E0B`
3. **Yellow**: `#FBBF24`
4. **Green**: `#22C55E`
5. **Blue**: `#0a7ea4`
6. **Purple**: `#A855F7`
7. **Pink**: `#EC4899`
8. **Indigo**: `#6366F1`

**Background & Text:**
- **Light Mode**: White background (`#FFFFFF`), Dark text (`#11181C`)
- **Dark Mode**: Dark gray background (`#151718`), Light text (`#ECEDEE`)

---

## Interaction Design

### One-Handed Usage
- All interactive elements (buttons, cards) positioned within thumb reach
- Tab bar at bottom for easy navigation
- Habit cards use large tap targets (min 44pt height)
- Floating action button positioned bottom-right for quick access

### Feedback
- **Habit Completion**: Haptic feedback + checkmark animation
- **Habit Creation**: Toast notification confirming save
- **Deletion**: Confirmation dialog to prevent accidental loss
- **Pull-to-refresh**: Loading spinner while syncing

### Animations (Subtle)
- Habit card completion: Scale 0.98 + fade checkmark in
- Tab transitions: Smooth opacity fade
- Calendar dots: Subtle scale-in animation on load

---

## Data Structure

Each habit stores:
- `id`: Unique identifier
- `name`: Habit title
- `description`: Optional notes
- `color`: Hex color code
- `frequency`: "daily", "weekly", or custom pattern
- `createdAt`: Timestamp
- `completions`: Array of dates when completed (YYYY-MM-DD format)
- `isActive`: Boolean (soft delete)

---

## Success Metrics

- User can create a habit in under 30 seconds
- Habit completion toggle is always one tap away
- Statistics load instantly (local data)
- App feels responsive and snappy (no loading delays)
- Dark mode is comfortable for evening use

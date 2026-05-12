# Note App UI

A clean, polished, and beautifully animated Notes App UI built with **React Native + Expo**. This project serves as a comprehensive mobile interface integrating smooth animations, responsive design, and robust state management.

## Features

- **View 1 – Notes Listing Screen**: Features a `FlatList` with search/filter functionality, a dark/light mode toggle, dynamic list metrics, and interactive `Pressable` note cards.
- **View 2 – Note Editor Screen**: Provides a full-screen creation/editing experience with a character/word counter, dynamic `ImageBackground` headers, and automatic keyboard handling via `KeyboardAvoidingView`.

## Components Used

**Core React Native:**
- `View`, `Text`, `TextInput`, `Pressable`, `Switch`
- `FlatList`, `ScrollView`, `SafeAreaView`
- `KeyboardAvoidingView`, `ImageBackground`
- `Animated` (for fluid UI transitions)
- `StatusBar`

**Third-Party & Custom:**
- `@expo/vector-icons` (`Feather`, `Ionicons`) for crisp, scalable iconography.
- Custom components: `App`, `NotesListingScreen`, `NoteEditorScreen`, `NoteCard`.

## Hooks Used

- `useState`: Handles local component state (search queries, active tabs, form inputs, and theming).
- `useEffect`: Orchestrates mount animations like the staggered fade-in list and sliding header.
- `useRef`: Retains mutable `Animated.Value` instances across renders for spring scale animations.
- `useWindowDimensions`: Creates a responsive layout that adapts styling whether on a phone or tablet (`>= 768px`).
- `useColorScheme`: Detects the system's preferred color scheme to set initial light/dark mode.

## UI Enhancements & Additional Improvements

1. **Premium Theming Architecture**: Moved away from basic generic colors to a robust `theme.js` constant providing OLED-friendly dark mode (deep blues/grays) and a soft, elevated light mode with vibrant indigo accents.
2. **Fluid Micro-Animations**:
   - Implemented `Animated.parallel()` and `Animated.timing()` for sliding/fading in the header on load.
   - Built staggered entrance animations for the `NoteCard` items.
   - Added physics-based `Animated.spring()` scale effects to buttons, cards, and the Floating Action Button (FAB) upon press.
3. **Vector Iconography**: Completely replaced placeholder emojis with professional icons using `@expo/vector-icons`, ensuring pixel-perfect sharpness across devices.
4. **Responsive Scaling (`isTablet`)**: Conditionally applies larger paddings, font sizes, and border radii using `StyleSheet.flatten` and `StyleSheet.compose` when viewed on larger screens.
5. **Real-time Input Feedback**: Implemented live word and character counters in the editor screen that dynamically update status indicators (e.g. gray dot turns green when typing starts).
6. **Polished Edge-Cases**: Added a dedicated Empty State component when a search query yields no results, and implemented a color-coded Category Badge system.

## Run Locally

```bash
npm install
npx expo start
```

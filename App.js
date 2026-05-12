import React, { useState, useRef } from 'react';
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  Animated,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import NotesListingScreen from './components/NotesListingScreen';
import NoteEditorScreen from './components/NoteEditorScreen';
import { getTheme } from './constants/theme';

/**
 * App – Root Component
 *
 * Provides theme management and a screen switcher to toggle between
 * the Notes Listing Screen (View 1) and Note Editor Screen (View 2).
 * Uses useColorScheme() for automatic dark/light mode detection.
 * Uses useWindowDimensions() for responsive layout.
 */
export default function App() {
  const systemColorScheme = useColorScheme();
  const dimensions = useWindowDimensions();

  // Allow user to manually override system theme via toggle
  const [isDarkMode, setIsDarkMode] = useState(
    systemColorScheme === 'dark'
  );

  // Track which screen is active (no actual navigation needed)
  const [activeScreen, setActiveScreen] = useState('listing');
  const switchAnim = useRef(new Animated.Value(0)).current;

  const theme = getTheme(isDarkMode ? 'dark' : 'light');
  const isTablet = dimensions.width >= 768;

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleSwitchScreen = (screen) => {
    Animated.timing(switchAnim, {
      toValue: screen === 'editor' ? 1 : 0,
      duration: 250,
      useNativeDriver: false,
    }).start();
    setActiveScreen(screen);
  };

  // Use StyleSheet.flatten for dynamic screen switcher styles
  const switcherContainerStyle = StyleSheet.flatten([
    styles.switcherContainer,
    {
      backgroundColor: theme.surface,
      borderTopColor: theme.border,
    },
  ]);

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      {/* Active Screen */}
      <View style={styles.screenContainer}>
        {activeScreen === 'listing' ? (
          <NotesListingScreen
            theme={theme}
            isDarkMode={isDarkMode}
            onToggleTheme={handleToggleTheme}
          />
        ) : (
          <NoteEditorScreen
            theme={theme}
            isDarkMode={isDarkMode}
            onGoBack={() => handleSwitchScreen('listing')}
          />
        )}
      </View>

      {/* Bottom Screen Switcher */}
      <View style={switcherContainerStyle}>
        <View
          style={[
            styles.switcherInner,
            {
              backgroundColor: theme.searchBackground,
            },
            isTablet && styles.switcherInnerTablet,
          ]}
        >
          {/* Listing Tab */}
          <Pressable
            onPress={() => handleSwitchScreen('listing')}
            style={[
              styles.switcherTab,
              activeScreen === 'listing' && [
                styles.switcherTabActive,
                { backgroundColor: theme.accent },
              ],
            ]}
            accessibilityRole="button"
            accessibilityLabel="View notes listing"
          >
            <Text style={[styles.switcherIcon]}>📋</Text>
            <Text
              style={[
                styles.switcherLabel,
                {
                  color:
                    activeScreen === 'listing'
                      ? '#FFFFFF'
                      : theme.textSecondary,
                },
                activeScreen === 'listing' && styles.switcherLabelActive,
              ]}
            >
              Notes List
            </Text>
          </Pressable>

          {/* Editor Tab */}
          <Pressable
            onPress={() => handleSwitchScreen('editor')}
            style={[
              styles.switcherTab,
              activeScreen === 'editor' && [
                styles.switcherTabActive,
                { backgroundColor: theme.accent },
              ],
            ]}
            accessibilityRole="button"
            accessibilityLabel="Open note editor"
          >
            <Text style={[styles.switcherIcon]}>✏️</Text>
            <Text
              style={[
                styles.switcherLabel,
                {
                  color:
                    activeScreen === 'editor'
                      ? '#FFFFFF'
                      : theme.textSecondary,
                },
                activeScreen === 'editor' && styles.switcherLabelActive,
              ]}
            >
              Editor
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  screenContainer: {
    flex: 1,
  },

  // Bottom Switcher
  switcherContainer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    borderTopWidth: 1,
  },
  switcherInner: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 4,
    gap: 4,
  },
  switcherInnerTablet: {
    maxWidth: 400,
    alignSelf: 'center',
  },
  switcherTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  switcherTabActive: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  switcherIcon: {
    fontSize: 16,
  },
  switcherLabel: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  switcherLabelActive: {
    fontWeight: '700',
  },
});

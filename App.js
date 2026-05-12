import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import NotesListingScreen from './components/NotesListingScreen';
import NoteEditorScreen from './components/NoteEditorScreen';
import { getTheme } from './constants/theme';
import { NOTES } from './constants/mockData';

/**
 * App – Root Component
 *
 * Provides theme management and state holding for notes.
 * Switches between Notes Listing Screen and Note Editor Screen.
 */
export default function App() {
  const systemColorScheme = useColorScheme();
  const dimensions = useWindowDimensions();

  // Allow user to manually override system theme via toggle
  const [isDarkMode, setIsDarkMode] = useState(
    systemColorScheme === 'dark'
  );

  // App State
  const [activeScreen, setActiveScreen] = useState('listing'); // 'listing' or 'editor'
  const [editingNote, setEditingNote] = useState(null);
  const [notes, setNotes] = useState(NOTES);

  const theme = getTheme(isDarkMode ? 'dark' : 'light');
  const isTablet = dimensions.width >= 768;

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleOpenEditor = (note = null) => {
    setEditingNote(note);
    setActiveScreen('editor');
  };

  const handleCloseEditor = () => {
    setEditingNote(null);
    setActiveScreen('listing');
  };

  const handleSaveNote = (noteData) => {
    if (noteData.id) {
      setNotes((prev) =>
        prev.map((n) => (n.id === noteData.id ? { ...n, ...noteData } : n))
      );
    } else {
      const newNote = {
        ...noteData,
        id: Date.now().toString(),
        date: new Date().toISOString().split('T')[0],
      };
      setNotes((prev) => [newNote, ...prev]);
    }
    handleCloseEditor();
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    handleCloseEditor();
  };

  const handleTogglePin = (id) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      <View style={styles.screenContainer}>
        {activeScreen === 'listing' ? (
          <NotesListingScreen
            theme={theme}
            isDarkMode={isDarkMode}
            onToggleTheme={handleToggleTheme}
            notes={notes}
            onEditNote={handleOpenEditor}
            onAddNote={() => handleOpenEditor()}
            onTogglePin={handleTogglePin}
          />
        ) : (
          <NoteEditorScreen
            theme={theme}
            isDarkMode={isDarkMode}
            note={editingNote}
            onSave={handleSaveNote}
            onDelete={handleDeleteNote}
            onGoBack={handleCloseEditor}
          />
        )}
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
});

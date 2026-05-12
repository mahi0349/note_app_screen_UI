import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Switch,
  StyleSheet,
  SafeAreaView,
  useWindowDimensions,
  Animated,
  Platform,
  StatusBar,
} from 'react-native';
import NoteCard from './NoteCard';

/**
 * NotesListingScreen – View 1
 * Displays all notes in a scrollable FlatList with search functionality,
 * dark/light mode toggle, and responsive layout.
 */
const NotesListingScreen = ({ theme, isDarkMode, onToggleTheme, notes, onEditNote, onAddNote, onTogglePin }) => {
  const dimensions = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const headerFade = useRef(new Animated.Value(0)).current;
  const headerSlide = useRef(new Animated.Value(-20)).current;

  const isTablet = dimensions.width >= 768;

  // Header entrance animation
  useEffect(() => {
    Animated.parallel([
      Animated.timing(headerFade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(headerSlide, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [headerFade, headerSlide]);

  // Filter notes based on search query
  const filteredNotes = (notes || []).filter((note) => {
    const query = searchQuery.toLowerCase();
    return (
      (note.title && note.title.toLowerCase().includes(query)) ||
      (note.content && note.content.toLowerCase().includes(query)) ||
      (note.category && note.category.toLowerCase().includes(query))
    );
  });

  // Sort: pinned first, then by date
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1;
    if (!a.pinned && b.pinned) return 1;
    return new Date(b.date) - new Date(a.date);
  });

  const noteCount = sortedNotes.length;

  const renderNoteCard = ({ item, index }) => (
    <NoteCard
      note={item}
      theme={theme}
      index={index}
      dimensions={dimensions}
      onPress={() => onEditNote(item)}
      onLongPress={() => onTogglePin(item.id)}
    />
  );

  const keyExtractor = (item) => item.id;

  // Use StyleSheet.flatten for dynamic header container styles
  const headerContainerStyle = StyleSheet.flatten([
    styles.headerContainer,
    { backgroundColor: theme.background },
    isTablet && styles.headerContainerTablet,
  ]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      {/* Header */}
      <Animated.View
        style={[
          headerContainerStyle,
          {
            opacity: headerFade,
            transform: [{ translateY: headerSlide }],
          },
        ]}
      >
        {/* Top Row: Title + Theme Toggle */}
        <View style={styles.headerTopRow}>
          <View style={styles.titleGroup}>
            <Text
              style={[styles.appTitle, { color: theme.textPrimary }]}
            >
              My Notes
            </Text>
            <Text
              style={[
                styles.noteCountBadge,
                {
                  backgroundColor: theme.accentLight,
                  color: theme.accent,
                },
              ]}
            >
              {noteCount}
            </Text>
          </View>

          {/* Dark/Light Mode Toggle */}
          <View style={styles.themeToggle}>
            <Text style={[styles.themeIcon]}>
              {isDarkMode ? '🌙' : '☀️'}
            </Text>
            <Switch
              value={isDarkMode}
              onValueChange={onToggleTheme}
              trackColor={{
                false: theme.toggleTrack,
                true: theme.toggleTrackActive,
              }}
              thumbColor={theme.toggleThumb}
              ios_backgroundColor={theme.toggleTrack}
              style={styles.switchStyle}
            />
          </View>
        </View>

        {/* Subtitle */}
        <Text
          style={[styles.subtitle, { color: theme.textSecondary }]}
        >
          Capture your thoughts & ideas
        </Text>

        {/* Search Bar */}
        <View
          style={[
            styles.searchContainer,
            {
              backgroundColor: theme.searchBackground,
              borderColor: theme.border,
            },
          ]}
        >
          <Text style={[styles.searchIcon]}>🔍</Text>
          <TextInput
            style={[styles.searchInput, { color: theme.searchText }]}
            placeholder="Search notes, categories..."
            placeholderTextColor={theme.textPlaceholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
              hitSlop={8}
            >
              <Text
                style={[
                  styles.clearButtonText,
                  { color: theme.textTertiary },
                ]}
              >
                ✕
              </Text>
            </Pressable>
          )}
        </View>
      </Animated.View>

      {/* Notes List */}
      <FlatList
        data={sortedNotes}
        renderItem={renderNoteCard}
        keyExtractor={keyExtractor}
        contentContainerStyle={[
          styles.listContent,
          isTablet && styles.listContentTablet,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={[styles.emptyIcon]}>📝</Text>
            <Text
              style={[
                styles.emptyTitle,
                { color: theme.textPrimary },
              ]}
            >
              No notes found
            </Text>
            <Text
              style={[
                styles.emptySubtitle,
                { color: theme.textSecondary },
              ]}
            >
              Try adjusting your search query
            </Text>
          </View>
        }
      />

      {/* Floating Action Button */}
      <Pressable
        onPress={onAddNote}
        style={({ pressed }) => [
          styles.fab,
          { backgroundColor: theme.accent },
          pressed && styles.fabPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Create new note"
      >
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  headerContainer: {
    paddingHorizontal: 22,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerContainerTablet: {
    paddingHorizontal: 40,
    paddingTop: 24,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  appTitle: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  noteCountBadge: {
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 12,
    overflow: 'hidden',
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  themeIcon: {
    fontSize: 18,
  },
  switchStyle: {
    transform: [{ scaleX: 0.85 }, { scaleY: 0.85 }],
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '400',
    marginBottom: 16,
    letterSpacing: 0.2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: Platform.OS === 'ios' ? 12 : 4,
    borderWidth: 1,
    marginBottom: 6,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    letterSpacing: 0.1,
  },
  clearButton: {
    padding: 4,
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  listContent: {
    paddingHorizontal: 22,
    paddingTop: 10,
    paddingBottom: 100,
  },
  listContentTablet: {
    paddingHorizontal: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  emptySubtitle: {
    fontSize: 14,
    fontWeight: '400',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
  fabPressed: {
    transform: [{ scale: 0.92 }],
    shadowOpacity: 0.2,
  },
  fabIcon: {
    fontSize: 30,
    color: '#FFFFFF',
    fontWeight: '300',
    lineHeight: 32,
  },
});

export default NotesListingScreen;

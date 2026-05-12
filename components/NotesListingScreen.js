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
import { Ionicons, Feather } from '@expo/vector-icons';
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
            <View style={[styles.noteCountBadge, { backgroundColor: theme.accentLight }]}>
              <Text style={{ color: theme.accent, fontWeight: '700', fontSize: 13 }}>
                {noteCount}
              </Text>
            </View>
          </View>

          {/* Dark/Light Mode Toggle */}
          <View style={styles.themeToggle}>
            <Ionicons
              name={isDarkMode ? 'moon' : 'sunny'}
              size={20}
              color={theme.textPrimary}
            />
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
          <Feather name="search" size={18} color={theme.searchIcon} style={styles.searchIcon} />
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
              <Feather name="x" size={18} color={theme.textTertiary} />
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
            <Feather name="file-text" size={48} color={theme.textTertiary} style={styles.emptyIcon} />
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
          { backgroundColor: theme.accent, shadowColor: theme.accent },
          pressed && styles.fabPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Create new note"
      >
        <Feather name="plus" size={28} color="#FFFFFF" />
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
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerContainerTablet: {
    paddingHorizontal: 40,
    paddingTop: 24,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
  },
  noteCountBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  switchStyle: {
    transform: [{ scaleX: 0.9 }, { scaleY: 0.9 }],
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 20,
    letterSpacing: 0.2,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 6,
    borderWidth: 1,
    marginBottom: 8,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  clearButton: {
    padding: 4,
  },
  listContent: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 100,
  },
  listContentTablet: {
    paddingHorizontal: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyIcon: {
    marginBottom: 20,
    opacity: 0.6,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  emptySubtitle: {
    fontSize: 15,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 34,
    right: 28,
    width: 62,
    height: 62,
    borderRadius: 31,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  fabPressed: {
    transform: [{ scale: 0.92 }],
    shadowOpacity: 0.2,
  },
});

export default NotesListingScreen;

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  ImageBackground,
  useWindowDimensions,
  Platform,
  StatusBar,
  Animated,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { CATEGORY_COLORS } from '../constants/mockData';

/**
 * NoteEditorScreen – View 2
 * A note creation/editing screen with title input, multiline content body,
 * ImageBackground header, KeyboardAvoidingView, Save and Back buttons.
 */
const NoteEditorScreen = ({ theme, isDarkMode, onGoBack, note, onSave, onDelete }) => {
  const dimensions = useWindowDimensions();
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');
  const [category, setCategory] = useState(note ? note.category : 'Personal');
  const [pinned, setPinned] = useState(note ? (note.pinned || false) : false);

  const [isTitleFocused, setIsTitleFocused] = useState(false);
  const [isContentFocused, setIsContentFocused] = useState(false);
  const saveScale = useRef(new Animated.Value(1)).current;
  const backScale = useRef(new Animated.Value(1)).current;
  const deleteScale = useRef(new Animated.Value(1)).current;

  const isTablet = dimensions.width >= 768;
  const headerHeight = isTablet ? 220 : 180;

  // Character count for content
  const charCount = content.length;
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  // Animated press handlers for buttons
  const handleButtonPressIn = (animRef) => {
    Animated.spring(animRef, {
      toValue: 0.93,
      useNativeDriver: true,
    }).start();
  };

  const handleButtonPressOut = (animRef) => {
    Animated.spring(animRef, {
      toValue: 1,
      friction: 3,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const handleSaveNote = () => {
    onSave({
      id: note ? note.id : undefined,
      title: title.trim() || 'Untitled Note',
      content: content.trim(),
      category: category,
      pinned: pinned,
      date: note ? note.date : undefined,
    });
  };

  // Use StyleSheet.flatten to build the dynamic title input style
  const titleInputStyle = StyleSheet.flatten([
    styles.titleInput,
    {
      color: theme.textPrimary,
      borderBottomColor: isTitleFocused
        ? theme.inputFocusBorder
        : theme.border,
    },
    isTablet && styles.titleInputTablet,
  ]);

  // Use StyleSheet.compose for content input with dynamic theme
  const contentInputDynamic = {
    color: theme.textPrimary,
    backgroundColor: theme.inputBackground,
    borderColor: isContentFocused
      ? theme.inputFocusBorder
      : theme.inputBorder,
  };
  const composedContentInput = StyleSheet.compose(
    styles.contentInput,
    contentInputDynamic
  );

  // Current timestamp
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const dateString = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.background }]}
    >
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header with ImageBackground */}
          <ImageBackground
            source={require('../assets/header-bg.png')}
            style={[styles.headerImage, { height: headerHeight }]}
            imageStyle={styles.headerImageStyle}
            resizeMode="cover"
          >
            {/* Overlay for text readability */}
            <View
              style={[
                styles.headerOverlay,
                { backgroundColor: theme.headerOverlay },
              ]}
            >
              {/* Top Buttons Row */}
              <View
                style={[
                  styles.headerButtons,
                  {
                    paddingTop:
                      Platform.OS === 'android'
                        ? (StatusBar.currentHeight || 24) + 10
                        : 10,
                  },
                ]}
              >
                {/* Back Button */}
                <Animated.View
                  style={{ transform: [{ scale: backScale }] }}
                >
                  <Pressable
                    onPressIn={() => handleButtonPressIn(backScale)}
                    onPressOut={() => handleButtonPressOut(backScale)}
                    onPress={onGoBack}
                    style={({ pressed }) => [
                      styles.headerButton,
                      styles.backButton,
                      pressed && { opacity: 0.8 },
                    ]}
                    accessibilityRole="button"
                    accessibilityLabel="Go back"
                  >
                    <Feather name="arrow-left" size={20} color="#FFFFFF" />
                  </Pressable>
                </Animated.View>

                <View style={styles.rightButtons}>
                  {/* Delete Button */}
                  {note && (
                    <Animated.View
                      style={{ transform: [{ scale: deleteScale }] }}
                    >
                      <Pressable
                        onPressIn={() => handleButtonPressIn(deleteScale)}
                        onPressOut={() => handleButtonPressOut(deleteScale)}
                        onPress={() => onDelete(note.id)}
                        style={({ pressed }) => [
                          styles.headerButton,
                          styles.deleteButton,
                          pressed && { opacity: 0.8 },
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel="Delete note"
                      >
                        <Feather name="trash-2" size={18} color="#FFFFFF" />
                      </Pressable>
                    </Animated.View>
                  )}

                  {/* Save Button */}
                  <Animated.View
                    style={{ transform: [{ scale: saveScale }] }}
                  >
                    <Pressable
                      onPressIn={() => handleButtonPressIn(saveScale)}
                      onPressOut={() => handleButtonPressOut(saveScale)}
                      onPress={handleSaveNote}
                      style={({ pressed }) => [
                        styles.headerButton,
                        styles.saveButton,
                        { backgroundColor: theme.accent },
                        pressed && { opacity: 0.8 },
                      ]}
                      accessibilityRole="button"
                      accessibilityLabel="Save note"
                    >
                      <Text style={styles.saveButtonText}>Save</Text>
                      <Feather name="check" size={18} color="#FFFFFF" />
                    </Pressable>
                  </Animated.View>
                </View>
              </View>

              {/* Header Title Info */}
              <View style={styles.headerInfo}>
                <Text style={styles.headerTitle}>
                  {note ? 'Editing Note' : 'New Note'}
                </Text>
                <Text style={styles.headerDate}>
                  {dateString} · {timeString}
                </Text>
              </View>
            </View>
          </ImageBackground>

          {/* Editor Body */}
          <View
            style={[
              styles.editorBody,
              isTablet && styles.editorBodyTablet,
            ]}
          >
            {/* Title Input */}
            <TextInput
              style={titleInputStyle}
              placeholder="Give your note a title..."
              placeholderTextColor={theme.textPlaceholder}
              value={title}
              onChangeText={setTitle}
              onFocus={() => setIsTitleFocused(true)}
              onBlur={() => setIsTitleFocused(false)}
              maxLength={100}
              returnKeyType="next"
            />

            {/* Title Character Counter */}
            <View style={styles.counterRow}>
              <Text
                style={[
                  styles.counterText,
                  { color: theme.textTertiary },
                ]}
              >
                {title.length}/100
              </Text>
            </View>

            {/* Category Selector */}
            <View style={styles.categoryContainer}>
              <Text style={[styles.contentLabel, { color: theme.textSecondary }]}>Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
                {Object.keys(CATEGORY_COLORS).map(cat => (
                  <Pressable
                    key={cat}
                    onPress={() => setCategory(cat)}
                    style={[
                      styles.categoryBadge,
                      { backgroundColor: category === cat ? CATEGORY_COLORS[cat] : theme.background },
                      { borderColor: CATEGORY_COLORS[cat] }
                    ]}
                  >
                    <Text style={[
                      styles.categoryText,
                      { color: category === cat ? '#FFF' : CATEGORY_COLORS[cat] }
                    ]}>
                      {cat}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            {/* Content Label */}
            <View style={styles.contentLabelRow}>
              <Text
                style={[
                  styles.contentLabel,
                  { color: theme.textSecondary },
                ]}
              >
                Note Content
              </Text>
              <Text
                style={[
                  styles.wordCount,
                  { color: theme.textTertiary },
                ]}
              >
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </Text>
            </View>

            {/* Content Input (Multiline) */}
            <TextInput
              style={[
                composedContentInput,
                isTablet && styles.contentInputTablet,
              ]}
              placeholder="Start writing your thoughts here..."
              placeholderTextColor={theme.textPlaceholder}
              value={content}
              onChangeText={setContent}
              onFocus={() => setIsContentFocused(true)}
              onBlur={() => setIsContentFocused(false)}
              multiline
              textAlignVertical="top"
              scrollEnabled={false}
            />

            {/* Bottom Info Bar */}
            <View
              style={[
                styles.bottomBar,
                { borderTopColor: theme.divider },
              ]}
            >
              <View style={styles.bottomBarLeft}>
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        title.length > 0 || content.length > 0
                          ? theme.success
                          : theme.textTertiary,
                    },
                  ]}
                />
                <Text
                  style={[
                    styles.statusText,
                    { color: theme.textTertiary },
                  ]}
                >
                  {title.length > 0 || content.length > 0
                    ? 'Unsaved changes'
                    : 'Ready to write'}
                </Text>
              </View>
              <Text
                style={[
                  styles.charCount,
                  { color: theme.textTertiary },
                ]}
              >
                {charCount} chars
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Header
  headerImage: {
    width: '100%',
  },
  headerImageStyle: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerOverlay: {
    flex: 1,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  headerButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  headerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    height: 44,
    borderRadius: 22,
    gap: 8,
  },
  backButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 44,
    paddingHorizontal: 0,
  },
  deleteButton: {
    backgroundColor: '#EF4444',
    width: 44,
    paddingHorizontal: 0,
  },
  saveButton: {
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  headerInfo: {
    paddingTop: 10,
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  headerDate: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: '500',
    letterSpacing: 0.3,
  },

  // Editor Body
  editorBody: {
    paddingHorizontal: 24,
    paddingTop: 32,
    flex: 1,
  },
  editorBodyTablet: {
    paddingHorizontal: 48,
    paddingTop: 40,
  },

  // Title Input
  titleInput: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    paddingVertical: 14,
    borderBottomWidth: 2,
    marginBottom: 6,
  },
  titleInputTablet: {
    fontSize: 28,
    paddingVertical: 18,
  },
  counterRow: {
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.3,
  },

  // Category
  categoryContainer: {
    marginBottom: 24,
  },
  categoryScroll: {
    marginTop: 10,
    paddingBottom: 8,
  },
  categoryBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 10,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '700',
  },

  // Content
  contentLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  contentLabel: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  wordCount: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  contentInput: {
    fontSize: 17,
    lineHeight: 28,
    letterSpacing: 0.2,
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 20,
    minHeight: 260,
    fontWeight: '400',
  },
  contentInputTablet: {
    minHeight: 360,
    padding: 28,
    fontSize: 19,
    lineHeight: 32,
  },

  // Bottom Bar
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 34,
    marginTop: 24,
    borderTopWidth: 1,
  },
  bottomBarLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  charCount: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
});

export default NoteEditorScreen;

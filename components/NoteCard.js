import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { CATEGORY_COLORS, formatDate } from '../constants/mockData';

/**
 * NoteCard – Renders a single note item with category badge, title,
 * content preview, and date. Wrapped in Pressable with press animation.
 */
const NoteCard = ({ note, theme, index, dimensions, onPress, onLongPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Staggered fade-in animation on mount
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 60,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim, index]);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      tension: 100,
      useNativeDriver: true,
    }).start();
  };

  const isTablet = dimensions.width >= 768;
  const categoryColor = CATEGORY_COLORS[note.category] || theme.accent;

  // Use StyleSheet.compose to merge base card styles with dynamic theme styles
  const dynamicCardStyle = {
    backgroundColor: theme.cardBackground,
    borderColor: theme.borderLight,
    shadowColor: theme.shadowColor,
    shadowOpacity: theme.shadowOpacity,
  };

  const composedCardStyle = StyleSheet.compose(styles.card, dynamicCardStyle);

  return (
    <Animated.View
      style={[
        { opacity: fadeAnim, transform: [{ scale: scaleAnim }] },
      ]}
    >
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        onLongPress={onLongPress}
        style={({ pressed }) => [
          composedCardStyle,
          isTablet && styles.cardTablet,
          pressed && { opacity: 0.85 },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Note: ${note.title}`}
      >
        {/* Category Badge & Pin Indicator */}
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: categoryColor + '18' },
            ]}
          >
            <Text
              style={[styles.categoryText, { color: categoryColor }]}
            >
              {note.category}
            </Text>
          </View>
          {note.pinned && (
            <View
              style={[
                styles.pinnedBadge,
                { backgroundColor: theme.accentLight },
              ]}
            >
              <Ionicons name="pin" size={14} color={theme.accent} />
            </View>
          )}
        </View>

        {/* Title */}
        <Text
          style={[styles.noteTitle, { color: theme.textPrimary }]}
          numberOfLines={2}
        >
          {note.title}
        </Text>

        {/* Content Preview */}
        <Text
          style={[styles.noteContent, { color: theme.textSecondary }]}
          numberOfLines={2}
        >
          {note.content}
        </Text>

        {/* Footer: Date */}
        <View style={styles.cardFooter}>
          <View style={styles.dateContainer}>
            <Feather name="calendar" size={12} color={theme.textTertiary} style={styles.dateIcon} />
            <Text
              style={[styles.noteDate, { color: theme.textTertiary }]}
            >
              {formatDate(note.date)}
            </Text>
          </View>
          <View
            style={[
              styles.categoryDot,
              { backgroundColor: categoryColor },
            ]}
          />
        </View>

        {/* Accent Bar on the left */}
        <View
          style={[
            styles.accentBar,
            { backgroundColor: categoryColor },
          ]}
        />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 16,
    elevation: 4,
    position: 'relative',
    overflow: 'hidden',
  },
  cardTablet: {
    padding: 24,
    marginBottom: 20,
    borderRadius: 28,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  pinnedBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noteTitle: {
    fontSize: 19,
    fontWeight: '800',
    lineHeight: 26,
    marginBottom: 8,
    letterSpacing: -0.2,
  },
  noteContent: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    letterSpacing: 0.1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIcon: {
    marginRight: 6,
  },
  noteDate: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 20,
    bottom: 20,
    width: 4,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
  },
});

export default NoteCard;

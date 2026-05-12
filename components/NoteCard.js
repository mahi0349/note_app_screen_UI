import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Animated,
} from 'react-native';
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
              <Text style={[styles.pinnedIcon]}>📌</Text>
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
          <Text
            style={[styles.noteDate, { color: theme.textTertiary }]}
          >
            {formatDate(note.date)}
          </Text>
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
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 3,
    position: 'relative',
    overflow: 'hidden',
  },
  cardTablet: {
    padding: 22,
    marginBottom: 18,
    borderRadius: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  pinnedBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinnedIcon: {
    fontSize: 12,
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 24,
    marginBottom: 6,
    letterSpacing: 0.15,
  },
  noteContent: {
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 14,
    letterSpacing: 0.1,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  noteDate: {
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  accentBar: {
    position: 'absolute',
    left: 0,
    top: 14,
    bottom: 14,
    width: 3.5,
    borderRadius: 2,
  },
});

export default NoteCard;

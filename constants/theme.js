/**
 * Theme configuration for Dark and Light modes
 * Provides a cohesive, premium color palette for the Notes App
 */

export const lightTheme = {
  // Backgrounds
  background: '#F8F9FA', // Softer white/gray background
  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',
  cardBackground: '#FFFFFF',

  // Text
  textPrimary: '#111827', // Richer black
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textPlaceholder: '#CBD5E1',

  // Accent & Brand (Vibrant Purple/Indigo)
  accent: '#5B4EF5',
  accentLight: '#EBE9FE',
  accentDark: '#4338CA',

  // Borders & Dividers
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  divider: '#F1F5F9',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',

  // Shadows
  shadowColor: '#1E293B',
  shadowOpacity: 0.08,

  // Search Bar
  searchBackground: '#F1F5F9',
  searchText: '#1E293B',
  searchIcon: '#64748B',

  // Toggle
  toggleTrack: '#CBD5E1',
  toggleTrackActive: '#5B4EF5',
  toggleThumb: '#FFFFFF',

  // Button
  buttonPrimary: '#5B4EF5',
  buttonPrimaryText: '#FFFFFF',
  buttonSecondary: '#F8FAFC',
  buttonSecondaryText: '#1E293B',

  // Input
  inputBackground: '#FFFFFF',
  inputBorder: '#E2E8F0',
  inputFocusBorder: '#5B4EF5',

  // Status bar
  statusBarStyle: 'dark-content',

  // Header overlay
  headerOverlay: 'rgba(255, 255, 255, 0.25)',
};

export const darkTheme = {
  // Backgrounds (Deep dark blue/gray for OLED friendly but rich look)
  background: '#0B0F19',
  surface: '#111827',
  surfaceElevated: '#1F2937',
  cardBackground: '#111827',

  // Text
  textPrimary: '#F8FAFC',
  textSecondary: '#94A3B8',
  textTertiary: '#64748B',
  textPlaceholder: '#475569',

  // Accent & Brand
  accent: '#818CF8',
  accentLight: '#1E1B4B',
  accentDark: '#4F46E5',

  // Borders & Dividers
  border: '#1E293B',
  borderLight: '#1E293B',
  divider: '#1E293B',

  // Status
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',

  // Shadows
  shadowColor: '#000000',
  shadowOpacity: 0.5,

  // Search Bar
  searchBackground: '#1E293B',
  searchText: '#F1F5F9',
  searchIcon: '#94A3B8',

  // Toggle
  toggleTrack: '#334155',
  toggleTrackActive: '#818CF8',
  toggleThumb: '#FFFFFF',

  // Button
  buttonPrimary: '#818CF8',
  buttonPrimaryText: '#FFFFFF',
  buttonSecondary: '#1E293B',
  buttonSecondaryText: '#F8FAFC',

  // Input
  inputBackground: '#111827',
  inputBorder: '#1E293B',
  inputFocusBorder: '#818CF8',

  // Status bar
  statusBarStyle: 'light-content',

  // Header overlay
  headerOverlay: 'rgba(11, 15, 25, 0.45)',
};

/**
 * Returns the appropriate theme based on the color scheme
 * @param {string} colorScheme - 'dark' or 'light'
 * @returns {object} Theme object
 */
export const getTheme = (colorScheme) => {
  return colorScheme === 'dark' ? darkTheme : lightTheme;
};


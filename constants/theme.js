/**
 * Theme configuration for Dark and Light modes
 * Provides a cohesive color palette for the Notes App
 */

export const lightTheme = {
  // Backgrounds
  background: '#F5F3EF',
  surface: '#FFFFFF',
  surfaceElevated: '#FAFAFA',
  cardBackground: '#FFFFFF',

  // Text
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textTertiary: '#9CA3AF',
  textPlaceholder: '#B0B7C3',

  // Accent & Brand
  accent: '#6C63FF',
  accentLight: '#E8E6FF',
  accentDark: '#4F46E5',

  // Borders & Dividers
  border: '#E5E7EB',
  borderLight: '#F0F0F0',
  divider: '#EEEEEE',

  // Status
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',

  // Shadows
  shadowColor: '#000000',
  shadowOpacity: 0.06,

  // Search Bar
  searchBackground: '#F0EDE8',
  searchText: '#374151',
  searchIcon: '#9CA3AF',

  // Toggle
  toggleTrack: '#D1D5DB',
  toggleTrackActive: '#6C63FF',
  toggleThumb: '#FFFFFF',

  // Button
  buttonPrimary: '#6C63FF',
  buttonPrimaryText: '#FFFFFF',
  buttonSecondary: '#F3F4F6',
  buttonSecondaryText: '#374151',

  // Input
  inputBackground: '#FFFFFF',
  inputBorder: '#E5E7EB',
  inputFocusBorder: '#6C63FF',

  // Status bar
  statusBarStyle: 'dark-content',

  // Header overlay
  headerOverlay: 'rgba(255, 255, 255, 0.15)',
};

export const darkTheme = {
  // Backgrounds
  background: '#0F0F1A',
  surface: '#1A1A2E',
  surfaceElevated: '#222240',
  cardBackground: '#1A1A2E',

  // Text
  textPrimary: '#F1F1F6',
  textSecondary: '#A0A3BD',
  textTertiary: '#6B6F8D',
  textPlaceholder: '#4A4E6E',

  // Accent & Brand
  accent: '#7C74FF',
  accentLight: '#2A2650',
  accentDark: '#6C63FF',

  // Borders & Dividers
  border: '#2D2D48',
  borderLight: '#252540',
  divider: '#2A2A42',

  // Status
  success: '#34D399',
  warning: '#FBBF24',
  danger: '#F87171',

  // Shadows
  shadowColor: '#000000',
  shadowOpacity: 0.3,

  // Search Bar
  searchBackground: '#1A1A2E',
  searchText: '#E5E7EB',
  searchIcon: '#6B6F8D',

  // Toggle
  toggleTrack: '#2D2D48',
  toggleTrackActive: '#7C74FF',
  toggleThumb: '#FFFFFF',

  // Button
  buttonPrimary: '#7C74FF',
  buttonPrimaryText: '#FFFFFF',
  buttonSecondary: '#1A1A2E',
  buttonSecondaryText: '#E5E7EB',

  // Input
  inputBackground: '#1A1A2E',
  inputBorder: '#2D2D48',
  inputFocusBorder: '#7C74FF',

  // Status bar
  statusBarStyle: 'light-content',

  // Header overlay
  headerOverlay: 'rgba(0, 0, 0, 0.35)',
};

/**
 * Returns the appropriate theme based on the color scheme
 * @param {string} colorScheme - 'dark' or 'light'
 * @returns {object} Theme object
 */
export const getTheme = (colorScheme) => {
  return colorScheme === 'dark' ? darkTheme : lightTheme;
};

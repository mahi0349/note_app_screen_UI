/**
 * Mock notes data for the Notes App UI
 */

export const NOTES = [
  {
    id: '1',
    title: 'Project Kickoff Meeting',
    content:
      'Discussed the roadmap for Q3. Focus areas include mobile app redesign, performance optimization, and launching the new analytics dashboard. Team leads should prepare sprint plans by Friday.',
    date: '2026-05-12',
    category: 'Work',
    pinned: true,
  },
  {
    id: '2',
    title: 'React Native Best Practices',
    content:
      'Use FlatList for large datasets instead of ScrollView. Leverage memo and useCallback for preventing unnecessary re-renders. Always test on both iOS and Android platforms.',
    date: '2026-05-11',
    category: 'Learning',
    pinned: true,
  },
  {
    id: '3',
    title: 'Grocery List',
    content:
      'Organic eggs, almond milk, avocados, whole grain bread, fresh salmon, cherry tomatoes, spinach, Greek yogurt, dark chocolate, and chamomile tea.',
    date: '2026-05-11',
    category: 'Personal',
    pinned: false,
  },
  {
    id: '4',
    title: 'Book Recommendations',
    content:
      'Atomic Habits by James Clear, Deep Work by Cal Newport, The Psychology of Money by Morgan Housel. Start with Atomic Habits — practical and life-changing.',
    date: '2026-05-10',
    category: 'Reading',
    pinned: false,
  },
  {
    id: '5',
    title: 'Weekend Trip Planning',
    content:
      'Look into cabin rentals near the mountains. Check for pet-friendly options. Pack hiking gear, portable charger, and snacks. Leave Saturday morning around 7 AM.',
    date: '2026-05-10',
    category: 'Travel',
    pinned: false,
  },
  {
    id: '6',
    title: 'Fitness Goals - May',
    content:
      'Run 5K three times a week. Add strength training on Tuesdays and Thursdays. Track calories with the app. Goal: lose 2 kg by end of month.',
    date: '2026-05-09',
    category: 'Health',
    pinned: false,
  },
  {
    id: '7',
    title: 'UI Design Inspiration',
    content:
      'Explore glassmorphism and neumorphism trends. Check Dribbble for notes app concepts. Focus on soft shadows, rounded corners, and pastel gradients for a premium feel.',
    date: '2026-05-09',
    category: 'Design',
    pinned: false,
  },
  {
    id: '8',
    title: 'API Integration Notes',
    content:
      'Use Axios for HTTP requests with interceptors for auth tokens. Implement retry logic with exponential backoff. Cache responses using React Query for better UX.',
    date: '2026-05-08',
    category: 'Work',
    pinned: false,
  },
  {
    id: '9',
    title: 'Birthday Party Ideas',
    content:
      'Theme: retro arcade night. Order custom cake from Bake House. Setup a photo booth corner. Create a playlist with 80s and 90s hits. Send invites by May 15.',
    date: '2026-05-08',
    category: 'Personal',
    pinned: false,
  },
  {
    id: '10',
    title: 'Daily Journaling Prompts',
    content:
      'What am I grateful for today? What is one thing I can improve? What made me smile? Write freely for 10 minutes without editing. Reflect on progress.',
    date: '2026-05-07',
    category: 'Mindfulness',
    pinned: false,
  },
];

/**
 * Category color mapping
 */
export const CATEGORY_COLORS = {
  Work: '#6C63FF',
  Learning: '#10B981',
  Personal: '#F59E0B',
  Reading: '#8B5CF6',
  Travel: '#EC4899',
  Health: '#14B8A6',
  Design: '#F97316',
  Mindfulness: '#06B6D4',
};

/**
 * Format date string to readable format
 * @param {string} dateStr - Date string (YYYY-MM-DD)
 * @returns {string} Formatted date
 */
export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const options = { month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

export const APP_NAME = import.meta.env.VITE_APP_NAME || 'Fortune Teller';

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  DAILY_FORTUNE: '/fortune/daily',
  CAREER_FORTUNE: '/fortune/career',
  WEALTH_FORTUNE: '/fortune/wealth',
  LOVE_FORTUNE: '/fortune/love',
  MARRIAGE: '/marriage',
  NAME_ANALYSIS: '/name',
  PROFILE: '/profile',
  HISTORY: '/history',
} as const;

export const FORTUNE_CATEGORIES = [
  { key: 'daily', label: '每日运势', icon: '📅' },
  { key: 'career', label: '事业运势', icon: '💼' },
  { key: 'wealth', label: '财富运势', icon: '💰' },
  { key: 'love', label: '爱情运势', icon: '💕' },
  { key: 'health', label: '健康运势', icon: '🏥' },
  { key: 'marriage', label: '婚姻配对', icon: '💑' },
  { key: 'name', label: '姓名分析', icon: '📝' },
] as const;

export const CHINESE_ZODIAC = [
  { key: 'rat', label: '鼠', emoji: '🐭' },
  { key: 'ox', label: '牛', emoji: '🐂' },
  { key: 'tiger', label: '虎', emoji: '🐯' },
  { key: 'rabbit', label: '兔', emoji: '🐰' },
  { key: 'dragon', label: '龙', emoji: '🐲' },
  { key: 'snake', label: '蛇', emoji: '🐍' },
  { key: 'horse', label: '马', emoji: '🐴' },
  { key: 'goat', label: '羊', emoji: '🐐' },
  { key: 'monkey', label: '猴', emoji: '🐵' },
  { key: 'rooster', label: '鸡', emoji: '🐔' },
  { key: 'dog', label: '狗', emoji: '🐕' },
  { key: 'pig', label: '猪', emoji: '🐷' },
] as const;

export const themeColors = {
  light: {
    background: '#F6F6FA',
    foreground: '#212536',
    card: '#FFFFFF',
    primary: '#394E78',
    primaryForeground: '#FFFFFF',
    secondary: '#E6EBF5',
    secondaryForeground: '#2D426C',
    muted: '#ECEEF4',
    mutedForeground: '#53596D',
    accent: '#A84D69',
    accentForeground: '#FFFFFF',
    destructive: '#9E3445',
    border: '#C8CCDB',
    input: '#C8CCDB',
  },
  dark: {
    background: '#151722',
    foreground: '#EEF0F8',
    card: '#1D202C',
    primary: '#9CB8EC',
    primaryForeground: '#171A25',
    secondary: '#2B2F3D',
    secondaryForeground: '#EEF0F8',
    muted: '#282C39',
    mutedForeground: '#C2C7D6',
    accent: '#D68AA1',
    accentForeground: '#171A25',
    destructive: '#E17B8A',
    border: '#414656',
    input: '#414656',
  },
};

export const navigationFonts = {
  regular: { fontFamily: 'Andika_400Regular', fontWeight: '400' },
  medium: { fontFamily: 'Andika_400Regular', fontWeight: '400' },
  bold: { fontFamily: 'Andika_700Bold', fontWeight: '700' },
  heavy: { fontFamily: 'Andika_700Bold', fontWeight: '700' },
};

export const navigationTheme = {
  light: {
    dark: false,
    colors: {
      primary: themeColors.light.primary,
      background: themeColors.light.background,
      card: themeColors.light.card,
      text: themeColors.light.foreground,
      border: themeColors.light.border,
      notification: themeColors.light.accent,
    },
    fonts: navigationFonts,
  },
  dark: {
    dark: true,
    colors: {
      primary: themeColors.dark.primary,
      background: themeColors.dark.background,
      card: themeColors.dark.card,
      text: themeColors.dark.foreground,
      border: themeColors.dark.border,
      notification: themeColors.dark.accent,
    },
    fonts: navigationFonts,
  },
};

export const chartColors = {
  light: {
    steps: '#536DA7',
    distance: '#A84D69',
    duration: '#A16445',
    locked: '#53596D',
  },
  dark: {
    steps: '#9CB8EC',
    distance: '#E58AA5',
    duration: '#E7AD88',
    locked: '#C2C7D6',
  },
};

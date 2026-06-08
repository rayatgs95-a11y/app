const primary = {
  900: '#0D2137',
  800: '#1A3A5C',
  700: '#23517A',
  500: '#3A7CBD',
  300: '#7DB0E0',
  100: '#D6E8F8',
  50: '#F0F7FF',
};

const success = {
  600: '#2E7D32',
  500: '#43A047',
  100: '#E8F5E9',
};

const warning = {
  600: '#E65100',
  500: '#FF8F00',
  100: '#FFF8E1',
};

const error = {
  500: '#D32F2F',
  100: '#FFEBEE',
};

const neutral = {
  900: '#1A1A2E',
  700: '#4A4A5A',
  500: '#8E8E9A',
  300: '#D1D1D6',
  200: '#E8E8EC',
  100: '#F5F5F7',
  0: '#FFFFFF',
};

export default {
  light: {
    text: neutral[900],
    background: neutral[100],
    tint: primary[800],
    tabIconDefault: neutral[500],
    tabIconSelected: primary[800],
    primary,
    success,
    warning,
    error,
    neutral,
  },
  dark: {
    text: neutral[0],
    background: primary[900],
    tint: primary[300],
    tabIconDefault: neutral[500],
    tabIconSelected: primary[300],
    primary,
    success,
    warning,
    error,
    neutral,
  },
};

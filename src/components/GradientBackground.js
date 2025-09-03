import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const GradientBackground = ({ children, style }) => {
  const { theme } = useTheme();

  return (
    <LinearGradient
      colors={[theme.colors.gradient1, theme.colors.gradient2]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[{ flex: 1 }, style]}
    >
      {children}
    </LinearGradient>
  );
};

export default GradientBackground;

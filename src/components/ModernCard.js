import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';

const ModernCard = ({ children, title, gradient = false, style }) => {
  const { theme } = useTheme();
  const styles = globalStyles(theme);

  if (gradient) {
    return (
      <LinearGradient
        colors={[theme.colors.card, theme.colors.surface]}
        style={[styles.card, style]}
      >
        {title && (
          <Text style={[styles.subtitle, { marginBottom: 16, color: theme.colors.primary }]}>
            {title}
          </Text>
        )}
        {children}
      </LinearGradient>
    );
  }

  return (
    <View style={[styles.card, style]}>
      {title && (
        <Text style={[styles.subtitle, { marginBottom: 16, color: theme.colors.primary }]}>
          {title}
        </Text>
      )}
      {children}
    </View>
  );
};

export default ModernCard;

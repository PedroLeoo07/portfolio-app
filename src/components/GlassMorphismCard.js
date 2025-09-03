import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useTheme } from '../context/ThemeContext';

const GlassMorphismCard = ({ children, style, intensity = 20 }) => {
  const { theme } = useTheme();

  return (
    <View style={[{
      borderRadius: 20,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: theme.isDark 
        ? 'rgba(255, 255, 255, 0.1)' 
        : 'rgba(255, 255, 255, 0.2)',
    }, style]}>
      <BlurView
        intensity={intensity}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />
      <LinearGradient
        colors={theme.isDark 
          ? ['rgba(255, 255, 255, 0.05)', 'rgba(255, 255, 255, 0.02)']
          : ['rgba(255, 255, 255, 0.7)', 'rgba(255, 255, 255, 0.3)']
        }
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />
      <View style={{
        padding: 20,
        position: 'relative',
        zIndex: 1,
      }}>
        {children}
      </View>
    </View>
  );
};

export default GlassMorphismCard;

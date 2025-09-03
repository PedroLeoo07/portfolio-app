import React, { useRef } from 'react';
import { TouchableOpacity, Animated, Text, View, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const AnimatedButton = ({ 
  title, 
  icon, 
  onPress, 
  style, 
  variant = 'primary',
  size = 'medium'
}) => {
  const { theme } = useTheme();
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  // Usar native driver apenas em plataformas nativas
  const useNativeDriver = Platform.OS !== 'web';

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 0.95,
        useNativeDriver,
      }),
      Animated.timing(glowAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 300,
        friction: 5,
        useNativeDriver,
      }),
      Animated.timing(glowAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const getButtonStyle = () => {
    const baseStyle = {
      borderRadius: size === 'large' ? 30 : 25,
      paddingHorizontal: size === 'large' ? 40 : size === 'medium' ? 32 : 24,
      paddingVertical: size === 'large' ? 18 : size === 'medium' ? 16 : 12,
      alignItems: 'center',
      justifyContent: 'center',
      shadowOffset: {
        width: 0,
        height: size === 'large' ? 8 : 6,
      },
      shadowOpacity: 0.4,
      shadowRadius: size === 'large' ? 16 : 12,
      elevation: size === 'large' ? 12 : 8,
    };

    if (variant === 'secondary') {
      return {
        ...baseStyle,
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: theme.colors.primary,
      };
    }

    return baseStyle;
  };

  const getTextStyle = () => ({
    color: variant === 'secondary' ? theme.colors.primary : '#ffffff',
    fontSize: size === 'large' ? 18 : size === 'medium' ? 16 : 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  });

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={style}
      >
        <Animated.View
          style={[
            getButtonStyle(),
            {
              transform: [{ scale: scaleAnim }],
              shadowColor: theme.colors.primary,
            },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {icon && <Ionicons name={icon} size={20} color={theme.colors.primary} />}
            <Text style={getTextStyle()}>{title}</Text>
          </View>
        </Animated.View>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={style}
    >
      <Animated.View
        style={{
          transform: [{ scale: scaleAnim }],
        }}
      >
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={[
            getButtonStyle(),
            {
              shadowColor: theme.colors.primary,
            },
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            {icon && <Ionicons name={icon} size={20} color="#ffffff" />}
            <Text style={getTextStyle()}>{title}</Text>
          </View>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
};

export default AnimatedButton;

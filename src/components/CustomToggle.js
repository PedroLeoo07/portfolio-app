import React from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const CustomToggle = ({ 
  value, 
  onValueChange, 
  disabled = false,
  size = 'medium',
  color = null 
}) => {
  const { theme } = useTheme();
  
  const toggleSize = size === 'large' ? 60 : size === 'small' ? 40 : 50;
  const thumbSize = size === 'large' ? 26 : size === 'small' ? 18 : 22;
  
  const toggleColor = color || theme.colors.primary;
  
  const handleToggle = () => {
    if (!disabled && onValueChange) {
      onValueChange(!value);
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handleToggle}
      disabled={disabled}
      style={{
        width: toggleSize,
        height: toggleSize * 0.6,
        borderRadius: toggleSize * 0.3,
        backgroundColor: value ? toggleColor : theme.colors.border,
        justifyContent: 'center',
        paddingHorizontal: 3,
        opacity: disabled ? 0.5 : 1,
        shadowColor: value ? toggleColor : 'transparent',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: value ? 3 : 1,
      }}
    >
      <View
        style={{
          width: thumbSize,
          height: thumbSize,
          borderRadius: thumbSize / 2,
          backgroundColor: theme.colors.text,
          alignSelf: value ? 'flex-end' : 'flex-start',
          shadowColor: 'rgba(0,0,0,0.3)',
          shadowOffset: { width: 0, height: 1 },
          shadowOpacity: 0.5,
          shadowRadius: 2,
          elevation: 2,
        }}
      />
    </TouchableOpacity>
  );
};

export default CustomToggle;

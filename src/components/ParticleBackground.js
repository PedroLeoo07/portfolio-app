import React, { useEffect, useRef } from 'react';
import { Animated, View, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

const FloatingParticle = ({ delay, size, startX, endX, startY, endY }) => {
  const { theme } = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;
  const opacityValue = useRef(new Animated.Value(0)).current;

  // Usar native driver apenas em plataformas nativas
  const useNativeDriver = Platform.OS !== 'web';

  useEffect(() => {
    const animate = () => {
      animatedValue.setValue(0);
      opacityValue.setValue(0);
      
      Animated.sequence([
        Animated.timing(opacityValue, {
          toValue: 0.3,
          duration: 1000,
          delay,
          useNativeDriver,
        }),
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 8000 + Math.random() * 4000,
          useNativeDriver,
        }),
        Animated.timing(opacityValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver,
        }),
      ]).start(() => {
        setTimeout(animate, Math.random() * 2000);
      });
    };

    animate();
  }, []);

  return (
    <Animated.View
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: size / 2,
        opacity: opacityValue,
        transform: [
          {
            translateX: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [startX, endX],
            }),
          },
          {
            translateY: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [startY, endY],
            }),
          },
          {
            rotate: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '360deg'],
            }),
          },
        ],
      }}
    >
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: size / 2,
        }}
      />
    </Animated.View>
  );
};

const ParticleBackground = ({ children }) => {
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 200,
    size: 20 + Math.random() * 40,
    startX: Math.random() * width,
    endX: Math.random() * width,
    startY: height + 50,
    endY: -100,
  }));

  return (
    <View style={{ flex: 1 }}>
      {particles.map((particle) => (
        <FloatingParticle
          key={particle.id}
          delay={particle.delay}
          size={particle.size}
          startX={particle.startX}
          endX={particle.endX}
          startY={particle.startY}
          endY={particle.endY}
        />
      ))}
      {children}
    </View>
  );
};

export default ParticleBackground;

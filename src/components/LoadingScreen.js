import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

const LoadingScreen = ({ onComplete }) => {
  const { theme } = useTheme();
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const logoRotate = useRef(new Animated.Value(0)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const progressWidth = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const sequence = Animated.sequence([
      // Logo aparece e gira
      Animated.parallel([
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
        Animated.timing(logoRotate, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
      // Texto aparece
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      // Barra de progresso
      Animated.timing(progressWidth, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]);

    sequence.start(() => {
      setTimeout(() => onComplete && onComplete(), 500);
    });
  }, []);

  const spin = logoRotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <LinearGradient
      colors={[theme.colors.gradient1, theme.colors.gradient2, theme.colors.gradient3]}
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        width,
        height,
        zIndex: 1000,
      }}
    >
      {/* Logo animado */}
      <Animated.View
        style={{
          transform: [
            { scale: logoScale },
            { rotate: spin }
          ],
          marginBottom: 40,
        }}
      >
        <View style={{
          width: 120,
          height: 120,
          borderRadius: 60,
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          justifyContent: 'center',
          alignItems: 'center',
          borderWidth: 3,
          borderColor: '#ffffff',
        }}>
          <Text style={{
            fontSize: 48,
            fontWeight: '900',
            color: '#ffffff',
            textShadowColor: 'rgba(0, 0, 0, 0.3)',
            textShadowOffset: { width: 2, height: 2 },
            textShadowRadius: 5,
          }}>
            LO
          </Text>
        </View>
      </Animated.View>

      {/* Texto animado */}
      <Animated.View style={{ opacity: textOpacity, marginBottom: 60 }}>
        <Text style={{
          fontSize: 32,
          fontWeight: '800',
          color: '#ffffff',
          textAlign: 'center',
          marginBottom: 8,
          textShadowColor: 'rgba(0, 0, 0, 0.3)',
          textShadowOffset: { width: 1, height: 1 },
          textShadowRadius: 3,
        }}>
          Leonardo Oliveira
        </Text>
        <Text style={{
          fontSize: 18,
          fontWeight: '600',
          color: 'rgba(255, 255, 255, 0.9)',
          textAlign: 'center',
          letterSpacing: 2,
        }}>
          PORTFOLIO
        </Text>
      </Animated.View>

      {/* Barra de progresso */}
      <View style={{
        width: width * 0.7,
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <Animated.View
          style={{
            height: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 2,
            width: progressWidth.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            }),
          }}
        />
      </View>
    </LinearGradient>
  );
};

export default LoadingScreen;

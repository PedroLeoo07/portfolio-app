import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  Dimensions,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import FeedbackService from '../services/FeedbackService';

const { width } = Dimensions.get('window');

const AchievementToast = ({ achievement, visible, onHide }) => {
  const { theme } = useTheme();
  const styles = globalStyles(theme);
  const [slideAnim] = useState(new Animated.Value(-200));
  const [fadeAnim] = useState(new Animated.Value(0));

  // Usar native driver apenas em plataformas nativas
  const useNativeDriver = Platform.OS !== 'web';

  useEffect(() => {
    if (visible && achievement) {
      // Mostrar toast
      FeedbackService.impact('heavy');
      FeedbackService.notification('success');
      
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 50,
          useNativeDriver,
          tension: 100,
          friction: 8,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver,
        }),
      ]).start();

      // Auto hide após 4 segundos
      const timer = setTimeout(() => {
        hideToast();
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [visible, achievement]);

  const hideToast = () => {
    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: -200,
        useNativeDriver,
        tension: 100,
        friction: 8,
      }),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver,
      }),
    ]).start(() => {
      onHide();
    });
  };

  if (!visible || !achievement) return null;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        top: 0,
        left: 20,
        right: 20,
        zIndex: 9999,
        transform: [{ translateY: slideAnim }],
        opacity: fadeAnim,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={hideToast}
        style={{
          shadowColor: theme.colors.shadow,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 10,
        }}
      >
        <LinearGradient
          colors={[theme.colors.success, theme.colors.primary, theme.colors.accent]}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: 16,
            borderRadius: 16,
            borderWidth: 2,
            borderColor: theme.colors.neon,
          }}
        >
          {/* Ícone da conquista */}
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 12,
            }}
          >
            <Text style={{ fontSize: 24 }}>{achievement.icon}</Text>
          </View>

          {/* Conteúdo */}
          <View style={{ flex: 1 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="trophy" size={16} color="#ffffff" style={{ marginRight: 6 }} />
              <Text
                style={{
                  color: '#ffffff',
                  fontSize: 12,
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                Conquista Desbloqueada!
              </Text>
            </View>
            
            <Text
              style={{
                color: '#ffffff',
                fontSize: 16,
                fontWeight: '700',
                marginBottom: 2,
              }}
            >
              {achievement.title}
            </Text>
            
            <Text
              style={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontSize: 13,
                lineHeight: 18,
              }}
            >
              {achievement.description}
            </Text>
          </View>

          {/* Botão fechar */}
          <TouchableOpacity
            onPress={hideToast}
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: 'rgba(255, 255, 255, 0.2)',
              justifyContent: 'center',
              alignItems: 'center',
              marginLeft: 8,
            }}
          >
            <Ionicons name="close" size={16} color="#ffffff" />
          </TouchableOpacity>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default AchievementToast;

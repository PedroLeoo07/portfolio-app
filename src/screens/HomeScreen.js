import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedButton from '../components/AnimatedButton';
import ParticleBackground from '../components/ParticleBackground';
import GlassMorphismCard from '../components/GlassMorphismCard';
import AnalyticsService from '../services/AnalyticsService';
import SQLiteTestComponent from '../components/SQLiteTestComponent';
import AchievementService from '../services/AchievementService';
import FeedbackService from '../services/FeedbackService';

const HomeScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  useEffect(() => {
    // Rastrear visita à tela inicial
    AnalyticsService.trackScreenView('Home');
    
    // Verificar conquistas
    AchievementService.checkAchievement('first_visit');
    
    // Feedback háptico de boas-vindas
    FeedbackService.impact('light');
  }, []);

  const socialLinks = [
    {
      icon: 'logo-linkedin',
      url: 'https://www.linkedin.com/in/leonardo-oliveira-38aab7321/',
    },
    {
      icon: 'logo-github',
      url: 'https://github.com/PedroLeoo07',
    },
    {
      icon: 'logo-whatsapp',
      url: 'https://wa.me/5519988727143',
    },
    {
      icon: 'logo-instagram',
      url: 'https://www.instagram.com/oliveir._leo/',
    },
  ];

  const openLink = async (url) => {
    try {
      // Rastrear clique em link social
      AnalyticsService.trackEvent('social_link_click', { url });
      
      // Verificar conquista de social explorer
      await AchievementService.checkAchievement('social_explorer');
      
      // Feedback háptico
      FeedbackService.impact('medium');
      
      // Abrir URL
      Linking.openURL(url);
    } catch (error) {
      console.error('Erro ao abrir link:', error);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ParticleBackground>
        <Header title="Leonardo." />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <LinearGradient
            colors={[theme.colors.background, theme.colors.surface, theme.colors.background]}
            style={styles.centerContent}
          >
            {/* Profile Image com efeito holográfico */}
            <AnimatedCard delay={0} style={{ alignItems: 'center' }}>
              <View style={{
                borderRadius: 140,
                padding: 6,
                marginBottom: 32,
                alignSelf: 'center',
              }}>
                <LinearGradient
                  colors={[theme.colors.gradient1, theme.colors.gradient2, theme.colors.gradient3]}
                  style={{
                    borderRadius: 140,
                    padding: 6,
                    shadowColor: theme.colors.neon,
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 0.8,
                    shadowRadius: 30,
                    elevation: 20,
                  }}
                >
                  <Image
                    source={{
                      uri: 'https://via.placeholder.com/260x260/667eea/ffffff?text=LO',
                    }}
                    style={[styles.profileImage, { 
                      borderWidth: 0,
                      width: 260,
                      height: 260,
                      borderRadius: 130,
                    }]}
                  />
                </LinearGradient>
              </View>
            </AnimatedCard>

            {/* Main Content com glassmorphism */}
            <AnimatedCard delay={200}>
              <GlassMorphismCard style={{ alignItems: 'center', marginBottom: 40 }}>
                <LinearGradient
                  colors={[theme.colors.accent, theme.colors.tertiary]}
                  style={{
                    borderRadius: 20,
                    paddingHorizontal: 24,
                    paddingVertical: 12,
                    marginBottom: 20,
                  }}
                >
                  <Text style={{
                    color: '#ffffff',
                    fontSize: 16,
                    fontWeight: '700',
                    letterSpacing: 1.5,
                    textTransform: 'uppercase',
                  }}>
                    {t('interactivePortfolio')}
                  </Text>
                </LinearGradient>
                
                <Text style={[styles.neonText, { 
                  fontSize: 40, 
                  marginBottom: 12,
                  textAlign: 'center',
                }]}>
                  Leonardo Oliveira
                </Text>
                
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.secondary]}
                  style={{
                    borderRadius: 15,
                    paddingHorizontal: 20,
                    paddingVertical: 8,
                    marginBottom: 24,
                  }}
                >
                  <Text style={{
                    color: '#ffffff',
                    fontSize: 18,
                    fontWeight: '600',
                    letterSpacing: 0.5,
                  }}>
                    🚀 {t('role')}
                  </Text>
                </LinearGradient>

                <Text style={[styles.text, { 
                  textAlign: 'center', 
                  fontSize: 19,
                  lineHeight: 30,
                  color: theme.colors.text,
                  marginBottom: 8,
                }]}>
                  {t('intro')}
                </Text>
              </GlassMorphismCard>
            </AnimatedCard>

            {/* Action Buttons ultra-modernos */}
            <AnimatedCard delay={400} style={{ width: '100%', marginBottom: 40 }}>
              <AnimatedButton
                title={t('downloadCurriculumPT')}
                icon="download"
                size="large"
                onPress={() => {}}
                style={{ marginBottom: 16 }}
              />
              
              <AnimatedButton
                title={t('downloadResumeEN')}
                icon="download"
                variant="secondary"
                size="large"
                onPress={() => {}}
              />
            </AnimatedCard>

            {/* Social Links com efeito neon */}
            <AnimatedCard delay={600}>
              <Text style={[styles.subtitle, { textAlign: 'center', marginBottom: 20, color: theme.colors.primary }]}>
                {t('socialNetworks')}
              </Text>
              <View style={styles.socialContainer}>
                {socialLinks.map((social, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => openLink(social.url)}
                    style={{
                      shadowColor: theme.colors.primary,
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.4,
                      shadowRadius: 8,
                      elevation: 5,
                    }}
                  >
                    <LinearGradient
                      colors={[theme.colors.gradient1, theme.colors.gradient2]}
                      style={styles.socialButton}
                    >
                      <Ionicons
                        name={social.icon}
                        size={28}
                        color={theme.colors.text}
                      />
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </View>
            </AnimatedCard>

            {/* Floating Action Button */}
            <TouchableOpacity style={styles.floatingButton}>
              <LinearGradient
                colors={[theme.colors.accent, theme.colors.tertiary]}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 30,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Ionicons name="chatbubble" size={28} color="#ffffff" />
              </LinearGradient>
            </TouchableOpacity>

            {/* Componente de teste SQLite - remover depois */}
            <AnimatedCard delay={800}>
              <SQLiteTestComponent />
            </AnimatedCard>
          </LinearGradient>
        </ScrollView>
      </ParticleBackground>
    </SafeAreaView>
  );
};

export default HomeScreen;

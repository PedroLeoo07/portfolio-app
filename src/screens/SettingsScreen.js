import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Slider,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnimatedCard from '../components/AnimatedCard';
import FeedbackService from '../services/FeedbackService';
import AnalyticsService from '../services/AnalyticsService';
import AchievementService from '../services/AchievementService';

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { currentLanguage, toggleLanguage } = useLanguage();
  const styles = globalStyles(theme);

  const [settings, setSettings] = useState({
    hapticFeedback: true,
    soundEffects: true,
    notifications: true,
    analytics: true,
    autoTheme: false,
    animationSpeed: 1,
    particleEffects: true,
    glassmorphism: true,
  });

  const [achievements, setAchievements] = useState({});
  const [usageStats, setUsageStats] = useState({});

  useEffect(() => {
    loadSettings();
    loadAchievements();
    loadUsageStats();
    AnalyticsService.trackScreenView('Settings');
  }, []);

  const loadSettings = async () => {
    try {
      const savedSettings = await AsyncStorage.getItem('app_settings');
      if (savedSettings) {
        setSettings({ ...settings, ...JSON.parse(savedSettings) });
      }
    } catch (error) {
      console.log('Error loading settings:', error);
    }
  };

  const loadAchievements = async () => {
    const progress = await AchievementService.getAchievementProgress();
    setAchievements(progress);
  };

  const loadUsageStats = async () => {
    const stats = await AnalyticsService.getUsageReport();
    setUsageStats(stats);
  };

  const updateSetting = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    
    try {
      await AsyncStorage.setItem('app_settings', JSON.stringify(newSettings));
      if (settings.hapticFeedback) {
        await FeedbackService.playHapticFeedback('light');
      }
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const clearAllData = () => {
    Alert.alert(
      '⚠️ Limpar Dados',
      'Isso irá remover todas as configurações, conquistas e estatísticas. Tem certeza?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove([
                'app_settings',
                'achievements',
                'analytics_events',
                'portfolio-theme',
                'portfolio-language',
              ]);
              
              Alert.alert('✅ Sucesso', 'Todos os dados foram limpos!');
              setSettings({
                hapticFeedback: true,
                soundEffects: true,
                notifications: true,
                analytics: true,
                autoTheme: false,
                animationSpeed: 1,
                particleEffects: true,
                glassmorphism: true,
              });
              setAchievements({});
              setUsageStats({});
            } catch (error) {
              Alert.alert('❌ Erro', 'Falha ao limpar dados');
            }
          },
        },
      ]
    );
  };

  const exportData = async () => {
    try {
      const data = {
        settings,
        achievements,
        usageStats,
        exportDate: new Date().toISOString(),
      };
      
      console.log('Exported Data:', JSON.stringify(data, null, 2));
      Alert.alert('📤 Dados Exportados', 'Verifique o console para os dados exportados');
    } catch (error) {
      Alert.alert('❌ Erro', 'Falha ao exportar dados');
    }
  };

  const SettingItem = ({ 
    title, 
    description, 
    icon, 
    value, 
    onValueChange, 
    type = 'switch',
    min = 0,
    max = 2,
    step = 0.1 
  }) => (
    <View style={[styles.card, { marginBottom: 16 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Ionicons name={icon} size={24} color={theme.colors.primary} />
        <Text style={[styles.subtitle, { marginLeft: 12, marginBottom: 0 }]}>
          {title}
        </Text>
      </View>
      
      <Text style={[styles.text, { marginBottom: 12, fontSize: 14 }]}>
        {description}
      </Text>
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View style={{ flex: 1 }} />
        {type === 'switch' ? (
          <Switch
            value={value}
            onValueChange={onValueChange}
            trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
            thumbColor={value ? '#ffffff' : theme.colors.textSecondary}
          />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
            <Slider
              style={{ flex: 1, marginRight: 16 }}
              minimumValue={min}
              maximumValue={max}
              step={step}
              value={value}
              onValueChange={onValueChange}
              minimumTrackTintColor={theme.colors.primary}
              maximumTrackTintColor={theme.colors.border}
              thumbStyle={{ backgroundColor: theme.colors.primary }}
            />
            <Text style={[styles.text, { minWidth: 40, textAlign: 'right' }]}>
              {value.toFixed(1)}x
            </Text>
          </View>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="⚙️ Configurações" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Seção de Aparência */}
        <AnimatedCard delay={0}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            🎨 Aparência
          </Text>
          
          <SettingItem
            title="Tema Automático"
            description="Alterna entre claro/escuro baseado no horário"
            icon="time"
            value={settings.autoTheme}
            onValueChange={(value) => updateSetting('autoTheme', value)}
          />
          
          <SettingItem
            title="Efeitos de Partículas"
            description="Partículas flutuantes no background"
            icon="sparkles"
            value={settings.particleEffects}
            onValueChange={(value) => updateSetting('particleEffects', value)}
          />
          
          <SettingItem
            title="Glassmorphism"
            description="Efeitos de vidro fosco nos cards"
            icon="prism"
            value={settings.glassmorphism}
            onValueChange={(value) => updateSetting('glassmorphism', value)}
          />
          
          <SettingItem
            title="Velocidade das Animações"
            description="Controla a velocidade das transições"
            icon="speedometer"
            value={settings.animationSpeed}
            onValueChange={(value) => updateSetting('animationSpeed', value)}
            type="slider"
            min={0.5}
            max={2}
            step={0.1}
          />
        </AnimatedCard>

        {/* Seção de Feedback */}
        <AnimatedCard delay={200}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            📱 Feedback
          </Text>
          
          <SettingItem
            title="Feedback Háptico"
            description="Vibrações ao tocar em botões"
            icon="phone-vibrate"
            value={settings.hapticFeedback}
            onValueChange={(value) => updateSetting('hapticFeedback', value)}
          />
          
          <SettingItem
            title="Efeitos Sonoros"
            description="Sons ao interagir com o app"
            icon="volume-high"
            value={settings.soundEffects}
            onValueChange={(value) => updateSetting('soundEffects', value)}
          />
          
          <SettingItem
            title="Notificações"
            description="Receber notificações do app"
            icon="notifications"
            value={settings.notifications}
            onValueChange={(value) => updateSetting('notifications', value)}
          />
        </AnimatedCard>

        {/* Seção de Privacidade */}
        <AnimatedCard delay={400}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            🔒 Privacidade
          </Text>
          
          <SettingItem
            title="Analytics"
            description="Coleta dados de uso para melhorias"
            icon="analytics"
            value={settings.analytics}
            onValueChange={(value) => updateSetting('analytics', value)}
          />
        </AnimatedCard>

        {/* Conquistas */}
        {achievements.total > 0 && (
          <AnimatedCard delay={600}>
            <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
              🏆 Conquistas
            </Text>
            
            <View style={[styles.card, { backgroundColor: theme.colors.primary, marginBottom: 16 }]}>
              <Text style={[styles.subtitle, { color: '#ffffff', marginBottom: 8 }]}>
                Progresso: {achievements.percentage}%
              </Text>
              <Text style={[styles.text, { color: 'rgba(255,255,255,0.9)' }]}>
                {achievements.unlocked} de {achievements.total} conquistas desbloqueadas
              </Text>
            </View>
          </AnimatedCard>
        )}

        {/* Estatísticas */}
        {usageStats.totalEvents > 0 && (
          <AnimatedCard delay={800}>
            <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
              📊 Estatísticas
            </Text>
            
            <View style={[styles.card, { marginBottom: 16 }]}>
              <Text style={[styles.subtitle, { marginBottom: 12 }]}>
                Uso do App
              </Text>
              <Text style={styles.text}>
                Total de eventos: {usageStats.totalEvents}{'\n'}
                Visualizações de tela: {usageStats.screenViews}{'\n'}
                Cliques em botões: {usageStats.buttonPresses}
              </Text>
            </View>
          </AnimatedCard>
        )}

        {/* Ações */}
        <AnimatedCard delay={1000}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            🔧 Ações
          </Text>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.colors.accent, marginBottom: 16 }]}
            onPress={exportData}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="download" size={20} color="#ffffff" />
              <Text style={styles.buttonText}>Exportar Dados</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.colors.error }]}
            onPress={clearAllData}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="trash" size={20} color="#ffffff" />
              <Text style={styles.buttonText}>Limpar Todos os Dados</Text>
            </View>
          </TouchableOpacity>
        </AnimatedCard>

      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

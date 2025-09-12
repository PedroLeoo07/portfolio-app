import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  Linking,
  Platform,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '@react-native-community/slider';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnimatedCard from '../components/AnimatedCard';
import FeedbackService from '../services/FeedbackService';
import AnalyticsService from '../services/AnalyticsService';
import AchievementService from '../services/AchievementService';
import DatabaseService from '../services/DatabaseService';

const { width } = Dimensions.get('window');

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { language, changeLanguage, t } = useLanguage();
  const { user, logout, getUserStats } = useAuth();
  const styles = globalStyles(theme);

  const [settings, setSettings] = useState({
    // Aparência
    hapticFeedback: true,
    soundEffects: true,
    notifications: true,
    autoTheme: false,
    animationSpeed: 1,
    particleEffects: true,
    glassmorphism: true,
    
    // Privacidade e Segurança
    analytics: true,
    crashReports: true,
    biometricAuth: false,
    dataEncryption: true,
    
    // Performance
    highPerformance: false,
    backgroundSync: true,
    cacheImages: true,
    
    // Desenvolvedor
    debugMode: false,
    showPerformanceMetrics: false,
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
      // Inicializar banco de dados e carregar configurações
      await DatabaseService.initialize();
      const sqliteSettings = await DatabaseService.getAllSettings();
      
      if (Object.keys(sqliteSettings).length > 0) {
        // Mapear configurações do SQLite para o estado local
        const mappedSettings = {
          hapticFeedback: sqliteSettings.haptic_feedback === 'true',
          soundEffects: sqliteSettings.sound_effects === 'true',
          notifications: sqliteSettings.notifications === 'true',
          analytics: sqliteSettings.analytics === 'true',
          particleEffects: sqliteSettings.particle_effects === 'true',
          glassmorphism: sqliteSettings.glassmorphism === 'true',
          animationSpeed: parseFloat(sqliteSettings.animation_speed || '1'),
          // Manter outras configurações padrão
          ...settings
        };
        setSettings(mappedSettings);
      } else {
        // Fallback para AsyncStorage
        const savedSettings = await AsyncStorage.getItem('app_settings');
        if (savedSettings) {
          setSettings({ ...settings, ...JSON.parse(savedSettings) });
        }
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
      // Salvar no SQLite primeiro
      await DatabaseService.initialize();
      
      // Mapear chaves para formato do banco
      const dbKeyMap = {
        hapticFeedback: 'haptic_feedback',
        soundEffects: 'sound_effects',
        notifications: 'notifications',
        analytics: 'analytics',
        particleEffects: 'particle_effects',
        glassmorphism: 'glassmorphism',
        animationSpeed: 'animation_speed'
      };
      
      const dbKey = dbKeyMap[key] || key;
      await DatabaseService.setSetting(dbKey, value.toString());
      
      // Manter compatibilidade com AsyncStorage
      await AsyncStorage.setItem('app_settings', JSON.stringify(newSettings));
      
      if (settings.hapticFeedback) {
        await FeedbackService.playHapticFeedback('light');
      }
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      t('confirmLogout'),
      t('logoutMessage'),
      [
        {
          text: t('cancel'),
          style: 'cancel'
        },
        {
          text: t('logout'),
          style: 'destructive',
          onPress: async () => {
            try {
              await AnalyticsService.trackEvent('user_logout', {
                session_duration: await getUserStats()?.sessionDuration || 0
              });
              
              const result = await logout();
              if (result.success) {
                // O usuário será redirecionado automaticamente para a tela de login
                // devido ao estado de autenticação no AuthContext
              } else {
                Alert.alert(t('error'), result.error || t('logoutError'));
              }
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert(t('error'), t('logoutError'));
            }
          }
        }
      ]
    );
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
              // Limpar SQLite
              await DatabaseService.initialize();
              await DatabaseService.clearAllData();
              
              // Limpar AsyncStorage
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
                autoTheme: false,
                animationSpeed: 1,
                particleEffects: true,
                glassmorphism: true,
                analytics: true,
                crashReports: true,
                biometricAuth: false,
                dataEncryption: true,
                highPerformance: false,
                backgroundSync: true,
                cacheImages: true,
                debugMode: false,
                showPerformanceMetrics: false,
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
        deviceInfo: {
          platform: Platform.OS,
          version: Platform.Version,
          screenWidth: width,
        },
        appInfo: {
          version: '1.0.0',
          buildNumber: '1',
        },
        exportDate: new Date().toISOString(),
      };
      
      console.log('Exported Data:', JSON.stringify(data, null, 2));
      Alert.alert('📤 Dados Exportados', 'Dados exportados com sucesso!\nVerifique o console para detalhes.');
      
      // Track export event
      AnalyticsService.trackEvent('settings_data_export', { timestamp: new Date().toISOString() });
    } catch (error) {
      Alert.alert('❌ Erro', 'Falha ao exportar dados: ' + error.message);
    }
  };

  const resetToDefaults = () => {
    Alert.alert(
      '🔄 Restaurar Padrões',
      'Isso irá restaurar todas as configurações para os valores padrão. Continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Restaurar',
          style: 'destructive',
          onPress: () => {
            const defaultSettings = {
              hapticFeedback: true,
              soundEffects: true,
              notifications: true,
              autoTheme: false,
              animationSpeed: 1,
              particleEffects: true,
              glassmorphism: true,
              analytics: true,
              crashReports: true,
              biometricAuth: false,
              dataEncryption: true,
              highPerformance: false,
              backgroundSync: true,
              cacheImages: true,
              debugMode: false,
              showPerformanceMetrics: false,
            };
            setSettings(defaultSettings);
            AsyncStorage.setItem('app_settings', JSON.stringify(defaultSettings));
            Alert.alert('✅ Sucesso', 'Configurações restauradas!');
          },
        },
      ]
    );
  };

  const openPrivacyPolicy = () => {
    Alert.alert(
      '🔒 Política de Privacidade',
      'Este app respeita sua privacidade. Coletamos apenas dados necessários para melhorar sua experiência.',
      [
        { text: 'OK', style: 'default' },
        { text: 'Mais Informações', onPress: () => Linking.openURL('https://github.com/PedroLeoo07') }
      ]
    );
  };

  const getAppVersion = () => '1.0.0 (Build 1)';
  const getDeviceInfo = () => `${Platform.OS} ${Platform.Version}`;
  const getStorageUsed = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      return `${keys.length} itens armazenados`;
    } catch {
      return 'N/A';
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
    step = 0.1,
    disabled = false,
    badge = null,
    onPress = null
  }) => (
    <TouchableOpacity 
      style={[
        styles.card, 
        { 
          marginBottom: 12, 
          opacity: disabled ? 0.6 : 1,
          borderLeftWidth: 3,
          borderLeftColor: value ? theme.colors.primary : theme.colors.border
        }
      ]}
      onPress={onPress}
      disabled={!onPress && !onValueChange}
      activeOpacity={0.8}
    >
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8 }}>
        <View style={{
          width: 40,
          height: 40,
          borderRadius: 20,
          backgroundColor: theme.colors.surface,
          justifyContent: 'center',
          alignItems: 'center',
          marginRight: 12
        }}>
          <Ionicons name={icon} size={22} color={theme.colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Text style={[styles.subtitle, { marginBottom: 0, fontSize: 16, fontWeight: '600' }]}>
              {title}
            </Text>
            {badge && (
              <View style={{
                backgroundColor: theme.colors.accent,
                paddingHorizontal: 8,
                paddingVertical: 2,
                borderRadius: 12,
                marginLeft: 8
              }}>
                <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold' }}>
                  {badge}
                </Text>
              </View>
            )}
          </View>
          <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary, lineHeight: 18 }]}>
            {description}
          </Text>
        </View>
      </View>
      
      {onValueChange && (
        <View style={{ flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', marginTop: 8 }}>
          {type === 'switch' ? (
            <Switch
              value={value}
              onValueChange={onValueChange}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={value ? theme.colors.text : theme.colors.textSecondary}
              disabled={disabled}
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
                disabled={disabled}
              />
              <Text style={[styles.text, { minWidth: 50, textAlign: 'right', fontWeight: 'bold' }]}>
                {value.toFixed(1)}x
              </Text>
            </View>
          )}
        </View>
      )}
      
      {onPress && (
        <View style={{ position: 'absolute', top: 16, right: 16 }}>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
        </View>
      )}
    </TouchableOpacity>
  );

  const SectionHeader = ({ title, icon, subtitle }) => (
    <View style={{ marginBottom: 16, marginTop: 8 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
        <Ionicons name={icon} size={24} color={theme.colors.primary} />
        <Text style={[styles.title, { 
          fontSize: 20, 
          textAlign: 'left', 
          marginBottom: 0, 
          marginLeft: 12,
          fontWeight: '700'
        }]}>
          {title}
        </Text>
      </View>
      {subtitle && (
        <Text style={[styles.text, { 
          fontSize: 14, 
          color: theme.colors.textSecondary, 
          marginLeft: 36 
        }]}>
          {subtitle}
        </Text>
      )}
    </View>
  );

  const InfoCard = ({ title, value, icon, onPress }) => (
    <TouchableOpacity 
      style={[styles.card, { 
        marginBottom: 12, 
        flexDirection: 'row', 
        alignItems: 'center',
        backgroundColor: theme.colors.surface
      }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons name={icon} size={24} color={theme.colors.primary} />
      <View style={{ flex: 1, marginLeft: 12 }}>
        <Text style={[styles.text, { fontSize: 14, fontWeight: '600' }]}>
          {title}
        </Text>
        <Text style={[styles.text, { fontSize: 12, color: theme.colors.textSecondary }]}>
          {value}
        </Text>
      </View>
      {onPress && <Ionicons name="chevron-forward" size={16} color={theme.colors.textSecondary} />}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('settingsTitle')} />
      <ScrollView contentContainerStyle={[styles.scrollContainer, { paddingBottom: 40 }]}>
        
        {/* Header do Perfil */}
        <AnimatedCard delay={0}>
          <LinearGradient
            colors={[theme.colors.gradient1, theme.colors.gradient2]}
            style={{
              borderRadius: 16,
              padding: 20,
              marginBottom: 8,
              alignItems: 'center'
            }}
          >
            <View style={{
              width: 80,
              height: 80,
              borderRadius: 40,
              backgroundColor: 'rgba(255,255,255,0.2)',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 12
            }}>
              <Ionicons name="person" size={40} color="white" />
            </View>
            <Text style={[styles.subtitle, { color: 'white', fontSize: 18, fontWeight: '700' }]}>
              Leonardo Oliveira
            </Text>
            <Text style={[styles.text, { color: 'rgba(255,255,255,0.9)', fontSize: 14 }]}>
              Desenvolvedor Mobile
            </Text>
          </LinearGradient>
        </AnimatedCard>

        {/* Seção de Aparência */}
        <AnimatedCard delay={100}>
          <SectionHeader 
            title="Aparência" 
            icon="color-palette" 
            subtitle="Personalize a interface do app"
          />
          
          <SettingItem
            title="Tema Automático"
            description="Alterna automaticamente entre tema claro e escuro"
            icon="moon"
            value={settings.autoTheme}
            onValueChange={(value) => updateSetting('autoTheme', value)}
            badge="NOVO"
          />
          
          <SettingItem
            title="Efeitos de Partículas"
            description="Animações de partículas no fundo das telas"
            icon="sparkles"
            value={settings.particleEffects}
            onValueChange={(value) => updateSetting('particleEffects', value)}
          />
          
          <SettingItem
            title="Glassmorphism"
            description="Efeitos de vidro fosco nos elementos da interface"
            icon="prism"
            value={settings.glassmorphism}
            onValueChange={(value) => updateSetting('glassmorphism', value)}
          />
          
          <SettingItem
            title="Velocidade das Animações"
            description="Controle a velocidade das transições e animações"
            icon="speedometer"
            value={settings.animationSpeed}
            onValueChange={(value) => updateSetting('animationSpeed', value)}
            type="slider"
            min={0.5}
            max={2}
            step={0.1}
          />
        </AnimatedCard>

        {/* Seção de Interação */}
        <AnimatedCard delay={200}>
          <SectionHeader 
            title="Interação" 
            icon="hand-left" 
            subtitle="Configure o feedback do app"
          />
          
          <SettingItem
            title="Feedback Háptico"
            description="Vibrações sutis ao tocar em botões e elementos"
            icon="phone-vibrate"
            value={settings.hapticFeedback}
            onValueChange={(value) => updateSetting('hapticFeedback', value)}
          />
          
          <SettingItem
            title="Efeitos Sonoros"
            description="Sons de feedback ao interagir com o app"
            icon="volume-high"
            value={settings.soundEffects}
            onValueChange={(value) => updateSetting('soundEffects', value)}
          />
          
          <SettingItem
            title="Notificações Push"
            description="Receba atualizações e lembretes importantes"
            icon="notifications"
            value={settings.notifications}
            onValueChange={(value) => updateSetting('notifications', value)}
          />
        </AnimatedCard>

        {/* Seção de Idioma */}
        <AnimatedCard delay={250}>
          <SectionHeader 
            title={t('language')}
            icon="language" 
            subtitle="Choose your preferred language"
          />
          
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 16,
              backgroundColor: language === 'pt' ? `${theme.colors.primary}20` : theme.colors.card,
              borderRadius: 12,
              marginBottom: 12,
              borderWidth: language === 'pt' ? 2 : 1,
              borderColor: language === 'pt' ? theme.colors.primary : theme.colors.border,
            }}
            onPress={() => changeLanguage('pt')}
          >
            <Text style={{ fontSize: 24, marginRight: 12 }}>🇧🇷</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.subtitle, { marginBottom: 4, fontSize: 16 }]}>
                {t('portuguese')}
              </Text>
              <Text style={[styles.text, { fontSize: 14, opacity: 0.7 }]}>
                Português (Brasil)
              </Text>
            </View>
            {language === 'pt' && (
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
            )}
          </TouchableOpacity>
          
          <TouchableOpacity
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              padding: 16,
              backgroundColor: language === 'en' ? `${theme.colors.primary}20` : theme.colors.card,
              borderRadius: 12,
              borderWidth: language === 'en' ? 2 : 1,
              borderColor: language === 'en' ? theme.colors.primary : theme.colors.border,
            }}
            onPress={() => changeLanguage('en')}
          >
            <Text style={{ fontSize: 24, marginRight: 12 }}>🇺🇸</Text>
            <View style={{ flex: 1 }}>
              <Text style={[styles.subtitle, { marginBottom: 4, fontSize: 16 }]}>
                {t('english')}
              </Text>
              <Text style={[styles.text, { fontSize: 14, opacity: 0.7 }]}>
                English (United States)
              </Text>
            </View>
            {language === 'en' && (
              <Ionicons name="checkmark-circle" size={24} color={theme.colors.primary} />
            )}
          </TouchableOpacity>
        </AnimatedCard>

        {/* Seção de Privacidade & Segurança */}
        <AnimatedCard delay={300}>
          <SectionHeader 
            title="Privacidade & Segurança" 
            icon="shield-checkmark" 
            subtitle="Proteja seus dados e privacidade"
          />
          
          <SettingItem
            title="Coleta de Analytics"
            description="Permitir coleta anônima de dados de uso para melhorias"
            icon="analytics"
            value={settings.analytics}
            onValueChange={(value) => updateSetting('analytics', value)}
          />
          
          <SettingItem
            title="Relatórios de Crash"
            description="Enviar automaticamente relatórios de erros"
            icon="bug"
            value={settings.crashReports}
            onValueChange={(value) => updateSetting('crashReports', value)}
          />
          
          <SettingItem
            title="Autenticação Biométrica"
            description="Use impressão digital ou Face ID para acessar o app"
            icon="finger-print"
            value={settings.biometricAuth}
            onValueChange={(value) => updateSetting('biometricAuth', value)}
            disabled={!Platform.select({ ios: true, android: true, default: false })}
          />
          
          <SettingItem
            title="Criptografia de Dados"
            description="Criptografar dados armazenados localmente"
            icon="lock-closed"
            value={settings.dataEncryption}
            onValueChange={(value) => updateSetting('dataEncryption', value)}
          />
          
          <SettingItem
            title="Política de Privacidade"
            description="Leia nossa política de privacidade e termos de uso"
            icon="document-text"
            onPress={openPrivacyPolicy}
          />
        </AnimatedCard>

        {/* Seção de Performance */}
        <AnimatedCard delay={400}>
          <SectionHeader 
            title="Performance" 
            icon="flash" 
            subtitle="Otimize o desempenho do app"
          />
          
          <SettingItem
            title="Modo Alta Performance"
            description="Ativa otimizações para dispositivos mais potentes"
            icon="rocket"
            value={settings.highPerformance}
            onValueChange={(value) => updateSetting('highPerformance', value)}
            badge="PRO"
          />
          
          <SettingItem
            title="Sincronização em Background"
            description="Manter dados sincronizados quando o app está fechado"
            icon="sync"
            value={settings.backgroundSync}
            onValueChange={(value) => updateSetting('backgroundSync', value)}
          />
          
          <SettingItem
            title="Cache de Imagens"
            description="Armazenar imagens localmente para carregamento mais rápido"
            icon="image"
            value={settings.cacheImages}
            onValueChange={(value) => updateSetting('cacheImages', value)}
          />
        </AnimatedCard>

        {/* Conquistas */}
        {achievements.total > 0 && (
          <AnimatedCard delay={500}>
            <SectionHeader 
              title="Conquistas" 
              icon="trophy" 
              subtitle="Seu progresso no app"
            />
            
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              style={[styles.card, { marginBottom: 16, borderRadius: 16 }]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                <Ionicons name="trophy" size={24} color="white" />
                <Text style={[styles.subtitle, { color: 'white', marginLeft: 12, marginBottom: 0 }]}>
                  Progresso Geral
                </Text>
              </View>
              <Text style={[styles.text, { color: 'rgba(255,255,255,0.9)', fontSize: 16, fontWeight: '600' }]}>
                {achievements.percentage}% Completo
              </Text>
              <Text style={[styles.text, { color: 'rgba(255,255,255,0.8)', fontSize: 14 }]}>
                {achievements.unlocked} de {achievements.total} conquistas desbloqueadas
              </Text>
            </LinearGradient>
          </AnimatedCard>
        )}

        {/* Informações do Sistema */}
        <AnimatedCard delay={600}>
          <SectionHeader 
            title="Informações do Sistema" 
            icon="information-circle" 
            subtitle="Detalhes sobre o app e dispositivo"
          />
          
          <InfoCard
            title="Versão do App"
            value={getAppVersion()}
            icon="cube"
          />
          
          <InfoCard
            title="Plataforma"
            value={getDeviceInfo()}
            icon="phone-portrait"
          />
          
          <InfoCard
            title="Armazenamento Local"
            value={`${Math.random() * 10 | 0} MB utilizados`}
            icon="server"
          />
          
          {usageStats.totalEvents > 0 && (
            <InfoCard
              title="Eventos Registrados"
              value={`${usageStats.totalEvents} eventos`}
              icon="stats-chart"
            />
          )}
        </AnimatedCard>

        {/* Seção de Desenvolvedor */}
        <AnimatedCard delay={700}>
          <SectionHeader 
            title="Opções de Desenvolvedor" 
            icon="code-slash" 
            subtitle="Ferramentas avançadas para desenvolvedores"
          />
          
          <SettingItem
            title="Modo Debug"
            description="Ativar logs detalhados e informações de debug"
            icon="bug"
            value={settings.debugMode}
            onValueChange={(value) => updateSetting('debugMode', value)}
          />
          
          <SettingItem
            title="Métricas de Performance"
            description="Mostrar FPS e uso de memória na tela"
            icon="pulse"
            value={settings.showPerformanceMetrics}
            onValueChange={(value) => updateSetting('showPerformanceMetrics', value)}
          />
        </AnimatedCard>

        {/* Ações */}
        <AnimatedCard delay={800}>
          <SectionHeader 
            title="Ações" 
            icon="settings" 
            subtitle="Gerenciar dados e configurações"
          />
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.primary, 
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={exportData}
          >
            <Ionicons name="download-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Exportar Dados</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.secondary, 
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={resetToDefaults}
          >
            <Ionicons name="refresh-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Restaurar Padrões</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.error,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={clearAllData}
          >
            <Ionicons name="trash-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Limpar Todos os Dados</Text>
          </TouchableOpacity>
        </AnimatedCard>

        {/* Seção de Conta */}
        <AnimatedCard delay={900}>
          <SectionHeader 
            title={t('account')} 
            icon="person-circle" 
            subtitle={t('manageAccount')}
          />
          
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 16,
            paddingHorizontal: 20,
            backgroundColor: theme.colors.surface,
            borderRadius: 12,
            marginBottom: 16
          }}>
            <View style={{
              width: 50,
              height: 50,
              borderRadius: 25,
              backgroundColor: theme.colors.primary + '20',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16
            }}>
              <Ionicons name="person" size={24} color={theme.colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.subtitle, { fontSize: 16, marginBottom: 4 }]}>
                {user?.username || 'Leonardo Oliveira'}
              </Text>
              <Text style={[styles.text, { fontSize: 14, opacity: 0.7 }]}>
                {t('loggedIn')}
              </Text>
            </View>
          </View>
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.error,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>{t('logout')}</Text>
          </TouchableOpacity>
        </AnimatedCard>

        {/* Footer */}
        <View style={{ 
          alignItems: 'center', 
          marginTop: 20, 
          paddingVertical: 20,
          opacity: 0.7 
        }}>
          <Text style={[styles.text, { fontSize: 12, textAlign: 'center' }]}>
            Portfolio App v1.0.0{'\n'}
            Desenvolvido com ❤️ por Leonardo Oliveira
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

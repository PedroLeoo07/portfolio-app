import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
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

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { currentLanguage, toggleLanguage } = useLanguage();
  const styles = globalStyles(theme);

  const [settings, setSettings] = useState({
    hapticFeedback: true,
    soundEffects: true,
    notifications: true,
    analytics: true,
    particleEffects: true,
    glassmorphism: true,
  });

  useEffect(() => {
    loadSettings();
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

  const updateSetting = async (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    
    try {
      await AsyncStorage.setItem('app_settings', JSON.stringify(newSettings));
    } catch (error) {
      console.log('Error saving settings:', error);
    }
  };

  const clearAllData = () => {
    Alert.alert(
      '⚠️ Limpar Dados',
      'Isso irá remover todas as configurações. Tem certeza?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.multiRemove([
                'app_settings',
                'portfolio-theme',
                'portfolio-language',
              ]);
              Alert.alert('✅ Sucesso', 'Todos os dados foram limpos!');
              setSettings({
                hapticFeedback: true,
                soundEffects: true,
                notifications: true,
                analytics: true,
                particleEffects: true,
                glassmorphism: true,
              });
            } catch (error) {
              Alert.alert('❌ Erro', 'Falha ao limpar dados');
            }
          },
        },
      ]
    );
  };

  const SettingItem = ({ title, description, icon, value, onValueChange }) => (
    <View style={[styles.card, { marginBottom: 16 }]}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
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
        <Text style={[styles.subtitle, { marginBottom: 0, fontSize: 16, flex: 1 }]}>
          {title}
        </Text>
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
          thumbColor={value ? theme.colors.text : theme.colors.textSecondary}
        />
      </View>
      <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary, marginLeft: 52 }]}>
        {description}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="⚙️ Configurações" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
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
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="color-palette" size={24} color={theme.colors.primary} />
              <Text style={[styles.title, { 
                fontSize: 20, 
                textAlign: 'left', 
                marginBottom: 0, 
                marginLeft: 12,
                fontWeight: '700'
              }]}>
                🎨 Aparência
              </Text>
            </View>
            <Text style={[styles.text, { 
              fontSize: 14, 
              color: theme.colors.textSecondary, 
              marginLeft: 36 
            }]}>
              Personalize a interface do app
            </Text>
          </View>
          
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
        </AnimatedCard>

        {/* Seção de Interação */}
        <AnimatedCard delay={200}>
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="hand-left" size={24} color={theme.colors.primary} />
              <Text style={[styles.title, { 
                fontSize: 20, 
                textAlign: 'left', 
                marginBottom: 0, 
                marginLeft: 12,
                fontWeight: '700'
              }]}>
                📱 Interação
              </Text>
            </View>
            <Text style={[styles.text, { 
              fontSize: 14, 
              color: theme.colors.textSecondary, 
              marginLeft: 36 
            }]}>
              Configure o feedback do app
            </Text>
          </View>
          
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

        {/* Seção de Privacidade */}
        <AnimatedCard delay={300}>
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="shield-checkmark" size={24} color={theme.colors.primary} />
              <Text style={[styles.title, { 
                fontSize: 20, 
                textAlign: 'left', 
                marginBottom: 0, 
                marginLeft: 12,
                fontWeight: '700'
              }]}>
                🔒 Privacidade
              </Text>
            </View>
            <Text style={[styles.text, { 
              fontSize: 14, 
              color: theme.colors.textSecondary, 
              marginLeft: 36 
            }]}>
              Proteja seus dados e privacidade
            </Text>
          </View>
          
          <SettingItem
            title="Coleta de Analytics"
            description="Permitir coleta anônima de dados de uso para melhorias"
            icon="analytics"
            value={settings.analytics}
            onValueChange={(value) => updateSetting('analytics', value)}
          />
        </AnimatedCard>

        {/* Informações do App */}
        <AnimatedCard delay={400}>
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="information-circle" size={24} color={theme.colors.primary} />
              <Text style={[styles.title, { 
                fontSize: 20, 
                textAlign: 'left', 
                marginBottom: 0, 
                marginLeft: 12,
                fontWeight: '700'
              }]}>
                ℹ️ Informações
              </Text>
            </View>
            <Text style={[styles.text, { 
              fontSize: 14, 
              color: theme.colors.textSecondary, 
              marginLeft: 36 
            }]}>
              Detalhes sobre o app
            </Text>
          </View>
          
          <View style={[styles.card, { marginBottom: 16 }]}>
            <Text style={[styles.text, { fontSize: 14, marginBottom: 8 }]}>
              <Text style={{ fontWeight: 'bold' }}>Versão:</Text> 1.0.0
            </Text>
            <Text style={[styles.text, { fontSize: 14, marginBottom: 8 }]}>
              <Text style={{ fontWeight: 'bold' }}>Desenvolvedor:</Text> Leonardo Oliveira
            </Text>
            <Text style={[styles.text, { fontSize: 14 }]}>
              <Text style={{ fontWeight: 'bold' }}>Tema Atual:</Text> {isDark ? 'Escuro' : 'Claro'}
            </Text>
          </View>
        </AnimatedCard>

        {/* Ações */}
        <AnimatedCard delay={500}>
          <View style={{ marginBottom: 16 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
              <Ionicons name="settings" size={24} color={theme.colors.primary} />
              <Text style={[styles.title, { 
                fontSize: 20, 
                textAlign: 'left', 
                marginBottom: 0, 
                marginLeft: 12,
                fontWeight: '700'
              }]}>
                🔧 Ações
              </Text>
            </View>
            <Text style={[styles.text, { 
              fontSize: 14, 
              color: theme.colors.textSecondary, 
              marginLeft: 36 
            }]}>
              Gerenciar dados e configurações
            </Text>
          </View>
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.primary, 
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={toggleTheme}
          >
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Alternar Tema</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: theme.colors.secondary, 
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={toggleLanguage}
          >
            <Ionicons name="language" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Idioma: {currentLanguage?.toUpperCase() || 'PT'}</Text>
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

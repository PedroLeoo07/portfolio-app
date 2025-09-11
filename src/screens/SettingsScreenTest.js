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
import { useTheme } from '../context/ThemeContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';

const SettingsScreen = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const styles = globalStyles(theme);

  const [settings, setSettings] = useState({
    hapticFeedback: true,
    soundEffects: true,
    notifications: true,
    analytics: true,
  });

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="⚙️ Configurações" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Teste Básico */}
        <View style={styles.card}>
          <Text style={[styles.title, { textAlign: 'left', fontSize: 20, marginBottom: 20 }]}>
            🎨 Configurações Básicas
          </Text>
          
          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Text style={styles.subtitle}>Feedback Háptico</Text>
              <Switch
                value={settings.hapticFeedback}
                onValueChange={(value) => updateSetting('hapticFeedback', value)}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              />
            </View>
            <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary }]}>
              Vibrações ao tocar em elementos
            </Text>
          </View>

          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Text style={styles.subtitle}>Efeitos Sonoros</Text>
              <Switch
                value={settings.soundEffects}
                onValueChange={(value) => updateSetting('soundEffects', value)}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              />
            </View>
            <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary }]}>
              Sons de feedback no app
            </Text>
          </View>

          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Text style={styles.subtitle}>Notificações</Text>
              <Switch
                value={settings.notifications}
                onValueChange={(value) => updateSetting('notifications', value)}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              />
            </View>
            <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary }]}>
              Receber notificações push
            </Text>
          </View>

          <View style={{ marginBottom: 20 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Text style={styles.subtitle}>Analytics</Text>
              <Switch
                value={settings.analytics}
                onValueChange={(value) => updateSetting('analytics', value)}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              />
            </View>
            <Text style={[styles.text, { fontSize: 13, color: theme.colors.textSecondary }]}>
              Coleta de dados de uso
            </Text>
          </View>
        </View>

        {/* Informações */}
        <View style={styles.card}>
          <Text style={[styles.title, { textAlign: 'left', fontSize: 20, marginBottom: 20 }]}>
            ℹ️ Informações do App
          </Text>
          
          <Text style={[styles.text, { marginBottom: 8 }]}>
            <Text style={{ fontWeight: 'bold' }}>Versão:</Text> 1.0.0
          </Text>
          <Text style={[styles.text, { marginBottom: 8 }]}>
            <Text style={{ fontWeight: 'bold' }}>Desenvolvedor:</Text> Leonardo Oliveira
          </Text>
          <Text style={[styles.text, { marginBottom: 8 }]}>
            <Text style={{ fontWeight: 'bold' }}>Tema:</Text> {isDark ? 'Escuro' : 'Claro'}
          </Text>
        </View>

        {/* Ações */}
        <View style={styles.card}>
          <Text style={[styles.title, { textAlign: 'left', fontSize: 20, marginBottom: 20 }]}>
            🔧 Ações
          </Text>
          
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
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center'
            }]}
            onPress={() => Alert.alert('🎉 Sucesso', 'Configurações funcionando!')}
          >
            <Ionicons name="checkmark-circle" size={20} color="white" style={{ marginRight: 8 }} />
            <Text style={[styles.buttonText, { fontSize: 16 }]}>Teste</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={{ 
          alignItems: 'center', 
          marginTop: 20, 
          paddingVertical: 20
        }}>
          <Text style={[styles.text, { fontSize: 12, textAlign: 'center', opacity: 0.7 }]}>
            Portfolio App v1.0.0{'\n'}
            Desenvolvido com ❤️ por Leonardo Oliveira
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default SettingsScreen;

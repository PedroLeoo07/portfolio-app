import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import AnimatedCard from '../components/AnimatedCard';
import AnimatedButton from '../components/AnimatedButton';
import ParticleBackground from '../components/ParticleBackground';
import FeedbackService from '../services/FeedbackService';
import AnalyticsService from '../services/AnalyticsService';
import DatabaseService from '../services/DatabaseService';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ onLoginSuccess }) => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const [credentials, setCredentials] = useState({
    username: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AnalyticsService.trackScreenView('Login');
  }, []);

  const handleLogin = async () => {
    if (loading) return;

    // Validação básica
    if (!credentials.username.trim() || !credentials.password.trim()) {
      Alert.alert(
        t('error') || 'Erro',
        'Por favor, preencha todos os campos.'
      );
      FeedbackService.impact('error');
      return;
    }

    setLoading(true);
    
    try {
      // Credenciais válidas
      const validUsername = 'leonardo oliveira';
      const validPassword = '1234567';
      
      // Verificar credenciais (case-insensitive para o username)
      const isValidLogin = 
        credentials.username.toLowerCase().trim() === validUsername.toLowerCase() &&
        credentials.password === validPassword;

      if (isValidLogin) {
        // Login bem-sucedido
        await FeedbackService.impact('success');
        
        // Salvar sessão no SQLite
        await DatabaseService.initialize();
        await DatabaseService.setSetting('user_logged_in', 'true');
        await DatabaseService.setSetting('user_name', credentials.username);
        await DatabaseService.setSetting('login_timestamp', new Date().toISOString());
        
        // Tracking de login
        await AnalyticsService.trackEvent('user_login', {
          username: credentials.username,
          timestamp: new Date().toISOString()
        });
        
        // Callback de sucesso
        if (onLoginSuccess) {
          onLoginSuccess({
            username: credentials.username,
            loginTime: new Date().toISOString()
          });
        }
        
        Alert.alert(
          '✅ Login realizado!',
          `Bem-vindo, ${credentials.username}!`,
          [{ text: 'Continuar', onPress: () => {} }]
        );
        
      } else {
        // Login inválido
        await FeedbackService.impact('error');
        
        Alert.alert(
          '❌ Credenciais inválidas',
          'Nome de usuário ou senha incorretos.\n\nDica: leonardo oliveira / 1234567'
        );
        
        // Limpar senha
        setCredentials(prev => ({ ...prev, password: '' }));
      }
    } catch (error) {
      console.error('Login error:', error);
      Alert.alert('Erro', 'Ocorreu um erro durante o login.');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setCredentials(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
    FeedbackService.impact('light');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ParticleBackground>
        <KeyboardAvoidingView 
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <View style={styles.content}>
            
            {/* Header com logo/título */}
            <AnimatedCard delay={0} style={styles.headerCard}>
              <LinearGradient
                colors={[theme.colors.primary, theme.colors.secondary]}
                style={styles.logoContainer}
              >
                <Ionicons name="person-circle" size={60} color="white" />
              </LinearGradient>
              
              <Text style={[styles.title, { color: theme.colors.text }]}>
                Portfolio Login
              </Text>
              
              <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
                Faça login para acessar o portfólio
              </Text>
            </AnimatedCard>

            {/* Formulário de login */}
            <AnimatedCard delay={200} style={styles.formCard}>
              
              {/* Campo username */}
              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  Nome de usuário
                </Text>
                <View style={[styles.inputWrapper, { 
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border 
                }]}>
                  <Ionicons 
                    name="person" 
                    size={20} 
                    color={theme.colors.textSecondary} 
                    style={styles.inputIcon} 
                  />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="Digite seu nome de usuário"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={credentials.username}
                    onChangeText={(text) => handleInputChange('username', text)}
                    autoCapitalize="words"
                    autoCorrect={false}
                  />
                </View>
              </View>

              {/* Campo password */}
              <View style={styles.inputContainer}>
                <Text style={[styles.label, { color: theme.colors.text }]}>
                  Senha
                </Text>
                <View style={[styles.inputWrapper, { 
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border 
                }]}>
                  <Ionicons 
                    name="lock-closed" 
                    size={20} 
                    color={theme.colors.textSecondary} 
                    style={styles.inputIcon} 
                  />
                  <TextInput
                    style={[styles.textInput, { color: theme.colors.text }]}
                    placeholder="Digite sua senha"
                    placeholderTextColor={theme.colors.textSecondary}
                    value={credentials.password}
                    onChangeText={(text) => handleInputChange('password', text)}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    onPress={togglePasswordVisibility}
                    style={styles.eyeIcon}
                  >
                    <Ionicons 
                      name={showPassword ? "eye" : "eye-off"} 
                      size={20} 
                      color={theme.colors.textSecondary} 
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Botão de login */}
              <AnimatedButton
                title={loading ? "Entrando..." : "Entrar"}
                icon={loading ? "hourglass" : "log-in"}
                onPress={handleLogin}
                disabled={loading}
                size="large"
                style={styles.loginButton}
              />

              {/* Dica de credenciais */}
              <View style={styles.hintContainer}>
                <Ionicons name="information-circle" size={16} color={theme.colors.primary} />
                <Text style={[styles.hintText, { color: theme.colors.textSecondary }]}>
                  Dica: leonardo oliveira / 1234567
                </Text>
              </View>

            </AnimatedCard>

            {/* Footer */}
            <AnimatedCard delay={400} style={styles.footerCard}>
              <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
                Portfolio App v1.0
              </Text>
              <Text style={[styles.footerText, { color: theme.colors.textSecondary }]}>
                Desenvolvido por Leonardo Oliveira
              </Text>
            </AnimatedCard>

          </View>
        </KeyboardAvoidingView>
      </ParticleBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  headerCard: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.8,
  },
  formCard: {
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputIcon: {
    marginRight: 12,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 4,
  },
  eyeIcon: {
    padding: 4,
    marginLeft: 8,
  },
  loginButton: {
    marginTop: 8,
  },
  hintContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    padding: 12,
    backgroundColor: 'rgba(220, 20, 60, 0.1)',
    borderRadius: 8,
  },
  hintText: {
    marginLeft: 8,
    fontSize: 14,
    fontStyle: 'italic',
  },
  footerCard: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 4,
  },
});

export default LoginScreen;
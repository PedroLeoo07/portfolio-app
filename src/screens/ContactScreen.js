import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnalyticsService from '../services/AnalyticsService';
import AchievementService from '../services/AchievementService';
import FeedbackService from '../services/FeedbackService';

const ContactScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  useEffect(() => {
    // Rastrear visita à tela de contato
    AnalyticsService.trackScreenView('Contact');
  }, []);

  const contactInfo = [
    {
      icon: 'mail',
      label: 'Email',
      value: 'leonardo@email.com',
      action: () => Linking.openURL('mailto:leonardo@email.com'),
    },
    {
      icon: 'call',
      label: 'Telefone',
      value: '+55 (19) 98872-7143',
      action: () => Linking.openURL('tel:+5519988727143'),
    },
    {
      icon: 'logo-whatsapp',
      label: 'WhatsApp',
      value: '+55 (19) 98872-7143',
      action: () => Linking.openURL('https://wa.me/5519988727143'),
    },
    {
      icon: 'logo-linkedin',
      label: 'LinkedIn',
      value: 'leonardo-oliveira',
      action: () => Linking.openURL('https://www.linkedin.com/in/leonardo-oliveira-38aab7321/'),
    },
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos.');
      FeedbackService.notification('error');
      return;
    }

    try {
      // Rastrear envio de mensagem
      AnalyticsService.trackEvent('contact_form_submit', {
        name: formData.name,
        hasEmail: !!formData.email,
        messageLength: formData.message.length,
      });

      // Verificar conquista de comunicador
      await AchievementService.checkAchievement('communicator');

      // Feedback háptico de sucesso
      FeedbackService.impact('medium');
      FeedbackService.notification('success');

      // Criar link mailto com os dados do formulário
      const subject = `Contato de ${formData.name}`;
      const body = `Nome: ${formData.name}\nEmail: ${formData.email}\n\nMensagem:\n${formData.message}`;
      const mailtoLink = `mailto:leonardo@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      Linking.openURL(mailtoLink);

      // Limpar formulário
      setFormData({
        name: '',
        email: '',
        message: '',
      });

      Alert.alert('Sucesso', 'Mensagem enviada com sucesso!');
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      FeedbackService.notification('error');
      Alert.alert('Erro', 'Ocorreu um erro ao enviar a mensagem.');
    }
  };

  const ContactItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={item.action}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View style={[styles.socialButton, { marginRight: 16, width: 48, height: 48 }]}>
          <Ionicons name={item.icon} size={24} color={theme.colors.text} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.text, { fontWeight: 'bold', marginBottom: 5 }]}>
            {item.label}
          </Text>
          <Text style={[styles.text, { color: theme.colors.textSecondary }]}>
            {item.value}
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('contactMe')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={[styles.title, { textAlign: 'left', marginBottom: 20 }]}>
          Entre em Contato
        </Text>

        {/* Contact Info */}
        <View style={styles.section}>
          <Text style={[styles.subtitle, { marginBottom: 15 }]}>
            Informações de Contato
          </Text>
          {contactInfo.map((item, index) => (
            <ContactItem key={index} item={item} />
          ))}
        </View>

        {/* Contact Form */}
        <View style={styles.section}>
          <Text style={[styles.subtitle, { marginBottom: 15 }]}>
            {t('sendMessage')}
          </Text>

          <View style={styles.card}>
            <TextInput
              style={styles.input}
              placeholder={t('name')}
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />

            <TextInput
              style={styles.input}
              placeholder={t('email')}
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder={t('message')}
              placeholderTextColor={theme.colors.textSecondary}
              value={formData.message}
              onChangeText={(value) => handleInputChange('message', value)}
              multiline
              numberOfLines={5}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="send" size={20} color={theme.colors.background} />
                <Text style={styles.buttonText}>{t('send')}</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Additional Info */}
        <View style={styles.card}>
          <Text style={styles.subtitle}>Vamos Trabalhar Juntos!</Text>
          <Text style={styles.text}>
            Estou sempre aberto a novos projetos e oportunidades. 
            Entre em contato para discutirmos como posso ajudar 
            com seu próximo projeto de desenvolvimento.
          </Text>
          
          <Text style={[styles.text, { marginTop: 15, fontStyle: 'italic' }]}>
            "A melhor maneira de prever o futuro é criá-lo."
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContactScreen;

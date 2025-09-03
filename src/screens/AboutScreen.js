import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';

const AboutScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('aboutMe')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.centerContent}>
          {/* Profile Image */}
          <Image
            source={{
              uri: 'https://via.placeholder.com/250x250/f00000/ffffff?text=LO',
            }}
            style={[styles.profileImage, { width: 250, height: 250 }]}
          />

          {/* About Content */}
          <View style={styles.card}>
            <Text style={styles.subtitle}>{t('role')}</Text>
            <Text style={styles.text}>
              {t('aboutText')}
            </Text>
            
            <Text style={[styles.text, { marginTop: 15 }]}>
              Tenho paixão por resolver problemas com código limpo, bem estruturado e 
              alinhado às boas práticas. Estou em constante evolução profissional, 
              sempre buscando aprender, melhorar e contribuir com projetos desafiadores.
            </Text>

            <TouchableOpacity style={[styles.button, { marginTop: 20 }]}>
              <Text style={styles.buttonText}>Saiba Mais</Text>
            </TouchableOpacity>
          </View>

          {/* Additional Info Cards */}
          <View style={styles.card}>
            <Text style={styles.subtitle}>Experiência</Text>
            <Text style={styles.text}>
              • Desenvolvimento de aplicações web completas{'\n'}
              • Integração de APIs RESTful{'\n'}
              • Bancos de dados relacionais e não relacionais{'\n'}
              • Metodologias ágeis e versionamento com Git
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.subtitle}>Foco Principal</Text>
            <Text style={styles.text}>
              Criação de soluções escaláveis e de alta performance, 
              com foco na experiência do usuário e na qualidade do código.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AboutScreen;

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';

const EducationScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  const educationData = [
    {
      year: '2021 - 2023',
      title: 'Curso de Designer de Games',
      description: 'Formação focada na criação de jogos 2D e 3D, com ênfase em programação, modelagem 3D, animações e uso de engines como Unity.',
    },
    {
      year: '2023 - 2025',
      title: 'Curso de Informática',
      description: 'Curso voltado para o uso prático da tecnologia, com foco em informática básica, pacote Office, lógica de programação e fundamentos de design gráfico.',
    },
    {
      year: '2024 - 2025',
      title: 'Técnico em Análise e Desenvolvimento de Sistemas',
      description: 'Formação técnica com foco em análise, desenvolvimento e manutenção de sistemas. Estudei lógica de programação, banco de dados, front-end, back-end e metodologias ágeis.',
    },
  ];

  const extraCourses = [
    {
      year: '2024 - atualmente',
      title: 'Curso de JavaScript',
      description: 'Curso focado no desenvolvimento web com JavaScript, abordando desde os fundamentos da linguagem até conceitos avançados como manipulação do DOM e APIs.',
    },
    {
      year: '2024 - atualmente',
      title: 'Curso de Desenvolvimento Full-Stack',
      description: 'Formação completa voltada para o desenvolvimento de aplicações web, abrangendo front-end e back-end com tecnologias modernas.',
    },
    {
      year: '2024 - atualmente',
      title: 'Curso de Node.js',
      description: 'Curso focado no desenvolvimento de aplicações back-end com Node.js. Aprendi a criar APIs RESTful, trabalhar com Express e bancos de dados.',
    },
  ];

  const EducationCard = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
        <Ionicons name="calendar" size={16} color={theme.colors.primary} />
        <Text style={[styles.text, { marginLeft: 8, color: theme.colors.primary, fontWeight: 'bold' }]}>
          {item.year}
        </Text>
      </View>
      <Text style={styles.subtitle}>{item.title}</Text>
      <Text style={styles.text}>{item.description}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('myJourney')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Education Section */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left' }]}>
            Educação
          </Text>
          {educationData.map((item, index) => (
            <EducationCard key={index} item={item} />
          ))}
        </View>

        {/* Extra Courses Section */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left' }]}>
            Cursos Extras
          </Text>
          {extraCourses.map((item, index) => (
            <EducationCard key={index} item={item} />
          ))}
        </View>

        {/* Certifications Preview */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left' }]}>
            Certificações
          </Text>
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Ionicons name="trophy" size={16} color={theme.colors.primary} />
              <Text style={[styles.text, { marginLeft: 8, color: theme.colors.primary, fontWeight: 'bold' }]}>
                2024-2025
              </Text>
            </View>
            <Text style={styles.subtitle}>JavaScript Specialist</Text>
            <Text style={styles.text}>
              Certificação cobrindo fundamentos, ES6+, programação assíncrona, 
              manipulação do DOM e padrões modernos de desenvolvimento.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 10 }}>
              <Ionicons name="trophy" size={16} color={theme.colors.primary} />
              <Text style={[styles.text, { marginLeft: 8, color: theme.colors.primary, fontWeight: 'bold' }]}>
                2025
              </Text>
            </View>
            <Text style={styles.subtitle}>React Developer</Text>
            <Text style={styles.text}>
              Certificação em desenvolvimento React com foco em Hooks, estado global, 
              otimização, roteamento e integração com APIs.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default EducationScreen;

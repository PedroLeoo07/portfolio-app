import React, { useEffect } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnimatedCard from '../components/AnimatedCard';
import ModernCard from '../components/ModernCard';
import ParticleBackground from '../components/ParticleBackground';
import AnalyticsService from '../services/AnalyticsService';
import AchievementService from '../services/AchievementService';

const SkillsScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  useEffect(() => {
    // Rastrear visita à tela de habilidades
    AnalyticsService.trackScreenView('Skills');
    
    // Timer para verificar conquista de tempo na seção Skills
    const timer = setTimeout(() => {
      AchievementService.checkAchievement('skill_seeker');
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  const frontendSkills = [
    { name: 'React', level: 85 },
    { name: 'React Native', level: 80 },
    { name: 'Next.js', level: 75 },
    { name: 'TypeScript', level: 90 },
    { name: 'HTML', level: 95 },
    { name: 'CSS', level: 90 },
  ];

  const backendSkills = [
    { name: 'JavaScript', level: 90 },
    { name: 'Node.js', level: 85 },
    { name: 'Express', level: 80 },
    { name: 'PostgreSQL', level: 75 },
    { name: 'MongoDB', level: 70 },
    { name: 'REST APIs', level: 85 },
  ];

  const SkillBar = ({ skill }) => (
    <View style={{ marginBottom: 24 }}>
      <View style={styles.skillText}>
        <Text style={[styles.text, { fontWeight: '700', fontSize: 16 }]}>
          {skill.name}
        </Text>
        <Text style={[styles.text, { color: theme.colors.primary, fontWeight: '700' }]}>
          {skill.level}%
        </Text>
      </View>
      <View style={styles.skillBar}>
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.secondary]}
          style={[
            styles.skillProgress,
            { width: `${skill.level}%` }
          ]}
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('mySkills')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Frontend Skills */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 28, textAlign: 'left', marginBottom: 24 }]}>
            🚀 Frontend & Mobile
          </Text>
          <ModernCard gradient>
            {frontendSkills.map((skill, index) => (
              <SkillBar key={index} skill={skill} />
            ))}
          </ModernCard>
        </View>

        {/* Backend Skills */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 28, textAlign: 'left', marginBottom: 24 }]}>
            ⚙️ Backend & Database
          </Text>
          <ModernCard gradient>
            {backendSkills.map((skill, index) => (
              <SkillBar key={index} skill={skill} />
            ))}
          </ModernCard>
        </View>

        {/* Tools & Others */}
        <View style={styles.section}>
          <Text style={[styles.title, { fontSize: 28, textAlign: 'left', marginBottom: 24 }]}>
            🛠️ Ferramentas & Conhecimentos
          </Text>
          
          <ModernCard title={t('development')}>
            <Text style={[styles.text, { fontSize: 16, lineHeight: 28 }]}>
              • Git & GitHub - Controle de versão{'\n'}
              • VS Code - IDE principal{'\n'}
              • Figma - Design e prototipagem{'\n'}
              • Postman - Testes de API{'\n'}
              • Docker - Containerização (básico)
            </Text>
          </ModernCard>

          <ModernCard title={t('methodologies')}>
            <Text style={[styles.text, { fontSize: 16, lineHeight: 28 }]}>
              • Metodologias Ágeis{'\n'}
              • Scrum & Kanban{'\n'}
              • Clean Code{'\n'}
              • Code Review{'\n'}
              • TDD (Test Driven Development)
            </Text>
          </ModernCard>

          <ModernCard title={t('designUiUx')}>
            <Text style={[styles.text, { fontSize: 16, lineHeight: 28 }]}>
              • Adobe Photoshop{'\n'}
              • Adobe Illustrator{'\n'}
              • Princípios de UI/UX{'\n'}
              • Design Responsivo{'\n'}
              • Prototipagem Interativa
            </Text>
          </ModernCard>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default SkillsScreen;

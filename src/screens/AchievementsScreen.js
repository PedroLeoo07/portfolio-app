import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';
import AnimatedCard from '../components/AnimatedCard';
import AchievementService from '../services/AchievementService';
import AnalyticsService from '../services/AnalyticsService';

const { width } = Dimensions.get('window');

const AchievementsScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);
  
  const [achievements, setAchievements] = useState([]);
  const [progress, setProgress] = useState({ total: 0, unlocked: 0, percentage: 0 });

  useEffect(() => {
    loadAchievements();
    AnalyticsService.trackScreenView('Achievements');
  }, []);

  const loadAchievements = async () => {
    const data = await AchievementService.getAchievementProgress();
    setAchievements(data.achievements);
    setProgress({
      total: data.total,
      unlocked: data.unlocked,
      percentage: data.percentage,
    });
  };

  const AchievementCard = ({ achievement, index }) => (
    <AnimatedCard delay={index * 100} style={{ marginBottom: 16 }}>
      <LinearGradient
        colors={
          achievement.unlocked
            ? [theme.colors.primary, theme.colors.secondary]
            : [theme.colors.surface, theme.colors.card]
        }
        style={[
          styles.card,
          {
            marginBottom: 0,
            opacity: achievement.unlocked ? 1 : 0.6,
            borderWidth: achievement.unlocked ? 2 : 1,
            borderColor: achievement.unlocked ? theme.colors.neon : theme.colors.border,
          },
        ]}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
          <View
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: achievement.unlocked 
                ? 'rgba(255, 255, 255, 0.2)' 
                : theme.colors.surface,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
            }}
          >
            <Text style={{ fontSize: 28 }}>
              {achievement.unlocked ? achievement.icon : '🔒'}
            </Text>
          </View>
          
          <View style={{ flex: 1 }}>
            <Text
              style={[
                styles.subtitle,
                {
                  color: achievement.unlocked ? '#ffffff' : theme.colors.text,
                  marginBottom: 4,
                },
              ]}
            >
              {achievement.title}
            </Text>
            
            <Text
              style={[
                styles.text,
                {
                  color: achievement.unlocked 
                    ? 'rgba(255, 255, 255, 0.9)' 
                    : theme.colors.textSecondary,
                  fontSize: 14,
                },
              ]}
            >
              {achievement.description}
            </Text>
            
            {achievement.unlocked && achievement.unlockedAt && (
              <Text
                style={[
                  styles.text,
                  {
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: 12,
                    marginTop: 4,
                  },
                ]}
              >
                Desbloqueado em: {new Date(achievement.unlockedAt).toLocaleDateString()}
              </Text>
            )}
          </View>

          {achievement.unlocked && (
            <Ionicons name="checkmark-circle" size={24} color="#ffffff" />
          )}
        </View>
      </LinearGradient>
    </AnimatedCard>
  );

  const ProgressRing = ({ percentage, size = 120 }) => {
    const strokeWidth = 8;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
        <svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.colors.border}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.colors.primary}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
        
        <View
          style={{
            position: 'absolute',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={[styles.title, { fontSize: 24, marginBottom: 0 }]}>
            {percentage}%
          </Text>
          <Text style={[styles.text, { fontSize: 12 }]}>
            {progress.unlocked}/{progress.total}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('achievementsTitle')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        
        {/* Header com progresso */}
        <AnimatedCard delay={0}>
          <LinearGradient
            colors={[theme.colors.gradient1, theme.colors.gradient2, theme.colors.gradient3]}
            style={[styles.card, { alignItems: 'center', marginBottom: 24 }]}
          >
            <Text style={[styles.title, { color: '#ffffff', marginBottom: 20 }]}>
              Progresso Geral
            </Text>
            
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
              <View style={{ alignItems: 'center' }}>
                <View
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 50,
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                >
                  <Text style={[styles.title, { color: '#ffffff', fontSize: 28 }]}>
                    {progress.percentage}%
                  </Text>
                </View>
                <Text style={[styles.text, { color: 'rgba(255, 255, 255, 0.9)' }]}>
                  {progress.unlocked} de {progress.total}
                </Text>
              </View>
              
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={[styles.subtitle, { color: '#ffffff', textAlign: 'center' }]}>
                  {progress.percentage === 100 
                    ? '🎉 Parabéns! Todas as conquistas desbloqueadas!' 
                    : `Faltam ${progress.total - progress.unlocked} conquistas!`}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </AnimatedCard>

        {/* Lista de conquistas */}
        <View>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            📋 Todas as Conquistas
          </Text>
          
          {achievements
            .sort((a, b) => {
              // Ordenar: desbloqueadas primeiro, depois por ordem alfabética
              if (a.unlocked && !b.unlocked) return -1;
              if (!a.unlocked && b.unlocked) return 1;
              return a.title.localeCompare(b.title);
            })
            .map((achievement, index) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                index={index}
              />
            ))}
        </View>

        {/* Dicas para desbloquear */}
        <AnimatedCard delay={achievements.length * 100 + 200}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            💡 Dicas para Desbloquear
          </Text>
          
          <View style={[styles.card, { backgroundColor: theme.colors.accent }]}>
            <Text style={[styles.subtitle, { color: '#ffffff', marginBottom: 12 }]}>
              🎯 Como conseguir mais conquistas:
            </Text>
            
            <Text style={[styles.text, { color: 'rgba(255, 255, 255, 0.9)', lineHeight: 22 }]}>
              • Explore todas as seções do app{'\n'}
              • Mude entre os temas claro e escuro{'\n'}
              • Teste os dois idiomas disponíveis{'\n'}
              • Clique nos links das redes sociais{'\n'}
              • Passe tempo na seção de habilidades{'\n'}
              • Envie uma mensagem de contato{'\n'}
              • Use o app por alguns minutos{'\n'}
              • Baixe o currículo
            </Text>
          </View>
        </AnimatedCard>

        {/* Estatísticas extras */}
        <AnimatedCard delay={achievements.length * 100 + 400}>
          <Text style={[styles.title, { fontSize: 24, textAlign: 'left', marginBottom: 20 }]}>
            📊 Estatísticas
          </Text>
          
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={styles.text}>🏆 Taxa de Conclusão:</Text>
              <Text style={[styles.text, { color: theme.colors.primary, fontWeight: '700' }]}>
                {progress.percentage}%
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
              <Text style={styles.text}>🎯 Conquistas Fáceis:</Text>
              <Text style={[styles.text, { color: theme.colors.success, fontWeight: '700' }]}>
                {achievements.filter(a => ['first_visit', 'theme_switcher', 'polyglot'].includes(a.id) && a.unlocked).length}/3
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={styles.text}>🔥 Conquistas Difíceis:</Text>
              <Text style={[styles.text, { color: theme.colors.error, fontWeight: '700' }]}>
                {achievements.filter(a => ['power_user', 'explorer'].includes(a.id) && a.unlocked).length}/2
              </Text>
            </View>
          </View>
        </AnimatedCard>

      </ScrollView>
    </SafeAreaView>
  );
};

export default AchievementsScreen;

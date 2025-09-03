import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';
import Header from '../components/Header';

const ProjectsScreen = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = globalStyles(theme);

  const projects = [
    {
      title: 'Portfolio Website',
      description: 'Site pessoal responsivo com modo claro/escuro e seções animadas.',
      image: 'https://via.placeholder.com/300x200/f00000/ffffff?text=Portfolio',
      tags: ['HTML', 'CSS', 'JavaScript'],
      github: 'https://github.com/PedroLeoo07',
      demo: null,
    },
    {
      title: 'API Node.js',
      description: 'API RESTful com autenticação JWT e banco relacional.',
      image: 'https://via.placeholder.com/300x200/00ff00/ffffff?text=API',
      tags: ['Node.js', 'Express', 'PostgreSQL'],
      github: 'https://github.com/PedroLeoo07',
      demo: null,
    },
    {
      title: 'React App',
      description: 'Aplicação SPA com roteamento, contexto e consumo de API externa.',
      image: 'https://via.placeholder.com/300x200/0000ff/ffffff?text=React',
      tags: ['React', 'TypeScript', 'API'],
      github: 'https://github.com/PedroLeoo07',
      demo: null,
    },
    {
      title: 'Mobile App',
      description: 'Aplicativo mobile desenvolvido com React Native e Expo.',
      image: 'https://via.placeholder.com/300x200/ff00ff/ffffff?text=Mobile',
      tags: ['React Native', 'Expo', 'JavaScript'],
      github: 'https://github.com/PedroLeoo07',
      demo: null,
    },
  ];

  const openLink = (url) => {
    if (url) {
      Linking.openURL(url);
    }
  };

  const ProjectCard = ({ project }) => (
    <View style={styles.card}>
      <Image source={{ uri: project.image }} style={styles.projectImage} />
      
      <Text style={styles.subtitle}>{project.title}</Text>
      <Text style={styles.text}>{project.description}</Text>

      {/* Tags */}
      <View style={styles.tagContainer}>
        {project.tags.map((tag, index) => (
          <View key={index} style={{ backgroundColor: theme.colors.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 }}>
            <Text style={{ color: theme.colors.background, fontSize: 12, fontWeight: 'bold' }}>
              {tag}
            </Text>
          </View>
        ))}
      </View>

      {/* Action Buttons */}
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 15 }}>
        <TouchableOpacity
          style={[styles.socialButton, { flex: 1 }]}
          onPress={() => openLink(project.github)}
        >
          <Ionicons name="logo-github" size={20} color={theme.colors.primary} />
        </TouchableOpacity>
        
        {project.demo && (
          <TouchableOpacity
            style={[styles.socialButton, { flex: 1 }]}
            onPress={() => openLink(project.demo)}
          >
            <Ionicons name="eye" size={20} color={theme.colors.primary} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title={t('recentProjects')} />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={[styles.title, { textAlign: 'left', marginBottom: 20 }]}>
          Projetos Recentes
        </Text>

        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}

        {/* GitHub Profile Link */}
        <View style={styles.card}>
          <Text style={styles.subtitle}>Mais Projetos</Text>
          <Text style={styles.text}>
            Confira todos os meus projetos no GitHub para ver mais exemplos 
            do meu trabalho e código.
          </Text>
          
          <TouchableOpacity
            style={[styles.button, { marginTop: 15 }]}
            onPress={() => openLink('https://github.com/PedroLeoo07')}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Ionicons name="logo-github" size={20} color={theme.colors.background} />
              <Text style={styles.buttonText}>Ver no GitHub</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Tech Stack Summary */}
        <View style={styles.card}>
          <Text style={styles.subtitle}>Stack Principal</Text>
          <Text style={styles.text}>
            Meus projetos são desenvolvidos principalmente com:
          </Text>
          
          <View style={styles.tagContainer}>
            {['JavaScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'React Native'].map((tech, index) => (
              <View key={index} style={{ backgroundColor: theme.colors.primary, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15 }}>
                <Text style={{ color: theme.colors.background, fontSize: 12, fontWeight: 'bold' }}>
                  {tech}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProjectsScreen;

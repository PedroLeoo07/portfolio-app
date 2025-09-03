import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { globalStyles } from '../styles/globalStyles';

const Header = ({ title, showMenuButton = true }) => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const navigation = useNavigation();
  const styles = globalStyles(theme);

  return (
    <View style={styles.header}>
      <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
        {showMenuButton && (
          <TouchableOpacity
            style={[styles.themeButton, { marginRight: 12 }]}
            onPress={() => navigation.openDrawer()}
          >
            <Ionicons
              name="menu"
              size={24}
              color={theme.colors.primary}
            />
          </TouchableOpacity>
        )}
        <Text style={[styles.headerTitle, { flex: 1 }]}>{title}</Text>
      </View>
      <View style={styles.headerButtons}>
        <TouchableOpacity
          style={styles.langButton}
          onPress={() => changeLanguage(language === 'pt' ? 'en' : 'pt')}
        >
          <Text style={styles.langButtonText}>
            {language.toUpperCase()}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.themeButton} onPress={toggleTheme}>
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={20}
            color={theme.colors.primary}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Header;

import React, { createContext, useContext, useState, useEffect } from 'react';
import DatabaseService from '../services/DatabaseService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verificar se há uma sessão ativa ao inicializar
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      setLoading(true);
      
      // Inicializar banco de dados
      await DatabaseService.initialize();
      
      // Verificar se usuário está logado
      const isLoggedIn = await DatabaseService.getSetting('user_logged_in');
      const userName = await DatabaseService.getSetting('user_name');
      const loginTimestamp = await DatabaseService.getSetting('login_timestamp');
      
      if (isLoggedIn === 'true' && userName) {
        // Verificar se a sessão não expirou (opcional - 24 horas)
        const loginTime = new Date(loginTimestamp);
        const now = new Date();
        const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
        
        if (hoursDiff < 24) { // Sessão válida por 24 horas
          setIsAuthenticated(true);
          setUser({
            username: userName,
            loginTime: loginTimestamp,
          });
        } else {
          // Sessão expirada, fazer logout
          await logout();
        }
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const { username, password } = credentials;
      
      // Credenciais válidas
      const validUsername = 'leonardo oliveira';
      const validPassword = '1234567';
      
      // Verificar credenciais
      const isValid = 
        username.toLowerCase().trim() === validUsername.toLowerCase() &&
        password === validPassword;
        
      if (!isValid) {
        throw new Error('Credenciais inválidas');
      }
      
      // Salvar dados de autenticação no SQLite
      await DatabaseService.initialize();
      await DatabaseService.setSetting('user_logged_in', 'true');
      await DatabaseService.setSetting('user_name', username);
      await DatabaseService.setSetting('login_timestamp', new Date().toISOString());
      
      // Atualizar estado local
      const userData = {
        username: username,
        loginTime: new Date().toISOString(),
      };
      
      setUser(userData);
      setIsAuthenticated(true);
      
      return { success: true, user: userData };
      
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      // Limpar dados de autenticação do SQLite
      await DatabaseService.initialize();
      await DatabaseService.setSetting('user_logged_in', 'false');
      await DatabaseService.setSetting('user_name', '');
      await DatabaseService.setSetting('login_timestamp', '');
      
      // Atualizar estado local
      setIsAuthenticated(false);
      setUser(null);
      
      return { success: true };
      
    } catch (error) {
      console.error('Logout error:', error);
      return { success: false, error: error.message };
    }
  };

  // Método para atualizar dados do usuário
  const updateUser = async (newUserData) => {
    try {
      const updatedUser = { ...user, ...newUserData };
      
      // Atualizar no SQLite se necessário
      if (newUserData.username) {
        await DatabaseService.setSetting('user_name', newUserData.username);
      }
      
      setUser(updatedUser);
      return { success: true, user: updatedUser };
      
    } catch (error) {
      console.error('Update user error:', error);
      return { success: false, error: error.message };
    }
  };

  // Método para verificar se a sessão ainda é válida
  const validateSession = async () => {
    try {
      const loginTimestamp = await DatabaseService.getSetting('login_timestamp');
      
      if (!loginTimestamp) {
        return false;
      }
      
      const loginTime = new Date(loginTimestamp);
      const now = new Date();
      const hoursDiff = (now - loginTime) / (1000 * 60 * 60);
      
      return hoursDiff < 24; // Sessão válida por 24 horas
      
    } catch (error) {
      console.error('Session validation error:', error);
      return false;
    }
  };

  // Método para renovar sessão
  const renewSession = async () => {
    try {
      if (isAuthenticated && user) {
        await DatabaseService.setSetting('login_timestamp', new Date().toISOString());
        
        setUser(prev => ({
          ...prev,
          loginTime: new Date().toISOString()
        }));
        
        return { success: true };
      }
      
      return { success: false, error: 'User not authenticated' };
      
    } catch (error) {
      console.error('Renew session error:', error);
      return { success: false, error: error.message };
    }
  };

  // Método para obter estatísticas de uso
  const getUserStats = async () => {
    try {
      if (!isAuthenticated) {
        return null;
      }
      
      const loginTimestamp = await DatabaseService.getSetting('login_timestamp');
      const loginTime = new Date(loginTimestamp);
      const now = new Date();
      const sessionDuration = (now - loginTime) / (1000 * 60); // minutos
      
      return {
        sessionDuration: Math.round(sessionDuration),
        loginTime: loginTimestamp,
        isSessionActive: await validateSession(),
      };
      
    } catch (error) {
      console.error('Get user stats error:', error);
      return null;
    }
  };

  const contextValue = {
    // Estado
    isAuthenticated,
    user,
    loading,
    
    // Métodos
    login,
    logout,
    updateUser,
    validateSession,
    renewSession,
    getUserStats,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
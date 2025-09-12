import * as SQLite from 'expo-sqlite';

class DatabaseService {
  constructor() {
    this.db = null;
    this.isInitialized = false;
  }

  // Inicializar banco de dados
  async initialize() {
    if (this.isInitialized) return;

    try {
      // Abrir ou criar o banco de dados
      this.db = await SQLite.openDatabaseAsync('portfolio.db');
      
      // Criar tabelas se não existirem
      await this.createTables();
      
      this.isInitialized = true;
      console.log('✅ Banco de dados inicializado com sucesso!');
      
      return true;
    } catch (error) {
      console.error('❌ Erro ao inicializar banco de dados:', error);
      throw error;
    }
  }

  // Criar todas as tabelas necessárias
  async createTables() {
    const tables = [
      // Tabela de configurações
      `CREATE TABLE IF NOT EXISTS settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT UNIQUE NOT NULL,
        value TEXT NOT NULL,
        category TEXT DEFAULT 'general',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      
      // Tabela de conquistas
      `CREATE TABLE IF NOT EXISTS achievements (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        icon TEXT,
        unlocked BOOLEAN DEFAULT 0,
        unlocked_at DATETIME,
        progress INTEGER DEFAULT 0,
        max_progress INTEGER DEFAULT 100,
        category TEXT DEFAULT 'general',
        points INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      
      // Tabela de analytics/eventos
      `CREATE TABLE IF NOT EXISTS analytics_events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_name TEXT NOT NULL,
        event_data TEXT,
        screen_name TEXT,
        user_id TEXT,
        session_id TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      
      // Tabela de temas/preferências de UI
      `CREATE TABLE IF NOT EXISTS ui_preferences (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        theme TEXT DEFAULT 'dark',
        language TEXT DEFAULT 'pt',
        animations_enabled BOOLEAN DEFAULT 1,
        haptic_feedback BOOLEAN DEFAULT 1,
        sound_effects BOOLEAN DEFAULT 1,
        particles_enabled BOOLEAN DEFAULT 1,
        glassmorphism_enabled BOOLEAN DEFAULT 1,
        animation_speed REAL DEFAULT 1.0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`,
      
      // Tabela de projetos (para expansão futura)
      `CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        image_url TEXT,
        github_url TEXT,
        demo_url TEXT,
        technologies TEXT,
        status TEXT DEFAULT 'active',
        featured BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )`
    ];

    for (const tableSQL of tables) {
      await this.db.execAsync(tableSQL);
    }

    // Inserir dados iniciais se necessário
    await this.insertInitialData();
  }

  // Inserir dados iniciais
  async insertInitialData() {
    // Verificar se já existem dados
    const existingSettings = await this.getSetting('app_initialized');
    if (existingSettings) return;

    // Inserir configurações padrão
    const defaultSettings = [
      { key: 'app_initialized', value: 'true', category: 'system' },
      { key: 'theme', value: 'dark', category: 'appearance' },
      { key: 'language', value: 'pt', category: 'localization' },
      { key: 'haptic_feedback', value: 'true', category: 'interaction' },
      { key: 'sound_effects', value: 'true', category: 'interaction' },
      { key: 'notifications', value: 'true', category: 'interaction' },
      { key: 'analytics', value: 'true', category: 'privacy' },
      { key: 'animation_speed', value: '1.0', category: 'performance' }
    ];

    for (const setting of defaultSettings) {
      await this.setSetting(setting.key, setting.value, setting.category);
    }

    // Inserir conquistas padrão
    const defaultAchievements = [
      {
        key: 'first_visit',
        name: 'Primeira Visita',
        description: 'Abriu o app pela primeira vez',
        icon: 'star',
        category: 'milestone',
        points: 10
      },
      {
        key: 'theme_switcher',
        name: 'Mudança de Tema',
        description: 'Alternou entre tema claro e escuro',
        icon: 'contrast',
        category: 'customization',
        points: 5
      },
      {
        key: 'polyglot',
        name: 'Poliglota',
        description: 'Mudou o idioma do aplicativo',
        icon: 'language',
        category: 'customization',
        points: 5
      },
      {
        key: 'social_explorer',
        name: 'Explorador Social',
        description: 'Visitou perfis nas redes sociais',
        icon: 'share',
        category: 'social',
        points: 15
      },
      {
        key: 'settings_master',
        name: 'Mestre das Configurações',
        description: 'Personalizou várias configurações',
        icon: 'settings',
        category: 'customization',
        points: 20
      }
    ];

    for (const achievement of defaultAchievements) {
      await this.createAchievement(achievement);
    }

    // Inserir preferências de UI padrão
    await this.db.runAsync(`
      INSERT INTO ui_preferences (theme, language, animations_enabled, haptic_feedback, sound_effects)
      VALUES (?, ?, ?, ?, ?)
    `, ['dark', 'pt', 1, 1, 1]);
  }

  // ===== OPERAÇÕES DE CONFIGURAÇÕES =====
  
  async setSetting(key, value, category = 'general') {
    try {
      await this.db.runAsync(`
        INSERT OR REPLACE INTO settings (key, value, category, updated_at)
        VALUES (?, ?, ?, CURRENT_TIMESTAMP)
      `, [key, String(value), category]);
      
      return true;
    } catch (error) {
      console.error('Erro ao salvar configuração:', error);
      return false;
    }
  }

  async getSetting(key, defaultValue = null) {
    try {
      const result = await this.db.getFirstAsync(`
        SELECT value FROM settings WHERE key = ?
      `, [key]);
      
      return result ? result.value : defaultValue;
    } catch (error) {
      console.error('Erro ao buscar configuração:', error);
      return defaultValue;
    }
  }

  async getAllSettings(category = null) {
    try {
      const query = category 
        ? `SELECT * FROM settings WHERE category = ? ORDER BY key`
        : `SELECT * FROM settings ORDER BY category, key`;
      
      const params = category ? [category] : [];
      const result = await this.db.getAllAsync(query, params);
      
      return result || [];
    } catch (error) {
      console.error('Erro ao buscar configurações:', error);
      return [];
    }
  }

  async deleteSetting(key) {
    try {
      await this.db.runAsync(`DELETE FROM settings WHERE key = ?`, [key]);
      return true;
    } catch (error) {
      console.error('Erro ao deletar configuração:', error);
      return false;
    }
  }

  // ===== OPERAÇÕES DE CONQUISTAS =====

  async createAchievement(achievement) {
    try {
      await this.db.runAsync(`
        INSERT OR IGNORE INTO achievements 
        (key, name, description, icon, category, max_progress, points)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [
        achievement.key,
        achievement.name,
        achievement.description || '',
        achievement.icon || 'star',
        achievement.category || 'general',
        achievement.max_progress || 100,
        achievement.points || 0
      ]);
      
      return true;
    } catch (error) {
      console.error('Erro ao criar conquista:', error);
      return false;
    }
  }

  async unlockAchievement(key) {
    try {
      const result = await this.db.runAsync(`
        UPDATE achievements 
        SET unlocked = 1, unlocked_at = CURRENT_TIMESTAMP, progress = max_progress
        WHERE key = ? AND unlocked = 0
      `, [key]);
      
      return result.changes > 0;
    } catch (error) {
      console.error('Erro ao desbloquear conquista:', error);
      return false;
    }
  }

  async updateAchievementProgress(key, progress) {
    try {
      await this.db.runAsync(`
        UPDATE achievements 
        SET progress = ?, updated_at = CURRENT_TIMESTAMP
        WHERE key = ?
      `, [progress, key]);
      
      // Se atingiu 100%, desbloquear automaticamente
      if (progress >= 100) {
        await this.unlockAchievement(key);
      }
      
      return true;
    } catch (error) {
      console.error('Erro ao atualizar progresso:', error);
      return false;
    }
  }

  async getAchievement(key) {
    try {
      const result = await this.db.getFirstAsync(`
        SELECT * FROM achievements WHERE key = ?
      `, [key]);
      
      return result;
    } catch (error) {
      console.error('Erro ao buscar conquista:', error);
      return null;
    }
  }

  async getAllAchievements() {
    try {
      const result = await this.db.getAllAsync(`
        SELECT * FROM achievements ORDER BY unlocked DESC, category, name
      `);
      
      return result || [];
    } catch (error) {
      console.error('Erro ao buscar conquistas:', error);
      return [];
    }
  }

  async getAchievementStats() {
    try {
      const result = await this.db.getFirstAsync(`
        SELECT 
          COUNT(*) as total,
          SUM(CASE WHEN unlocked = 1 THEN 1 ELSE 0 END) as unlocked,
          SUM(CASE WHEN unlocked = 1 THEN points ELSE 0 END) as total_points
        FROM achievements
      `);
      
      const stats = result || { total: 0, unlocked: 0, total_points: 0 };
      stats.percentage = stats.total > 0 ? Math.round((stats.unlocked / stats.total) * 100) : 0;
      
      return stats;
    } catch (error) {
      console.error('Erro ao buscar estatísticas:', error);
      return { total: 0, unlocked: 0, total_points: 0, percentage: 0 };
    }
  }

  // ===== OPERAÇÕES DE ANALYTICS =====

  async logEvent(eventName, eventData = {}, screenName = null) {
    try {
      await this.db.runAsync(`
        INSERT INTO analytics_events (event_name, event_data, screen_name, session_id)
        VALUES (?, ?, ?, ?)
      `, [
        eventName,
        JSON.stringify(eventData),
        screenName,
        this.getSessionId()
      ]);
      
      return true;
    } catch (error) {
      console.error('Erro ao registrar evento:', error);
      return false;
    }
  }

  async getAnalyticsEvents(limit = 100) {
    try {
      const result = await this.db.getAllAsync(`
        SELECT * FROM analytics_events 
        ORDER BY timestamp DESC 
        LIMIT ?
      `, [limit]);
      
      return result || [];
    } catch (error) {
      console.error('Erro ao buscar eventos:', error);
      return [];
    }
  }

  // ===== OPERAÇÕES DE UI PREFERENCES =====

  async updateUIPreferences(preferences) {
    try {
      const fields = Object.keys(preferences).map(key => `${key} = ?`).join(', ');
      const values = Object.values(preferences);
      values.push(new Date().toISOString());

      await this.db.runAsync(`
        UPDATE ui_preferences 
        SET ${fields}, updated_at = ?
        WHERE id = 1
      `, values);
      
      return true;
    } catch (error) {
      console.error('Erro ao atualizar preferências:', error);
      return false;
    }
  }

  async getUIPreferences() {
    try {
      const result = await this.db.getFirstAsync(`
        SELECT * FROM ui_preferences ORDER BY id DESC LIMIT 1
      `);
      
      return result || {};
    } catch (error) {
      console.error('Erro ao buscar preferências:', error);
      return {};
    }
  }

  // ===== OPERAÇÕES UTILITÁRIAS =====

  async clearAllData() {
    try {
      const tables = ['settings', 'achievements', 'analytics_events', 'ui_preferences', 'projects'];
      
      for (const table of tables) {
        await this.db.runAsync(`DELETE FROM ${table}`);
      }
      
      // Re-inserir dados iniciais
      await this.insertInitialData();
      
      return true;
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      return false;
    }
  }

  async exportData() {
    try {
      const data = {};
      const tables = ['settings', 'achievements', 'analytics_events', 'ui_preferences'];
      
      for (const table of tables) {
        data[table] = await this.db.getAllAsync(`SELECT * FROM ${table}`);
      }
      
      return data;
    } catch (error) {
      console.error('Erro ao exportar dados:', error);
      return null;
    }
  }

  async getDatabaseInfo() {
    try {
      const tables = ['settings', 'achievements', 'analytics_events', 'ui_preferences'];
      const info = {};
      
      for (const table of tables) {
        const result = await this.db.getFirstAsync(`SELECT COUNT(*) as count FROM ${table}`);
        info[table] = result ? result.count : 0;
      }
      
      return info;
    } catch (error) {
      console.error('Erro ao buscar informações do banco:', error);
      return {};
    }
  }

  // Gerar ID de sessão único
  getSessionId() {
    if (!this.sessionId) {
      this.sessionId = Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    return this.sessionId;
  }

  // Fechar conexão com o banco
  async close() {
    if (this.db) {
      await this.db.closeAsync();
      this.db = null;
      this.isInitialized = false;
    }
  }
}

// Exportar instância singleton
const databaseService = new DatabaseService();
export default databaseService;
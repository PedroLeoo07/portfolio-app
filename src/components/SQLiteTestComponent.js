import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import DatabaseService from '../services/DatabaseService';

const SQLiteTestComponent = () => {
  const [status, setStatus] = useState('Not initialized');
  const [testResults, setTestResults] = useState([]);

  const runTests = async () => {
    const results = [];
    
    try {
      // Teste 1: Inicializar banco
      setStatus('Initializing database...');
      await DatabaseService.initialize();
      results.push('✅ Database initialized successfully');
      
      // Teste 2: Salvar configuração
      setStatus('Testing settings...');
      const settingSaved = await DatabaseService.setSetting('test_key', 'test_value');
      results.push(settingSaved ? '✅ Setting saved successfully' : '❌ Failed to save setting');
      
      // Teste 3: Recuperar configuração
      const retrievedValue = await DatabaseService.getSetting('test_key');
      results.push(retrievedValue === 'test_value' ? '✅ Setting retrieved successfully' : '❌ Failed to retrieve setting');
      
      // Teste 4: Testar conquistas
      setStatus('Testing achievements...');
      const achievementUnlocked = await DatabaseService.unlockAchievement('first_visit');
      results.push(achievementUnlocked ? '✅ Achievement unlocked successfully' : '❌ Failed to unlock achievement');
      
      // Teste 5: Recuperar progresso de conquistas
      const progress = await DatabaseService.getAchievementProgress();
      results.push(progress.total > 0 ? '✅ Achievement progress retrieved' : '❌ No achievements found');
      
      // Teste 6: Log de evento
      setStatus('Testing analytics...');
      const eventLogged = await DatabaseService.logEvent('test_event', { test: 'data' });
      results.push(eventLogged ? '✅ Event logged successfully' : '❌ Failed to log event');
      
      setStatus('All tests completed!');
      setTestResults(results);
      
    } catch (error) {
      setStatus(`Error: ${error.message}`);
      results.push(`❌ Error: ${error.message}`);
      setTestResults(results);
    }
  };

  const clearData = async () => {
    try {
      await DatabaseService.clearAllData();
      setStatus('Data cleared successfully');
      Alert.alert('Success', 'All database data cleared!');
    } catch (error) {
      Alert.alert('Error', `Failed to clear data: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>SQLite Test Component</Text>
      <Text style={styles.status}>Status: {status}</Text>
      
      <TouchableOpacity style={styles.button} onPress={runTests}>
        <Text style={styles.buttonText}>Run SQLite Tests</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.clearButton]} onPress={clearData}>
        <Text style={styles.buttonText}>Clear All Data</Text>
      </TouchableOpacity>
      
      <View style={styles.results}>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.result}>{result}</Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  status: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  clearButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  results: {
    marginTop: 20,
  },
  result: {
    fontSize: 14,
    marginBottom: 5,
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 4,
  },
});

export default SQLiteTestComponent;
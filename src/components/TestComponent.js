import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Teste simples para verificar a sintaxe
const TestComponent = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>App funcionando!</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
  },
  text: {
    color: '#ffffff',
    fontSize: 18,
  },
});

export default TestComponent;

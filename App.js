import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar'; 

import { initDatabase } from './src/services/database';
import HomeScreen from './src/screens/HomeScreen';
 

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      console.log('Inicializando aplicativo...');
      
      // Inicializar banco de dados
      await initDatabase();
      console.log('Banco de dados inicializado com sucesso');
      
      // Simular carregamento adicional se necessário
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsReady(true);
    } catch (error) {
      console.error('Erro ao inicializar aplicativo:', error);
      setError(error);
      Alert.alert(
        'Erro de Inicialização',
        'Ocorreu um erro ao inicializar o aplicativo. Por favor, reinicie o app.',
        [
          {
            text: 'Tentar Novamente',
            onPress: () => {
              setError(null);
              initializeApp();
            }
          }
        ]
      );
    } finally {
      // Esconder splash screen 
    }
  };

  // Tela de erro
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <StatusBar style="dark" />
        <Text style={styles.errorTitle}>Ops! Algo deu errado</Text>
        <Text style={styles.errorMessage}>
          Não foi possível inicializar o aplicativo.
        </Text>
        <Text style={styles.errorDetails}>
          {error.message || 'Erro desconhecido'}
        </Text>
      </View>
    );
  }

  // Tela de carregamento
  if (!isReady) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="dark" />
        <Text style={styles.loadingTitle}>Lista de Compras</Text>
        <Text style={styles.loadingSubtitle}>Carregando...</Text>
      </View>
    );
  }

  // Aplicativo principal
  return (
    <>
      <StatusBar style="dark" />
      <HomeScreen />
    </>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E88E5',
    marginBottom: 8,
  },
  loadingSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#f44336',
    marginBottom: 16,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorDetails: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});


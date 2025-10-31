import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ItemCard = ({ item, onToggle, onDelete, onEdit }) => {
  const handleDelete = () => {
    Alert.alert(
      'Confirmar Exclusão',
      `Deseja realmente excluir "${item.nome}"?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: () => onDelete(item.id),
        },
      ]
    );
  };

  const handleToggle = () => {
    onToggle(item.id, !item.comprado);
  };

  return (
    <View style={[
      styles.container,
      item.comprado && styles.containerComprado
    ]}>
      <TouchableOpacity
        style={styles.checkbox}
        onPress={handleToggle}
      >
        <Ionicons
          name={item.comprado ? 'checkmark-circle' : 'ellipse-outline'}
          size={24}
          color={item.comprado ? '#4CAF50' : '#ccc'}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={[
          styles.nome,
          item.comprado && styles.nomeComprado
        ]}>
          {item.nome}
        </Text>
        
        <View style={styles.detalhes}>
          <Text style={styles.quantidade}>
            Qtd: {item.quantidade}
          </Text>
          
          {item.categoria && (
            <View style={[
              styles.categoria,
              { backgroundColor: item.categoria_cor || '#1E88E5' }
            ]}>
              <Text style={styles.categoriaTexto}>
                {item.categoria}
              </Text>
            </View>
          )}
        </View>
      </View>

      <View style={styles.acoes}>
        <TouchableOpacity
          style={styles.botaoEditar}
          onPress={() => onEdit(item)}
        >
          <Ionicons name="pencil" size={20} color="#1E88E5" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoExcluir}
          onPress={handleDelete}
        >
          <Ionicons name="trash" size={20} color="#f44336" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    marginVertical: 4,
    marginHorizontal: 16,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  containerComprado: {
    backgroundColor: '#f5f5f5',
    opacity: 0.7,
  },
  checkbox: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  nomeComprado: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  detalhes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantidade: {
    fontSize: 14,
    color: '#666',
    marginRight: 12,
  },
  categoria: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  categoriaTexto: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  acoes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botaoEditar: {
    padding: 8,
    marginRight: 4,
  },
  botaoExcluir: {
    padding: 8,
  },
});

export default ItemCard;


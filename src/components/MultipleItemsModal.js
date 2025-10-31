import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  FlatList,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getCategorias } from '../services/database';

const MultipleItemsModal = ({ visible, onClose, onSave }) => {
  const [items, setItems] = useState([]);
  const [currentName, setCurrentName] = useState('');
  const [currentQuantity, setCurrentQuantity] = useState('1');
  const [currentCategory, setCurrentCategory] = useState('Geral');
  const [categorias, setCategorias] = useState([]);

  useEffect(() => {
    loadCategorias();
  }, []);

  useEffect(() => {
    if (!visible) {
      resetForm();
    }
  }, [visible]);

  const loadCategorias = async () => {
    try {
      const categoriasData = await getCategorias();
      setCategorias(categoriasData);
    } catch (error) {
      console.error('Erro ao carregar categorias:', error);
    }
  };

  const resetForm = () => {
    setItems([]);
    setCurrentName('');
    setCurrentQuantity('1');
    setCurrentCategory('Geral');
  };

  const addItemToList = () => {
    if (currentName.trim() === '') {
      Alert.alert('Erro', 'Digite o nome do item');
      return;
    }

    const qtd = parseInt(currentQuantity);
    if (isNaN(qtd) || qtd < 1) {
      Alert.alert('Erro', 'Quantidade deve ser um número maior que zero');
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      nome: currentName.trim(),
      quantidade: qtd,
      categoria: currentCategory
    };

    setItems([...items, newItem]);
    setCurrentName('');
    setCurrentQuantity('1');
  };

  const removeItemFromList = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const handleSave = () => {
    if (items.length === 0) {
      Alert.alert('Erro', 'Adicione pelo menos um item à lista');
      return;
    }

    onSave(items);
    resetForm();
    onClose();
  };

  const renderItem = ({ item }) => {
    const categoria = categorias.find(cat => cat.nome === item.categoria);
    
    return (
      <View style={styles.item}>
        <View style={styles.itemContent}>
          <Text style={styles.itemName}>{item.nome}</Text>
          <View style={styles.itemDetails}>
            <Text style={styles.itemQuantity}>Qtd: {item.quantidade}</Text>
            <View style={[
              styles.itemCategory,
              { backgroundColor: categoria?.cor || '#1E88E5' }
            ]}>
              <Text style={styles.itemCategoryText}>{item.categoria}</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeItemFromList(item.id)}
        >
          <Ionicons name="trash" size={20} color="#f44336" />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>Adicionar Múltiplos Itens</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
            >
              <Ionicons name="close" size={24} color="#666" />
            </TouchableOpacity>
          </View>

          <View style={styles.inputSection}>
            <View style={styles.inputRow}>
              <TextInput
                style={[styles.input, styles.nameInput]}
                placeholder="Nome do item"
                value={currentName}
                onChangeText={setCurrentName}
                onSubmitEditing={addItemToList}
              />
              <TextInput
                style={[styles.input, styles.quantityInput]}
                placeholder="Qtd"
                value={currentQuantity}
                onChangeText={setCurrentQuantity}
                keyboardType="numeric"
              />
              <TouchableOpacity
                style={styles.addButton}
                onPress={addItemToList}
              >
                <Ionicons name="add" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.categoriasList}
            >
              {categorias.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryButton,
                    { backgroundColor: cat.cor },
                    currentCategory === cat.nome && styles.categorySelected
                  ]}
                  onPress={() => setCurrentCategory(cat.nome)}
                >
                  <Text style={[
                    styles.categoryText,
                    currentCategory === cat.nome && styles.categoryTextSelected
                  ]}>
                    {cat.nome}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.listSection}>
            <Text style={styles.listTitle}>
              Itens a adicionar: {items.length}
            </Text>
            
            <FlatList
              data={items}
              renderItem={renderItem}
              keyExtractor={item => item.id}
              style={styles.list}
              showsVerticalScrollIndicator={false}
            />
          </View>

          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.button, styles.saveButton]}
              onPress={handleSave}
            >
              <Text style={styles.saveButtonText}>
                Salvar Todos ({items.length})
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '95%',
    maxHeight: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  inputSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  nameInput: {
    flex: 1,
    marginRight: 8,
  },
  quantityInput: {
    width: 80,
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#1E88E5',
    borderRadius: 8,
    width: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoriasList: {
    flexDirection: 'row',
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    opacity: 0.7,
  },
  categorySelected: {
    opacity: 1,
    transform: [{ scale: 1.05 }],
  },
  categoryText: {
    color: '#fff',
    fontWeight: '500',
    fontSize: 12,
  },
  categoryTextSelected: {
    fontWeight: 'bold',
  },
  listSection: {
    flex: 1,
    padding: 16,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 12,
  },
  list: {
    flex: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginVertical: 4,
    borderRadius: 8,
  },
  itemContent: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  itemDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemQuantity: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  itemCategory: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  itemCategoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  removeButton: {
    padding: 8,
  },
  footer: {
    flexDirection: 'row',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#1E88E5',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default MultipleItemsModal;


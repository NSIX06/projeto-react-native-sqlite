import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Alert,
  RefreshControl,
  StatusBar
} from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

import {
  getItems,
  addItem,
  toggleItem,
  deleteItem,
  updateItem,
  addMultipleItems,
  clearComprados,
  getEstatisticas
} from '../services/database';

import ItemCard from '../components/ItemCard';
import AddItemModal from '../components/AddItemModal';
import MultipleItemsModal from '../components/MultipleItemsModal';

const HomeScreen = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('todos');
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, comprados: 0, pendentes: 0 });

  // Modais
  const [addModalVisible, setAddModalVisible] = useState(false);
  const [multipleModalVisible, setMultipleModalVisible] = useState(false);
  const [editItem, setEditItem] = useState(null);

  // // Carregar dados quando a tela ganha foco
  // useFocusEffect(
  //   useCallback(() => {
  //     loadData();
  //   }, [])
  // );

  // Aplicar filtros quando items, searchQuery ou activeFilter mudam
  useEffect(() => {
    applyFilters();
  }, [items, searchQuery, activeFilter]);

  const loadData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        loadItems(),
        loadStats()
      ]);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
      Alert.alert('Erro', 'Não foi possível carregar os dados');
    } finally {
      setLoading(false);
    }
  };

  const loadItems = async () => {
    try {
      const itemsData = await getItems();
      setItems(itemsData);
    } catch (error) {
      console.error('Erro ao carregar itens:', error);
      throw error;
    }
  };

  const loadStats = async () => {
    try {
      const statsData = await getEstatisticas();
      setStats(statsData);
    } catch (error) {
      console.error('Erro ao carregar estatísticas:', error);
    }
  };

  const applyFilters = () => {
    let filtered = [...items];

    // Aplicar filtro de status
    if (activeFilter === 'comprados') {
      filtered = filtered.filter(item => item.comprado === 1);
    } else if (activeFilter === 'pendentes') {
      filtered = filtered.filter(item => item.comprado === 0);
    }

    // Aplicar busca por nome
    if (searchQuery.trim() !== '') {
      filtered = filtered.filter(item =>
        item.nome.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  };

  const handleAddItem = async (itemData) => {
    try {
      await addItem(itemData.nome, itemData.quantidade, itemData.categoria);
      await loadData();
      Alert.alert('Sucesso', 'Item adicionado com sucesso!');
    } catch (error) {
      console.error('Erro ao adicionar item:', error);
      Alert.alert('Erro', 'Não foi possível adicionar o item');
    }
  };

  const handleEditItem = async (itemData) => {
    try {
      await updateItem(itemData.id, itemData.nome, itemData.quantidade, itemData.categoria);
      await loadData();
      setEditItem(null);
      Alert.alert('Sucesso', 'Item atualizado com sucesso!');
    } catch (error) {
      console.error('Erro ao editar item:', error);
      Alert.alert('Erro', 'Não foi possível editar o item');
    }
  };

  const handleToggleItem = async (id, comprado) => {
    try {
      await toggleItem(id, comprado);
      await loadData();
    } catch (error) {
      console.error('Erro ao atualizar item:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o item');
    }
  };

  const handleDeleteItem = async (id) => {
    try {
      await deleteItem(id);
      await loadData();
      Alert.alert('Sucesso', 'Item excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir item:', error);
      Alert.alert('Erro', 'Não foi possível excluir o item');
    }
  };

  const handleAddMultipleItems = async (itemsList) => {
    try {
      await addMultipleItems(itemsList);
      await loadData();
      Alert.alert('Sucesso', `${itemsList.length} itens adicionados com sucesso!`);
    } catch (error) {
      console.error('Erro ao adicionar múltiplos itens:', error);
      Alert.alert('Erro', 'Não foi possível adicionar os itens');
    }
  };

  const handleClearComprados = () => {
    Alert.alert(
      'Limpar Comprados',
      'Deseja remover todos os itens marcados como comprados?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Limpar',
          style: 'destructive',
          onPress: async () => {
            try {
              await clearComprados();
              await loadData();
              Alert.alert('Sucesso', 'Itens comprados removidos!');
            } catch (error) {
              console.error('Erro ao limpar comprados:', error);
              Alert.alert('Erro', 'Não foi possível limpar os itens');
            }
          }
        }
      ]
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const openEditModal = (item) => {
    setEditItem(item);
    setAddModalVisible(true);
  };

  const closeEditModal = () => {
    setEditItem(null);
    setAddModalVisible(false);
  };

  const renderItem = ({ item }) => (
    <ItemCard
      item={item}
      onToggle={handleToggleItem}
      onDelete={handleDeleteItem}
      onEdit={openEditModal}
    />
  );

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="basket-outline" size={64} color="#ccc" />
      <Text style={styles.emptyText}>
        {searchQuery || activeFilter !== 'todos' 
          ? 'Nenhum item encontrado' 
          : 'Sua lista está vazia'
        }
      </Text>
      <Text style={styles.emptySubtext}>
        {searchQuery || activeFilter !== 'todos'
          ? 'Tente ajustar os filtros de busca'
          : 'Adicione itens à sua lista de compras'
        }
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Lista de Compras</Text>
        <View style={styles.headerStats}>
          <Text style={styles.statsText}>
            {stats.pendentes} pendentes • {stats.comprados} comprados
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar item..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery !== '' && (
          <TouchableOpacity
            style={styles.clearSearchButton}
            onPress={() => setSearchQuery('')}
          >
            <Ionicons name="close-circle" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filters */}
      <View style={styles.filtersContainer}>
        {['todos', 'pendentes', 'comprados'].map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterButton,
              activeFilter === filter && styles.activeFilterButton
            ]}
            onPress={() => setActiveFilter(filter)}
          >
            <Text style={[
              styles.filterText,
              activeFilter === filter && styles.activeFilterText
            ]}>
              {filter === 'todos' ? 'Todos' : 
               filter === 'pendentes' ? 'Pendentes' : 'Comprados'}
            </Text>
          </TouchableOpacity>
        ))}
        
        {stats.comprados > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClearComprados}
          >
            <Ionicons name="trash" size={16} color="#f44336" />
            <Text style={styles.clearButtonText}>Limpar</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Items List */}
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
        contentContainerStyle={filteredItems.length === 0 ? styles.emptyListContainer : null}
        ListEmptyComponent={renderEmptyList}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#1E88E5']}
          />
        }
        showsVerticalScrollIndicator={false}
      />

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.multipleButton]}
          onPress={() => setMultipleModalVisible(true)}
        >
          <Ionicons name="list" size={24} color="#fff" />
          <Text style={styles.actionButtonText}>Múltiplos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.addButton]}
          onPress={() => setAddModalVisible(true)}
        >
          <Ionicons name="add" size={24} color="#fff" />
          <Text style={styles.actionButtonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {/* Modals */}
      <AddItemModal
        visible={addModalVisible}
        onClose={closeEditModal}
        onSave={editItem ? handleEditItem : handleAddItem}
        editItem={editItem}
        title={editItem ? 'Editar Item' : 'Adicionar Item'}
      />

      <MultipleItemsModal
        visible={multipleModalVisible}
        onClose={() => setMultipleModalVisible(false)}
        onSave={handleAddMultipleItems}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  headerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statsText: {
    fontSize: 14,
    color: '#666',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    margin: 16,
    paddingHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  clearSearchButton: {
    padding: 4,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  activeFilterButton: {
    backgroundColor: '#1E88E5',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#fff',
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginLeft: 'auto',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#f44336',
    fontWeight: '500',
    marginLeft: 4,
  },
  list: {
    flex: 1,
  },
  emptyListContainer: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#666',
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 32,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  multipleButton: {
    backgroundColor: '#64B5F6',
    marginRight: 8,
  },
  addButton: {
    backgroundColor: '#1E88E5',
    marginLeft: 8,
  },
  actionButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 8,
  },
});

export default HomeScreen;


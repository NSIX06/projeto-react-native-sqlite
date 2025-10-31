import AsyncStorage from '@react-native-async-storage/async-storage';

// Chaves usadas no AsyncStorage
const ITEMS_KEY = '@items';
const CATEGORIAS_KEY = '@categorias';

// Inicializar banco (salvar categorias padrão se não existir)
export const initDatabase = async () => {
  try {
    const categorias = await AsyncStorage.getItem(CATEGORIAS_KEY);
    if (!categorias) {
      const categoriasPadrao = [
        { id: 1, nome: 'Geral', cor: '#1E88E5' },
        { id: 2, nome: 'Alimentação', cor: '#4CAF50' },
        { id: 3, nome: 'Limpeza', cor: '#FF9800' },
        { id: 4, nome: 'Higiene', cor: '#9C27B0' },
        { id: 5, nome: 'Bebidas', cor: '#2196F3' },
      ];
      await AsyncStorage.setItem(CATEGORIAS_KEY, JSON.stringify(categoriasPadrao));
      console.log('Categorias padrão inseridas');
    }
    const items = await AsyncStorage.getItem(ITEMS_KEY);
    if (!items) {
      await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify([]));
    }
    console.log('Banco de dados inicializado com sucesso');
  } catch (error) {
    console.error('Erro ao inicializar banco:', error);
  }
};

// Buscar todos os itens
export const getItems = async (filtro = 'todos', busca = '') => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const categorias = JSON.parse(await AsyncStorage.getItem(CATEGORIAS_KEY)) || [];

    let lista = items.map(item => {
      const categoria = categorias.find(c => c.nome === item.categoria);
      return { ...item, categoria_cor: categoria ? categoria.cor : '#1E88E5' };
    });

    if (filtro === 'comprados') {
      lista = lista.filter(i => i.comprado);
    } else if (filtro === 'pendentes') {
      lista = lista.filter(i => !i.comprado);
    }

    if (busca.trim() !== '') {
      lista = lista.filter(i => i.nome.toLowerCase().includes(busca.toLowerCase()));
    }

    lista.sort((a, b) => a.comprado - b.comprado || new Date(b.data_criacao) - new Date(a.data_criacao));
    return lista;
  } catch (error) {
    console.error('Erro ao buscar itens:', error);
    return [];
  }
};

// Adicionar novo item
export const addItem = async (nome, quantidade, categoria = 'Geral') => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const novoItem = {
      id: Date.now(),
      nome,
      quantidade,
      comprado: 0,
      categoria,
      data_criacao: new Date().toISOString(),
    };
    items.push(novoItem);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    return novoItem.id;
  } catch (error) {
    console.error('Erro ao adicionar item:', error);
  }
};

// Alternar status do item
export const toggleItem = async (id, comprado) => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const atualizados = items.map(item =>
      item.id === id ? { ...item, comprado: comprado ? 1 : 0 } : item
    );
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(atualizados));
  } catch (error) {
    console.error('Erro ao atualizar item:', error);
  }
};

// Atualizar item
export const updateItem = async (id, nome, quantidade, categoria) => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const atualizados = items.map(item =>
      item.id === id ? { ...item, nome, quantidade, categoria } : item
    );
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(atualizados));
  } catch (error) {
    console.error('Erro ao editar item:', error);
  }
};

// Excluir item
export const deleteItem = async (id) => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const filtrados = items.filter(item => item.id !== id);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(filtrados));
  } catch (error) {
    console.error('Erro ao excluir item:', error);
  }
};

// Adicionar múltiplos itens
export const addMultipleItems = async (newItems) => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    newItems.forEach(item => {
      items.push({
        id: Date.now() + Math.random(), // id único
        nome: item.nome,
        quantidade: item.quantidade,
        categoria: item.categoria || 'Geral',
        comprado: 0,
        data_criacao: new Date().toISOString(),
      });
    });
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  } catch (error) {
    console.error('Erro ao adicionar múltiplos itens:', error);
  }
};

// Buscar categorias
export const getCategorias = async () => {
  try {
    const categorias = JSON.parse(await AsyncStorage.getItem(CATEGORIAS_KEY)) || [];
    return categorias.sort((a, b) => a.nome.localeCompare(b.nome));
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    return [];
  }
};

// Estatísticas
export const getEstatisticas = async () => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    return {
      total: items.length,
      comprados: items.filter(i => i.comprado).length,
      pendentes: items.filter(i => !i.comprado).length,
      categorias: new Set(items.map(i => i.categoria)).size,
    };
  } catch (error) {
    console.error('Erro ao buscar estatísticas:', error);
    return { total: 0, comprados: 0, pendentes: 0, categorias: 0 };
  }
};

// Limpar comprados
export const clearComprados = async () => {
  try {
    const items = JSON.parse(await AsyncStorage.getItem(ITEMS_KEY)) || [];
    const filtrados = items.filter(i => !i.comprado);
    await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(filtrados));
  } catch (error) {
    console.error('Erro ao limpar itens comprados:', error);
  }
};

# 📋 Instruções Detalhadas - Lista de Compras SQLite

## 🎯 Objetivo do Projeto

Este projeto demonstra a integração completa entre React Native e SQLite, servindo como exemplo prático para a aula sobre desenvolvimento mobile com armazenamento local.

## 🛠️ Configuração do Ambiente

### 1. Pré-requisitos

Certifique-se de ter instalado:

```bash
# Node.js (versão 14+)
node --version

# npm ou yarn
npm --version
# ou
yarn --version

# Expo CLI
npm install -g @expo/cli
# ou
yarn global add @expo/cli
```

### 2. Verificar Instalação do Expo

```bash
expo --version
```

## 🚀 Executando o Projeto

### Método 1: Usando npm

```bash
# 1. Navegar para o diretório do projeto
cd projeto-react-native-sqlite

# 2. Instalar dependências
npm install

# 3. Iniciar o projeto
npm start
```

### Método 2: Usando yarn

```bash
# 1. Navegar para o diretório do projeto
cd projeto-react-native-sqlite

# 2. Instalar dependências
yarn install

# 3. Iniciar o projeto
yarn start
```

### Método 3: Usando Expo CLI diretamente

```bash
# 1. Navegar para o diretório do projeto
cd projeto-react-native-sqlite

# 2. Instalar dependências
npm install

# 3. Iniciar com Expo
expo start
```

## 📱 Testando no Dispositivo

### Android

1. **Instalar Expo Go**:
   - Baixe o app "Expo Go" na Google Play Store
   - Abra o app no seu dispositivo

2. **Conectar ao projeto**:
   - Escaneie o QR code que aparece no terminal/navegador
   - Ou digite a URL manualmente no Expo Go

### iOS

1. **Instalar Expo Go**:
   - Baixe o app "Expo Go" na App Store
   - Abra o app no seu dispositivo

2. **Conectar ao projeto**:
   - Escaneie o QR code usando a câmera do iPhone
   - Ou abra o link no Safari e escolha "Abrir no Expo Go"

## 💻 Testando no Simulador

### Android (Android Studio necessário)

```bash
# Iniciar emulador Android e executar
expo start --android
# ou
npm run android
```

### iOS (macOS e Xcode necessários)

```bash
# Iniciar simulador iOS e executar
expo start --ios
# ou
npm run ios
```

## 🌐 Testando no Navegador

```bash
# Executar versão web (limitada)
expo start --web
# ou
npm run web
```

## 🔧 Resolução de Problemas

### Problema: "expo: command not found"

**Solução**:
```bash
# Instalar Expo CLI globalmente
npm install -g @expo/cli
```

### Problema: Erro de dependências

**Solução**:
```bash
# Limpar cache e reinstalar
rm -rf node_modules
rm package-lock.json
npm install
```

### Problema: QR Code não funciona

**Soluções**:
1. Certifique-se de que o dispositivo e computador estão na mesma rede Wi-Fi
2. Use a opção "Tunnel" no Expo Dev Tools
3. Digite a URL manualmente no Expo Go

### Problema: Erro de SQLite

**Solução**:
```bash
# Reinstalar dependência SQLite
expo install expo-sqlite
```

## 📊 Funcionalidades para Testar

### 1. Operações Básicas (CRUD)
- ✅ Adicionar novo item
- ✅ Marcar item como comprado
- ✅ Editar item existente
- ✅ Excluir item

### 2. Busca e Filtros
- ✅ Buscar por nome do item
- ✅ Filtrar por status (todos/pendentes/comprados)
- ✅ Combinar busca + filtro

### 3. Funcionalidades Avançadas
- ✅ Adicionar múltiplos itens (transação)
- ✅ Limpar itens comprados
- ✅ Visualizar estatísticas
- ✅ Categorias com cores

### 4. Interface
- ✅ Pull-to-refresh
- ✅ Modais responsivos
- ✅ Animações suaves
- ✅ Feedback visual

## 🎓 Conceitos Demonstrados

### SQLite
```javascript
// Exemplo de transação
db.transaction(tx => {
  tx.executeSql('INSERT INTO items VALUES (?, ?, ?)', [nome, qtd, categoria]);
  tx.executeSql('UPDATE stats SET total = total + 1');
});
```

### React Native Hooks
```javascript
// Estado e efeitos
const [items, setItems] = useState([]);
useEffect(() => {
  loadItems();
}, []);
```

### Componentes Reutilizáveis
```javascript
// Componente ItemCard
<ItemCard 
  item={item}
  onToggle={handleToggle}
  onDelete={handleDelete}
/>
```

## 📝 Estrutura de Arquivos Explicada

```
src/
├── components/              # Componentes reutilizáveis
│   ├── ItemCard.js         # Exibe cada item da lista
│   ├── AddItemModal.js     # Modal para adicionar/editar
│   └── MultipleItemsModal.js # Modal para múltiplos itens
├── screens/                # Telas do app
│   └── HomeScreen.js       # Tela principal
└── services/               # Lógica de negócio
    └── database.js         # Operações SQLite
```

## 🔍 Pontos de Aprendizado

### 1. Inicialização do Banco
```javascript
// database.js - Função initDatabase()
export const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql('CREATE TABLE IF NOT EXISTS...');
    });
  });
};
```

### 2. Operações CRUD
```javascript
// Exemplo de INSERT
export const addItem = (nome, quantidade, categoria) => {
  return new Promise((resolve, reject) => {
    db.transaction(tx => {
      tx.executeSql(
        'INSERT INTO items (nome, quantidade, categoria) VALUES (?, ?, ?)',
        [nome, quantidade, categoria],
        (_, { insertId }) => resolve(insertId),
        (_, error) => reject(error)
      );
    });
  });
};
```

### 3. Gerenciamento de Estado
```javascript
// HomeScreen.js
const [items, setItems] = useState([]);
const [filteredItems, setFilteredItems] = useState([]);

useEffect(() => {
  applyFilters();
}, [items, searchQuery, activeFilter]);
```

## 🎯 Exercícios Sugeridos

### Nível Básico
1. Adicionar campo "preço" aos itens
2. Implementar ordenação por nome/data
3. Adicionar mais categorias padrão

### Nível Intermediário
1. Implementar backup/restauração
2. Adicionar modo escuro
3. Criar relatórios de gastos

### Nível Avançado
1. Sincronização com servidor
2. Múltiplas listas de compras
3. Compartilhamento entre usuários

## 📞 Suporte

Se encontrar problemas:

1. **Verifique os logs**: Olhe o console do Expo para erros
2. **Reinicie o servidor**: Pare (Ctrl+C) e inicie novamente
3. **Limpe o cache**: `expo start -c`
4. **Reinstale dependências**: Delete `node_modules` e rode `npm install`

## 🎉 Próximos Passos

Após executar com sucesso:

1. **Explore o código**: Entenda cada componente
2. **Modifique funcionalidades**: Adicione suas próprias features
3. **Teste em diferentes dispositivos**: iOS e Android
4. **Implemente melhorias**: Use como base para seus projetos

---

**Dica**: Este projeto é perfeito para demonstrar conceitos de SQLite em aulas práticas. Use-o como referência para explicar operações de banco de dados em aplicações mobile!


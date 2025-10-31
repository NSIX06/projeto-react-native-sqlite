# Lista de Compras - React Native + SQLite

Um aplicativo completo de lista de compras desenvolvido com React Native e Expo, demonstrando a integração com SQLite para armazenamento local de dados.

## 📱 Funcionalidades

- ✅ **CRUD Completo**: Criar, ler, atualizar e excluir itens
- 🔍 **Busca e Filtros**: Buscar por nome e filtrar por status
- 📂 **Categorias**: Organizar itens por categorias com cores
- 📊 **Estatísticas**: Visualizar total de itens, comprados e pendentes
- 🔄 **Transações**: Adicionar múltiplos itens de uma vez
- 🗑️ **Limpeza**: Remover todos os itens comprados
- 📱 **Interface Responsiva**: Design moderno e intuitivo
- 💾 **Armazenamento Local**: Dados persistem offline

## 🛠️ Tecnologias Utilizadas

- **React Native**: Framework para desenvolvimento mobile
- **Expo**: Plataforma para desenvolvimento React Native
- **SQLite**: Banco de dados local
- **expo-sqlite**: Biblioteca para integração SQLite
- **@expo/vector-icons**: Ícones do aplicativo

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Expo CLI
- Expo Go (para testar no dispositivo)

## 🚀 Como executar

### 1. Instalar dependências

```bash
npm install
# ou
yarn install
```

### 2. Iniciar o projeto

```bash
npm start
# ou
yarn start
# ou
expo start
```

### 3. Executar no dispositivo

- Instale o **Expo Go** no seu dispositivo móvel
- Escaneie o QR code que aparece no terminal ou navegador
- O aplicativo será carregado no seu dispositivo

### 4. Executar no simulador

```bash
# iOS (requer macOS e Xcode)
npm run ios

# Android (requer Android Studio)
npm run android
```

## 📁 Estrutura do Projeto

```
projeto-react-native-sqlite/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── ItemCard.js      # Card de item da lista
│   │   ├── AddItemModal.js  # Modal para adicionar/editar item
│   │   └── MultipleItemsModal.js # Modal para múltiplos itens
│   ├── screens/             # Telas do aplicativo
│   │   └── HomeScreen.js    # Tela principal
│   └── services/            # Serviços e utilitários
│       └── database.js      # Funções do banco de dados
├── assets/                  # Recursos estáticos
├── App.js                   # Componente principal
├── app.json                 # Configurações do Expo
├── package.json             # Dependências do projeto
└── README.md               # Documentação
```

## 🗄️ Estrutura do Banco de Dados

### Tabela `items`
```sql
CREATE TABLE items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  quantidade INTEGER DEFAULT 1,
  comprado INTEGER DEFAULT 0,
  categoria TEXT DEFAULT 'Geral',
  data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

### Tabela `categorias`
```sql
CREATE TABLE categorias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL UNIQUE,
  cor TEXT DEFAULT '#1E88E5'
);
```

## 🔧 Principais Funções do Banco

### Operações CRUD

```javascript
// Criar item
await addItem(nome, quantidade, categoria);

// Ler itens
const items = await getItems(filtro, busca);

// Atualizar item
await updateItem(id, nome, quantidade, categoria);

// Excluir item
await deleteItem(id);
```

### Operações Avançadas

```javascript
// Adicionar múltiplos itens (transação)
await addMultipleItems(arrayDeItens);

// Alternar status comprado/pendente
await toggleItem(id, comprado);

// Obter estatísticas
const stats = await getEstatisticas();

// Limpar itens comprados
await clearComprados();
```

## 🎨 Componentes Principais

### ItemCard
Componente que exibe cada item da lista com:
- Checkbox para marcar como comprado
- Nome e quantidade do item
- Categoria com cor personalizada
- Botões para editar e excluir

### AddItemModal
Modal para adicionar ou editar itens com:
- Campo para nome do item
- Campo para quantidade
- Seletor de categoria
- Validação de dados

### MultipleItemsModal
Modal para adicionar múltiplos itens com:
- Formulário para adicionar itens à lista temporária
- Visualização dos itens a serem adicionados
- Transação SQLite para inserir todos de uma vez

## 📊 Funcionalidades de Busca e Filtro

- **Busca por texto**: Filtra itens pelo nome
- **Filtro por status**: Todos, Pendentes, Comprados
- **Combinação**: Busca + filtro funcionam juntos
- **Tempo real**: Resultados atualizados instantaneamente

## 🔄 Gerenciamento de Estado

O aplicativo utiliza:
- **useState** para estado local dos componentes
- **useEffect** para efeitos colaterais
- **useFocusEffect** para recarregar dados quando a tela ganha foco
- **RefreshControl** para pull-to-refresh

## 🎯 Conceitos Demonstrados

### SQLite
- Criação e inicialização do banco
- Operações CRUD básicas
- Consultas com WHERE e LIKE
- Transações para múltiplas operações
- Joins entre tabelas

### React Native
- Componentes funcionais com Hooks
- Navegação e gerenciamento de estado
- Modais e formulários
- FlatList com RefreshControl
- Estilização com StyleSheet

### Boas Práticas
- Separação de responsabilidades
- Tratamento de erros
- Validação de dados
- Interface responsiva
- Código reutilizável

## 🐛 Tratamento de Erros

O aplicativo inclui tratamento robusto de erros:
- Try/catch em todas as operações do banco
- Alertas informativos para o usuário
- Logs detalhados no console
- Fallbacks para operações que falham

## 📱 Interface do Usuário

### Design
- Material Design inspirado
- Cores consistentes (#1E88E5 como cor primária)
- Ícones do Ionicons
- Animações sutis
- Feedback visual para ações

### Acessibilidade
- Textos legíveis
- Contrastes adequados
- Botões com tamanho apropriado
- Feedback tátil

## 🔮 Possíveis Melhorias

- [ ] Sincronização com servidor remoto
- [ ] Notificações push
- [ ] Compartilhamento de listas
- [ ] Backup e restauração
- [ ] Temas personalizáveis
- [ ] Histórico de compras
- [ ] Listas múltiplas
- [ ] Integração com mapas

## 📚 Recursos de Aprendizado

Este projeto demonstra conceitos importantes para:
- Desenvolvimento React Native
- Integração com SQLite
- Gerenciamento de estado
- Design de interfaces mobile
- Boas práticas de desenvolvimento

## 🤝 Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Projeto desenvolvido como exemplo educacional para demonstrar a integração entre React Native e SQLite.

---

**Nota**: Este é um projeto educacional criado para demonstrar conceitos de desenvolvimento mobile com React Native e SQLite. Sinta-se livre para usar, modificar e aprender com o código!


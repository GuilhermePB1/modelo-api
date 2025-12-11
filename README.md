# Example API

Exemplo de API REST usando Node.js, Express e Sequelize com MySQL.

## 🚀 Tecnologias

- Node.js >= 22
- Express 5.x
- Sequelize 6.x
- MySQL
- Body-parser
- CORS
- Dotenv

## 📋 Pré-requisitos

- Node.js 22 ou superior
- MySQL instalado e rodando
- npm ou yarn

## ⚙️ Instalação

1. Clone o repositório:
```bash
git clone https://github.com/GuilhermePB1/modelo-api
cd teste
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
NODE_ENV=development
PORT=3000

MYSQL_HOST=localhost
MYSQL_PORT=3306
MYSQL_DATABASE=seu_database
MYSQL_USER=seu_usuario
MYSQL_PASSWORD=sua_senha
```

4. Inicie o servidor:

**Modo desenvolvimento (com nodemon):**
```bash
npm run dev
```

**Modo produção:**
```bash
npm start
```

## 📁 Estrutura do Projeto

```
src/
├── app.js              # Configuração do Express
├── server.js           # Inicialização do servidor
├── config/
│   ├── database.js     # Configuração do Sequelize
│   └── env.js          # Variáveis de ambiente
├── controllers/
│   └── userController.js   # Controlador de usuários
├── middlewares/        # Middlewares customizados
├── models/
│   └── user.js         # Model de usuário
├── routes/
│   └── index.js        # Rotas da API
└── utils/
    ├── nullToEmpty.js  # Helper para converter null em string vazia
    └── sessionCode.js  # Gerador de código de sessão único
```

## 🔌 Endpoints da API

### Base URL
```
http://localhost:3000/api/v1
```

### Usuários

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/users` | Criar novo usuário |
| GET | `/users` | Listar todos os usuários |
| GET | `/users/:id` | Buscar usuário por ID |
| PUT | `/users/:id` | Atualizar usuário |
| DELETE | `/users/:id` | Deletar usuário |

### Exemplos de Requisições

**Criar usuário:**
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{"username":"joao123","password":"senha123"}'
```

**Listar usuários:**
```bash
curl http://localhost:3000/api/v1/users
```

**Buscar usuário por ID:**
```bash
curl http://localhost:3000/api/v1/users/1
```

**Atualizar usuário:**
```bash
curl -X PUT http://localhost:3000/api/v1/users/1 \
  -H "Content-Type: application/json" \
  -d '{"username":"novoNome"}'
```

**Deletar usuário:**
```bash
curl -X DELETE http://localhost:3000/api/v1/users/1
```

## 📄 Formato dos Dados

### Criar/Atualizar Usuário

```json
{
  "username": "joao123",
  "password": "senha123"
}
```

### Resposta de Sucesso (Criar)

```json
{
  "message": "Usuário criado com sucesso",
  "user": {
    "id": 1,
    "username": "joao123",
    "sessionCode": "a1b2c3d4e5f6..."
  }
}
```

### Resposta de Erro

```json
{
  "error": "Username já existe"
}
```

## 🔐 Model User

O modelo de usuário possui os seguintes campos:

- `id` - INTEGER (auto increment, primary key)
- `username` - STRING (único, obrigatório)
- `password` - STRING (obrigatório)
- `sessionCode` - STRING (gerado automaticamente)

## 🛠️ Funcionalidades

- ✅ CRUD completo de usuários
- ✅ Geração automática de código de sessão único
- ✅ Validação de dados
- ✅ Tratamento de erros
- ✅ CORS habilitado
- ✅ Sincronização automática com banco de dados

## 👤 Autor

**Guilherme Barbieri**

## 📝 Licença

Este projeto é um exemplo livre para uso.

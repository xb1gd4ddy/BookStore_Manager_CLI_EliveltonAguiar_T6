# BookStore Manager CLI

Aplicação de linha de comando (CLI) desenvolvida em **Node.js**, **TypeScript** e **PostgreSQL** para gerenciamento completo de uma livraria (autores, livros, clientes, empréstimos e relatórios gerenciais).

## Objetivo
Informatizar o controle de acervo, clientes e circulação de livros via terminal, aplicando arquitetura em camadas, Programação Orientada a Objetos, programação assíncrona e SQL nativo com integridade referencial.

## Tecnologias Utilizadas
- Node.js
- TypeScript
- PostgreSQL (`pg`)
- Dotenv (`dotenv`)
- TSX (`tsx`)

## Pré-requisitos
- Node.js (v18 ou superior)
- PostgreSQL instalado e em execução

## Configuração do Banco de Dados
1. Crie um banco de dados no PostgreSQL chamado `bookstore_cli`:
   ```sql
   CREATE DATABASE bookstore_cli;
   ```
2. Execute o script `src/database/schema.sql` dentro do banco `bookstore_cli` para criar as tabelas e chaves estrangeiras.

## Instalação e Execução
1. Clone o repositório e instale as dependências:
   ```bash
   git clone https://github.com/xb1gd4ddy/BookStore_Manager_CLI_EliveltonAguiar_T6.git
   cd BookStore_Manager_CLI_EliveltonAguiar_T6
   npm install
   ```
2. Crie um arquivo `.env` na raiz baseado no `.env.example` e preencha suas credenciais do PostgreSQL:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=postgres
   DB_PASSWORD=sua_senha
   DB_NAME=bookstore_cli
   ```
3. Execute a aplicação em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
   *(Para compilar para JavaScript: `npm run build` e executar com `npm start`)*

## Arquitetura e Estrutura de Pastas
O projeto segue arquitetura em camadas (`Main -> Menus -> Controllers -> Services -> Repositories -> Database`):

```text
src/
├── main.ts                  # Ponto de entrada e encerramento seguro de recursos
├── database/
│   ├── connection.ts        # Pool de conexão com PostgreSQL
│   └── schema.sql           # Script DDL de criação das tabelas
├── models/
│   └── Entities.ts          # Interfaces e Classes tipadas do domínio
├── repositories/            # Consultas SQL puras (CRUD e JOINs)
├── services/                # Regras de negócio e validações
├── controllers/             # Entrada de dados via terminal e tratamento de erros
├── menus/
│   └── MenuPrincipal.ts     # Navegação interativa CLI
└── utils/
    └── ConsoleHelper.ts     # Leitura e validação básica de inputs no terminal
```

## Funcionalidades Implementadas
- **Autores:** Cadastro, listagem, consulta por ID, atualização e remoção.
- **Livros:** Cadastro vinculado a autor, listagem com `INNER JOIN`, consulta, atualização e remoção.
- **Clientes:** Cadastro com validação de e-mail único, listagem, consulta, atualização e remoção.
- **Empréstimos:** Registro com baixa automática no estoque, devolução com reposição de estoque e listagem completa.
- **Relatórios:** Livros disponíveis, livros emprestados, livros por autor (`LEFT JOIN` + `GROUP BY`), ranking de empréstimos por livro e clientes com empréstimos ativos.

## Exemplos de Utilização
Ao rodar `npm run dev`, navegue pelos números do menu:
- Digite `1` e depois `1` para cadastrar um autor antes de cadastrar um livro.
- Digite `2` e depois `1` para cadastrar um livro informando o `ID` do autor criado.
- Digite `4` e depois `1` para realizar um empréstimo informando `ID do livro` e `ID do cliente`.

## Integrante
- Elivelton Aguiar Martins

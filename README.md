
# Backend - Meu Controle Financeiro

Projeto acadêmico Fullstack desenvolvido para
gerenciamento de despesas pessoais.

## Tecnologias utilizadas

- Node.js
- Express
- Mongoose
- MongoDB Atlas

## Funcionalidades

- Cadastrar despesas
- Listar despesas
- Editar despesas
- Excluir despesas

## Campos da entidade

- Descrição
- Valor
- Categoria

## Como executar o projeto

1. Clone o repositório.
2. Execute npm install.
3. Configure a variável de ambiente MONGODB_URI
   com a conexão do MongoDB Atlas.
4. Execute npm start.

## Rotas da API

| Método | Rota | Função |
|---|---|---|
| POST | /despesas | Cadastrar |
| GET | /despesas | Listar |
| GET | /despesas/:id | Consultar |
| PUT | /despesas/:id | Editar |
| DELETE | /despesas/:id | Excluir |

## Hospedagem

Render.

## Autor

Estevão

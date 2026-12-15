# Mural de Avisos API

## Visão geral

### Mural de avisos com JWT e papéis

API REST feita em Node.js com Express, Knex.js e SQLite, com autenticação JWT, senha com hash via `bcrypt` e controle de acesso por papel (`leitor`, `autor` e `moderador`).

- `usuarios`
- `categorias`
- `posts`
- `comentarios`

1. Instalar dependências (`npm install`)
1. Configurar `.env`
1. Rodar migrations e seed (`npx knex migrate:latest` e `npx knex seed:run --specific=002_dados_finais.js`)
1. Subir o servidor (`npm run dev`)

```bash
npm install

# Fluxo da apresentação:
 
1. Apresentar uma ideia/explicação geral do projeto (como seu eu não soubesse)
1. Mostrar a estrutura de pastas:
    - Exemplo: Aqui é a pasta dos controllers, aqui é a pasta dos services... Aqui é onde ficam as migrations, etc
1. Mostrar os Recurços da API (ou seja, as migrations)
   - Exemplo: Esta é tabela de Usuários, ela tem campo X, Y e Z do tipo A, B e C
1. Mostrar os Endpoints (arquivos de rotas)
1. Rodar a API
1. Executar **cada um dos CRUDs** na seguinte sequência:
    1. Listar Todos (index)
    1. Listar um específico (show)
    1. Criar um recurso (create)
    1. Mostrar o recurso criado (show)
    1. Atualizar o recurso recem criado (put)
    1. Deletar um recurso antigo (delete)
    1. Listar Todos (index)
    1. Se aplicável mostrar uma regra de negócio sendo executada
    1. Mostrar o próximo CRUD
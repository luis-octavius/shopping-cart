# Shoppex

Aplicação SPA de e-commerce construída com React, TypeScript, React Router, Zustand e Tailwind CSS.

- Experiência moderna de catálogo e carrinho
- Gerenciamento de estado global para itens do carrinho
- Navegação por rotas e interface responsiva
- Organização com componentes reutilizáveis

## Demo do fluxo

- Home moderna com destaque para categorias
- Catálogo com filtro por categoria
- Modal de produto com descrição completa
- Carrinho com agrupamento por item, controle de quantidade e resumo de pedido

## Stack

- React 19
- TypeScript
- Vite
- React Router
- Zustand
- Tailwind CSS v4
- Vitest + Testing Library

## Rotas

- /: Homepage
- /shop: catálogo com filtro por categoria
- /cart: carrinho com resumo de pedido

## Funcionalidades principais

- Busca de produtos em https://fakestoreapi.com/products
- Estado global de carrinho com:
	- contador total de itens
	- lista de ids adicionados
	- adição, remoção unitária e remoção total por produto
- Modal de detalhes do produto com:
	- descrição completa
	- fechamento por clique externo e tecla Escape
- Filtro por categoria na página de loja
- Cartões e layout responsivos com Tailwind

## Como rodar localmente

Pré-requisitos:

- Node.js 20+
- npm 10+

Passos:

1. Clone o repositório
2. Instale as dependências
3. Inicie o servidor de desenvolvimento

Comandos:

- npm install
- npm run dev

Aplicação em desenvolvimento:

- http://localhost:5173

## Scripts disponíveis

- npm run dev: inicia o servidor Vite em modo desenvolvimento
- npm run build: gera build de produção
- npm run preview: sobe preview local do build
- npm run lint: executa lint do projeto
- npm run test: executa testes com Vitest

## Estrutura do projeto

- src/components: componentes visuais e reutilizáveis
- src/pages: páginas por rota
- src/routes: definição das rotas da aplicação
- src/utils/store.ts: estado global com Zustand
- src/types: tipagens TypeScript de domínio

## Estado global

O estado do carrinho fica centralizado em src/utils/store.ts.

Principais responsabilidades:

- fetchData para carregar catálogo
- gerenciamento de loading e error
- ações de carrinho: addProduct, removeSingleProduct, removeAllByProduct
- contador global sincronizado com navegação e carrinho

## Testes

Para executar a suíte:

- npm run test

## Build de produção

Para validar build:

- npm run build

Para visualizar o build localmente:

- npm run preview

## Melhorias futuras sugeridas

- Persistência do carrinho em localStorage
- Busca textual e ordenação no catálogo
- Testes cobrindo filtro de categorias e modal
- Integração de checkout com backend real

## Licença

Uso educacional e portfólio.



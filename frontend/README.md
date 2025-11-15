# Frontend – Recomendador de Produtos RD Station

Este frontend faz parte do desafio técnico de implementação de um **recomendador de produtos RD Station** utilizando React.js, Tailwind CSS e um backend simulado com `json-server`.

## Requisitos de ambiente

- Node.js **18.3 ou superior**
- Yarn instalado globalmente

## Como executar o projeto

No diretório raiz do monorepo:

1. Instale as dependências:
   - `yarn install`
2. Execute o script de instalação (cria configurações do frontend e backend):
   - `./install.sh`

Depois disso, dentro do diretório `frontend` você pode utilizar:

- `yarn start`: inicia apenas o frontend em modo de desenvolvimento.
- `yarn test`: roda a suíte de testes do frontend.

Ou, a partir da raiz do monorepo:

- `yarn start:frontend`: inicia somente o frontend.
- `yarn start:backend`: inicia apenas o backend (`json-server`) na porta 3001.
- `yarn dev`: inicia **frontend e backend simultaneamente**.

Abra `http://localhost:3000` no navegador para usar a aplicação.

## Fluxo da aplicação

1. O backend (`json-server`) expõe os produtos em `http://localhost:3001/products`.
2. O frontend consome esses dados pelo serviço `product.service.js`, via `axios`.
3. O hook `useProducts`:
   - Armazena a lista completa de produtos.
   - Gera listas de **preferências** e **funcionalidades** a partir dos produtos.
4. O componente `Form` permite ao usuário selecionar:
   - Preferências desejadas.
   - Funcionalidades desejadas.
   - Tipo de recomendação (`SingleProduct` ou `MultipleProducts`).
5. Ao enviar o formulário:
   - O hook `useRecommendations` chama o serviço de recomendação (`recommendation.service.js`).
   - O resultado é enviado para o `App`, que armazena o array de recomendações e o passa para `RecommendationList`.

## Lógica de recomendação

A lógica central está em `src/services/recommendation.service.js`:

- **Score de cada produto** = número de matches entre:
  - `selectedPreferences` e `product.preferences`
  - `selectedFeatures` e `product.features`
- **MultipleProducts**:
  - Retorna **todos os produtos** com score > 0.
  - Ordena por score (descendente).
  - Em caso de empate, mantém a **ordem original** dos produtos (via índice).
- **SingleProduct**:
  - Retorna **apenas o produto com maior score**.
  - Em caso de empate, retorna o **último produto** com esse score.
- Se nenhuma preferência/feature for selecionada ou se nenhum produto tiver score > 0, retorna uma **lista vazia**.

## Testes

Os testes principais estão em `src/services/recommendation.service.test.js` e cobrem:

- Recomendações em modo `SingleProduct` e `MultipleProducts`.
- Empates em `SingleProduct` (retornando o último produto com maior score).
- Cenários sem critérios selecionados ou sem matches.
- Garantia de que empates em `MultipleProducts` preservam a ordem original dos produtos.
- Tratamento robusto de produtos sem `preferences` ou `features` (evita falhas e mantém o cálculo correto).

Para rodar os testes do frontend, use:

- `yarn test`

no diretório `frontend`.

# Estados Brasileiros - JavaScript Puro

Lista e busca os estados brasileiros e os seus municípios usando a API de Localidades do IBGE. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- HTML, CSS e JavaScript puro
- Fetch API (`fetch`, `then` e `catch`)
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Como funciona

1. O `fetch` faz uma requisição para `https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome`
2. A resposta é convertida para JSON com `response.json()`
3. Para cada estado é criado um `<li>` com o nome e a sigla, adicionado na lista
4. O campo de busca filtra a lista pelo nome ou pela sigla a cada letra digitada (evento `input`), sem diferenciar acentos
5. Ao clicar num estado, outro `fetch` busca os municípios dele em `.../estados/{id}/municipios?orderBy=nome`, que também têm um campo de busca
6. Se der erro, aparece uma mensagem na lista e o erro vai para o console

## Como executar

Abra o `index.html` no navegador (precisa de internet).

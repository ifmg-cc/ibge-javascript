# Estados Brasileiros - JavaScript Puro

Lista os estados brasileiros usando a API de Localidades do IBGE. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- HTML, CSS e JavaScript puro
- Fetch API (`fetch`, `then` e `catch`)
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Como funciona

1. O `fetch` faz uma requisição para `https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome`
2. A resposta é convertida para JSON com `response.json()`
3. Para cada estado é criado um `<li>` com o nome e a sigla, adicionado na lista
4. Se der erro, aparece uma mensagem na lista e o erro vai para o console

## Como executar

Abra o `index.html` no navegador (precisa de internet).

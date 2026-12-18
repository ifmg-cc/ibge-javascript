# Estados e Municípios do Brasil · JavaScript Puro

Página que consome o web service da **API de Localidades do IBGE** para listar os estados brasileiros e, ao escolher um estado, os seus municípios. Projeto da disciplina **Desenvolvimento de Aplicações Web Front-End** (IFMG).

## Tecnologias

- HTML5 e CSS3 (Flexbox e CSS Grid)
- JavaScript puro: Fetch API (`fetch`, `then`, `catch`) e eventos com `addEventListener`
- [API de Localidades do IBGE](https://servicodados.ibge.gov.br/api/docs/localidades)

## Web services usados

| Dado | Endpoint |
|---|---|
| Estados | `GET https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome` |
| Municípios de um estado | `GET https://servicodados.ibge.gov.br/api/v1/localidades/estados/{id}/municipios?orderBy=nome` |

## Funcionalidades

- Lista os 27 estados com sigla, nome e região
- Busca por nome ou sigla (ignora maiúsculas e acentos) e filtro por região
- Ao clicar num estado, busca e lista os municípios, com total e busca por nome
- Mensagens de carregamento, de lista vazia e de erro de conexão
- Se o usuário troca de estado durante o carregamento, a resposta antiga é ignorada

## Como executar

Abra o `index.html` no navegador (precisa de internet para acessar a API).

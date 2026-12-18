// Estados e Municípios do Brasil - JavaScript puro + Fetch API + API de Localidades do IBGE
// Documentação da API: https://servicodados.ibge.gov.br/api/docs/localidades

const API = "https://servicodados.ibge.gov.br/api/v1/localidades";

const listaEstados = document.getElementById("lista-estados");
const statusEstados = document.getElementById("status-estados");
const totalEstados = document.getElementById("total-estados");
const buscaEstado = document.getElementById("busca-estado");
const filtroRegiao = document.getElementById("filtro-regiao");

const tituloMunicipios = document.getElementById("titulo-municipios");
const totalMunicipios = document.getElementById("total-municipios");
const buscaMunicipio = document.getElementById("busca-municipio");
const statusMunicipios = document.getElementById("status-municipios");
const listaMunicipios = document.getElementById("lista-municipios");

let estados = [];        // estados vindos da API
let municipios = [];     // municípios do estado escolhido
let estadoAtual = null;  // id do estado escolhido

// Compara textos sem diferenciar maiúsculas e acentos ("sao" encontra "São")
function normalizar(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// ---------- Estados ----------

function carregarEstados() {
    fetch(API + "/estados?orderBy=nome")
        .then(response => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
        })
        .then(dados => {
            estados = dados;
            preencherRegioes();
            mostrarEstados();
        })
        .catch(error => {
            console.error("Erro ao buscar estados:", error);
            statusEstados.textContent = "Não foi possível carregar os estados. Verifique a conexão e recarregue a página.";
            statusEstados.classList.add("erro");
        });
}

// Monta as opções do filtro de região a partir dos próprios dados
function preencherRegioes() {
    const regioes = [];
    estados.forEach(estado => {
        if (!regioes.includes(estado.regiao.nome)) regioes.push(estado.regiao.nome);
    });
    regioes.sort().forEach(regiao => {
        const opcao = document.createElement("option");
        opcao.value = regiao;
        opcao.textContent = regiao;
        filtroRegiao.appendChild(opcao);
    });
}

function mostrarEstados() {
    const termo = normalizar(buscaEstado.value.trim());
    const regiao = filtroRegiao.value;

    const filtrados = estados.filter(estado =>
        (regiao === "" || estado.regiao.nome === regiao) &&
        (normalizar(estado.nome).includes(termo) || normalizar(estado.sigla).includes(termo))
    );

    totalEstados.textContent = filtrados.length;
    listaEstados.innerHTML = "";
    statusEstados.textContent = filtrados.length === 0 ? "Nenhum estado encontrado." : "";
    statusEstados.classList.remove("erro");

    filtrados.forEach(estado => {
        const item = document.createElement("li");
        const botao = document.createElement("button");
        botao.type = "button";
        botao.className = "cartao-estado" + (estado.id === estadoAtual ? " ativo" : "");
        botao.innerHTML =
            '<span class="sigla">' + estado.sigla + "</span>" +
            '<span class="nome">' + estado.nome + "</span>" +
            '<span class="regiao">' + estado.regiao.nome + "</span>";

        botao.addEventListener("click", () => escolherEstado(estado));

        item.appendChild(botao);
        listaEstados.appendChild(item);
    });
}

// ---------- Municípios ----------

function escolherEstado(estado) {
    estadoAtual = estado.id;
    mostrarEstados(); // destaca o estado escolhido

    tituloMunicipios.textContent = "Municípios de " + estado.nome;
    totalMunicipios.hidden = true;
    buscaMunicipio.value = "";
    buscaMunicipio.disabled = true;
    listaMunicipios.innerHTML = "";
    statusMunicipios.textContent = "Carregando municípios...";
    statusMunicipios.classList.remove("erro");

    fetch(API + "/estados/" + estado.id + "/municipios?orderBy=nome")
        .then(response => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.json();
        })
        .then(dados => {
            // Se o usuário trocou de estado enquanto carregava, ignora a resposta antiga
            if (estadoAtual !== estado.id) return;

            municipios = dados;
            totalMunicipios.textContent = dados.length;
            totalMunicipios.hidden = false;
            buscaMunicipio.disabled = false;
            mostrarMunicipios();
        })
        .catch(error => {
            console.error("Erro ao buscar municípios:", error);
            statusMunicipios.textContent = "Não foi possível carregar os municípios. Tente novamente.";
            statusMunicipios.classList.add("erro");
        });
}

function mostrarMunicipios() {
    const termo = normalizar(buscaMunicipio.value.trim());
    const filtrados = municipios.filter(municipio => normalizar(municipio.nome).includes(termo));

    listaMunicipios.innerHTML = "";
    statusMunicipios.textContent = filtrados.length === 0 ? "Nenhum município encontrado." : "";

    filtrados.forEach(municipio => {
        const item = document.createElement("li");
        item.textContent = municipio.nome;
        listaMunicipios.appendChild(item);
    });
}

// ---------- Eventos ----------

buscaEstado.addEventListener("input", mostrarEstados);
filtroRegiao.addEventListener("change", mostrarEstados);
buscaMunicipio.addEventListener("input", mostrarMunicipios);

carregarEstados();

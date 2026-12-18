const lista = document.getElementById("lista-estados");
const busca = document.getElementById("busca");

const areaMunicipios = document.getElementById("area-municipios");
const tituloMunicipios = document.getElementById("titulo-municipios");
const buscaMunicipio = document.getElementById("busca-municipio");
const listaMunicipios = document.getElementById("lista-municipios");

let estados = [];    // estados que vieram da API
let municipios = []; // municípios do estado clicado
let estadoAtual = null;

// Tira os acentos para a busca funcionar com "sao" ou "São"
function semAcento(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// ---------- Estados ----------

// Mostra na lista só os estados que combinam com o texto digitado
function mostrarEstados() {
    const texto = semAcento(busca.value);
    lista.innerHTML = "";

    estados
        .filter(estado => semAcento(estado.nome).includes(texto) || semAcento(estado.sigla).includes(texto))
        .forEach(estado => {
            const li = document.createElement("li");
            li.textContent = `${estado.nome} (${estado.sigla})`;
            if (estadoAtual && estado.id === estadoAtual.id) {
                li.className = "selecionado";
            }
            li.addEventListener("click", () => carregarMunicipios(estado));
            lista.appendChild(li);
        });

    if (lista.children.length === 0) {
        lista.innerHTML = "<li>Nenhum estado encontrado.</li>";
    }
}

// Busca os estados brasileiros na API do IBGE
fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
    .then(response => response.json())
    .then(dados => {
        estados = dados;
        mostrarEstados();
    })
    .catch(error => {
        console.error("Erro ao buscar estados:", error);
        lista.innerHTML = "<li>Erro ao carregar os estados.</li>";
    });

// ---------- Municípios ----------

// Busca na API os municípios do estado clicado
function carregarMunicipios(estado) {
    estadoAtual = estado;
    mostrarEstados(); // marca o estado clicado

    areaMunicipios.hidden = false;
    tituloMunicipios.textContent = `Municípios de ${estado.nome}`;
    buscaMunicipio.value = "";
    listaMunicipios.innerHTML = "<li>Carregando...</li>";

    fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${estado.id}/municipios?orderBy=nome`)
        .then(response => response.json())
        .then(dados => {
            // Se clicou em outro estado enquanto carregava, ignora esta resposta
            if (estadoAtual.id !== estado.id) return;

            municipios = dados;
            tituloMunicipios.textContent = `Municípios de ${estado.nome} (${dados.length})`;
            mostrarMunicipios();
        })
        .catch(error => {
            console.error("Erro ao buscar municípios:", error);
            listaMunicipios.innerHTML = "<li>Erro ao carregar os municípios.</li>";
        });
}

// Mostra só os municípios que combinam com o texto digitado
function mostrarMunicipios() {
    const texto = semAcento(buscaMunicipio.value);
    listaMunicipios.innerHTML = "";

    municipios
        .filter(municipio => semAcento(municipio.nome).includes(texto))
        .forEach(municipio => {
            const li = document.createElement("li");
            li.textContent = municipio.nome;
            listaMunicipios.appendChild(li);
        });

    if (listaMunicipios.children.length === 0) {
        listaMunicipios.innerHTML = "<li>Nenhum município encontrado.</li>";
    }
}

// A cada letra digitada, filtra a lista de novo
busca.addEventListener("input", mostrarEstados);
buscaMunicipio.addEventListener("input", mostrarMunicipios);

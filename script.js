const lista = document.getElementById("lista-estados");
const busca = document.getElementById("busca");

let estados = []; // guarda os estados que vieram da API

// Tira os acentos para a busca funcionar com "sao" ou "São"
function semAcento(texto) {
    return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Mostra na lista só os estados que combinam com o texto digitado
function mostrarEstados() {
    const texto = semAcento(busca.value);
    lista.innerHTML = "";

    estados
        .filter(estado => semAcento(estado.nome).includes(texto) || semAcento(estado.sigla).includes(texto))
        .forEach(estado => {
            const li = document.createElement("li");
            li.textContent = `${estado.nome} (${estado.sigla})`;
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

// A cada letra digitada, filtra a lista de novo
busca.addEventListener("input", mostrarEstados);

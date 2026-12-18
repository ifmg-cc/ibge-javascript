// Busca os estados brasileiros na API do IBGE e mostra na lista
fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome")
    .then(response => response.json())
    .then(estados => {
        const lista = document.getElementById("lista-estados");

        estados.forEach(estado => {
            const li = document.createElement("li");
            li.textContent = `${estado.nome} (${estado.sigla})`;
            lista.appendChild(li);
        });
    })
    .catch(error => {
        console.error("Erro ao buscar estados:", error);
        document.getElementById("lista-estados").innerHTML = "<li>Erro ao carregar os estados.</li>";
    });

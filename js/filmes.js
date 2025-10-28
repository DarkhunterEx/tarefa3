console.log("[filmes.js] carregado");

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("adicionar_filme");
  const lista = document.getElementById("lista-filmes");

  function exibirFilmes() {
    lista.innerHTML = "";
    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];

    if (filmes.length === 0) {
      lista.innerHTML = "<p>Nenhum filme cadastrado ainda.</p>";
      return;
    }

    filmes.forEach((f) => {
      const div = document.createElement("div");
      div.classList.add("filme-card");
      div.innerHTML = `
        <strong>${f.titulo}</strong><br>
        Gênero: ${f.genero}<br>
        Classificação: ${f.classificacao}<br>
        Duração: ${f.duracao} min<br>
        Estreia: ${f.dataEstreia}<br>
        <p>${f.descricao}</p>
        <hr>
      `;
      lista.appendChild(div);
    });
  }

  btn.addEventListener("click", () => {
    const filme = {
      id: Date.now(),
      titulo: document.getElementById("filme").value.trim(),
      descricao: document.getElementById("texto").value.trim(),
      genero: document.getElementById("Genero").value,
      classificacao: document.getElementById("Classifica").value,
      duracao: document.getElementById("Duracao").value,
      dataEstreia: document.getElementById("data").value,
    };

    if (
      !filme.titulo ||
      !filme.genero ||
      !filme.classificacao ||
      !filme.duracao ||
      !filme.dataEstreia
    ) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    filmes.push(filme);
    localStorage.setItem("filmes", JSON.stringify(filmes));

    alert("Filme salvo com sucesso!");
    document.querySelectorAll("input, textarea, select").forEach((e) => (e.value = ""));
    exibirFilmes();
  });

  exibirFilmes();
});

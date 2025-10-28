console.log("[sessoes.js] carregado");

document.addEventListener("DOMContentLoaded", () => {
  const filmeSelect = document.getElementById("filmeSelect");
  const salaSelect = document.getElementById("salaSelect");
  const btn = document.getElementById("salvarSessao");
  const lista = document.getElementById("lista-sessoes");

  function carregarSelects() {
    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    filmeSelect.innerHTML = '<option value="">Selecione um filme</option>';
    salaSelect.innerHTML = '<option value="">Selecione uma sala</option>';

    filmes.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f.id;
      opt.textContent = f.titulo;
      filmeSelect.appendChild(opt);
    });

    salas.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.nome} (${s.tipo})`;
      salaSelect.appendChild(opt);
    });
  }

  function exibirSessoes() {
    lista.innerHTML = "";
    const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    if (sessoes.length === 0) {
      lista.innerHTML = "<p>Nenhuma sessão cadastrada ainda.</p>";
      return;
    }

    sessoes.forEach((s) => {
      const filme = filmes.find((f) => String(f.id) === String(s.filmeId));
      const sala = salas.find((a) => String(a.id) === String(s.salaId));

      const div = document.createElement("div");
      div.classList.add("sessao-card");
      div.innerHTML = `
        <strong>${filme ? filme.titulo : "Filme removido"}</strong><br>
        Sala: ${sala ? sala.nome : "Sala removida"}<br>
        Data/Hora: ${new Date(s.dataHora).toLocaleString("pt-BR")}<br>
        Preço: R$ ${parseFloat(s.preco).toFixed(2)}
        <hr>
      `;
      lista.appendChild(div);
    });
  }

  btn.addEventListener("click", () => {
    const filmeId = filmeSelect.value;
    const salaId = salaSelect.value;
    const dataHora = document.getElementById("dataHora").value;
    const preco = document.getElementById("preco").value;

    if (!filmeId || !salaId || !dataHora || !preco) {
      alert("Preencha todos os campos!");
      return;
    }

    const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    sessoes.push({
      id: "sessao-" + Date.now(),
      filmeId,
      salaId,
      dataHora,
      preco
    });

    localStorage.setItem("sessoes", JSON.stringify(sessoes));
    alert("Sessão cadastrada com sucesso!");
    document.querySelectorAll("input, select").forEach((e) => (e.value = ""));
    carregarSelects();
    exibirSessoes();
  });

  carregarSelects();
  exibirSessoes();
});

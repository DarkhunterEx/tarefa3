console.log("[disponivel.js] carregado");

document.addEventListener("DOMContentLoaded", () => {
  const lista = document.getElementById("lista-disponiveis");

  const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
  const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
  const salas = JSON.parse(localStorage.getItem("salas")) || [];

  if (sessoes.length === 0) {
    lista.innerHTML = "<p>Nenhuma sessão disponível no momento.</p>";
    return;
  }

  const agora = new Date();
  const sessoesFuturas = sessoes.filter((s) => new Date(s.dataHora) >= agora);
  sessoesFuturas.sort((a, b) => new Date(a.dataHora) - new Date(b.dataHora));

  if (sessoesFuturas.length === 0) {
    lista.innerHTML = "<p>Não há sessões futuras cadastradas.</p>";
    return;
  }

  sessoesFuturas.forEach((s) => {
    const filme = filmes.find((f) => String(f.id) === String(s.filmeId));
    const sala = salas.find((a) => String(a.id) === String(s.salaId));

    const titulo = filme ? filme.titulo : "Filme não encontrado";
    const nomeSala = sala ? sala.nome : "Sala não encontrada";
    const tipoSala = sala ? sala.tipo : "Tipo indefinido";
    const preco = s.preco ? `R$ ${parseFloat(s.preco).toFixed(2)}` : "Preço não informado";

    const dataFormatada = new Date(s.dataHora).toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short"
    });

    const card = document.createElement("div");
    card.classList.add("sessao-card");
    card.innerHTML = `
      <strong>${titulo}</strong><br>
      Sala: ${nomeSala} (${tipoSala})<br>
      Data/Hora: ${dataFormatada}<br>
      Preço: ${preco}<br><br>
      <button class="comprar-btn" data-id="${s.id}">Comprar ingresso</button>
      <hr>
    `;
    lista.appendChild(card);
  });

  lista.addEventListener("click", (e) => {
    if (e.target.classList.contains("comprar-btn")) {
      const sessaoId = e.target.getAttribute("data-id");
      localStorage.setItem("sessaoSelecionada", sessaoId);
      window.location.href = "ingressos.html";
    }
  });
});

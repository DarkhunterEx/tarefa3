console.log("[salas.js] carregado");

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("salvar_sala");
  const lista = document.getElementById("lista-salas");

  function exibirSalas() {
    lista.innerHTML = "";
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    if (salas.length === 0) {
      lista.innerHTML = "<p>Nenhuma sala cadastrada ainda.</p>";
      return;
    }

    salas.forEach((s) => {
      const div = document.createElement("div");
      div.classList.add("sala-card");
      div.innerHTML = `
        <strong>${s.nome}</strong><br>
        Capacidade: ${s.capacidade}<br>
        Tipo: ${s.tipo}<hr>
      `;
      lista.appendChild(div);
    });
  }

  btn.addEventListener("click", () => {
    const sala = {
      id: Date.now(),
      nome: document.getElementById("sala").value.trim(),
      capacidade: document.getElementById("capacidade").value,
      tipo: document.getElementById("Tipo").value,
    };

    if (!sala.nome || !sala.capacidade || !sala.tipo) {
      alert("Preencha todos os campos!");
      return;
    }

    const salas = JSON.parse(localStorage.getItem("salas")) || [];
    salas.push(sala);
    localStorage.setItem("salas", JSON.stringify(salas));

    alert("Sala cadastrada com sucesso!");
    document.querySelectorAll("input, select").forEach((e) => (e.value = ""));
    exibirSalas();
  });

  exibirSalas();
});

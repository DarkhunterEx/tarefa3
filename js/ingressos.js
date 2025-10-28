console.log("[ingressos.js] carregado");

document.addEventListener("DOMContentLoaded", () => {
  const sessaoSelect = document.getElementById("sessaoSelect");
  const btn = document.getElementById("vender");
  const lista = document.getElementById("lista-ingressos");

  function carregarSessoes() {
    const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    sessaoSelect.innerHTML = '<option value="">Selecione uma sessão</option>';

    sessoes.forEach((s) => {
      const filme = filmes.find((f) => f.id == s.filmeId);
      const sala = salas.find((a) => a.id == s.salaId);

      const texto = filme && sala
        ? `${filme.titulo} - Sala ${sala.nome} (${s.dataHora})`
        : "Sessão inválida";

      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = texto;
      sessaoSelect.appendChild(opt);
    });
  }

  function exibirIngressos() {
    lista.innerHTML = "";
    const ingressos = JSON.parse(localStorage.getItem("ingressos")) || [];
    const sessoes = JSON.parse(localStorage.getItem("sessoes")) || [];
    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];
    const salas = JSON.parse(localStorage.getItem("salas")) || [];

    if (ingressos.length === 0) {
      lista.innerHTML = "<p>Nenhum ingresso vendido ainda.</p>";
      return;
    }

    ingressos.forEach((i) => {
      const sessao = sessoes.find((s) => s.id == i.sessaoId);
      const filme = filmes.find((f) => f.id == sessao?.filmeId);
      const sala = salas.find((a) => a.id == sessao?.salaId);

      const div = document.createElement("div");
      div.classList.add("ingresso-card");
      div.innerHTML = `
        <strong>${filme ? filme.titulo : "Filme removido"}</strong><br>
        Sala: ${sala ? sala.nome : "?"}<br>
        Cliente: ${i.cliente}<br>
        CPF: ${i.cpf}<br>
        Assento: ${i.assento}<br>
        Quantidade: ${i.quantidade}<br>
        Tipo: ${i.tipo}<br>
        Data/Hora: ${sessao ? sessao.dataHora : "?"}
        <hr>
      `;
      lista.appendChild(div);
    });
  }

  btn.addEventListener("click", () => {
    const sessaoId = sessaoSelect.value;
    const cliente = document.getElementById("cliente").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const assento = document.getElementById("assento").value.trim();
    const quantidade = parseInt(document.getElementById("quantidade").value);
    const tipo = document.getElementById("tipo").value;

    if (!sessaoId || !cliente || !cpf || !assento || !quantidade || !tipo) {
      alert("Preencha todos os campos!");
      return;
    }

    const ingressos = JSON.parse(localStorage.getItem("ingressos")) || [];
    ingressos.push({
      id: Date.now(),
      sessaoId,
      cliente,
      cpf,
      assento,
      quantidade,
      tipo,
    });

    localStorage.setItem("ingressos", JSON.stringify(ingressos));
    console.log("[ingressos.js] ingresso salvo:", ingressos);

    alert("Venda realizada com sucesso!");
    document.querySelectorAll("input, select").forEach((e) => (e.value = ""));
    carregarSessoes();
    exibirIngressos();
  });

  carregarSessoes();
  exibirIngressos();
});
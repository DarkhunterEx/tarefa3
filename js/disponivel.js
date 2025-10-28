document.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('lista-disponiveis');

  function capacidadeRestante(sessaoId) {
    const sess = ls('sessoes').find(s => s.id === sessaoId);
    if (!sess) return 0;
    const sala = ls('salas').find(sa => sa.id === sess.salaId);
    const cap = sala ? Number(sala.capacidade) : 0;
    const vendidos = ls('ingressos').filter(i => i.sessaoId === sessaoId).length;
    return Math.max(0, cap - vendidos);
  }

  function exibir() {
    lista.innerHTML = '';
    const sessoes = ls('sessoes');
    if (!sessoes.length) {
      lista.innerHTML = '<p class="small">Nenhuma sessão cadastrada.</p>';
      return;
    }
    sessoes.forEach(sess => {
      const filme = ls('filmes').find(f => f.id === sess.filmeId) || { titulo: '—' };
      const sala = ls('salas').find(s => s.id === sess.salaId) || { nome: '—' };
      const div = document.createElement('div');
      div.className = 'sessao-card';
      div.innerHTML = `
        <strong>${filme.titulo}</strong>
        <div class="small">${sala.nome} • ${sess.formato} • ${sess.idioma}</div>
        <div class="small">Data/Hora: ${formatDateTimeLocal(sess.dataHora)} • Preço: R$ ${sess.preco}</div>
        <div class="small">Assentos restantes: ${capacidadeRestante(sess.id)}</div>
      `;
      lista.appendChild(div);
    });
  }

  exibir();
  window.addEventListener('storage', exibir);
});

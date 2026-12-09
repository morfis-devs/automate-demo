// Mercado Demo — portal fictício para treinar automação. Nada aqui é real.
const Demo = {
  user() { try { return JSON.parse(localStorage.getItem('demo.sessao') || 'null') } catch { return null } },
  requireLogin() { if (!Demo.user()) location.replace('index.html?volte=' + encodeURIComponent(location.pathname.split('/').pop() + location.search)) },
  logout() { localStorage.removeItem('demo.sessao'); location.href = 'index.html' },
  header(active) {
    const u = Demo.user()
    const h = document.createElement('header')
    h.className = 'top'
    h.innerHTML = `<a class="logo" href="painel.html">Mercado<span>Demo</span></a>
      <nav class="menu" aria-label="Menu principal">
        <a href="painel.html"${active === 'painel' ? ' aria-current="page"' : ''}>Painel</a>
        <div class="drop"><button type="button" aria-haspopup="true">Pedidos ▾</button>
          <div class="sub" role="menu"><a role="menuitem" href="pedidos.html">Lista de pedidos</a><a role="menuitem" href="novo.html">Novo pedido</a></div></div>
        <a href="spa.html"${active === 'spa' ? ' aria-current="page"' : ''}>Relatórios</a>
      </nav>
      <span class="user">${u ? 'Olá, ' + Demo.esc(u.nome) : ''}</span>
      <button class="btn" type="button" id="sair">Sair</button>`
    document.body.prepend(h)
    h.querySelector('#sair').addEventListener('click', Demo.logout)
  },
  esc(t) { return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]) },
  footer() { const f = document.createElement('footer'); f.innerHTML = 'Mercado Demo · site fictício para testar o <strong>Automate</strong>. Nenhum dado sai do seu navegador.'; document.body.append(f) }
}

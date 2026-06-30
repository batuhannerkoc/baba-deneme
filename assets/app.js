(function () {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));

  const models = window.MODELS || [];
  const isIndex = !!$("#modelGrid");
  const isDetail = !!$("#detailRoot");

  function modelUrl(model) {
    const base = window.location.pathname.includes('/models/') ? './' : './models/';
    return `${base}${model.slug}.html`;
  }

  function safeText(text) {
    return String(text || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }

  if (isIndex) {
    const grid = $("#modelGrid");
    const search = $("#searchInput");
    const totalCount = $("#totalCount");
    const readyCount = $("#readyCount");
    const pendingCount = $("#pendingCount");

    totalCount.textContent = models.length;
    readyCount.textContent = models.filter(m => m.status === 'ready').length;
    pendingCount.textContent = models.filter(m => m.status !== 'ready').length;

    let activeFilter = 'all';

    function render() {
      const q = (search.value || '').trim().toLowerCase();
      const filtered = models.filter(m => {
        const matchesSearch = `${m.name} ${m.category} ${m.short}`.toLowerCase().includes(q);
        const matchesFilter = activeFilter === 'all' ||
          (activeFilter === 'ready' && m.status === 'ready') ||
          (activeFilter === '50' && m.category.includes('50')) ||
          (activeFilter === '125' && m.category.includes('125')) ||
          (activeFilter === 'electric' && m.category.toLowerCase().includes('elektrik'));
        return matchesSearch && matchesFilter;
      });

      grid.innerHTML = filtered.map(m => `
        <article class="card">
          <div>
            <div class="card-top">
              <span class="badge">${safeText(m.category)}</span>
              <span class="status ${m.status === 'ready' ? 'ready' : 'pending'}">${m.status === 'ready' ? 'Hazır' : 'Boş şablon'}</span>
            </div>
            <h2>${safeText(m.name)}</h2>
            <p>${safeText(m.short)}</p>
          </div>
          <div class="card-actions">
            <a class="btn primary" href="${modelUrl(m)}">Model sayfası</a>
            <button class="btn" data-copy="${modelUrl(m)}">Linki kopyala</button>
          </div>
        </article>
      `).join('');

      if (!filtered.length) {
        grid.innerHTML = `<div class="panel"><h2>Model bulunamadı</h2><p class="notice">Arama kelimesini değiştirip tekrar dene.</p></div>`;
      }
    }

    search.addEventListener('input', render);
    $$('.filter').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        render();
      });
    });
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-copy]');
      if (!btn) return;
      const absolute = new URL(btn.dataset.copy, window.location.href).href;
      try {
        await navigator.clipboard.writeText(absolute);
        const old = btn.textContent;
        btn.textContent = 'Kopyalandı';
        setTimeout(() => btn.textContent = old, 1200);
      } catch {
        prompt('Linki kopyala:', absolute);
      }
    });
    render();
  }

  if (isDetail) {
    const slug = document.body.dataset.slug;
    const model = models.find(m => m.slug === slug);
    if (!model) {
      $('#detailRoot').innerHTML = `<section class="container detail-hero"><a class="back" href="../index.html">← Ana sayfa</a><div class="panel"><h1>Model bulunamadı</h1></div></section>`;
      return;
    }

    document.title = `${model.name} | Arora QR Bilgi`;
    const specsEntries = Object.entries(model.specs || {});
    const quick = [
      ['Silindir Hacmi', model.specs?.['Silindir Hacmi'] || '-'],
      ['Maksimum Güç', model.specs?.['Maksimum Güç'] || '-'],
      ['Maksimum Tork', model.specs?.['Maksimum Tork'] || '-']
    ];
    const absolute = new URL(`${model.slug}.html`, window.location.href).href;

    $('#detailRoot').innerHTML = `
      <section class="container detail-hero">
        <a class="back" href="../index.html">← Tüm modellere dön</a>
        <div class="model-title">
          <div>
            <span class="kicker">Arora model bilgi sayfası</span>
            <h1>${safeText(model.name)}</h1>
            <p class="lead">${safeText(model.short)}</p>
          </div>
          <span class="status ${model.status === 'ready' ? 'ready' : 'pending'}">${model.status === 'ready' ? 'Bilgiler hazır' : 'Bilgi bekliyor'}</span>
        </div>
        <div class="quick-specs">
          ${quick.map(q => `<div class="quick"><small>${safeText(q[0])}</small><strong>${safeText(q[1])}</strong></div>`).join('')}
        </div>
      </section>

      <section class="container content-grid">
        <aside class="panel">
          <h2>Öne çıkanlar</h2>
          ${model.highlights?.length ? `<ul class="bullets">${model.highlights.map(h => `<li>${safeText(h)}</li>`).join('')}</ul>` : `<p class="notice">Bu model için teknik bilgiler henüz girilmedi. data/models.js dosyasından doldurabilirsin.</p>`}
          <div class="qr-box">
            <strong>Bu model için QR linki:</strong><br>
            <span class="mono">${safeText(absolute)}</span><br><br>
            QR kod üretirken bu linki kullan. Site hostlandıktan sonra link otomatik kendi domaininde çalışır.
          </div>
          ${model.source ? `<p class="notice">Kaynak: <a class="mono" href="${safeText(model.source)}" target="_blank" rel="noopener">${safeText(model.source)}</a></p>` : ''}
        </aside>
        <main class="panel">
          <h2>Teknik özellikler</h2>
          ${specsEntries.length ? `
            <table class="spec-table">
              <tbody>
                ${specsEntries.map(([k,v]) => `<tr><th>${safeText(k)}</th><td>${safeText(v)}</td></tr>`).join('')}
              </tbody>
            </table>
          ` : `<p class="notice">Şu an bu sayfa boş şablon. Modelin teknik verilerini girince tablo otomatik oluşacak.</p>`}
        </main>
      </section>
    `;
  }
})();

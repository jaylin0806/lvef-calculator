(() => {
  const { groups, pages } = window.VALVE_DATA;
  const view = document.getElementById('view');
  const sidebar = document.getElementById('sidebar');
  const backBtn = document.getElementById('back-btn');

  const ORDER = groups.flatMap((g) => g.pages);
  const TONE_LABEL = { normal: '正常', mild: '輕度', moderate: '中度', severe: '重度' };

  let query = '';

  // ---- helpers ----
  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  const scratch = document.createElement('div');
  function plain(html) {
    scratch.innerHTML = html;
    return scratch.textContent;
  }

  function pageLink(id, anchor) {
    return `#/${id}${anchor ? `/${anchor}` : ''}`;
  }

  // ---- section renderers ----
  function renderGrade(sec, sid) {
    const n = sec.cols.length;
    const head = sec.cols.map((c, i) => {
      const tone = sec.tones ? sec.tones[i] : 'none';
      return `<div class="g-head tone-${tone}">${c}</div>`;
    }).join('');
    let r = 0;
    const rows = sec.rows.map((row) => {
      if (!Array.isArray(row)) return `<div class="g-group">${row.group}</div>`;
      const id = `${sid}-r${r++}`;
      const cells = row.slice(1).map((v, i) => {
        const tone = sec.tones ? sec.tones[i] : 'none';
        return `<div class="g-cell tone-${tone}"><span class="g-label">${sec.cols[i]}</span>${v}</div>`;
      }).join('');
      return `<div class="g-row" id="${id}"><div class="g-param">${row[0]}</div>${cells}</div>`;
    }).join('');
    return `<div class="grade" style="--n:${n}">
      <div class="g-row g-header"><div class="g-param">參數</div>${head}</div>
      ${rows}
    </div>`;
  }

  function renderTable(sec, sid) {
    // First column is the row title; remaining columns are labelled values.
    const n = sec.cols.length - 1;
    const head = sec.cols.slice(1).map((c) => `<div class="g-head tone-none">${c}</div>`).join('');
    const rows = sec.rows.map((row, r) => {
      const cells = row.slice(1).map((v, i) =>
        `<div class="g-cell tone-none"><span class="g-label">${sec.cols[i + 1]}</span>${v}</div>`).join('');
      return `<div class="g-row" id="${sid}-r${r}"><div class="g-param">${row[0]}</div>${cells}</div>`;
    }).join('');
    return `<div class="grade grade-plain" style="--n:${n}">
      <div class="g-row g-header"><div class="g-param">${sec.cols[0]}</div>${head}</div>
      ${rows}
    </div>`;
  }

  function renderMethods(sec, sid) {
    return `<ul class="methods">${sec.items.map((m, j) => `
      <li class="method" id="${sid}-m${j}">
        <div class="method-name">${m.name}</div>
        ${m.tags && m.tags.length ? `<div class="tags">${m.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
        <p class="method-text">${m.text}</p>
      </li>`).join('')}</ul>`;
  }

  function renderFormula(sec, sid) {
    return `<ul class="methods">${sec.items.map((f, j) => `
      <li class="method" id="${sid}-m${j}">
        <div class="method-name">${f.name}</div>
        <pre class="formula">${esc(f.formula)}</pre>
        ${f.text ? `<p class="method-text">${f.text}</p>` : ''}
      </li>`).join('')}</ul>`;
  }

  function renderList(sec, sid) {
    return `<ul class="bullets${sec.tone === 'caveat' ? ' caveat' : ''}">${sec.items
      .map((t, j) => `<li id="${sid}-m${j}">${t}</li>`).join('')}</ul>`;
  }

  function renderCompare(sec, sid) {
    return `<dl class="compare">${sec.rows.map(([k, v], j) => `
      <div class="compare-row" id="${sid}-m${j}"><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }

  const RENDER = {
    grade: renderGrade,
    table: renderTable,
    methods: renderMethods,
    formula: renderFormula,
    list: renderList,
    compare: renderCompare,
  };

  // ---- views ----
  function renderSidebar(activeId) {
    sidebar.innerHTML = `
      <a class="side-home${activeId ? '' : ' active'}" href="#/">首頁・搜尋</a>
      ${groups.map((g) => `
        <div class="side-group">${g.name}</div>
        ${g.pages.map((id) => {
          const p = pages[id];
          return `<a class="side-link${id === activeId ? ' active' : ''}" href="${pageLink(id)}">
            <span class="code code-${g.id}">${p.code}</span><span>${p.name}</span></a>`;
        }).join('')}`).join('')}`;
  }

  function renderHome() {
    document.title = '心臟超音波瓣膜查閱';
    backBtn.hidden = true;
    renderSidebar(null);
    view.innerHTML = `
      <div class="search-wrap">
        <input type="search" id="search" class="search" placeholder="搜尋參數，例如 PHT、EROA、DVI" autocomplete="off" enterkeyhint="search" value="${esc(query)}">
      </div>
      <div id="search-results" class="search-results" hidden></div>
      <div id="home-groups">
        ${groups.map((g) => `
          <section class="home-group">
            <h2>${g.name}<span>${g.en}</span></h2>
            <div class="cards">
              ${g.pages.map((id) => {
                const p = pages[id];
                return `<a class="page-card" href="${pageLink(id)}">
                  <span class="code code-${g.id}">${p.code}</span>
                  <span class="page-card-body">
                    <span class="page-card-name">${p.name}</span>
                    <span class="page-card-en">${p.en}</span>
                  </span>
                  <span class="chev">›</span>
                </a>`;
              }).join('')}
            </div>
          </section>`).join('')}
      </div>`;

    const input = document.getElementById('search');
    input.addEventListener('input', () => {
      query = input.value;
      renderResults();
    });
    renderResults();
  }

  function renderPage(id, anchor) {
    const p = pages[id];
    const group = groups.find((g) => g.pages.includes(id));
    document.title = `${p.code} ${p.name}・瓣膜查閱`;
    backBtn.hidden = false;
    renderSidebar(id);

    const idx = ORDER.indexOf(id);
    const prev = idx > 0 ? pages[ORDER[idx - 1]] : null;
    const next = idx < ORDER.length - 1 ? pages[ORDER[idx + 1]] : null;

    view.innerHTML = `
      <article class="page">
        <header class="page-head">
          <span class="code code-lg code-${group.id}">${p.code}</span>
          <div>
            <h1>${p.name}</h1>
            <p class="page-en">${p.en}</p>
          </div>
        </header>
        <p class="page-summary">${p.summary}</p>
        <p class="page-source">主要依據：${p.source}</p>

        <nav class="jump" aria-label="本頁段落">
          ${p.sections.map((s, i) => `<a href="${pageLink(id, `s${i}`)}" class="jump-chip">${s.title}</a>`).join('')}
        </nav>

        ${p.sections.map((s, i) => `
          <section class="sec sec-${s.kind}" id="s${i}">
            <h2>${s.title}</h2>
            ${RENDER[s.kind](s, `s${i}`)}
            ${s.note ? `<p class="note">${s.note}</p>` : ''}
          </section>`).join('')}

        <nav class="pager">
          ${prev ? `<a href="${pageLink(ORDER[idx - 1])}" class="pager-link">‹ ${prev.code} ${prev.name}</a>` : '<span></span>'}
          ${next ? `<a href="${pageLink(ORDER[idx + 1])}" class="pager-link pager-next">${next.code} ${next.name} ›</a>` : '<span></span>'}
        </nav>
      </article>`;

    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView({ block: 'start' });
        target.classList.add('flash');
        setTimeout(() => target.classList.remove('flash'), 1600);
        return;
      }
    }
    window.scrollTo(0, 0);
  }

  // ---- search ----
  // One entry per searchable item: page title, table row, method, formula,
  // bullet and guideline row. Anchors match the ids the page renderer emits.
  const INDEX = [];
  ORDER.forEach((id) => {
    const p = pages[id];
    INDEX.push({ id, anchor: null, where: '', title: `${p.code} ${p.name}`, text: `${p.en} ${p.code} ${p.name}` });
    p.sections.forEach((s, i) => {
      const sid = `s${i}`;
      if (s.kind === 'grade' || s.kind === 'table') {
        s.rows.filter(Array.isArray).forEach((row, r) => {
          INDEX.push({
            id, anchor: `${sid}-r${r}`, where: s.title,
            title: plain(row[0]),
            text: plain(row.join(' ')),
          });
        });
      } else if (s.kind === 'methods' || s.kind === 'formula') {
        s.items.forEach((m, j) => {
          INDEX.push({
            id, anchor: `${sid}-m${j}`, where: s.title,
            title: plain(m.name),
            text: plain(`${m.name} ${(m.tags || []).join(' ')} ${m.formula || ''} ${m.text}`),
          });
        });
      } else if (s.kind === 'list') {
        s.items.forEach((t, j) => {
          const txt = plain(t);
          INDEX.push({ id, anchor: `${sid}-m${j}`, where: s.title, title: txt, text: txt });
        });
      } else if (s.kind === 'compare') {
        s.rows.forEach(([k, v], j) => {
          INDEX.push({ id, anchor: `${sid}-m${j}`, where: s.title, title: plain(k), text: plain(`${k} ${v}`) });
        });
      }
    });
  });

  function snippet(text, q) {
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return '';
    const start = Math.max(0, i - 24);
    const end = Math.min(text.length, i + q.length + 40);
    return `${start > 0 ? '…' : ''}${esc(text.slice(start, i))}<mark>${esc(text.slice(i, i + q.length))}</mark>${esc(text.slice(i + q.length, end))}${end < text.length ? '…' : ''}`;
  }

  function renderResults() {
    const box = document.getElementById('search-results');
    const home = document.getElementById('home-groups');
    const q = query.trim().toLowerCase();
    if (!q) {
      box.hidden = true;
      home.hidden = false;
      return;
    }
    const terms = q.split(/\s+/);
    const hits = INDEX.filter((e) => {
      const hay = e.text.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
    // Title matches first, then in page order.
    hits.sort((a, b) => {
      const at = a.title.toLowerCase().includes(terms[0]) ? 0 : 1;
      const bt = b.title.toLowerCase().includes(terms[0]) ? 0 : 1;
      return at - bt;
    });

    home.hidden = true;
    box.hidden = false;
    if (!hits.length) {
      box.innerHTML = `<p class="no-results">找不到「${esc(query.trim())}」</p>`;
      return;
    }
    const shown = hits.slice(0, 60);
    box.innerHTML = `<p class="result-count">${hits.length} 筆結果${hits.length > shown.length ? `（顯示前 ${shown.length} 筆）` : ''}</p>
      <ul class="results">${shown.map((e) => {
        const p = pages[e.id];
        const group = groups.find((g) => g.pages.includes(e.id));
        const title = e.title.length > 60 ? `${e.title.slice(0, 60)}…` : e.title;
        return `<li><a class="result" href="${pageLink(e.id, e.anchor)}">
          <span class="code code-${group.id}">${p.code}</span>
          <span class="result-body">
            <span class="result-title">${esc(title)}</span>
            <span class="result-where">${esc(p.name)}${e.where ? `・${esc(e.where)}` : ''}</span>
            ${e.text !== e.title ? `<span class="result-snippet">${snippet(e.text, terms[0])}</span>` : ''}
          </span>
        </a></li>`;
      }).join('')}</ul>`;
  }

  // ---- routing ----
  function route() {
    const [, id, anchor] = location.hash.replace(/^#/, '').split('/');
    if (id && pages[id]) {
      renderPage(id, anchor);
    } else {
      renderHome();
      window.scrollTo(0, 0);
    }
  }

  backBtn.addEventListener('click', () => {
    location.hash = '#/';
  });

  window.addEventListener('hashchange', route);
  route();

  // ---- offline ----
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
})();

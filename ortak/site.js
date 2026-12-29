import { SITE, HAKKIMDA, SERILER, YAZILAR, BOYUTLAR, CERCEVELER, SSS, U } from './veri.js';
export { SITE, SERILER, YAZILAR, U };

export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const tl = n => n.toLocaleString('tr-TR') + ' ₺';
const SATILIK = SERILER.flatMap(s => s.foto.filter(f => f.baski).map(f => ({ ...f, seri: s })));
export const img = (id, alt, w = 1200) => `<img src="${U(id, w)}" alt="${alt}" loading="lazy" draggable="false">`;
export const split = t => t.split(' ').map((k, i) => `<span class="kelime"><span style="--i:${i}">${k}</span></span>`).join(' ');

/* ---------- ortak sayfalar ---------- */
const bas = (ust, baslik, alt = '') => `<header class="sayfa-bas"><p class="ust">${ust}</p><h1>${split(baslik)}</h1>${alt ? `<p class="alt">${alt}</p>` : ''}</header>`;

const sayfalar = {
  seriler: () => bas('Arşiv', 'Seriler', 'Her seri bir yer ve bir hikâye.') + `<div class="seri-izgara">${SERILER.map(s => `
    <a class="seri-kart gor" href="#/seri/${s.slug}" style="--renk:${s.renk}"><div class="ph">${img(s.foto[0].id, s.baslik, 900)}</div>
    <h2>${s.baslik}</h2><p>${s.yer} · ${s.yil} · ${s.foto.length} kare</p></a>`).join('')}</div>`,

  seri: slug => {
    const i = SERILER.findIndex(s => s.slug === slug); if (i < 0) return sayfalar.seriler();
    const s = SERILER[i], n = SERILER[(i + 1) % SERILER.length];
    return `<article class="seri" style="--renk:${s.renk}">${bas(`${s.yer} · ${s.yil}`, s.baslik, s.alt)}
      <div class="metin gor">${s.yazi.map(p => `<p>${p}</p>`).join('')}</div>
      <div class="kareler">${s.foto.map((f, k) => `<figure class="kare gor">
        <button class="ph" data-ac="${s.slug}:${k}" aria-label="${f.ad} büyüt">${img(f.id, f.ad, 1400)}</button>
        <figcaption><span class="no">${String(k + 1).padStart(2, '0')}</span><h3>${f.ad}</h3><p>${f.not}</p><small>${f.exif}</small>
        ${f.baski ? `<button class="btn" data-baski="${f.id}">Baskısını al</button>` : ''}</figcaption></figure>`).join('')}</div>
      <a class="sonraki gor" href="#/seri/${n.slug}">${img(n.foto[0].id, '', 1400)}<span>Sıradaki seri</span><b>${n.baslik}</b></a></article>`;
  },

  yazilar: () => bas('Notlar', 'Yazılar') + `<div class="yazi-liste">${YAZILAR.map(y => `
    <a class="yazi-satir gor" href="#/yazi/${y.slug}"><div class="ph">${img(y.kapak, '', 600)}</div><div><small>${y.tarih} · ${y.sure} okuma</small><h2>${y.baslik}</h2><p>${y.ozet}</p></div></a>`).join('')}</div>`,

  yazi: slug => {
    const y = YAZILAR.find(x => x.slug === slug); if (!y) return sayfalar.yazilar();
    return `<div class="okuma"></div><article class="makale">${bas(`${y.tarih} · ${y.sure} okuma`, y.baslik, y.ozet)}
      <div class="ph kapak gor">${img(y.kapak, '', 1600)}</div><div class="metin">${y.govde.map(p => `<p class="gor">${p}</p>`).join('')}</div>
      <p class="geri"><a class="btn" href="#/yazilar">← Tüm yazılar</a> <button class="btn" data-paylas>Paylaş</button></p></article>`;
  },

  baskilar: () => bas('Koleksiyon', 'Baskılar', 'Bir kare seç, boyutunu ve çerçevesini belirle, duvarda nasıl duracağını gör.') + `
    <div class="filtre">${['Tümü', ...SERILER.map(s => s.baslik)].map((n, i) => `<button class="${i ? '' : 'on'}" data-filtre="${i ? n : ''}">${n}</button>`).join('')}</div>
    <div class="urunler">${SATILIK.map(f => `<button class="urun gor" data-baski="${f.id}" data-seri="${f.seri.baslik}"><span class="cerceve">${img(f.id, f.ad, 700)}</span>
      <b>${f.ad}</b><small>${f.adet ? `Sınırlı · ${f.adet} adet` : 'Açık baskı'} · ${tl(BOYUTLAR[0].fiyat)}’den</small></button>`).join('')}</div>
    <div class="sss">${SSS.map(([s, c]) => `<details><summary>${s}</summary><p>${c}</p></details>`).join('')}</div>
    <p class="ornek">Fiyatlar örnektir. Demo aşamasında ödeme alınmaz; sipariş talebi e-postayla gelir.</p>`,

  hakkinda: () => bas('Hakkımda', HAKKIMDA.baslik) + `<div class="hakkinda"><div class="ph gor">${img(HAKKIMDA.portre, SITE.ad, 900)}</div>
    <div class="metin">${HAKKIMDA.paragraflar.map(p => `<p class="gor">${p}</p>`).join('')}
    <ul class="zaman">${HAKKIMDA.zaman.map(([y, t]) => `<li class="gor"><b>${y}</b><span>${t}</span></li>`).join('')}</ul>
    <a class="btn" href="#/iletisim">Bana yaz</a></div></div>`,

  iletisim: () => bas('İletişim', 'Merhaba de', 'Çekim, sergi, iş birliği ya da baskı için.') + `<div class="iletisim">
    <form id="form" class="gor"><label>Adın<input name="ad" required autocomplete="name"></label><label>E-posta<input name="eposta" type="email" required autocomplete="email"></label>
    <label>Konu<select name="konu"><option>Baskı</option><option>Çekim talebi</option><option>Sergi / iş birliği</option><option>Sadece merhaba</option></select></label>
    <label>Mesajın<textarea name="mesaj" rows="5" required></textarea></label><button class="btn dolu">Gönder</button></form>
    <aside class="gor"><a href="mailto:${SITE.eposta}">${SITE.eposta}</a><a href="https://instagram.com/${SITE.instagram}" target="_blank" rel="noopener">Instagram @${SITE.instagram}</a>
    ${SITE.whatsapp ? `<a href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>` : ''}<p>Genelde iki gün içinde dönüyorum.</p></aside></div>`,
};

const altbilgi = () => `<footer class="altbilgi"><form id="bulten"><label>Yeni seri ve baskılardan haberin olsun<span><input type="email" required placeholder="e-posta adresin"><button class="btn">Katıl</button></span></label></form>
  <p>© 2026 ${SITE.ad}. Tüm fotoğrafların hakkı saklıdır.<br>Demo: görseller Unsplash’tan yer tutucu, metinler örnektir. <a href="index.html">← Demolar</a></p></footer>`;

/* ---------- ışık kutusu ---------- */
let lbSet = [], lbI = 0;
const lbGoster = () => {
  const f = lbSet[lbI], d = $('#lb');
  $('img', d).src = U(f.id, 2000); $('img', d).alt = f.ad;
  $('.lb-yazi', d).innerHTML = `<b>${f.ad}</b><span>${f.not}</span><small>${f.exif} · ${lbI + 1}/${lbSet.length}</small>${f.baski ? `<button class="btn" data-baski="${f.id}">Baskısını al</button>` : ''}`;
};
const lbGit = d => { lbI = (lbI + d + lbSet.length) % lbSet.length; lbGoster(); };

/* ---------- baskı stüdyosu ---------- */
let secim = { foto: null, boy: 1, cer: 1, pas: true };
const studyoCiz = () => {
  const { foto: f, boy, cer, pas } = secim, b = BOYUTLAR[boy], c = CERCEVELER[cer], d = $('#studyo');
  const t = $('.tablo', d);
  t.style.width = (b.en / 220 * 100) + '%';                      // duvar 220 cm kabul edilir
  t.style.background = c.renk ? '#fbfaf7' : 'transparent';
  t.style.border = c.renk ? `clamp(3px,.8vw,9px) solid ${c.renk}` : '0';
  t.style.padding = c.renk && pas ? '4%' : '0';
  $$('[data-boy]', d).forEach(x => x.classList.toggle('on', +x.dataset.boy === boy));
  $$('[data-cer]', d).forEach(x => x.classList.toggle('on', +x.dataset.cer === cer));
  $('.pas', d).hidden = !c.renk;
  $('.fiyat', d).textContent = tl(b.fiyat + c.ek);
  const metin = `Merhaba, "${f.ad}" baskısını istiyorum.\nBoyut: ${b.ad}\nÇerçeve: ${c.ad}${c.renk && pas ? ' + paspartu' : ''}\nFiyat: ${tl(b.fiyat + c.ek)}`;
  $('.eposta', d).href = `mailto:${SITE.eposta}?subject=${encodeURIComponent('Baskı talebi: ' + f.ad)}&body=${encodeURIComponent(metin)}`;
  const w = $('.wa', d); w.hidden = !SITE.whatsapp; w.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(metin)}`;
};
const studyoAc = id => {
  secim.foto = SATILIK.find(f => f.id === id);
  const d = $('#studyo');
  $('.tablo img', d).src = U(id, 1000);
  $('h2', d).textContent = secim.foto.ad;
  $('.adet', d).textContent = secim.foto.adet ? `Sınırlı baskı: ${secim.foto.adet} adet, imzalı ve numaralı` : 'Açık baskı, imzalı';
  studyoCiz(); d.showModal();
};

const bildir = m => { const t = $('#bildirim'); t.textContent = m; t.classList.add('on'); clearTimeout(t.z); t.z = setTimeout(() => t.classList.remove('on'), 2600); };

/* ---------- başlat ---------- */
export function baslat({ anaSayfa, sonra = () => {} }) {
  document.body.insertAdjacentHTML('beforeend', `
    <nav class="ust-menu"><a class="logo" href="#/">${SITE.ad}</a><button class="menu-ac" aria-label="Menü">Menü</button><div>
      <a href="#/seriler">Seriler</a><a href="#/yazilar">Yazılar</a><a href="#/baskilar">Baskılar</a><a href="#/hakkinda">Hakkımda</a><a href="#/iletisim">İletişim</a></div></nav>
    <main id="sahne"></main>
    <dialog id="lb"><button class="kapat" data-kapat>Kapat ✕</button><img alt=""><button class="ok sol" aria-label="Önceki">←</button><button class="ok sag" aria-label="Sonraki">→</button><div class="lb-yazi"></div></dialog>
    <dialog id="studyo"><button class="kapat" data-kapat>Kapat ✕</button><div class="duvar"><div class="tablo"><img alt=""></div><div class="koltuk"></div></div>
      <div class="secenek"><h2></h2><p class="adet"></p><h4>Boyut</h4><div>${BOYUTLAR.map((b, i) => `<button data-boy="${i}">${b.ad}</button>`).join('')}</div>
      <h4>Çerçeve</h4><div>${CERCEVELER.map((c, i) => `<button data-cer="${i}">${c.ad}</button>`).join('')}</div>
      <label class="pas"><input type="checkbox" checked> Paspartu</label><p class="fiyat"></p><a class="btn dolu eposta">E-postayla sipariş talebi</a><a class="btn wa" target="_blank" rel="noopener">WhatsApp’tan sor</a></div></dialog>
    <div id="bildirim" role="status"></div>`);

  const sahne = $('#sahne');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('gorundu'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });

  const ciz = () => {
    const [, ad = '', p] = location.hash.startsWith('#/') ? location.hash.split('/') : [];
    $$('dialog[open]').forEach(d => d.close());
    const bak = () => {
      scrollTo({ top: 0, behavior: 'instant' }); sahne.scrollTop = 0;
      document.body.dataset.sayfa = ad || 'ana';
      sahne.innerHTML = '';
      if (ad && sayfalar[ad]) sahne.innerHTML = sayfalar[ad](p) + altbilgi();
      else { anaSayfa(sahne); sahne.insertAdjacentHTML('beforeend', altbilgi()); }
      $$('.ust-menu a').forEach(a => a.classList.toggle('on', ad && a.getAttribute('href').startsWith('#/' + ad.slice(0, 4))));
      $('.ust-menu').classList.remove('acik');
      $$('.gor,.sayfa-bas', sahne).forEach(e => io.observe(e));
      sonra(sahne);
    };
    document.startViewTransition ? document.startViewTransition(bak) : bak();
  };

  document.addEventListener('click', async e => {
    const t = e.target;
    const ac = t.closest('[data-ac]'), bs = t.closest('[data-baski]'), fl = t.closest('[data-filtre]');
    if (ac) { const [slug, k] = ac.dataset.ac.split(':'); lbSet = SERILER.find(s => s.slug === slug).foto; lbI = +k; lbGoster(); $('#lb').showModal(); }
    else if (bs) { $('#lb').close(); studyoAc(bs.dataset.baski); }
    else if (fl) { $$('[data-filtre]').forEach(x => x.classList.toggle('on', x === fl)); $$('.urun').forEach(u => u.hidden = !!fl.dataset.filtre && u.dataset.seri !== fl.dataset.filtre); }
    else if (t.closest('[data-kapat]')) t.closest('dialog').close();
    else if (t.closest('[data-boy]')) { secim.boy = +t.closest('[data-boy]').dataset.boy; studyoCiz(); }
    else if (t.closest('[data-cer]')) { secim.cer = +t.closest('[data-cer]').dataset.cer; studyoCiz(); }
    else if (t.closest('.ok')) lbGit(t.closest('.sol') ? -1 : 1);
    else if (t.closest('.menu-ac')) $('.ust-menu').classList.toggle('acik');
    else if (t.closest('[data-paylas]')) {
      try { navigator.share ? await navigator.share({ url: location.href, title: document.title }) : (await navigator.clipboard.writeText(location.href), bildir('Bağlantı kopyalandı')); } catch { /* vazgeçildi */ }
    }
  });
  $('.pas input').addEventListener('change', e => { secim.pas = e.target.checked; studyoCiz(); });
  document.addEventListener('keydown', e => { if (!$('#lb').open) return; if (e.key === 'ArrowLeft') lbGit(-1); if (e.key === 'ArrowRight') lbGit(1); });
  let dx = 0;
  $('#lb').addEventListener('touchstart', e => dx = e.touches[0].clientX, { passive: true });
  $('#lb').addEventListener('touchend', e => { const f = e.changedTouches[0].clientX - dx; if (Math.abs(f) > 50) lbGit(f > 0 ? -1 : 1); });
  document.addEventListener('contextmenu', e => { if (e.target.tagName === 'IMG') { e.preventDefault(); bildir('© ' + SITE.ad); } });
  document.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'bulten') { bildir('Demo: bülten henüz bağlı değil'); return; }
    const v = Object.fromEntries(new FormData(e.target));
    location.href = `mailto:${SITE.eposta}?subject=${encodeURIComponent(v.konu + ' — ' + v.ad)}&body=${encodeURIComponent(v.mesaj + '\n\n' + v.ad + ' · ' + v.eposta)}`;
    bildir('E-posta uygulaman açılıyor');
  });
  addEventListener('scroll', () => {
    const c = $('.okuma'); if (!c) return; const k = sahne.scrollHeight > sahne.clientHeight && getComputedStyle(sahne).overflowY === 'auto' ? sahne : document.documentElement; c.style.transform = `scaleX(${k.scrollTop / Math.max(1, k.scrollHeight - k.clientHeight)})`;
  }, { passive: true, capture: true });
  addEventListener('hashchange', ciz);
  ciz();
}

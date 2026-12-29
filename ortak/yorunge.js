import { baslat, SERILER } from './site.js';
// Yörünge ana sayfa olarak kalır; diğer sayfalar dünyanın üstünde açılır.
const kur = () => {
  baslat({
    anaSayfa: () => {},
    sonra() {
      const [, ad, slug] = location.hash.startsWith('#/') ? location.hash.split('/') : [];
      if (!ad) return;
      window.yorunge.stopPlay(); window.yorunge.closePanel();
      const s = ad === 'seri' && SERILER.find(x => x.slug === slug);
      if (s) window.yorunge.setSerie(s.baslik);
    },
  });
  document.querySelector('.ust-menu div').insertAdjacentHTML('beforeend', '<a href="index.html">← Demolar</a>');
};
window.yorunge ? kur() : addEventListener('yorunge-hazir', kur, { once: true });

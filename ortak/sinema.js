import './yorunge.js';
import { DURAKLAR, U } from './veri.js';
// Seçilen durağın fotoğrafı dünyanın arkasını kaplar, şehir adı dev harflerle geçer.
document.querySelector('#gl').insertAdjacentHTML('afterend', '<div class="perde"></div>');
document.body.insertAdjacentHTML('afterbegin', '<div class="dev" aria-hidden="true"></div><div class="bant ust"></div><div class="bant alt"></div>');
const perde = document.querySelector('.perde'), dev = document.querySelector('.dev');
addEventListener('durak', ({ detail: i }) => {
  document.body.classList.toggle('sahnede', i >= 0);
  [...perde.children].forEach(e => { e.classList.remove('on'); setTimeout(() => e.remove(), 1600); });
  dev.innerHTML = '';
  if (i < 0) return;
  const d = DURAKLAR[i], e = document.createElement('img');
  e.alt = ''; e.onload = () => e.classList.add('on'); e.src = U(d.img[0], 1800); perde.append(e);
  dev.innerHTML = [...d.city].map((h, k) => `<span style="--i:${k}">${h}</span>`).join('');
});

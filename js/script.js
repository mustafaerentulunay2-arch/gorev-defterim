'use strict';

// Görevleri tarayıcıda sakla ve her sayfa açılışında geri yükle.
const GOREV_DEPOLAMA_ANAHTARI = 'gorevDefterim_gorevler_v1';
let gorevler = [];

function gorevleriKaydet() {
  try {
    localStorage.setItem(GOREV_DEPOLAMA_ANAHTARI, JSON.stringify(gorevler));
  } catch (hata) {
    console.warn('Görevler tarayıcıya kaydedilemedi:', hata);
  }
}

function gorevleriYukle() {
  try {
    const kayitli = JSON.parse(localStorage.getItem(GOREV_DEPOLAMA_ANAHTARI) || '[]');
    gorevler = Array.isArray(kayitli) ? kayitli : [];
  } catch (hata) {
    gorevler = [];
  }
}

function gorevleriGoster() {
  const liste = document.getElementById('gorevListesi');
  if (!liste) return;

  const bosListe = document.getElementById('bosListe');
  liste.replaceChildren();

  gorevler.forEach((gorev, index) => {
    const li = document.createElement('li');
    li.className = `gorev-satiri${gorev.tamamlandi ? ' tamamlandi' : ''}`;

    const ad = document.createElement('span');
    ad.className = 'gorev-adi';
    ad.textContent = gorev.ad;

    const tamamla = document.createElement('button');
    tamamla.type = 'button';
    tamamla.className = 'kucuk-buton';
    tamamla.textContent = gorev.tamamlandi ? 'Geri Al' : 'Tamamla';
    tamamla.setAttribute('aria-label', `${gorev.ad} görevini ${gorev.tamamlandi ? 'geri al' : 'tamamla'}`);
    tamamla.addEventListener('click', () => {
      gorevler[index].tamamlandi = !gorevler[index].tamamlandi;
      gorevleriKaydet();
      gorevleriGoster();
    });

    const sil = document.createElement('button');
    sil.type = 'button';
    sil.className = 'kucuk-buton sil';
    sil.textContent = 'Sil';
    sil.setAttribute('aria-label', `${gorev.ad} görevini sil`);
    sil.addEventListener('click', () => {
      gorevler.splice(index, 1);
      gorevleriKaydet();
      gorevleriGoster();
    });

    li.append(ad, tamamla, sil);
    liste.appendChild(li);
  });

  if (bosListe) bosListe.hidden = gorevler.length > 0;
}

function gorevEkle(metin) {
  const ad = metin.trim();
  const uyari = document.getElementById('gorevUyari');
  if (!ad) {
    if (uyari) {
      uyari.textContent = 'Lütfen eklemek için bir görev yazın.';
      uyari.className = 'mesaj hata';
    }
    return false;
  }

  gorevler.push({ ad, tamamlandi: false });
  gorevleriKaydet();
  gorevleriGoster();
  if (uyari) {
    uyari.textContent = 'Görev başarıyla eklendi.';
    uyari.className = 'mesaj basari';
  }
  return true;
}

// Görevlerim sayfasındaki form gönderimini yakala.
const gorevFormu = document.getElementById('gorevForm');
if (gorevFormu) {
  gorevFormu.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = document.getElementById('gorevInput');
    if (gorevEkle(input.value)) {
      input.value = '';
      input.focus();
    }
  });
  gorevleriYukle();
  gorevleriGoster();
}

// Hakkında sayfasındaki iletişim formunun istemci tarafı doğrulaması.
const iletisimFormu = document.getElementById('iletisimForm');
if (iletisimFormu) {
  iletisimFormu.addEventListener('submit', (event) => {
    event.preventDefault();
    const ad = document.getElementById('ad').value.trim();
    const email = document.getElementById('email').value.trim();
    const mesaj = document.getElementById('mesaj').value.trim();
    const sonuc = document.getElementById('formMesaj');

    sonuc.className = 'mesaj hata';
    if (!ad || !email || !mesaj) {
      sonuc.textContent = 'Lütfen tüm alanları doldurun.';
      return;
    }
    const emailDeseni = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
    if (!emailDeseni.test(email)) {
      sonuc.textContent = 'Lütfen geçerli bir e-posta adresi girin.';
      return;
    }
    sonuc.className = 'mesaj basari';
    sonuc.textContent = 'Form kontrolü başarılı. (Bu demo form e-posta göndermez.)';
    iletisimFormu.reset();
  });
}

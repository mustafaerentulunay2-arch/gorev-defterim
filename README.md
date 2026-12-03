# Görev Defterim

**Öğrenci:** Mustafa Eren Tulunay  
**Öğrenci numarası:** 241130075  
**Üniversite / Program:** İstanbul Arel Üniversitesi / Bilgisayar Programcılığı  
**Ders:** Web Programlama (MBLP213)  
**Öğretim görevlisi:** Öğr. Gör. Betül IŞIK  

## Yayın bağlantıları
- **Canlı site:** https://mustafaerentulunay2-arch.github.io/gorev-defterim/
- **GitHub deposu:** https://github.com/mustafaerentulunay2-arch/gorev-defterim

## Projenin amacı
Görev Defterim, günlük görevleri tek bir yerde listelemek ve tamamlanma durumlarını takip etmek isteyen kullanıcılar için hazırlanmış üç sayfalı, mobil uyumlu bir web uygulamasıdır.

## Sayfalar
- **Ana Sayfa (`index.html`):** Uygulama tanıtımı ve Görevlerim sayfasına yönlendirme.
- **Görevlerim (`gorevler.html`):** Görev ekleme, tamamlama, geri alma ve silme.
- **Hakkında (`hakkinda.html`):** Proje açıklaması ve JavaScript ile doğrulanan iletişim formu.

## Özellikler
- Üç HTML sayfasında ortak menü ve alt bilgi.
- Semantik HTML5 etiketleri: `header`, `nav`, `main`, `section`, `footer`.
- Harici CSS, Flexbox/Grid ve mobil medya sorguları.
- JavaScript fonksiyonları, dizi, nesne, `submit` ve `click` olayları.
- Boş görev ve iletişim formu alanları için kullanıcı mesajları; e-posta biçimi kontrolü.
- Görevleri aynı tarayıcıda `localStorage` ile saklama.

## Kullanılan teknolojiler
HTML5, CSS3, JavaScript, `localStorage`, Visual Studio Code, Git, GitHub ve GitHub Pages.

## Klasör yapısı
```text
gorev-defterim/
├── index.html
├── gorevler.html
├── hakkinda.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── proje-ekran-goruntuleri.jpg
```

## Ekran görüntüleri
Aşağıdaki kolajda üç sayfanın masaüstü görüntüleri ve mobil görünüm önizlemeleri yer alır. Masaüstü görüntüleri 3 Aralık 2026 tarihinde GitHub Pages üzerinde açılmış siteden alınmıştır. Mobil görüntüler 390 px genişliğinde ekran düzeni önizlemeleridir; fiziksel telefon fotoğrafı değildir.

![Görev Defterim ekran görüntüleri](images/proje-ekran-goruntuleri.jpg)

## Kontrol ve kapsam notları
- GitHub Pages derlemesi ve yayın işlemi başarıyla tamamlanmıştır.
- HTML sayfalarındaki CSS ve JavaScript dosya yolları proje klasör yapısıyla eşleşir.
- JavaScript dosyasının sözdizimi `node --check js/script.js` ile kontrol edilmiştir.
- Kontrollü Node.js DOM/localStorage testinde boş görev, görev ekleme, yenileme sonrası görevin geri yüklenmesi, tamamlama, geri alma, silme ve iletişim formunun boş/hatalı/geçerli e-posta senaryoları kontrol edilmiştir. Bu test gerçek tarayıcı otomasyonu değildir.
- CSS içinde Flexbox/Grid ve iki responsive media query bulunur.
- Kullanıcı tarafından paylaşılan canlı site ekran görüntülerinde üç sayfanın tasarımı, görev ekleme ve görev durumunu değiştirme arayüzleri görülmektedir.
- İletişim formu bir doğrulama demosudur; sunucuya veya e-posta servisine bağlı değildir ve gerçek mesaj göndermez.
- Görevler SQL veritabanında değil, yalnızca aynı tarayıcıdaki `localStorage` alanında saklanır.

## Kısa sunum planı (yaklaşık 5 dakika)
1. Projenin amacını ve hedef kullanıcısını tanıtın.
2. Ana Sayfa, Görevlerim ve Hakkında sayfalarını menüden gösterin.
3. Görev ekleme, tamamlama, geri alma ve silme işlevlerini gösterin.
4. `js/script.js` içindeki görev dizisini/nesnesini, görevleri kaydetme fonksiyonunu ve form doğrulamasını açıklayın.
5. `localStorage` kullanımını ve iletişim formunun demo kapsamını anlatın.

## Kaynak ve yapay zekâ desteği
Proje kodlarının taslağını hazırlama, düzenleme ve hata ayıklama sürecinde ChatGPT (OpenAI) desteğinden yararlanılmıştır. Proje raporu için İstanbul Arel Üniversitesi tarafından sağlanan Web Programlama Proje Raporu şablonu kullanılmıştır. Harici API kullanılmamıştır.

# Görev Defterim

**Öğrenci:** Mustafa Eren Tulunay  
**Öğrenci numarası:** 241130075  
**Ders:** Web Programlama (MBLP213)  


Görev Defterim, günlük görevleri eklemek, tamamlamak, silmek ve takip etmek için hazırlanmış üç sayfalı bir web sitesidir.

## Sayfalar
- **Ana Sayfa (`index.html`):** Uygulamanın tanıtımı ve Görevlerim sayfasına yönlendirme.
- **Görevlerim (`gorevler.html`):** Görev ekleme, tamamlama, geri alma ve silme.
- **Hakkında (`hakkinda.html`):** Projenin amacı ve JavaScript ile doğrulanan iletişim formu.

## Özellikler
- En az üç HTML sayfası ve tüm sayfalarda ortak menü / alt bilgi
- Semantik HTML5 etiketleri: `header`, `nav`, `main`, `section`, `footer`
- Harici CSS dosyası, CSS Grid/Flexbox ve responsive media query
- JavaScript fonksiyonları, dizi ve nesne kullanımı
- `submit` ve `click` olaylarıyla sayfa içeriğinin güncellenmesi
- Boş görev kontrolü ve iletişim formunda boş alan / e-posta biçimi doğrulaması
- Görevleri `localStorage` ile aynı tarayıcıda saklama (isteğe bağlı geliştirme)

## Kullanılan teknolojiler
HTML5, CSS3, JavaScript, localStorage, Visual Studio Code, Git ve GitHub.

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
├── images/
│   ├── ana-sayfa-masaustu.png
│   ├── ana-sayfa-mobil.png
│   ├── gorevler-masaustu.png
│   ├── gorevler-mobil.png
│   ├── hakkinda-masaustu.png
│   └── hakkinda-mobil.png
└── README.md
```

## Ekran görüntüleri
Masaüstü görselleri, bu konuşmada paylaşılan çalışan taslak sürümünün tarayıcı görüntüleridir. Mobil görseller, final HTML/CSS kaynaklarından üretilmiş telefon genişliği önizlemeleridir; gerçek cihaz tarayıcısı ekran görüntüsü değildir. UZEM tesliminden önce tüm görselleri final klasörünü Live Server ile açarak yeniden alın ve bu dosyaların yerine koyun.

### Ana Sayfa
![Ana Sayfa - masaüstü](images/ana-sayfa-masaustu.png)
![Ana Sayfa - mobil önizleme](images/ana-sayfa-mobil.png)

### Görevlerim
![Görevlerim - masaüstü](images/gorevler-masaustu.png)
![Görevlerim - mobil önizleme](images/gorevler-mobil.png)

### Hakkında
![Hakkında - masaüstü](images/hakkinda-masaustu.png)
![Hakkında - mobil önizleme](images/hakkinda-mobil.png)

## Bilgisayarda çalıştırma
1. Proje klasörünü Visual Studio Code ile açın.
2. `index.html` dosyasını Live Server ile çalıştırın.
3. Üst menüden diğer sayfalara geçin.
4. Görev ekleme, tamamlama, geri alma ve silme işlemlerini deneyin.
5. Sayfayı yenileyin; görevler aynı tarayıcıda saklanmış olmalıdır.
6. Hakkında sayfasında boş alan ve hatalı e-posta denemeleri yapın.

## GitHub ve GitHub Pages yayını
1. GitHub hesabınızda **New repository** seçeneğiyle `gorev-defterim` adlı bir depo oluşturun. Depoyu **Public** yapın ve GitHub'ın otomatik README eklemesini seçmeyin.
2. Bu proje klasörünü VS Code'da açıp Terminal'i açın ve şu komutları sırayla çalıştırın. URL bölümüne kendi deponuzun adresini yazın:

```powershell
git init
git add .
git commit -m "Proje teslimi"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADI/gorev-defterim.git
git push -u origin main
```

3. İsterseniz proje klasöründeki `github-yukle.ps1` dosyasını PowerShell'de çalıştırıp depo URL'sini sorulduğunda girebilirsiniz.
4. Depoda **Settings → Pages** bölümüne girin.
5. **Deploy from a branch**, Branch `main`, Folder `/ (root)` seçeneklerini seçip kaydedin.
6. Yayınlandıktan sonra GitHub Pages bağlantısını aşağıya ve rapor kapağına yazın.

GitHub deposu: `GitHub deposu oluşturulduktan sonra eklenecek`  
Canlı site: `GitHub Pages yayını yapıldıktan sonra eklenecek`

## Kısa sunum planı (yaklaşık 5 dakika)
1. Projenin amacını ve hedef kullanıcısını tanıtın.
2. Ana Sayfa, Görevlerim ve Hakkında sayfalarını menüden gösterin.
3. Görev ekleyin, tamamlayın, geri alın ve silin; sayfayı yenileyerek localStorage kaydını gösterin.
4. `js/script.js` içindeki görev dizisi/nesnesi, `gorevleriKaydet()` fonksiyonu ve form `submit` doğrulamasını açıklayın.
5. İletişim formunda boş alan ve hatalı e-posta denemesi yapın; gelecekte eklenebilecek özellikleri belirtin.

## Form hakkında
İletişim formu boş alan ve e-posta biçimi doğrulaması yapan bir demo formudur. Sunucu veya e-posta servisi bağlı olmadığı için mesaj göndermez.

## Veri saklama hakkında
Görevler SQL veritabanında değil, tarayıcının `localStorage` alanında saklanır. Bu alan aynı tarayıcı ve cihazda kalıcıdır; başka cihaza otomatik aktarılmaz.

## Kaynak ve yapay zekâ desteği
Proje kodlarının taslaklarının hazırlanması, düzenlenmesi ve hata ayıklama sürecinde ChatGPT (OpenAI) desteğinden yararlanılmıştır. Öğrenci, teslim öncesinde kodu incelemeli, çalışma mantığını öğrenmeli ve öğretim elemanının sorularını kendi cümleleriyle yanıtlayabilmelidir.

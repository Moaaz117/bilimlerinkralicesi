/* 9. sınıf Coğrafya – 3. ünite: Doğal Sistemler ve Süreçler / 3.1 İklim Sistemini Anlamak (ders kitabı s. 74–137) */
(function () {
  const CA = window.CA;
  const U = CA.siniflar[9].uniteler;

  /* ---------- 3. ünite ---------- */
  U[2] =   {
    ad: "Doğal Sistemler ve Süreçler",
    konular: [
      /* ===== 3.1.1 Hava Olayları ===== */
      {
        id: "hava-olaylari", ad: "Hava Olayları", ikon: "🌤️", sayfa: "s. 77–88",
        giris: "Çiseleyen yağmurdan şiddetli rüzgâra kadar her hava olayı günlük hayatı etkiler. Peki bunlar nasıl ölçülür, ne zaman “aşırı” sayılır?",
        bilgi: [
          { tip: "tablo", b: "Hava durumu ve iklim", bas: ["", "Hava durumu", "İklim"], sat: [
            ["Tanım", "Herhangi bir yer ve zamandaki atmosfer koşullarının kısa süreli durumu", "Bir bölgedeki hava olaylarının uzun süreli ortalamalarının ve uç değerlerinin genel durumu"],
            ["İnceleyen bilim", "Meteoroloji", "Klimatoloji (fiziki coğrafyanın alt dalı)"],
            ["Uzmanı", "Meteorolog (hava bilimci): ölçer, izler, modeller, hava tahmini yapar", "Klimatolog (iklim bilimci): iklimlerin özelliklerini, dağılışını ve etkilerini açıklar"],
            ["Örnek", "“Salı günü öğle saatlerinde yoğun kar yağışı başladı.”", "“Bu bölgede kışlar genellikle ılık geçer.”"],
          ] },
          { b: "Atmosfer", l: [
            "Tüm hava olayları atmosferde gerçekleşir. Bileşimi: <b>%78 azot</b>, <b>%21 oksijen</b>, %1 diğer gazlar (argon, su buharı, karbondioksit, metan, ozon…).",
            "Güneş'ten gelen zararlı ışınları absorbe eder; meteorların büyük kütle hâlinde yere düşmesini engeller.",
            "Dünya'nın aşırı ısınmasını ve soğumasını önler; ışınları dağıtarak gölgede kalan yerlerin de aydınlanmasını sağlar.",
          ] },
          { tip: "tablo", b: "Hava olayları nasıl ölçülür?", genis: true, bas: ["Hava olayı", "Ölçüm aracı", "Birim / not"], sat: [
            ["Sıcaklık", "Termometre", "°C. Termometre; doğrudan Güneş almayan, hava girişine açık, yerden 1,5–2 m yüksekteki ahşap kutuya konur."],
            ["Hava basıncı", "Barometre", "Milibar (mb) veya hektopaskal (hPa). Standart basınç: 45° enleminde, deniz seviyesinde, 15 °C'de <b>1013 mb</b>."],
            ["Rüzgâr hızı", "Anemometre (yelölçer)", "m/sn veya km/sa. Rüzgâr; hızı, yönü ve esme sıklığıyla tanımlanır."],
            ["Nem", "Higrometre (nemölçer)", "Atmosfere karışan su buharı. Yüksek nem “hissedilen sıcaklığı” artırır."],
            ["Yağış", "Plüviyometre (yağışölçer)", "Milimetre (mm)"],
          ] },
          { b: "Doyma noktası, yoğuşma ve sis", l: [
            "Bir hava kütlesinin neme doyması için soğuması gereken sıcaklığa <b>doyma (çiy) noktası</b> denir.",
            "Bu noktada su buharı sıvıya (<b>yoğuşma</b>) ya da doğrudan buza (<b>kırağılaşma</b>) dönüşür; sis, bulut ve yağış oluşur.",
            "Sis görüş mesafesini azaltır; İstanbul ve Çanakkale boğazlarında deniz ulaşımını aksatır.",
          ] },
          { tip: "tablo", b: "Aşırı hava olayları", genis: true, bas: ["Olay", "Ne zaman “aşırı”?"], sat: [
            ["Sıcak hava dalgası", "Sıcaklığın ortalama maksimum sıcaklıklardan 3–5 derece fazla olması ve art arda 5 gün veya daha uzun sürmesi (WMO)"],
            ["Soğuk hava dalgası", "Bir bölgeyi etkileyen ani ve önemli sıcaklık düşüşü; birkaç gün veya hafta sürebilir"],
            ["Fırtına", "Rüzgâr hızının saatte 62–117 km olduğu kısa süreli, yoğun ve tehlikeli hava koşulları; buz fırtınası bir türüdür"],
            ["Şiddetli yağış", "Kısa sürede normalin çok üzerinde yağış; genellikle 24 saatte 50 mm'yi aşan yağış"],
            ["Kuraklık", "Yağışların uzun süre normalin çok altında kalması. <b>Tarımsal:</b> toprak nemi bitkiye yetmez. <b>Hidrolojik:</b> göl, nehir ve yer altı su seviyeleri düşer."],
          ] },
          { b: "Hava tahmini ve halk meteorolojisi", l: [
            "<b>Hava tahmini:</b> Radar, meteoroloji uyduları ve ölçüm cihazlarından gelen verilerle belirli bir sürede etkili olacak hava koşullarını öngörmektir.",
            "<b>Meteoroloji Genel Müdürlüğü (MGM):</b> Hava gözlemi ve tahmini yapar, afete yol açabilecek olayları erken uyarıyla bildirir, iklim değişikliğini izler.",
            "<b>Halk meteorolojisi:</b> Rüzgâra, bulutlara, bitki ve hayvanlara bakılarak yapılan yerel hava tahminleridir; bu birikimden <b>halk takvimleri</b> doğmuştur.",
          ] },
        ],
        oyunlar: [
          { tip: "sinifla", ad: "Hava Durumu mu, İklim mi?", acik: "Cümle hangisini anlatıyor?", kategoriler: ["Hava durumu", "İklim"], ogeler: [
            { t: "Salı günü öğle saatlerinde yoğun kar yağışı başladı.", k: 0 }, { t: "Sıcaklık bir saat içinde 8 °C'tan −2 °C'a düştü.", k: 0 }, { t: "Bu sabah Boğaz'da sis nedeniyle vapur seferleri iptal edildi.", k: 0 },
            { t: "Akşam saatlerinde gök gürültülü sağanak etkili oldu.", k: 0 }, { t: "Dün gece sıcaklık sıfırın altına düştü, bahçeleri don vurdu.", k: 0 }, { t: "Yarın için “turuncu kodlu” uyarı yapıldı.", k: 0 },
            { t: "Bu bölgede kışlar genellikle ılık geçer.", k: 1 }, { t: "Bu şehirde en fazla yağış kış mevsiminde düşer.", k: 1 }, { t: "Amazon Havzası'nda yıl boyunca yüksek sıcaklıklar görülür.", k: 1 },
            { t: "Kutuplarda sıcaklıklar yıl boyunca 0 °C'un altındadır.", k: 1 }, { t: "Ankara'da uzun yıllar ortalamasına göre yıllık yağış 392 mm'dir.", k: 1 }, { t: "Girne'de yazlar az, kışlar fazla yağışlıdır.", k: 1 },
          ] },
          { tip: "eslestir", ad: "Ne ile Ölçülür?", acik: "Hava olayını ölçüm aracı veya birimiyle eşleştir.", adet: 7, ciftler: [
            ["Sıcaklık", "Termometre"], ["Hava basıncı", "Barometre"], ["Rüzgâr hızı", "Anemometre (yelölçer)"],
            ["Nem", "Higrometre (nemölçer)"], ["Yağış miktarı", "Plüviyometre (yağışölçer)"],
            ["Basınç birimi", "Milibar (mb) / hektopaskal (hPa)"], ["Standart hava basıncı", "1013 mb"],
          ] },
          { tip: "eslestir", ad: "Aşırı Hava Olayları", acik: "Olayı tanımıyla eşleştir.", ciftler: [
            ["Sıcak hava dalgası", "Sıcaklığın 3–5 derece fazla olup art arda en az 5 gün sürmesi"],
            ["Soğuk hava dalgası", "Bir bölgeyi etkileyen ani ve önemli sıcaklık düşüşü"],
            ["Fırtına", "Rüzgâr hızının saatte 62–117 km arasında olması"],
            ["Şiddetli yağış", "Genellikle 24 saatte 50 mm'yi aşan yağış"],
            ["Tarımsal kuraklık", "Toprak neminin bitkilerin su ihtiyacını karşılayamaması"],
            ["Hidrolojik kuraklık", "Göl, nehir ve yer altı su seviyelerinde belirgin düşüş"],
            ["Buz fırtınası", "Yağışın ardından sıcaklığın aniden düşmesiyle yüzeylerin buz tutması"],
          ] },
          { tip: "quiz", ad: "Hava Olayları Soruları", acik: "Kavramlar, ölçümler, aşırı olaylar.", sorular: [
            { s: "Hava olaylarını ve bunları meydana getiren süreçleri inceleyen, hava tahmininde bulunan bilim hangisidir?", d: "Meteoroloji", y: ["Klimatoloji", "Kartografya", "Demografi"], a: "Klimatoloji ise hava olaylarının uzun dönem ortalamalarını, yani iklimi inceler." },
            { s: "“Bir bölgedeki hava olaylarının uzun süreli ortalamalarının ve uç değerlerinin genel durumu” hangisinin tanımıdır?", d: "İklim", y: ["Hava durumu", "Hava tahmini", "Aşırı hava olayı"] },
            { s: "Atmosferde en fazla bulunan gaz hangisidir?", d: "Azot (%78)", y: ["Oksijen (%21)", "Karbondioksit", "Su buharı"] },
            { s: "Standart hava basıncı (45° enlemi, deniz seviyesi, 15 °C) kaç milibardır?", d: "1013 mb", y: ["1000 mb", "1130 mb", "113 mb"] },
            { s: "Doğru ölçüm için termometre nereye yerleştirilir?", d: "Güneş'i doğrudan almayan, hava alan, yerden 1,5–2 m yüksekteki ahşap kutuya", y: ["Güneş'i doğrudan gören bir duvara", "Toprak yüzeyinin hemen üstüne", "Kapalı ve havasız bir odaya"] },
            { s: "Bir hava kütlesinin neme doyması için soğuması gereken sıcaklık değerine ne denir?", d: "Doyma (çiy) noktası", y: ["Standart basınç", "Hissedilen sıcaklık", "Albedo"] },
            { s: "Yüksek nem “hissedilen sıcaklığı” neden artırır?", d: "Vücudun terleyerek soğumasını zorlaştırdığı için", y: ["Hava basıncını sıfırladığı için", "Rüzgâr hızını artırdığı için", "Güneş ışınlarını dik getirdiği için"] },
            { s: "Göl, nehir ve yer altı su seviyelerinde belirgin düşüşle tanımlanan kuraklık türü hangisidir?", d: "Hidrolojik kuraklık", y: ["Tarımsal kuraklık", "Sıcak hava dalgası", "Buz fırtınası"] },
            { s: "Çoğu bölgede şiddetli yağış sayılan miktar hangisidir?", d: "24 saatte 50 mm'yi aşan yağış", y: ["Yılda 50 mm'yi aşan yağış", "24 saatte 5 mm yağış", "Bir ayda 50 mm yağış"] },
            { s: "Radar, uydu ve ölçüm cihazlarından gelen verilerle, belirli bir sürede etkili olacak hava koşullarını öngörmeye ne denir?", d: "Hava tahmini", y: ["Halk takvimi", "İklim sistemi", "Hava raporu arşivi"] },
            { s: "İnsanların rüzgâra, bulutlara, bitki ve hayvanlara bakarak yaptığı yerel hava tahminlerine ne ad verilir?", d: "Halk meteorolojisi", y: ["Klimatoloji", "Uzaktan algılama", "Erken uyarı sistemi"], a: "Bu birikimle, yaşanılan yere özgü halk takvimleri oluşturulmuştur." },
            { s: "Türkiye'de hava gözlemi ve tahmini yapan, afete neden olabilecek hava olaylarını erken uyarıyla bildiren kurum hangisidir?", d: "Meteoroloji Genel Müdürlüğü", y: ["Dünya Meteoroloji Örgütü", "Harita Genel Müdürlüğü", "Türkiye İstatistik Kurumu"] },
          ] },
        ],
      },

      /* ===== 3.1.2 İklim Sistemi – A) Bileşenler ===== */
      {
        id: "iklim-sistemi", ad: "İklim Sistemi ve Bileşenleri", ikon: "🌍", sayfa: "s. 89–93",
        giris: "İklimi yalnızca atmosfer belirlemez: Beş “küre” birbirini sürekli etkiler.",
        bilgi: [
          { b: "İklim sistemi", l: [
            "İklim; atmosfer, hidrosfer, kriyosfer, litosfer ve biyosfer arasındaki karşılıklı ilişkilerle belirlenen bir <b>sistemdir</b>.",
            "<b>Bileşenler:</b> Atmosfer (hava küre), hidrosfer (su küre), kriyosfer (buzul küre), litosfer (taş küre), biyosfer (canlı küre).",
            "<b>Değişkenler:</b> Sıcaklık, hava basıncı, rüzgârlar, nemlilik ve yağış.",
            "Bileşen veya değişkenlerden birindeki değişiklik bütün sistemi etkiler.",
          ] },
          { tip: "tablo", b: "Bileşenler iklimi nasıl etkiler?", genis: true, bas: ["Bileşen", "İklim sistemindeki rolü"], sat: [
            ["Hidrosfer", "Güneş enerjisini diğer bileşenlerden daha fazla depolar, atmosfere yavaş yavaş verir; sıcaklığın hızla yükselip düşmesini önler. Buharlaşmayla yağışın kaynağıdır. Okyanus akıntıları Ekvator ile kutuplar arasında enerji taşır."],
            ["Litosfer", "Etkisi çok uzun zamanda görülür: Levha hareketleri kıtaların dağılışını değiştirir, sıradağlar oluşturur. Yer şekillerinin uzanışı rüzgârı ve yağışın düşeceği yeri belirler. Şiddetli volkanik patlamalar atmosferin bileşimini kısa süreli değiştirir."],
            ["Kriyosfer", "Kar ve buzun albedosu yüksektir; Güneş ışınımının büyük kısmını geri yansıtır. Buzulların erimesi deniz seviyesini yükseltir. Permafrost (donmuş toprak) çözündükçe karbondioksit ve metan salınır."],
            ["Biyosfer", "Bitkiler karbondioksit depolar; bitki örtüsü albedoyu ve rüzgâr hızını etkiler. Fitoplanktonlar atmosferdeki karbondioksit oranını etkiler. İnsan faaliyetleriyle atmosfere karışan gazlar ısınmayı artırır."],
            ["Atmosfer", "En dinamik ve değişken bileşendir; ısıyı, nemi ve bulutları taşır. En önemli işlevi Dünya'nın enerji dengesini düzenlemektir. Sera gazları (özellikle karbondioksit ve su buharı) ısının uzaya kaçışını engeller."],
          ] },
          { tip: "tablo", b: "Atmosferin katmanları (yerden yukarı)", bas: ["Katman", "Özellik"], sat: [
            ["Troposfer", "Gazların yaklaşık %80'i ve su buharının tamamına yakını buradadır; bütün hava olayları burada yaşanır. Yerden ışımayla ısınır, yükseldikçe sıcaklık düşer."],
            ["Stratosfer", "Dikey hava hareketi görülmez; yükseldikçe sıcaklık artar. Jet uçakları burada yol alır. Morötesi ışınları süzen ozon tabakası (ozonosfer) buradadır."],
            ["Mezosfer", "Yükseldikçe sıcaklık azalır. Gök taşlarının büyük çoğunluğu burada parçalanarak toz hâline gelir."],
            ["Termosfer", "Gazlar seyrektir; sıcaklık artar. İyonlaşmaya bağlı olarak iletişim sağlanır; kutup ışıkları burada oluşur."],
            ["Ekzosfer", "En dış katmandır. Yer çekimi azaldığından bazı gaz molekülleri uzaya kaçar; atmosferin üst sınırı kesin bilinemez."],
          ] },
          { b: "Albedo", m: "Yeryüzünün Güneş'ten gelen ışınımı atmosfere doğru ortalama <b>yansıtma yüzdesidir</b>. Toprak, su, bitki, buzul, asfalt ve beton gibi yüzeylerin albedosu birbirinden farklıdır; kar ve buzun albedosu yüksektir." },
        ],
        oyunlar: [
          { tip: "sinifla", ad: "Hangi Bileşen?", acik: "Etkiyi iklim sisteminin doğru bileşenine yerleştir.", kategoriler: ["Atmosfer", "Hidrosfer", "Kriyosfer", "Litosfer", "Biyosfer"], ogeler: [
            { t: "Sera gazlarıyla ısının uzaya kaçışını engeller", k: 0 }, { t: "Bulutlarıyla Güneş ışınımını yansıtır, yerdeki ısıyı battaniye gibi tutar", k: 0 }, { t: "En dinamik ve değişken bileşendir; ısıyı ve nemi taşır", k: 0 },
            { t: "Güneş'ten aldığı enerjiyi en fazla depolayan bileşendir", k: 1 }, { t: "Okyanus akıntılarıyla Ekvator ile kutuplar arasında enerji taşır", k: 1 }, { t: "Depoladığı enerjiyi yavaş yavaş vererek sıcaklığı dengeler", k: 1 },
            { t: "Kar ve buz yüzeyleriyle Güneş ışınımının büyük kısmını geri yansıtır", k: 2 }, { t: "Erimesi deniz seviyesini yükseltir", k: 2 }, { t: "Permafrost çözündükçe atmosfere metan ve karbondioksit salınır", k: 2 },
            { t: "Levha hareketleriyle milyonlarca yılda kıtaların dağılışını değiştirir", k: 3 }, { t: "Volkanik patlamalarla atmosferin bileşimini kısa süreli değiştirir", k: 3 }, { t: "Yer şekillerinin uzanışıyla yağışın nereye düşeceğini belirler", k: 3 },
            { t: "Bitkileriyle önemli miktarda karbondioksit depolar", k: 4 }, { t: "Fitoplanktonlarıyla atmosferdeki karbondioksit oranını etkiler", k: 4 }, { t: "Bitki örtüsünün yüksekliği ve yoğunluğuyla rüzgâr hızını etkiler", k: 4 },
          ] },
          { tip: "sirala", ad: "Katmanları Diz", acik: "Atmosfer katmanlarını yerden yukarı doğru sırala.", sira: ["Troposfer", "Stratosfer", "Mezosfer", "Termosfer", "Ekzosfer"] },
          { tip: "eslestir", ad: "Hangi Katman?", acik: "Katmanı özelliğiyle eşleştir.", ciftler: [
            ["Troposfer", "Bütün hava olayları burada yaşanır; su buharının tamamına yakını buradadır"],
            ["Stratosfer", "Ozon tabakası buradadır; jet uçakları burada yol alır"],
            ["Mezosfer", "Gök taşlarının büyük çoğunluğu burada parçalanır"],
            ["Termosfer", "İyonlaşma sayesinde iletişim sağlanır; kutup ışıkları burada oluşur"],
            ["Ekzosfer", "En dış katmandır; bazı gaz molekülleri uzaya kaçar"],
          ] },
          { tip: "quiz", ad: "İklim Sistemi Soruları", acik: "Bileşen mi, değişken mi? Kim neyi etkiler?", sorular: [
            { s: "Aşağıdakilerden hangisi iklim sisteminin <b>bileşeni</b> değil, <b>değişkenidir</b>?", d: "Sıcaklık", y: ["Hidrosfer", "Kriyosfer", "Biyosfer"], a: "Değişkenler: sıcaklık, hava basıncı, rüzgârlar, nemlilik ve yağış." },
            { s: "Aşağıdakilerden hangisi iklim sisteminin değişkenlerinden biri <b>değildir</b>?", d: "Litosfer", y: ["Hava basıncı", "Rüzgârlar", "Nemlilik ve yağış"], a: "Litosfer (taş küre) bir bileşendir." },
            { s: "İklim sisteminin en dinamik ve değişken bileşeni hangisidir?", d: "Atmosfer", y: ["Litosfer", "Hidrosfer", "Kriyosfer"] },
            { s: "İklim sistemi üzerindeki etkisi diğer bileşenlere göre çok daha uzun zamanda gerçekleşen bileşen hangisidir?", d: "Litosfer", y: ["Atmosfer", "Biyosfer", "Kriyosfer"], a: "Levha hareketleri milyonlarca yılda okyanus havzalarını ve karaların dağılışını değiştirir." },
            { s: "Okyanusların sıcaklığın hızla yükselmesini veya düşmesini engellemesi hangi özelliğiyle ilgilidir?", d: "Enerjiyi fazla depolayıp atmosfere yavaş yavaş vermesi", y: ["Albedosunun çok yüksek olması", "Sera gazı salması", "Yer çekimini azaltması"] },
            { s: "Yeryüzünün Güneş'ten gelen ışınımı ortalama yansıtma yüzdesine ne denir?", d: "Albedo", y: ["Özgül ısı", "Permafrost", "Sera etkisi"] },
            { s: "Kriyosferin Güneş ışınımının büyük kısmını uzaya geri yansıtmasının nedeni nedir?", d: "Kar ve buz yüzeylerinin albedosunun yüksek olması", y: ["Kar ve buzun karbondioksit depolaması", "Buzulların yer çekimini artırması", "Buzulların su buharı üretmesi"] },
            { s: "Permafrost (donmuş topraklar) çözündüğünde iklim sistemi nasıl etkilenir?", d: "Atmosfere karbondioksit ve metan salınır, sera etkisi artabilir", y: ["Atmosferdeki oksijen tükenir", "Okyanus akıntıları durur", "Albedo en yüksek değerine çıkar"] },
            { s: "Atmosferin iklim sistemi açısından en önemli işlevi hangisidir?", d: "Dünya'nın enerji dengesini düzenlemesi", y: ["Kıtaların yerini değiştirmesi", "Deniz seviyesini yükseltmesi", "Karbondioksit depolaması"] },
            { s: "Rüzgâr, bulut, sis, yağmur gibi hava olayları atmosferin hangi katmanında meydana gelir?", d: "Troposfer", y: ["Stratosfer", "Mezosfer", "Termosfer"] },
            { s: "Canlılar için zararlı morötesi ışınları süzen ozon tabakası hangi katmandadır?", d: "Stratosfer", y: ["Troposfer", "Termosfer", "Ekzosfer"] },
          ] },
        ],
      },

      /* ===== 3.1.2 İklim Sistemi – B) Değişkenler: 1. Sıcaklık ===== */
      {
        id: "sicaklik", ad: "Sıcaklık", ikon: "🌡️", sayfa: "s. 94–105",
        giris: "En önemli iklim değişkeni sıcaklıktır: Basıncı, rüzgârı, nemi ve yağışı genellikle o belirler. Peki neden her yerde aynı değil?",
        bilgi: [
          { tip: "tablo", b: "1. Güneş ışınlarının geliş açısı", genis: true, bas: ["Açıyı değiştiren", "Sonuç"], sat: [
            ["Dünya'nın şekli (geoit) ve enlem", "Açı Ekvator'dan kutuplara daralır; sıcaklık Ekvator'dan kutuplara azalır. Türkiye'de sıcaklık güneyden kuzeye azalır."],
            ["Dönme (günlük) hareket", "Dünya batıdan doğuya 24 saatte döner; gün içinde sabah, öğle, akşam sıcaklık farkları oluşur."],
            ["Dolanma (yıllık) hareket ve eksen eğikliği", "Eksen 23° 27' eğiktir; ışınların geliş açısı yıl boyunca değişir, mevsimler oluşur ve iki yarım kürede aynı anda farklı mevsim yaşanır."],
            ["Eğim ve bakı", "Güneş'e dönük yamaç daha çok ısınır: Kuzey Yarım Küre'de güney, Güney Yarım Küre'de kuzey yamaçlar. Türkiye'de dağların güney yamaçlarında bakı etkisi görülür."],
          ] },
          { tip: "tablo", b: "Sıcaklığın dağılışını etkileyen diğer faktörler", genis: true, bas: ["Faktör", "Etkisi"], sat: [
            ["2. Yükselti", "Troposferde yükseldikçe sıcaklık azalır. Kuzeydoğu Anadolu'da ortalamalar düşüktür; Doğu Karadeniz'de kıyıdan içeri bitki örtüsü kuşaklar oluşturur."],
            ["3. Güneşlenme süresi", "Süre uzadıkça sıcaklık artar; mevsime, bakıya, enleme ve bulutluluğa göre değişir."],
            ["4. Okyanus akıntıları", "Ekvator yönünden gelenler sıcak, kutup yönünden gelenler soğuktur; geçtikleri kıyıların sıcaklığını etkiler."],
            ["5. Atmosfer nemi", "Nem sıcaklık farklarını azaltır. Nemin az olduğu çöller ve yüksek yerler gündüz çok ısınır, gece hızla soğur."],
            ["6. Rüzgârlar", "Ekvator yönünden esen sıcaklığı artırır, kutup yönünden esen düşürür (Türkiye'de güney–kuzey rüzgârları)."],
            ["7. Kara ve denizler", "Özgül ısısı yüksek olan denizler karalardan yavaş ısınır, yavaş soğur; denizel alanlarda sıcaklık farkı azdır."],
            ["8. Bitki örtüsü", "Gündüz yerin fazla ısınmasını, gece fazla soğumasını önler."],
            ["Kentsel ısı adası", "Beton ve asfaltla kaplı büyük kentler çevrelerinden daha sıcaktır; kırdan kente esen kır-kent meltemi oluşabilir."],
          ] },
          { tip: "tablo", b: "Gün dönümleri ve ekinokslar", bas: ["Tarih", "Işınların dik geldiği yer", "Kuzey Yarım Küre'de"], sat: [
            ["21 Haziran (gün dönümü)", "Yengeç Dönencesi", "Yaz başlar; en uzun gündüz"],
            ["23 Eylül (ekinoks)", "Ekvator", "Sonbahar başlar; her yerde gece = gündüz"],
            ["21 Aralık (gün dönümü)", "Oğlak Dönencesi", "Kış başlar; en uzun gece"],
            ["21 Mart (ekinoks)", "Ekvator", "İlkbahar başlar; her yerde gece = gündüz"],
          ] },
          { b: "Kuşaklar", l: [
            "<b>Matematik iklim kuşakları</b> (ışınların düşme açısına göre): Dönenceler arası <b>tropikal kuşak</b>, dönence–kutup dairesi arası <b>orta kuşak</b>, kutup dairesi–kutup noktası arası <b>kutup kuşağı</b>.",
            "<b>Sıcaklık kuşakları</b> (ortalama sıcaklığa göre): <b>Sıcak kuşak</b> 20 °C'un üstü, <b>ılıman kuşak</b> 0–20 °C (dört mevsim belirgin), <b>soğuk kuşak</b> 0 °C'un altı.",
            "Sıcaklık kuşaklarının sınırları kara–deniz dağılışı ve okyanus akıntıları yüzünden iki yarım kürede farklıdır.",
          ] },
          { b: "İzotermler ve Dünya'da sıcaklık", l: [
            "Sıcaklığı aynı olan noktaları birleştiren eğriye <b>izoterm</b> (eş sıcaklık) denir. Yükseltinin etkisi kaldırılarak çizilenler <b>indirgenmiş izoterm haritalarıdır</b>.",
            "Karalar daha çok yer kapladığı için Kuzey Yarım Küre'nin yıllık ortalaması Güney Yarım Küre'den fazladır.",
            "En yüksek sıcaklıklar Kuzey Yarım Küre'de dönence üzerindeki çöllerde görülür; kutuplar yıl boyu 0 °C'un altındadır.",
            "Kuzey Yarım Küre'de kıtaların batı kıyıları, sıcak okyanus akıntıları nedeniyle doğu kıyılarından sıcaktır.",
          ] },
          { b: "Türkiye'de sıcaklık ve güneşlenme", l: [
            "Sıcaklık <b>güneyden kuzeye enlem</b>, <b>batıdan doğuya yükselti</b> nedeniyle azalır.",
            "Güneşlenme süresi genel olarak güneyden kuzeye azalır; enlemin yanında bulutlu gün sayısı da etkilidir.",
            "En fazla: Şanlıurfa ve Mardin (yılda 3.250 saat). En az: Trabzon, Rize ve Artvin (1.750 saat).",
          ] },
        ],
        oyunlar: [
          { tip: "eslestir", ad: "Neden Böyle?", acik: "Durumu, açıklayan faktörle eşleştir.", adet: 7, ciftler: [
            ["Kuzeydoğu Anadolu'da sıcaklık ortalamaları düşüktür", "Yükselti"],
            ["Çöllerde gündüz çok sıcak, gece çok soğuktur", "Atmosfer neminin azlığı"],
            ["Sıcaklık Ekvator'dan kutuplara doğru azalır", "Dünya'nın şekli ve enlem"],
            ["Sabah, öğle ve akşam sıcaklıkları birbirinden farklıdır", "Dönme (günlük) hareket"],
            ["Yıl içinde mevsimler oluşur", "Eksen eğikliği ve dolanma (yıllık) hareket"],
            ["Türkiye'de dağların güney yamaçları daha sıcaktır", "Bakı"],
            ["Büyük kentler çevrelerinden daha sıcaktır", "Kentsel ısı adası"],
            ["Denizel alanlarda sıcaklık farkları azdır", "Kara ve denizlerin farklı ısınması"],
            ["Ormanlık alan gündüz çıplak alandan daha serindir", "Bitki örtüsü"],
            ["Batı Avrupa kıyıları aynı enlemdeki doğu kıyılarından ılıktır", "Sıcak okyanus akıntısı"],
          ] },
          { tip: "sinifla", ad: "Hangi Tarih?", acik: "Durumu doğru tarihe yerleştir (Kuzey Yarım Küre'ye göre).", kategoriler: ["21 Haziran", "21 Aralık", "21 Mart / 23 Eylül"], ogeler: [
            { t: "Güneş ışınları öğle vakti Yengeç Dönencesi'ne dik gelir", k: 0 }, { t: "Kuzey Yarım Küre'de yaz mevsimi başlar", k: 0 }, { t: "Kuzey Yarım Küre'de en uzun gündüz yaşanır", k: 0 }, { t: "Güney Yarım Küre'de kış mevsimi başlar", k: 0 },
            { t: "Güneş ışınları öğle vakti Oğlak Dönencesi'ne dik gelir", k: 1 }, { t: "Kuzey Yarım Küre'de kış mevsimi başlar", k: 1 }, { t: "Kuzey Yarım Küre'de en uzun gece yaşanır", k: 1 }, { t: "Güney Yarım Küre'de en uzun gündüz yaşanır", k: 1 },
            { t: "Güneş ışınları öğle vakti Ekvator'a dik gelir", k: 2 }, { t: "Dünya'nın her yerinde gece ve gündüz süresi eşittir", k: 2 }, { t: "Bu duruma ekinoks adı verilir", k: 2 }, { t: "Kuzey Yarım Küre'de ilkbahar ya da sonbahar başlar", k: 2 },
          ] },
          { tip: "sinifla", ad: "Sıcak mı, Soğuk mu?", acik: "Okyanus akıntısını türüne göre yerleştir (kitaptaki Harita 3.1).", kategoriler: ["Sıcak su akıntısı", "Soğuk su akıntısı"], ogeler: [
            { t: "Gulf Stream", k: 0 }, { t: "Kuroşivo", k: 0 }, { t: "Brezilya", k: 0 }, { t: "Agulhas", k: 0 }, { t: "Doğu Avustralya", k: 0 }, { t: "Alaska", k: 0 },
            { t: "Labrador", k: 1 }, { t: "Oyaşivo", k: 1 }, { t: "Kanarya", k: 1 }, { t: "Kaliforniya", k: 1 }, { t: "Benguela", k: 1 }, { t: "Peru (Humboldt)", k: 1 }, { t: "Batı Avustralya", k: 1 }, { t: "Doğu Grönland", k: 1 },
          ] },
          { tip: "quiz", ad: "Sıcaklık Soruları", acik: "Faktörleri ve haritaları uygula.", sorular: [
            { s: "Bir yerin basınç, rüzgâr, nemlilik ve yağış özelliklerini genellikle belirleyen, en önemli iklim değişkeni hangisidir?", d: "Sıcaklık", y: ["Hava basıncı", "Rüzgâr", "Nem"] },
            { s: "Dünya'nın kutuplardan basık, Ekvator'dan şişkin şekline ne ad verilir?", d: "Geoit", y: ["Ekliptik", "Elips", "Ekinoks"] },
            { s: "Mevsimlerin oluşmasının nedeni hangisidir?", d: "Eksen eğikliği ve Dünya'nın Güneş etrafında dolanması", y: ["Dünya'nın ekseni etrafında dönmesi", "Dünya ile Güneş arasındaki uzaklığın değişmesi", "Okyanus akıntıları"], a: "Yörüngenin elips olması mevsim sürelerini farklılaştırır ama sıcaklık üzerinde belirgin etkisi yoktur." },
            { s: "Dünya ile Güneş arasındaki uzaklığın yıl içinde değişmesi hangisine neden olur?", d: "Yarım kürelerde mevsim sürelerinin farklı olmasına", y: ["Mevsimlerin oluşmasına", "Gece ile gündüzün oluşmasına", "Sıcaklığın Ekvator'dan kutuplara azalmasına"] },
            { s: "Matematik iklim kuşaklarında dönenceler ile kutup daireleri arasındaki alana ne ad verilir?", d: "Orta kuşak", y: ["Tropikal kuşak", "Kutup kuşağı", "Sıcak kuşak"] },
            { s: "Sıcaklık kuşaklarından “sıcak kuşak”ta ortalama sıcaklık nasıldır?", d: "20 °C'un üstündedir", y: ["0 °C'un altındadır", "0 °C ile 20 °C arasındadır", "Her zaman 40 °C'un üstündedir"] },
            { s: "Sıcaklığı aynı olan noktaların birleştirilmesiyle elde edilen eğrilere ne denir?", d: "İzoterm", y: ["İzobar", "Meridyen", "Ekliptik"] },
            { s: "İndirgenmiş izoterm haritalarında hangi faktörün sıcaklık üzerindeki etkisi ortadan kaldırılmıştır?", d: "Yükselti", y: ["Enlem", "Okyanus akıntıları", "Karasallık–denizellik"] },
            { s: "Kuzey Yarım Küre'de yıllık sıcaklık ortalamalarının Güney Yarım Küre'den fazla olmasının nedeni nedir?", d: "Karaların daha fazla yer kaplaması", y: ["Denizlerin daha fazla yer kaplaması", "Güneş'e daha yakın olması", "Eksen eğikliğinin daha fazla olması"] },
            { s: "Denizlerin karalara göre daha yavaş ısınıp daha yavaş soğuması hangi kavramla açıklanır?", d: "Özgül ısının yüksek olması", y: ["Albedonun yüksek olması", "Bakı etkisi", "Coriolis etkisi"] },
            { s: "Büyük kentlerin çevrelerinden daha sıcak olmasına ne ad verilir ve en önemli nedeni nedir?", d: "Kentsel ısı adası – şehirlerin beton ve asfaltla kaplı olması", y: ["Sera etkisi – ozon tabakasının incelmesi", "Bakı – yamaçların Güneş'e dönük olması", "Karasallık – denizden uzak olunması"] },
            { s: "Türkiye'de sıcaklıkların batıdan doğuya doğru azalmasında etkili olan faktör hangisidir?", d: "Yükselti", y: ["Enlem", "Okyanus akıntıları", "Güneşlenme süresi"], a: "Güneyden kuzeye azalmada ise enlem etkilidir." },
            { s: "Türkiye'de yıllık güneşlenme süresi en fazla olan iller hangileridir?", d: "Şanlıurfa ve Mardin", y: ["Trabzon ve Rize", "Erzurum ve Kars", "İstanbul ve Bursa"], a: "Yıllık 3.250 saat. En az: Trabzon, Rize ve Artvin (1.750 saat)." },
            { s: "Dünya'nın dönmesi nedeniyle rüzgârlar ve okyanus akıntıları Kuzey Yarım Küre'de hangi yöne sapar?", d: "Sağa", y: ["Sola", "Yukarıya", "Sapmaz"], a: "Bu sapmaya Coriolis (koriyolis) etkisi denir; Güney Yarım Küre'de sapma sola doğrudur." },
          ] },
        ],
      },

      /* ===== 3.1.2 İklim Sistemi – B) Değişkenler: 2. Basınç, 3. Rüzgârlar ===== */
      {
        id: "basinc-ruzgar", ad: "Basınç ve Rüzgârlar", ikon: "🌬️", sayfa: "s. 106–114",
        giris: "Rüzgâr, yüksek basınçtan alçak basınca doğru esen yatay hava hareketidir.",
        bilgi: [
          { tip: "tablo", b: "Alçak ve yüksek basınç", bas: ["", "Alçak basınç (siklon)", "Yüksek basınç (antisiklon)"], sat: [
            ["Değer", "1013 mb'ın altı", "1013 mb'ın üstü"],
            ["Dikey hava hareketi", "Yükselici", "Alçalıcı"], ["Yatay hava hareketi", "Çevreden merkeze", "Merkezden çevreye"],
            ["Hava", "Genellikle bulutlu ve yağışlı", "Genellikle güneşli (açık, bulutsuz)"],
          ] },
          { b: "Basıncın dağılışını etkileyen faktörler", l: [
            "<b>Yer çekimi:</b> Geoit şekli nedeniyle Ekvator'dan kutuplara artar; basınç da artar.",
            "<b>Yükselti:</b> Yükseldikçe gazların yoğunluğu ve basınç azalır.",
            "<b>Sıcaklık:</b> Isınan hava genleşip yükselir, basınç azalır; soğuyan hava alçalır, basınç artar (<b>termik</b> basınç).",
            "<b>Dünya'nın dönme hareketi:</b> Hava 30° enlemlerinde yığılıp alçalır, 60° enlemlerinde yükselir (<b>dinamik</b> basınç).",
            "Aynı basınçtaki noktaları birleştiren eğriye <b>izobar</b> (eş basınç) denir.",
          ] },
          { tip: "tablo", b: "Sürekli basınç kuşakları", bas: ["Enlem", "Kuşak", "İklim koşulu"], sat: [
            ["0° (Ekvator)", "Termik alçak basınç (TAB)", "Yükselici hava; yağışlı"], ["30° K ve G", "Dinamik yüksek basınç (DYB)", "Alçalıcı hava; kurak"],
            ["60° K ve G", "Dinamik alçak basınç (DAB)", "Yağışlı"], ["90° (kutuplar)", "Termik yüksek basınç (TYB)", "Alçalıcı hava; kurak"],
          ] },
          { tip: "tablo", b: "Türkiye'nin iklimini etkileyen basınç merkezleri", genis: true, bas: ["Merkez", "Türü", "Etkisi"], sat: [
            ["İzlanda", "Dinamik alçak basınç", "Kışın etkilidir; batı ve kuzeybatıdan gelen hava kütleleri yağış getirir."],
            ["Sibirya", "Termik yüksek basınç", "Kışın etkilidir; soğuk ve yağışsız günler yaşatır."],
            ["Asor", "Dinamik yüksek basınç", "Yazların sıcak ve kurak geçmesinde etkilidir; kışın etkili olduğu günlerde sıcaklığı yükseltir."],
            ["Basra", "Termik alçak basınç", "Yazın Türkiye'ye doğru genişlediğinde sıcak, yağışsız ve bunaltıcı günler yaşanır."],
          ] },
          { b: "Rüzgârın hızı, yönü ve esme sıklığı", l: [
            "<b>Hız:</b> Basınç farkı arttıkça artar; merkezler arası uzaklık ve sürtünme (dağlık arazi, kent, orman) hızı azaltır.",
            "<b>Yön:</b> Önce basınç merkezlerinin konumu belirler. Dünya'nın dönüşü rüzgârları Kuzey Yarım Küre'de <b>sağa</b>, Güney Yarım Küre'de <b>sola</b> saptırır; yer şekilleri de yönü etkiler.",
            "<b>Esme sıklığı (frekans):</b> Rüzgârın bir yönden esme sayısıdır. Yıl içinde en sık estiği yöne <b>hâkim rüzgâr yönü</b> denir.",
          ] },
          { tip: "tablo", b: "Rüzgâr çeşitleri", genis: true, bas: ["Grup", "Rüzgâr", "Özellik"], sat: [
            ["Sürekli", "Alizeler", "30° DYB'den Ekvator'daki TAB'a eser; kıtaların doğu kıyılarına bol yağış bırakır. Yüksekten geri dönen kola ters alize denir."],
            ["Sürekli", "Batı rüzgârları", "30° DYB'den 60° DAB'a eser; orta kuşakta kıtaların batı kıyılarına bol yağış getirir."],
            ["Sürekli", "Kutup rüzgârları", "Kutuplardaki TYB'den 60° DAB'a esen soğuk rüzgârlardır."],
            ["Tropikal", "Tayfun, hurricane, tornado, willy willy", "Sıcak kuşakta okyanuslar üzerinde oluşur; bol yağış getirir, afete yol açabilir. Adları: Asya'nın doğusunda tayfun, Meksika Körfezi kıyılarında hurricane, ABD'de tornado, Avustralya'da willy willy."],
            ["Mevsimlik (devirli)", "Musonlar", "Yaz musonu denizden karaya eser, bol yağış bırakır; kış musonu karadan denize eser, soğuk ve kurudur."],
            ["Yerel", "Meltemler", "Gün içinde yön değiştirir: gündüz deniz ve vadi meltemi, gece kara ve dağ meltemi."],
            ["Yerel", "Fön", "Dağ yamacından alçalırken ısınan sıcak ve kurutucu rüzgâr; karları hızla eritir, orman yangınlarına zemin hazırlar."],
            ["Yerel (Türkiye)", "Poyraz, yıldız, karayel", "Kuzeyden eser; sıcaklığı azaltır, zaman zaman yağmur ve kar getirir."],
            ["Yerel (Türkiye)", "Lodos, kıble, keşişleme", "Güneyden eser; sıcaklığı artırır. Lodos ardından yağmur getirir; keşişleme kuru ve tozludur."],
          ] },
        ],
        oyunlar: [
          { tip: "sinifla", ad: "Alçak mı, Yüksek mi?", acik: "Özelliği doğru basınç merkezine yerleştir.", kategoriler: ["Alçak basınç", "Yüksek basınç"], ogeler: [
            { t: "Dikey hava hareketi yükselicidir", k: 0 }, { t: "Yatay hava hareketi çevreden merkeze doğrudur", k: 0 }, { t: "Genellikle bulutlu ve yağışlı hava görülür", k: 0 }, { t: "Ekvator'da termik olarak oluşur", k: 0 }, { t: "60° enlemlerinde dinamik olarak oluşur", k: 0 }, { t: "Siklon olarak da adlandırılır", k: 0 },
            { t: "Dikey hava hareketi alçalıcıdır", k: 1 }, { t: "Yatay hava hareketi merkezden çevreye doğrudur", k: 1 }, { t: "Genellikle güneşli, açık hava görülür", k: 1 }, { t: "Kutuplarda termik olarak oluşur", k: 1 }, { t: "30° enlemlerinde dinamik olarak oluşur", k: 1 }, { t: "Antisiklon olarak da adlandırılır", k: 1 },
          ] },
          { tip: "sinifla", ad: "Rüzgârı Sınıfla", acik: "Rüzgâr hangi gruba girer?", kategoriler: ["Sürekli", "Tropikal", "Mevsimlik", "Yerel"], ogeler: [
            { t: "Alizeler", k: 0 }, { t: "Batı rüzgârları", k: 0 }, { t: "Kutup rüzgârları", k: 0 },
            { t: "Tayfun", k: 1 }, { t: "Hurricane (harikeyn)", k: 1 }, { t: "Willy willy", k: 1 },
            { t: "Yaz musonu", k: 2 }, { t: "Kış musonu", k: 2 },
            { t: "Deniz meltemi", k: 3 }, { t: "Kara meltemi", k: 3 }, { t: "Dağ meltemi", k: 3 }, { t: "Vadi meltemi", k: 3 }, { t: "Fön", k: 3 }, { t: "Lodos", k: 3 }, { t: "Poyraz", k: 3 }, { t: "Keşişleme", k: 3 },
          ] },
          { tip: "eslestir", ad: "Türkiye'nin Havasını Kim Değiştiriyor?", acik: "Basınç merkezini veya rüzgârı Türkiye'deki etkisiyle eşleştir.", adet: 7, ciftler: [
            ["İzlanda dinamik alçak basıncı", "Kışın batı ve kuzeybatıdan gelen hava kütleleriyle yağış getirir"],
            ["Sibirya termik yüksek basıncı", "Kışın soğuk ve yağışsız günler yaşatır"],
            ["Asor dinamik yüksek basıncı", "Yazların sıcak ve kurak geçmesinde etkilidir"],
            ["Basra termik alçak basıncı", "Yazın sıcak, yağışsız ve bunaltıcı günler yaşatır"],
            ["Lodos", "Güneybatıdan eser; ardından yağmur getirir, kışın karların erimesini kolaylaştırır"],
            ["Keşişleme", "Sıcak, kuru ve tozlu eser; en çok Güneydoğu Anadolu'da etkilidir"],
            ["Poyraz, yıldız ve karayel", "Kuzeyden eserek sıcaklığı azaltır"],
          ] },
          { tip: "quiz", ad: "Basınç ve Rüzgâr Soruları", acik: "Tanımı verileni bul, nedenini açıkla.", sorular: [
            { s: "Aynı basınç değerine sahip noktaların birleştirilmesiyle oluşturulan eğrilere ne ad verilir?", d: "İzobar", y: ["İzoterm", "Ekliptik", "Meridyen"] },
            { s: "Ekvator'dan kutuplara doğru hava basıncının artmasında etkili olan faktör hangisidir?", d: "Yer çekiminin Ekvator'dan kutuplara artması", y: ["Yükseltinin kutuplara doğru artması", "Nemin kutuplara doğru artması", "Okyanus akıntıları"] },
            { s: "30° enlemlerindeki yüksek basınç ile 60° enlemlerindeki alçak basınç alanları hangi kökenlidir?", d: "Dinamik (Dünya'nın dönme hareketine bağlı)", y: ["Termik (sıcaklığa bağlı)", "Yükseltiye bağlı", "Yer çekimine bağlı"], a: "Ekvator'daki alçak ve kutuplardaki yüksek basınç ise termik kökenlidir." },
            { s: "30° enlemlerindeki dinamik yüksek basınç alanlarından Ekvator'a doğru yıl boyunca esen rüzgâr hangisidir?", d: "Alizeler", y: ["Batı rüzgârları", "Kutup rüzgârları", "Musonlar"] },
            { s: "Orta kuşakta kıtaların batı kıyılarına bol yağış getiren sürekli rüzgâr hangisidir?", d: "Batı rüzgârları", y: ["Alizeler", "Kutup rüzgârları", "Kış musonu"] },
            { s: "Dağ yamacından alçalan havanın ısınmasıyla oluşan sıcak ve kurutucu rüzgâr hangisidir?", d: "Fön", y: ["Dağ meltemi", "Kış musonu", "Poyraz"] },
            { s: "Gündüz denizden karaya doğru esen yerel rüzgâr hangisidir?", d: "Deniz meltemi", y: ["Kara meltemi", "Dağ meltemi", "Fön"], a: "Gündüz karalar daha fazla ısınır ve alçak basınç alanı olur; deniz yüksek basınç alanıdır." },
            { s: "Gece dağlardan vadilere doğru esen rüzgâra ne ad verilir?", d: "Dağ meltemi", y: ["Vadi meltemi", "Deniz meltemi", "Fön"], a: "Geceleyin dağda soğuyan hava ağırlaşır ve vadiye iner." },
            { s: "Yazın Asya üzerinde alçak, okyanuslar üzerinde yüksek basınç oluştuğunda denizden karaya esen ve bol yağış bırakan rüzgâr hangisidir?", d: "Yaz musonu", y: ["Kış musonu", "Alizeler", "Batı rüzgârları"] },
            { s: "Tropikal rüzgârlara Asya'nın doğusunda verilen ad hangisidir?", d: "Tayfun", y: ["Hurricane", "Tornado", "Willy willy"] },
            { s: "Rüzgârın yıl içinde en sık estiği yöne ne ad verilir?", d: "Hâkim rüzgâr yönü", y: ["Rüzgâr frekansı", "Rüzgâr şiddeti", "Coriolis yönü"] },
            { s: "Aşağıdakilerden hangisi rüzgârın hızını <b>artırır</b>?", d: "Basınç merkezleri arasındaki basınç farkının fazla olması", y: ["Basınç merkezleri arasındaki uzaklığın fazla olması", "Arazinin dağlık ve engebeli olması", "Orman örtüsünün yoğun olması"] },
            { s: "Türkiye'de kışın soğuk ve yağışsız günlerin yaşanmasına neden olan basınç merkezi hangisidir?", d: "Sibirya termik yüksek basıncı", y: ["İzlanda dinamik alçak basıncı", "Basra termik alçak basıncı", "Asor dinamik yüksek basıncı"] },
            { s: "Türkiye'ye güneybatıdan esen, sıcaklığı artıran ve ardından yağmur getiren rüzgâr hangisidir?", d: "Lodos", y: ["Poyraz", "Karayel", "Yıldız"] },
          ] },
        ],
      },

      /* ===== 3.1.2 İklim Sistemi – B) Değişkenler: 4. Nemlilik ve Yağış ===== */
      {
        id: "nem-yagis", ad: "Nemlilik ve Yağış", ikon: "🌧️", sayfa: "s. 115–117",
        giris: "Nemli hava soğursa yoğuşur. Peki havayı yükseltip soğutan ne?",
        bilgi: [
          { b: "Nem ve hava kütlesi", l: [
            "Buharlaşma, süblimleşme ve terlemeyle atmosfere karışan su buharına <b>nem</b> denir.",
            "Sıcaklık ve nem özellikleri benzer olan geniş hava parçalarına <b>hava kütlesi</b> denir; rüzgârlarla taşınır, geldiği yerin sıcaklık ve nemini getirir.",
            "Yağışın dağılışı hava kütlesinin nemliliğine, sıcaklığına, kaynak bölgesine ve izlediği yola bağlıdır.",
          ] },
          { tip: "tablo", b: "Yağış üç şekilde oluşur", genis: true, bas: ["Tür", "Nasıl oluşur?", "Nerede?"], sat: [
            ["Yükselim (konveksiyonel)", "Isınan hava hafifleyip yükselir, hızla soğur ve yoğuşur; sağanak şeklinde yağar, sel ve taşkına yol açabilir", "Ekvatoral bölgede yıl boyunca; karasal iklim bölgelerinde mevsime bağlı"],
            ["Yamaç (orografik)", "Nemli hava kütlesi dağ yamacı boyunca yükselerek soğur ve yoğuşur", "Kuzey Anadolu Dağları ve Torosların denize bakan yamaçları; Himalayaların güney yamaçları (yaz musonu)"],
            ["Cephe (frontal)", "Farklı özellikteki hava kütleleri karşılaşır; hafif olan sıcak hava soğuk havanın üzerinde yükselir", "Sıcak ve soğuk hava kütlelerinin karşılaştığı orta kuşak"],
          ] },
          { b: "Türkiye'de yağışın dağılışı", l: [
            "Etkileyenler: dağların uzanış doğrultusu, yükselti, denizler, bakı ve mevsime göre değişen basınç koşulları.",
            "<b>En çok yağış:</b> Doğu ve Batı Karadeniz kıyılarında kuzeye, Akdeniz'de güneye bakan dağlık kesimler. En fazla yağış alan yer <b>Rize</b>'dir.",
            "<b>En az yağış:</b> Şanlıurfa çevresi, Doğu Anadolu'nun çukur alanları ve İç Anadolu. En az yağış alan yerler <b>Iğdır</b> ile <b>Tuz Gölü çevresidir</b>.",
          ] },
          { tip: "harita", b: "Kitaptan örnek yerler", harita: "turkiye", etiket: true, noktalar: [
            { ad: "Rize – en fazla yağış", lon: 40.52, lat: 41.02 }, { ad: "Iğdır – en az yağış", lon: 44.05, lat: 39.92 }, { ad: "Tuz Gölü çevresi – en az yağış", lon: 33.4, lat: 38.75 },
            { ad: "Şanlıurfa – en fazla güneşlenme", lon: 38.79, lat: 37.16 }, { ad: "Mardin – en fazla güneşlenme", lon: 40.74, lat: 37.31 }, { ad: "Erzurum – yükselti, düşük sıcaklık", lon: 41.27, lat: 39.9 },
          ] },
          { b: "Örnek: Amazon yağmur ormanları", l: [
            "Ortalama sıcaklık yıl boyu 25–30 °C'dir; yıllık sıcaklık farkı düşüktür.",
            "Her mevsim yağışlıdır: yılda 2.000–4.000 mm. Nem yıl boyunca yüksektir.",
            "Alçak basınç etkilidir; bu nedenle yüksek basınç alanlarından gelen alizeler bölgeye eser.",
            "Rüzgârların Sahra'dan taşıdığı tozlar toprağı demir ve fosfor gibi minerallerle zenginleştirir. Biyoçeşitliliğin en fazla olduğu bölgedir.",
          ] },
        ],
        oyunlar: [
          { tip: "sinifla", ad: "Hangi Yağış Türü?", acik: "Örneği oluşum türüne göre yerleştir.", kategoriler: ["Yükselim", "Yamaç", "Cephe"], ogeler: [
            { t: "Ekvatoral bölgede yıl boyunca görülen yağışlar", k: 0 }, { t: "Isınan havanın hafifleyip yükselmesi", k: 0 }, { t: "Konveksiyonel yağış", k: 0 }, { t: "Sağanak şeklinde yağar; sel ve taşkına yol açabilir", k: 0 },
            { t: "Kuzey Anadolu Dağları'nın denize bakan yamaçlarındaki yağışlar", k: 1 }, { t: "Nemli havanın dağ yamacı boyunca yükselmesi", k: 1 }, { t: "Torosların denize bakan yamaçlarındaki yağışlar", k: 1 }, { t: "Orografik yağış", k: 1 }, { t: "Himalayaların güney yamaçlarına yaz musonuyla düşen yağışlar", k: 1 },
            { t: "Sıcak ve soğuk hava kütlelerinin karşılaşması", k: 2 }, { t: "Orta kuşakta etkili olan yağış türü", k: 2 }, { t: "Frontal yağış", k: 2 }, { t: "Sıcak havanın soğuk hava üzerinde yükselmesi", k: 2 },
          ] },
          { tip: "harita", harita: "turkiye", ad: "Türkiye Haritasında Hava ve İklim", acik: "Kitapta adı geçen yeri haritada bul.", noktalar: [
            { ad: "Rize", lon: 40.52, lat: 41.02, s: "Türkiye'de en fazla yağış alan yeri seç.", a: "En çok yağış, Karadeniz kıyılarında kuzeye bakan dağlık kesimlere düşer." },
            { ad: "Iğdır", lon: 44.05, lat: 39.92, s: "Türkiye'de en az yağış alan yerlerden birini seç.", a: "En az yağış alan yerler Iğdır ile Tuz Gölü çevresidir." },
            { ad: "Tuz Gölü çevresi", lon: 33.4, lat: 38.75, s: "Türkiye'de en az yağış alan yerlerden birini seç.", a: "En az yağış alan yerler Iğdır ile Tuz Gölü çevresidir." },
            { ad: "Şanlıurfa", lon: 38.79, lat: 37.16, s: "Yıllık güneşlenme süresi en fazla olan (3.250 saat) illerden birini seç.", a: "Şanlıurfa ve Mardin en fazla güneşlenen illerdir." },
            { ad: "Mardin", lon: 40.74, lat: 37.31, s: "Yıllık güneşlenme süresi en fazla olan (3.250 saat) illerden birini seç.", a: "Şanlıurfa ve Mardin en fazla güneşlenen illerdir." },
            { ad: "Erzurum", lon: 41.27, lat: 39.9, s: "Yükselti nedeniyle sıcaklık ortalamalarının düşük olduğu Kuzeydoğu Anadolu'dan bir ili seç.", a: "Türkiye'de sıcaklığın batıdan doğuya azalmasında yükselti etkilidir." },
            { ad: "Kars", lon: 43.1, lat: 40.6, s: "Yükselti nedeniyle sıcaklık ortalamalarının düşük olduğu Kuzeydoğu Anadolu'dan bir ili seç.", a: "Türkiye'de sıcaklığın batıdan doğuya azalmasında yükselti etkilidir." },
            { ad: "İstanbul Boğazı", lon: 29.05, lat: 41.1, s: "Zaman zaman oluşan sisin deniz ulaşımını aksattığı boğazlardan birini seç." },
            { ad: "Çanakkale Boğazı", lon: 26.4, lat: 40.15, s: "Zaman zaman oluşan sisin deniz ulaşımını aksattığı boğazlardan birini seç." },
            { ad: "Ankara", lon: 32.86, lat: 39.93, s: "Kitaptaki tabloya göre yıllık yağışı 392 mm olan, karasal iklimin görüldüğü başkenti seç.", a: "Ankara'da en yağışlı ay mayıs, en kurak mevsim yazdır." },
            { ad: "Uşak", lon: 29.4, lat: 38.68, s: "Akdeniz ikliminin yer yer hissedildiği ama yükselti ve karasallıkla karasal özelliklerin de görüldüğü illerden birini seç.", a: "Kitapta geçiş bölgesi örneği: Uşak, Afyon ve Kütahya." },
            { ad: "Afyonkarahisar", lon: 30.54, lat: 38.76, s: "Akdeniz ikliminin yer yer hissedildiği ama yükselti ve karasallıkla karasal özelliklerin de görüldüğü illerden birini seç.", a: "Kitapta geçiş bölgesi örneği: Uşak, Afyon ve Kütahya." },
            { ad: "Kütahya", lon: 29.98, lat: 39.42, s: "Akdeniz ikliminin yer yer hissedildiği ama yükselti ve karasallıkla karasal özelliklerin de görüldüğü illerden birini seç.", a: "Kitapta geçiş bölgesi örneği: Uşak, Afyon ve Kütahya." },
          ] },
          { tip: "quiz", ad: "Nem ve Yağış Soruları", acik: "Kısa sorular.", sorular: [
            { s: "Atmosferde sıcaklık ve nem özellikleri benzerlik gösteren geniş hava parçalarına ne ad verilir?", d: "Hava kütlesi", y: ["Cephe", "Basınç merkezi", "Hâkim rüzgâr"] },
            { s: "Isınan havanın hafifleyip yükselerek hızla soğumasıyla oluşan yağışlar hangisidir?", d: "Yükselim (konveksiyonel) yağışları", y: ["Yamaç (orografik) yağışları", "Cephe (frontal) yağışları", "Muson yağışları"] },
            { s: "Nemli hava kütlesinin bir dağ yamacı boyunca yükselerek soğumasıyla oluşan yağışlar hangisidir?", d: "Yamaç (orografik) yağışları", y: ["Yükselim (konveksiyonel) yağışları", "Cephe (frontal) yağışları", "Sağanak yağışlar"] },
            { s: "Sıcak ve soğuk hava kütlelerinin karşılaşma alanı olan orta kuşakta etkili olan yağış türü hangisidir?", d: "Cephe (frontal) yağışları", y: ["Yükselim (konveksiyonel) yağışları", "Yamaç (orografik) yağışları", "Tropikal yağışlar"] },
            { s: "Cephe yağışlarında yükselen hava kütlesi hangisidir?", d: "Daha hafif olan sıcak hava kütlesi", y: ["Daha ağır olan soğuk hava kütlesi", "Her ikisi birlikte", "Hiçbiri; hava alçalır"] },
            { s: "Yaz musonlarının estiği dönemde Himalaya Dağları'nın güney yamaçlarına bol yağış düşmesi hangi yağış türüne örnektir?", d: "Yamaç (orografik) yağışı", y: ["Cephe (frontal) yağışı", "Yükselim (konveksiyonel) yağışı", "Kış musonu yağışı"] },
            { s: "Türkiye'de en fazla yağış alan yer neresidir?", d: "Rize", y: ["Antalya", "Iğdır", "Şanlıurfa"] },
            { s: "Türkiye'de en az yağış alan yerler hangileridir?", d: "Iğdır ile Tuz Gölü çevresi", y: ["Rize ile Artvin", "Trabzon ile Giresun", "Muğla ile Antalya"] },
            { s: "30° enlemleri çevresinde kurak iklim koşullarının yaşanmasının nedeni nedir?", d: "Yüksek basınç etkisiyle havanın alçalması", y: ["Alçak basınç etkisiyle havanın yükselmesi", "Cephe yağışlarının çok olması", "Batı rüzgârlarının yağış bırakması"] },
            { s: "Amazon yağmur ormanlarında yıllık yağış miktarı yaklaşık ne kadardır?", d: "2.000–4.000 mm", y: ["200–400 mm", "392 mm", "50–100 mm"] },
            { s: "Rüzgârların Sahra Çölü'nden Amazon Havzası'na taşıdığı tozların etkisi nedir?", d: "Toprağın mineral içeriğini zenginleştirir", y: ["Yağışı tümüyle engeller", "Ormanları kurutur", "Sıcaklığı 0 °C'un altına düşürür"], a: "Tozlar demir ve fosfor gibi besin maddeleri içerir." },
          ] },
        ],
      },

      /* ===== 3.1.3 İklim Türleri ===== */
      {
        id: "iklim-tipleri", ad: "İklim Türleri", ikon: "🌦️", sayfa: "s. 118–120",
        giris: "Grafiği oku, bitki örtüsüne bak, özelliği düşün: Hangi iklim türü?",
        bilgi: [
          { tip: "tablo", b: "İklim türleri (kitaptaki sınıflandırma)", genis: true, bas: ["Sıcak iklimler", "Ilıman iklimler", "Soğuk iklimler"], sat: [
            ["<i>Tropikal kuşakta görülür; sıcaklık yıl boyu çok değişmez, mevsimler kurak ve yağışlı dönem olarak belirir.</i>", "<i>Dört mevsimin belirgin yaşandığı orta kuşakta (30°–60° enlemleri) görülür.</i>", "<i>Kutuplara yakın alanlarda ve çok yüksek kesimlerde görülür; sıcaklık yıl boyu düşüktür.</i>"],
            ["Ekvatoral iklim", "Akdeniz iklimi", "Tundra (kutup altı) iklimi"],
            ["Savan iklimi", "Okyanusal iklim", "Kutup iklimi"],
            ["Çöl iklimi", "Ilıman karasal (step) iklim", "Yüksek dağ iklimi"],
            ["Muson iklimi", "Sert karasal iklim", ""],
          ] },
          { b: "İklim türleri nasıl belirlenir?", l: [
            "Sıcaklık, basınç, rüzgâr, nem ve yağış gibi değişkenlerin <b>uzun süreli ortalamalarına</b> bakılır; ortalamaların benzer olduğu alanlar aynı iklim bölgesidir (<b>makroklima</b>).",
            "Türleri farklılaştıranlar: enlem ve Dünya'nın hareketleri, karasallık–denizellik, sıcak–soğuk akıntılar ve topoğrafik faktörler (yer şekilleri, yükselti, bakı, dağların uzanışı, eğim).",
            "Çevresinin ortalama koşullarından sapan küçük alanlardaki özel iklim koşullarına <b>mikroklima</b> denir.",
          ] },
          { b: "Sıcaklık ve yağış grafiği nasıl okunur?", genis: true, l: [
            "<b>Kırmızı çizgi</b> aylık ortalama sıcaklığı (sol eksen, °C), <b>mavi sütunlar</b> aylık toplam yağışı (sağ eksen, mm) gösterir.",
            "Kitaptaki örnek <b>Girne (KKTC)</b>: Sıcaklık yıl içinde yaklaşık 10–27 °C arasında değişir; nisan ortalaması 17,5 °C, mayıs yağışı 30 mm'dir.",
            "Yağış dağılımına bak: Girne'de yağış kışın fazla, yazın azdır; yani yıl içindeki dağılım düzensizdir → Akdeniz iklimi.",
            "Sorulacaklar: En sıcak ve en soğuk ay hangisi? En çok yağış hangi mevsimde? En kurak mevsim? Yıllık toplam az mı çok mu (sağ eksene dikkat)?",
          ] },
          { tip: "iklimKartlari" },
          { tip: "harita", b: "İklim türlerinin görüldüğü örnek alanlar", harita: "dunya", etiket: true, noktalar: "iklim" },
          { tip: "tablo", b: "Türkiye'de iklim türleri", genis: true, bas: ["Tür", "Kitaptaki haritada görüldüğü yer"], sat: [
            ["Akdeniz iklimi", "Ege ve Akdeniz kıyıları. Türkiye, mutlak konumuyla Akdeniz iklim kuşağındadır."],
            ["Karadeniz iklimi", "Karadeniz kıyı kuşağı"],
            ["Karasal iklim", "İç Anadolu, Doğu ve Güneydoğu Anadolu'nun büyük bölümü, Trakya'nın iç kesimi"],
            ["Geçiş alanları", "Akdeniz–Karadeniz (Marmara çevresi), Akdeniz–karasal (Uşak, Afyon, Kütahya çevresi), karasal–Karadeniz (Karadeniz'in iç kesimleri), karasal–sert karasal (Kuzeydoğu Anadolu)"],
            ["Neden çeşitli?", "Kısa mesafede değişen yükselti, denizellik–karasallık ve dağların uzanış doğrultusu. Bu yüzden kesin sınır çizilemez; geçiş derecelidir."],
          ] },
        ],
        oyunlar: [
          { tip: "quiz", uret: "iklimGrafik", ad: "Grafik Dedektifi", acik: "Sıcaklık–yağış grafiğine bak, iklim türünü bul.", adet: 11 },
          { tip: "quiz", uret: "iklimOzellik", ad: "Bu Özellik Kimin?", acik: "Verilen özellik hangi iklim türüne ait?", adet: 11 },
          { tip: "quiz", uret: "iklimSahne", ad: "Manzaradan İklime", acik: "Bitki örtüsü ve görünümden iklim türünü tahmin et.", adet: 11 },
          { tip: "harita", harita: "dunya", ad: "İklim Haritası", acik: "Sorulan iklim türünün görüldüğü yeri haritada işaretle.", adet: 11, noktalar: "iklim" },
          { tip: "eslestir", ad: "İklim – Bitki Örtüsü", acik: "İklim türünü doğal bitki örtüsüyle eşleştir.", adet: 7, ciftler: [
            ["Ekvatoral iklim", "Tropikal yağmur ormanları"], ["Savan iklimi", "Yüksek boylu otlar ve seyrek ağaçlar"], ["Muson iklimi", "Kurak mevsimde yaprak döken ormanlar"],
            ["Çöl iklimi", "Kurakçıl otlar ve dikenli çalılar"], ["Akdeniz iklimi", "Maki"], ["Okyanusal iklim", "Yıl boyu yeşil gür çayırlar ve ormanlar"],
            ["Ilıman karasal (step) iklim", "Bozkır"], ["Sert karasal iklim", "Tayga (iğne yapraklı orman)"], ["Tundra (kutup altı) iklimi", "Yosun, liken, bodur çalı"],
            ["Kutup iklimi", "Bitki yok; kalıcı kar ve buz"], ["Yüksek dağ iklimi", "Dağ çayırları; zirvede buzullar"],
          ] },
          { tip: "sinifla", ad: "Sıcak, Ilıman, Soğuk", acik: "İklim türünü kitaptaki gruba yerleştir.", kategoriler: ["Sıcak iklimler", "Ilıman iklimler", "Soğuk iklimler"], ogeler: [
            { t: "Ekvatoral iklim", k: 0 }, { t: "Savan iklimi", k: 0 }, { t: "Çöl iklimi", k: 0 }, { t: "Muson iklimi", k: 0 },
            { t: "Akdeniz iklimi", k: 1 }, { t: "Okyanusal iklim", k: 1 }, { t: "Ilıman karasal (step) iklim", k: 1 }, { t: "Sert karasal iklim", k: 1 },
            { t: "Tundra (kutup altı) iklimi", k: 2 }, { t: "Kutup iklimi", k: 2 }, { t: "Yüksek dağ iklimi", k: 2 },
          ] },
          { tip: "quiz", uret: "iklimKarma", ad: "Büyük İklim Finali", acik: "Grafik, özellik ve manzara soruları karışık. 15 soru!", adet: 15 },
        ],
      },

      /* ===== 3.1.4 İklim Sisteminde Yaşanan Değişiklikler ===== */
      {
        id: "iklim-degisikligi", ad: "İklim Sisteminde Yaşanan Değişiklikler", ikon: "🧊", sayfa: "s. 121–131",
        giris: "İklim hep değişti; ama bugünkü değişimin hızı ve nedeni farklı.",
        bilgi: [
          { tip: "tablo", b: "Küresel iklim değişikliğinin nedenleri", genis: true, bas: ["Doğal faktörler", "İnsan faaliyetleri"], sat: [
            ["<b>Işınımsal etkenler:</b> Yörünge ve eksen eğikliğindeki değişimler Dünya'nın enerji bilançosunu değiştirir; buzul çağlarında rol oynamıştır.", "<b>Sanayi faaliyetleri</b>"],
            ["<b>Atmosferdeki sera gazlarının değişimi:</b> Geçmişte volkanik faaliyetler ve biyolojik aktivitelerle değişmiştir.", "<b>Bitki örtüsünün tahrip edilmesi</b>"],
            ["<b>Tektonik hareketler:</b> Kıta ve okyanusların konumunu değiştirir (Hindistan levhasının kuzeye kayması, Panama su yolunun kapanması).", "<b>Ulaşım faaliyetleri</b>"],
          ] },
          { b: "Sera etkisi", l: [
            "Atmosferde ısıyı tutan su buharı, karbondioksit ve metan gibi gazlara <b>sera gazı</b>, ısının bu gazlarla atmosferde tutulmasına <b>sera etkisi</b> denir.",
            "Dünya'nın ortalama sıcaklığı <b>15 °C</b>'tur; sera etkisi olmasaydı <b>−18 °C</b> olurdu.",
            "Sanayi Devrimi sonrası artan fosil yakıt kullanımı etkiyi küresel boyuta taşımıştır. Bu döneme <b>Antroposen (İnsan Çağı)</b> denir.",
            "2019'da insan kaynaklı emisyonların payı: enerji tedariki %33, sanayi %24, tarım-ormancılık ve arazi kullanımı %22, ulaşım %15, konutlar %6.",
          ] },
          { b: "Geçmişten izler", l: [
            "Kanıtlar: fosiller, tortullar, okyanus tabanı çökelleri, relikt bitkiler, ağaçların yaş halkaları, taraçalar, buzul örtüleri ve buzul şekilleri.",
            "Yaklaşık 2,5 milyon yıl önce başlayıp 10 bin yıl önce biten dönemde 21 kez buzul çağı yaşanmıştır; son buzul çağı 21 bin yıl önce en şiddetli dönemine ulaşmıştır.",
            "Son buzul çağında deniz seviyeleri düşmüş, iç kesimlerde göllerin seviyesi yükselmiştir (Hazar Denizi ile Karadeniz birleşmiştir).",
            "Eksen eğikliği yaklaşık 42 bin yıllık süreçte 22,1° ile 24,5° arasında değişir.",
          ] },
          { b: "Bugün görülen etkiler", l: [
            "XX. yüzyılda dünya genelinde sıcaklık <b>0,74 °C</b> yükselmiştir.",
            "Kriyosfer küçülüyor: kar örtüsü, deniz buzları, permafrost ve buzulların alanı ile hacmi değişiyor.",
            "Okyanuslar ısınıyor; ısınan su genleşerek deniz seviyesini yükseltiyor.",
            "Bitkilerin yaprak çıkarma ve çiçek açma tarihleri değişiyor; kasırga, sel, kuraklık, sıcak hava dalgası gibi ekstrem olaylar artıyor.",
          ] },
          { b: "Geleceğe yönelik öngörüler", l: [
            "Sera gazları 2000 yılı düzeyinde tutulsa bile küresel sıcaklığın her on yılda 0,1 °C artacağı hesaplanmaktadır.",
            "Türkiye ve çevresinde 2071–2080 ortalamasının 1961–1990 ortalamasından 4–5 °C fazla olacağı tahmin edilmektedir.",
            "2080'e kadar Ege ve Akdeniz kıyılarında yağışın azalacağı, Karadeniz kıyılarında artacağı belirtilmektedir.",
            "Deniz seviyesinin 2100'e kadar 28 cm–2 m yükselebileceği hesaplanmaktadır; Maldivler gibi alçak adalar sular altında kalabilir.",
            "Kuraklaşan bölgelerden göç: 2005–2050 arasında iklim mültecisi sayısının 100 milyona yaklaşacağı öngörülmektedir.",
          ] },
        ],
        oyunlar: [
          { tip: "sinifla", ad: "Doğal mı, İnsan Kaynaklı mı?", acik: "İklim değişikliği nedenini doğru gruba yerleştir.", kategoriler: ["Doğal faktör", "İnsan faaliyeti"], ogeler: [
            { t: "Yörünge ve eksen eğikliğindeki değişimler", k: 0 }, { t: "Geçmiş çağlardaki volkanik faaliyetler", k: 0 }, { t: "Levha hareketleriyle kıtaların yer değiştirmesi", k: 0 },
            { t: "Hindistan levhasının kuzeye kayması", k: 0 }, { t: "Panama'daki doğal su yolunun kapanması", k: 0 }, { t: "Işınımsal etkenler", k: 0 },
            { t: "Sanayi faaliyetleri", k: 1 }, { t: "Bitki örtüsünün tahrip edilmesi", k: 1 }, { t: "Ulaşım faaliyetleri", k: 1 },
            { t: "Fosil yakıt kullanımının artması", k: 1 }, { t: "Enerji üretimi", k: 1 }, { t: "Kentleşme", k: 1 },
          ] },
          { tip: "sirala", ad: "Emisyon Sıralaması", acik: "2019'daki insan kaynaklı sera gazı emisyonlarını payı en büyük olandan en küçüğe doğru sırala.", sira: ["Enerji tedarik sektörü", "Sanayi", "Tarım, ormancılık ve diğer arazi kullanımı", "Ulaşım", "Konutlar"] },
          { tip: "eslestir", ad: "Sayılarla İklim Değişikliği", acik: "Bilgiyi doğru sayıyla eşleştir.", adet: 7, ciftler: [
            ["Dünya'nın ortalama sıcaklığı", "15 °C"], ["Sera etkisi olmasaydı ortalama sıcaklık", "−18 °C"],
            ["XX. yüzyıldaki küresel sıcaklık artışı", "0,74 °C"], ["Son buzul çağının sona ermesi", "Yaklaşık 10 bin yıl önce"],
            ["Son buzul çağının en şiddetli dönemi", "21 bin yıl önce"], ["Eksen eğikliğinin değişim aralığı", "22,1° – 24,5°"],
            ["2050'ye kadar öngörülen iklim mültecisi sayısı", "Yaklaşık 100 milyon"], ["Türkiye ve çevresi için 2071–2080 ısınma öngörüsü", "4–5 °C"],
            ["Enerji tedarik sektörünün 2019 emisyon payı", "%33"],
          ] },
          { tip: "quiz", ad: "İklim Değişikliği Soruları", acik: "Nedenler, etkiler, öngörüler.", sorular: [
            { s: "İklim özelliklerinde küresel çapta meydana gelen değişimlere ne ad verilir?", d: "Küresel iklim değişikliği", y: ["Mikroklima", "Kentsel ısı adası", "Sera etkisi"] },
            { s: "Isının su buharı, karbondioksit ve metan gibi gazların etkisiyle atmosferde tutulmasına ne denir?", d: "Sera etkisi", y: ["Albedo", "Coriolis etkisi", "Kentsel ısı adası"] },
            { s: "Sera etkisi olmasaydı Dünya'nın ortalama sıcaklığı kaç derece olurdu?", d: "−18 °C", y: ["15 °C", "0 °C", "−74 °C"], a: "Bugünkü ortalama sıcaklık 15 °C'tur." },
            { s: "İnsanın iklim üzerindeki etkisini yerel ölçekten küresel boyuta taşıyan gelişme hangisidir?", d: "Sanayi Devrimi sonrası artan fosil yakıt kullanımı", y: ["Tarımın başlaması", "Halk takvimlerinin oluşturulması", "Meteoroloji istasyonlarının kurulması"] },
            { s: "Artan insan faaliyetlerinin sera gazı birikimini artırdığı döneme ne ad verilir?", d: "Antroposen (İnsan Çağı)", y: ["Buzul Çağı", "Ekinoks", "Makroklima"] },
            { s: "Güney Kutbu'na yakınken kuzeye kayan ve üzerindeki buzullar eriyen Hindistan levhası, iklim değişikliğinin hangi nedenine örnektir?", d: "Tektonik hareketler", y: ["Işınımsal etkenler", "Sanayi faaliyetleri", "Ulaşım faaliyetleri"] },
            { s: "Yörünge ve eksen eğikliğindeki değişimler hangi doğal faktör grubunda yer alır?", d: "Işınımsal etkenler", y: ["Tektonik hareketler", "Sera gazlarındaki değişim", "Bitki örtüsünün tahribi"], a: "Bu değişimler özellikle buzul çağlarının ortaya çıkmasında rol oynamıştır." },
            { s: "Fosiller, ağaçların yaş halkaları, buzul örtüleri ve okyanus tabanı çökelleri bilim insanlarınca ne için kullanılır?", d: "Geçmişteki iklim değişimlerini araştırmak için", y: ["Günlük hava tahmini yapmak için", "Rüzgâr hızını ölçmek için", "Deprem zamanını belirlemek için"] },
            { s: "Son buzul çağında deniz seviyeleri nasıl değişmiştir?", d: "Düşmüştür", y: ["Yükselmiştir", "Değişmemiştir", "Önce yükselip sonra sabit kalmıştır"], a: "İç kesimlerde ise buharlaşma azaldığı için göl seviyeleri yükselmiş; Hazar Denizi ile Karadeniz birleşmiştir." },
            { s: "XX. yüzyılda sera gazlarının artmasıyla dünya genelinde sıcaklık ne kadar yükselmiştir?", d: "0,74 °C", y: ["0,1 °C", "4–5 °C", "15 °C"] },
            { s: "Küresel sıcaklık artışının etkilerinin en belirgin hissedildiği iklim sistemi bileşenlerinden biri hangisidir?", d: "Kriyosfer", y: ["Litosfer", "Termosfer", "Ekzosfer"], a: "Kar örtüsü, deniz buzları, permafrost ve buzulların alanı ile hacmi değişmektedir." },
            { s: "Okyanus sularının ısınması deniz seviyesini nasıl etkiler?", d: "Su genleşip hacmi arttığı için deniz seviyesi yükselir", y: ["Su büzüldüğü için deniz seviyesi düşer", "Hiç etkilemez", "Yalnızca göllerin seviyesini düşürür"] },
            { s: "Öngörülere göre 2080 yılına kadar Türkiye'de yağış nasıl değişecektir?", d: "Ege ve Akdeniz kıyılarında azalacak, Karadeniz kıyılarında artacak", y: ["Her yerde artacak", "Her yerde azalacak", "Karadeniz'de azalacak, Akdeniz'de artacak"] },
            { s: "Deniz seviyesinin yükselmesiyle büyük oranda sular altında kalacağı öngörülen, yükseltisi çok az olan adalar hangisidir?", d: "Maldivler", y: ["Asor Adaları", "İzlanda", "Grönland"] },
            { s: "2019'da insan kaynaklı sera gazı emisyonlarında en büyük pay hangi sektöre aittir?", d: "Enerji tedarik sektörü (%33)", y: ["Ulaşım (%15)", "Konutlar (%6)", "Sanayi (%24)"] },
          ] },
        ],
      },
    ],
  };
})();

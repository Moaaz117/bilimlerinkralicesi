/* 10. sınıf Coğrafya – 1., 2. ünite ve 3. ünitenin 3.1–3.4 konuları (devamı veri-10-b.js) */
(function () {
  const CA = window.CA;

  const FAYLAR = [
    { ad: "Kuzey Anadolu Fayı", renk: "#c4423a", yol: [[41.0, 39.3], [39.5, 39.75], [36.95, 40.6], [34.0, 41.0], [31.6, 40.75], [30.4, 40.7], [29.5, 40.72], [28.0, 40.75], [26.6, 40.6]] },
    { ad: "Doğu Anadolu Fayı", renk: "#7b3fa0", yol: [[41.0, 39.3], [40.5, 38.9], [39.4, 38.5], [38.6, 38.2], [37.3, 37.6], [36.85, 37.38], [36.3, 36.3]] },
    { ad: "Batı Anadolu grabenleri (Bakırçay, Gediz, K. Menderes, B. Menderes)", renk: "#d9652a", yol: [[27.3, 38.62], [28.9, 38.4]] },
    { renk: "#d9652a", yol: [[27.4, 37.82], [28.9, 37.92]] },
    { renk: "#d9652a", yol: [[27.0, 39.1], [27.7, 39.2]] },
    { renk: "#d9652a", yol: [[27.4, 38.2], [28.2, 38.22]] },
  ];
  const VOLKANLAR = [
    { ad: "Büyük Ağrı", lon: 44.3, lat: 39.7, s: "Türkiye'nin en yüksek dağı olan volkan konisini bul." },
    { ad: "Tendürek", lon: 43.87, lat: 39.36, s: "Ağrı Dağı ile Van Gölü arasında yer alan Tendürek'i bul." },
    { ad: "Süphan", lon: 42.83, lat: 38.93, s: "Van Gölü'nün kuzey kıyısında yükselen Süphan'ı bul." },
    { ad: "Nemrut", lon: 42.23, lat: 38.62, s: "Van Gölü'nün batısındaki, kalderası ve krater gölüyle ünlü Nemrut'u bul." },
    { ad: "Erciyes", lon: 35.45, lat: 38.53, s: "Kayseri yakınındaki, İç Anadolu'nun en yüksek volkan konisi Erciyes'i bul." },
    { ad: "Hasan Dağı", lon: 34.17, lat: 38.13, s: "Aksaray yakınındaki Hasan Dağı'nı bul." },
    { ad: "Karadağ", lon: 33.14, lat: 37.4, s: "Karaman'daki Karadağ'ı bul." },
    { ad: "Kula", lon: 28.52, lat: 38.58, s: "Batı Anadolu'da, Manisa'daki genç volkan konilerinin bulunduğu Kula'yı bul." },
  ];

  CA.siniflar[10] = {
    ad: "10. Sınıf",
    ozet: "Coğrafi bakış, CBS, levha tektoniği ve yeryüzü şekilleri; yerleşmeler, ekonomik sektörler, afetler ve Türk kültürünün mekânsal özellikleri.",
    uniteler: [
      /* ------------------------------------------------------------ 1 */
      {
        ad: "Coğrafyanın Doğası",
        konular: [
          {
            id: "cografi-bakis", ad: "Coğrafi Bakış", ikon: "🔎", sayfa: "s. 17–22",
            giris: "“Nerede? Neden orada? Nasıl?” sorularıyla dünyayı okumak.",
            bilgi: [
              { b: "Coğrafi bakış nedir?", m: "Olay ve olguları <b>mekânsal bağlamda</b> ele alan; dağılımlarını, nedenlerini ve sonuçlarını yerel, bölgesel ve küresel boyutlarda değerlendiren analitik düşünme biçimidir. Mekân yalnızca fiziksel alan değil; ilişkiler, süreçler ve örüntüler bütünüdür." },
              { b: "Bileşenleri", l: ["Mekânsal düşünme", "Ölçek bilinci", "Yer ve mekân algısı", "İnsan–çevre etkileşimi", "Coğrafi bağlantılar"], m: "Bu bileşenler <b>mekân okuryazarlığının</b> temelidir. Anahtar kavramlar: konum, dağılış, mekân, değişim, zaman, hareket." },
              { b: "Klasik örnek: Soho kolera salgını (Londra, 1854)", m: "Can kaybı yaşanan alanların doğal ve beşerî özellikleri incelendi; salgının kaynağının içme suyu kuyuları olabileceği sonucuna varıldı. Kuyunun kullanımı durdurularak salgının yayılması önlendi." },
              { b: "Örnek olay: Marmara Gölü'nün kuruması", genis: true, l: [
                "<b>Konum:</b> Manisa; Salihli, Gölmarmara ve Ahmetli arası. Gediz Nehri'nin alüvyonlarıyla oluşmuş <b>alüvyon set gölü</b>; derinlik 3–4 m.",
                "<b>Müdahale:</b> 1938–1945 arasında set yapılarak Gediz Havzası için rezervuara dönüştürüldü.",
                "<b>Katkıları:</b> 40.000 hektar tarım alanının sulanması, sulak alan tescili (2017), tepeli pelikanın üreme alanı, yaklaşık 2.700 kişiye gelir.",
                "<b>Kuruma nedenleri:</b> Besleyen kaynakların azalması, sulama için çekilen suyun artması, kuraklık. Göl 2022'de tamamen kurudu.",
                "<b>Sonuçları:</b> Su kalitesinin düşmesi ve balıkçılığın çökmesi, çekilme alanlarında tarımın biyoçeşitliliği tahrip etmesi, arazi paylaşımı yüzünden toplumsal gerginlik.",
              ] },
              { tip: "tablo", b: "Marmara Gölü'nün su bütçesi (milyon m³)", bas: ["Yıl", "Girdi", "Çıktı", "Sonuç"], sat: [["2012", "195,2", "187,48", "+7,72"], ["2017", "31,65", "111,63", "−79,98"]] },
            ],
            oyunlar: [
              { tip: "sinifla", ad: "Marmara Gölü Dosyası", acik: "İfade gölün kurumasının nedeni mi, sonucu mu, yoksa gölün sağladığı katkı mı?", kategoriler: ["Kuruma nedeni", "Kurumanın sonucu", "Gölün katkısı"], ogeler: [
                { t: "Gölü besleyen kaynakların azalması", k: 0 }, { t: "Sulama için çekilen su miktarının artması", k: 0 }, { t: "Kuraklık", k: 0 },
                { t: "Su kalitesinin düşmesi ve balık hastalıkları", k: 1 }, { t: "Çekilme alanlarında tarım yapılmasıyla biyoçeşitliliğin zarar görmesi", k: 1 }, { t: "Arazi paylaşımı nedeniyle toplumsal gerginlik", k: 1 },
                { t: "40.000 hektar tarım alanının sulanması", k: 2 }, { t: "Tepeli pelikana üreme alanı olması", k: 2 }, { t: "Yaklaşık 2.700 kişiye gelir sağlaması", k: 2 },
              ] },
              { tip: "quiz", ad: "Coğrafi Bakış Soruları", acik: "Kavramları ve örnek olayları hatırla.", sorular: [
                { s: "Coğrafi bakış, dünyayı hangi sorularla anlamaya çalışır?", d: "Nerede? Neden orada? Nasıl?", y: ["Kim? Ne zaman? Kaç tane?", "Ne kadar? Kime göre? Hangisi?", "Kim yaptı? Kimden önce? Kaç yılda?"] },
                { s: "1854 Soho kolera salgınında salgının kaynağı nasıl bulundu?", d: "Can kayıplarının mekânsal dağılışı incelenerek içme suyu kuyusuna ulaşıldı", y: ["Hastalara tek tek ilaç denenerek", "Uydu görüntüleri incelenerek", "Hava sıcaklıkları karşılaştırılarak"] },
                { s: "Marmara Gölü oluşumu bakımından hangi tür göldür?", d: "Alüvyon set gölü", y: ["Krater gölü", "Buzul gölü", "Karstik göl"], a: "Gediz Nehri'nin taşıdığı alüvyonlarla oluşmuştur." },
                { s: "Marmara Gölü hangi yıl tamamen kurumuştur?", d: "2022", y: ["1945", "2002", "2012"] },
                { s: "2017 yılında gölün su bütçesi için hangisi doğrudur?", d: "Çıkan su, giren sudan yaklaşık 80 milyon m³ fazladır", y: ["Giren su çıkandan fazladır", "Girdi ve çıktı eşittir", "Göle hiç su girmemiştir"], a: "Girdi 31,65 – çıktı 111,63 = −79,98 milyon m³." },
                { s: "Hangisi coğrafi bakışın bileşenlerinden biri değildir?", d: "Ezber bilgisi", y: ["Ölçek bilinci", "İnsan–çevre etkileşimi", "Mekânsal düşünme"] },
              ] },
            ],
          },
        ],
      },
      /* ------------------------------------------------------------ 2 */
      {
        ad: "Mekânsal Bilgi Teknolojileri",
        konular: [
          {
            id: "cbs", ad: "CBS ve Uzaktan Algılama", ikon: "🛰️", sayfa: "s. 31–36",
            giris: "Mekânsal veriyi toplayan, analiz eden ve görüntüleyen teknolojiler nerelerde kullanılır?",
            bilgi: [
              { b: "CBS ve uzaktan algılama", m: "Mekânsal verilerden elde edilen coğrafi bilgilerin <b>toplanması, analizi, görüntülenmesi ve kullanılmasını</b> sağlayan teknolojilerdir." },
              { tip: "tablo", b: "Uygulama alanları", genis: true, bas: ["Alan", "Kullanım örnekleri"], sat: [
                ["Çevresel analiz", "Doğal kaynak yönetimi, arazi kullanımı değişimi, ormansızlaşma, çölleşme, afet riski"],
                ["Tarım", "Tarım alanı izleme, bitki örtüsü analizi, verimlilik, su kullanımı optimizasyonu"],
                ["Şehir yönetimi", "Kentsel büyüme izleme, altyapı yönetimi, ulaşım planlaması"],
                ["Su kaynakları", "Su kalitesi izleme, su kaynaklarını haritalama, su arzı planlama"],
                ["Çevre koruma", "Habitat ve biyoçeşitlilik izleme"],
                ["Afet yönetimi", "Afet izleme, zarar belirleme, acil müdahale koordinasyonu"],
              ] },
              { b: "AYDES nedir?", m: "<b>Afet Yönetim ve Karar Destek Sistemi.</b> AFAD'ın geliştirdiği, web tabanlı, mekânsal bilgi teknolojileriyle entegre sistemdir; Türkiye Afet Müdahale Planı'nın (TAMP) bilişim altyapısıdır." },
              { tip: "tablo", b: "AYDES'in üç bileşeni", genis: true, bas: ["Bileşen", "Görevi"], sat: [
                ["Olay Komuta Sistemi", "Hazırlık, planlama ve müdahale süreçlerini tek sistemde yönetir; nakliye, kaynak ve talep yönetimi; ekiplere SMS ve e-posta bildirimi"],
                ["Mekânsal Bilgi Sistemi", "CBS ile afet öncesi, sırası ve sonrasında veriye hızlı ulaşım, mekânsal sorgu ve analiz, hızlı karar"],
                ["İyileştirme Sistemi", "Afet sonrası hasar tespiti, hak sahipliği, yer seçimi; mobil uygulamalarla sahadan konumlu veri toplama"],
              ] },
              { b: "Dikkat", m: "Mekânsal uygulamalar konum gibi <b>kişisel veriler</b> içerebilir; dijital araçlar bilinçli ve güvenli kullanılmalıdır." },
            ],
            oyunlar: [
              { tip: "eslestir", ad: "Nerede Kullanılır?", acik: "Uygulama alanını kullanım örneğiyle eşleştir.", ciftler: [
                ["Çevresel analiz", "Ormansızlaşma ve çölleşmenin izlenmesi"], ["Tarım", "Bitki örtüsü analizi ve verimlilik takibi"],
                ["Şehir yönetimi", "Kentsel büyümenin izlenmesi, ulaşım planlaması"], ["Su kaynakları", "Su kalitesinin izlenmesi, su arzı planlaması"],
                ["Çevre koruma", "Habitat ve biyoçeşitlilik izleme"], ["Afet yönetimi", "Zarar belirleme ve acil müdahale koordinasyonu"],
              ] },
              { tip: "sinifla", ad: "AYDES'in Hangi Bileşeni?", acik: "Görevi doğru AYDES bileşenine yerleştir.", kategoriler: ["Olay Komuta Sistemi", "Mekânsal Bilgi Sistemi", "İyileştirme Sistemi"], ogeler: [
                { t: "Ekiplere SMS ve e-posta ile bildirim gönderme", k: 0 }, { t: "Nakliye, kaynak ve talep yönetimi", k: 0 }, { t: "Müdahale süreçlerini tek sistemde yönetme", k: 0 },
                { t: "Mekânsal sorgu ve analiz yapma", k: 1 }, { t: "CBS ile veriye hızlı ulaşma ve yeni bilgi üretme", k: 1 },
                { t: "Afet sonrası hasar tespiti", k: 2 }, { t: "Hak sahipliği işlemleri", k: 2 }, { t: "Yeni yerleşim için yer seçimi", k: 2 }, { t: "Mobil uygulamayla sahadan konumlu veri toplama", k: 2 },
              ] },
              { tip: "quiz", ad: "CBS Soruları", acik: "Kısa sorular.", sorular: [
                { s: "AYDES'i hangi kurum geliştirmiştir?", d: "AFAD", y: ["MTA", "TÜİK", "DSİ"] },
                { s: "AYDES, hangi planın bilişim altyapısını oluşturur?", d: "Türkiye Afet Müdahale Planı (TAMP)", y: ["Kalkınma Planı", "İmar Planı", "Çevre Düzeni Planı"] },
                { s: "Bir kentin son 30 yılda ne kadar büyüdüğünü belirlemek için en uygun yöntem hangisidir?", d: "Farklı yıllara ait uydu görüntülerini karşılaştırmak", y: ["Anket yapmak", "Sıcaklık ölçmek", "Toprak örneği almak"] },
                { s: "Konum paylaşan uygulamalar kullanılırken en çok neye dikkat edilmelidir?", d: "Kişisel verilerin güvenliğine", y: ["Ekran parlaklığına", "Harita ölçeğine", "Yön okuna"] },
                { s: "Rekolte (ürün miktarı) tahmini CBS'nin hangi uygulama alanına girer?", d: "Tarım", y: ["Afet yönetimi", "Şehir yönetimi", "Arkeoloji"] },
              ] },
            ],
          },
          {
            id: "mekansal-veri", ad: "Mekânsal Verilerin Haritaya Aktarılması", ikon: "📌", sayfa: "s. 37",
            giris: "Nokta, çizgi, alan: Her veri haritada kendi sembolüyle gösterilir.",
            bilgi: [
              { b: "İki tür veri", l: ["<b>Mekânsal veri:</b> Bir özelliğin konumunu, yani nerede olduğunu ifade eder.", "<b>Mekânsal olmayan veri:</b> Konumu belli bir özellik hakkındaki tanıtıcı bilgidir (ör. bir okulun öğrenci sayısı)."] },
              { tip: "tablo", b: "Vektör veride üç sembol", bas: ["Sembol", "Ne için?", "Örnek"], sat: [
                ["Nokta", "Şekli ve sınırları küçük olan veriler", "Okul, ev, lokanta, köy, istasyon"],
                ["Çizgi", "Uzunluğu öne çıkan veriler", "Yol, akarsu, demir yolu"],
                ["Alan", "Belirli bir yüzey kaplayan veriler", "Göl, orman, toprak türleri"],
              ] },
              { b: "Harita oluşturma adımları", l: ["1. Amacı belirle.", "2. Amaca uygun mekânsal verileri topla.", "3. Verileri nokta, çizgi ve alana göre tasnif et.", "4. Sembolleri kullanarak haritayı oluştur.", "5. Diğer çalışmalarla karşılaştırıp güncelle."] },
            ],
            oyunlar: [
              { tip: "sinifla", ad: "Nokta, Çizgi, Alan", acik: "Veriyi haritada hangi sembolle gösterirsin?", kategoriler: ["Nokta", "Çizgi", "Alan"], ogeler: [
                { t: "Okul", k: 0 }, { t: "Lokanta", k: 0 }, { t: "Tren istasyonu", k: 0 }, { t: "Köy", k: 0 },
                { t: "Kara yolu", k: 1 }, { t: "Akarsu", k: 1 }, { t: "Demir yolu", k: 1 },
                { t: "Göl", k: 2 }, { t: "Orman", k: 2 }, { t: "Toprak türleri", k: 2 },
              ] },
              { tip: "sinifla", ad: "Mekânsal mı, Değil mi?", acik: "Veri bir konumu mu anlatıyor, yoksa konumu belli bir şeyi mi tanıtıyor?", kategoriler: ["Mekânsal veri", "Mekânsal olmayan veri"], ogeler: [
                { t: "Okulun koordinatları", k: 0 }, { t: "Akarsuyun haritadaki güzergâhı", k: 0 }, { t: "Gölün kapladığı alanın sınırları", k: 0 }, { t: "Hastanenin adresi ve konumu", k: 0 },
                { t: "Okulun öğrenci sayısı", k: 1 }, { t: "Gölün adı", k: 1 }, { t: "Yolun yapım yılı", k: 1 }, { t: "Hastanenin yatak kapasitesi", k: 1 },
              ] },
              { tip: "sirala", ad: "Harita Yapım Sırası", acik: "Harita oluşturma adımlarını sırala.", sira: ["Amacı belirle", "Amaca uygun mekânsal verileri topla", "Verileri nokta, çizgi ve alan olarak tasnif et", "Sembolleri kullanarak haritayı oluştur", "Diğer çalışmalarla karşılaştır ve güncelle"] },
            ],
          },
        ],
      },
      /* ------------------------------------------------------------ 3 */
      {
        ad: "Doğal Sistemler ve Süreçler",
        konular: [
          {
            id: "levha-tektonigi", ad: "Dünya'nın İç Yapısı ve Levha Hareketleri", ikon: "🌐", sayfa: "s. 48–57",
            giris: "Yer kabuğu, manto üzerindeki akıntılarla hareket eden levhalardan oluşur.",
            bilgi: [
              { tip: "tablo", b: "Dünya'nın katmanları (dıştan içe)", bas: ["Katman", "Özellik"], sat: [
                ["Kıtasal kabuk (Sial)", "Katı; daha hafif"], ["Okyanusal kabuk (Sima)", "Katı; daha yoğun"],
                ["Üst manto (Astenosfer)", "Eriyik; yaklaşık 70 km'den başlar"], ["Alt manto", "2.900 km'ye kadar"],
                ["Dış çekirdek", "Eriyik; 5.100 km'ye kadar"], ["İç çekirdek", "Katı; merkez 6.378 km"],
              ] },
              { b: "İki kuram", l: ["<b>Kıtaların kayması (Alfred Wegener, 1915):</b> Kıtaların hareket ettiğini savundu. Kanıtı: kıta kenarlarının yapboz gibi uyması. Eksiği: neden hareket ettiklerini açıklayamadı.", "<b>Levha tektoniği (1960 sonrası):</b> Okyanus tabanı yayılmasından yola çıkarak hareketin nedenini açıkladı: mantodaki <b>konveksiyonel akıntılar</b>."] },
              { b: "Kavramlar", l: ["<b>Levha:</b> Yer kabuğunu oluşturan farklı büyüklükteki parçalar.", "<b>Fay:</b> Levhalardaki kırık hatları.", "<b>Tektonizma:</b> Levhaların yatay, dikey ve yanal hareketleri ile bunlara bağlı süreçler.", "<b>Pangea:</b> Tek süper kıta; parçalanınca Laurasia ve Gondwana, aralarında Tethys Denizi oluştu.", "Okyanusal levhalar: Pasifik, Nazka. Kıtasal levhalar: Avrasya, Afrika."] },
              { tip: "tablo", b: "Levha hareketleri", genis: true, bas: ["Hareket", "Süreç", "Oluşan şekiller", "Örnek"], sat: [
                ["Ayrılma (uzaklaşma)", "Levha kırılır, parçalar ters yöne gider; deniz tabanı yayılır", "Rift vadisi, dar deniz, okyanus ortası sırtı", "Doğu Afrika Rift Hattı, Kızıldeniz, Orta Atlantik Sırtı"],
                ["Yanal kayma (transform)", "Levhalar sürtünerek ters yönde kayar", "Şiddetli depremler", "Kuzey Amerika'nın batısı"],
                ["Yaklaşma (çarpışma)", "Yoğun okyanusal kabuk hafif kıtasal kabuğun altına dalar; tortullar kıvrılıp yükselir", "Hendek, orojenik dağ, volkan konisi, ada yayı", "Hint–Avrasya (Himalayalar), Nazka–Güney Amerika (And)"],
              ] },
              { b: "Yaklaşmanın üç türü", l: ["Okyanusal–okyanusal: Pasifik–Filipin", "Kıtasal–kıtasal: Hint–Avrasya", "Kıtasal–okyanusal: Güney Amerika–Nazka"] },
              { b: "Okyanus tabanı ve kalkanlar", l: ["<b>Okyanus havzaları:</b> Okyanus ortası sırtları, hendekler, abisal düzlükler.", "<b>Kalkanlar:</b> Kıtaların çekirdeği; çok eski, aşınarak alçalmış sert araziler (Kanada, Baltık, Afrika, Brezilya, Hindistan, Avustralya, Angara, Grönland)."] },
            ],
            oyunlar: [
              { tip: "sirala", ad: "Yerin Merkezine Yolculuk", acik: "Katmanları dıştan içe doğru sırala.", sira: ["Yer kabuğu (Sial ve Sima)", "Üst manto (Astenosfer)", "Alt manto", "Dış çekirdek", "İç çekirdek"] },
              { tip: "sinifla", ad: "Levhalar Ne Yapıyor?", acik: "Şekli veya örneği doğru levha hareketine yerleştir.", kategoriler: ["Ayrılma", "Yanal kayma", "Yaklaşma"], ogeler: [
                { t: "Rift vadisi", k: 0 }, { t: "Okyanus ortası sırtı", k: 0 }, { t: "Kızıldeniz", k: 0 }, { t: "Doğu Afrika Rift Hattı", k: 0 }, { t: "Deniz tabanı yayılması", k: 0 },
                { t: "Kuzey Amerika'nın batısı", k: 1 }, { t: "Levhaların sürtünerek ters yönde kayması", k: 1 },
                { t: "Derin deniz hendeği", k: 2 }, { t: "Himalayalar", k: 2 }, { t: "Ada yayı", k: 2 }, { t: "Dalma-batma", k: 2 }, { t: "And Dağları", k: 2 },
              ] },
              { tip: "harita", harita: "dunya", ad: "Levha Sınırları Haritası", acik: "Tanımı verilen yeri dünya haritasında bul.", noktalar: [
                { ad: "Doğu Afrika Rift Hattı", lon: 36, lat: -3, s: "Bir kıtanın ayrılmaya başladığı rift vadisini (Doğu Afrika) bul." },
                { ad: "Kızıldeniz", lon: 38, lat: 20, s: "Levhaların ayrılmasıyla oluşmuş dar denizi (Kızıldeniz) bul." },
                { ad: "Orta Atlantik Sırtı", lon: -40, lat: 30, s: "Okyanus ortası sırtını bul." },
                { ad: "Himalayalar", lon: 84, lat: 28, s: "Kıtasal–kıtasal levha çarpışmasıyla yükselen sıradağları bul." },
                { ad: "And Dağları", lon: -70, lat: -20, s: "Okyanusal Nazka Levhası'nın kıtanın altına dalmasıyla oluşan dağları bul." },
                { ad: "Kuzey Amerika'nın batısı", lon: -120, lat: 36, s: "Yanal (transform) levha hareketinin tipik görüldüğü alanı bul." },
                { ad: "Pasifik–Filipin levha sınırı", lon: 142, lat: 15, s: "Okyanusal–okyanusal levha yaklaşmasının görüldüğü alanı bul." },
              ] },
              { tip: "quiz", ad: "Tektonik Soruları", acik: "Kuramlar ve kavramlar.", sorular: [
                { s: "Kıtaların kayması kuramını ortaya atan bilim insanı kimdir?", d: "Alfred Wegener", y: ["Charles Darwin", "Isaac Newton", "Alexander von Humboldt"] },
                { s: "Wegener'in kuramının en önemli eksiği neydi?", d: "Kıtaların neden hareket ettiğini açıklayamaması", y: ["Kıtaların hareketsiz olduğunu savunması", "Fosilleri hiç dikkate almaması", "Okyanusları yok sayması"] },
                { s: "Levhaların hareket etmesinin temel nedeni nedir?", d: "Mantodaki konveksiyonel akıntılar", y: ["Ay'ın çekim gücü", "Rüzgârlar", "Okyanus akıntıları"] },
                { s: "Tüm kıtaların bir arada olduğu süper kıtaya ne ad verilir?", d: "Pangea", y: ["Tethys", "Gondwana", "Laurasia"] },
                { s: "Yaklaşan iki levhadan hangisi diğerinin altına dalar?", d: "Daha yoğun olan okyanusal levha", y: ["Daha hafif olan kıtasal levha", "Her zaman büyük olan", "Her zaman kuzeydeki"] },
                { s: "Aşağıdakilerden hangisi okyanusal levhadır?", d: "Nazka", y: ["Avrasya", "Afrika", "Arabistan"] },
                { s: "Kıtaların çekirdeğini oluşturan, çok eski ve aşınmış sert arazilere ne denir?", d: "Kalkan", y: ["Hendek", "Rift", "Abisal düzlük"] },
              ] },
            ],
          },
          {
            id: "daglar-volkanlar", ad: "Dağ Oluşumu ve Volkanizma", ikon: "🌋", sayfa: "s. 56–63",
            giris: "Tabakalar kıvrılır, kırılır; magma kimi zaman yüzeye çıkar, kimi zaman derinde katılaşır.",
            bilgi: [
              { tip: "tablo", b: "Genç ve yaşlı dağ kuşakları", bas: ["Kuşak", "Yaş", "Özellik", "Örnek"], sat: [
                ["Genç", "Son 100 milyon yıl", "Yüksek, dik yamaçlı", "Alp–Himalaya, Kayalık, And"],
                ["Yaşlı", "250–400 milyon yıl önce", "Aşınmış, alçalmış", "Appalaş, İskandinav, Ural"],
              ] },
              { b: "Kıvrım ve kırık dağları", l: ["<b>Kıvrım dağları:</b> Sıkışan tortul tabakalar kıvrılarak yükselir. Yüksekte kalan kesim <b>antiklinal</b>, alçakta kalan kesim <b>senklinal</b>.", "<b>Kırık dağları:</b> Kıvrılamayan sert tabakalar kırılır. Yükselen kısım <b>horst</b>, alçalan kısım <b>graben</b>."] },
              { b: "Volkanizma", m: "Magmanın, gazların ve diğer malzemelerin yüzeye veya yüzeye yakın bir noktaya ulaşmasıdır. Çıkan malzeme: lav, gaz, piroklastikler (tüf, kül, lav bombası). Şekiller: volkan konisi, krater, kaldera, tüf platosu, maar. Volkanik araziler tehlikelidir ama maden, verimli toprak ve sıcak su kaynaklarıyla çekicidir." },
              { tip: "tablo", b: "Volkan türleri", genis: true, bas: ["Tür", "Oluşum", "Görünüm", "Örnek"], sat: [
                ["Tabakalı (stratovolkan)", "Az akışkan lav ve piroklastikler tabaka tabaka yığılır", "Dik yamaçlı, yüksek", "Fuji, Etna, Vezüv"],
                ["Kalkan volkan", "Akışkan bazaltik lav yayılarak birikir", "Yayvan", "Mauna Loa, Kilauea"],
                ["Tüf konisi", "Dar bacadan çıkan malzeme dairesel yığılır", "Birkaç yüz metre", "Parikutin, Kula Divlit"],
                ["Çizgisel (fisür) püskürme", "Uzun çatlaklardan akışkan lav çıkar", "Geniş lav platoları", "—"],
              ] },
              { tip: "tablo", b: "Derinlik volkanizması", bas: ["Oluşum", "Tanım"], sat: [["Batolit", "Geniş tabanlı büyük kütle"], ["Lakolit", "Tabakalar arasına sokulan mantar görünümlü kütle"], ["Sill", "Tabakalar arasında yatay sokulma"], ["Dayk", "Tabakaları dikey kesen damar"]] },
              { b: "Volkanların dağılışı", l: ["Çoğu <b>Ateş Çemberi</b>'nde (Pasifik Levhası'nın sınırları).", "Okyanus ortası ayrılma hatları.", "<b>Sıcak noktalar:</b> Hawaii – levha sınırında değildir.", "Akdeniz çevresi ve Doğu Afrika Rift Hattı."] },
            ],
            oyunlar: [
              { tip: "eslestir", ad: "Yapı Sözlüğü", acik: "Terimi tanımıyla eşleştir.", adet: 6, ciftler: [
                ["Antiklinal", "Kıvrımın yüksekte kalan kesimi"], ["Senklinal", "Kıvrımın alçakta kalan kesimi"], ["Horst", "Kırılmada yükselen blok"], ["Graben", "Kırılmada alçalan çöküntü alanı"],
                ["Batolit", "Derinde katılaşmış geniş tabanlı büyük kütle"], ["Lakolit", "Tabakalar arasına sokulmuş mantar biçimli kütle"], ["Sill", "Tabakalar arasında yatay sokulma"], ["Dayk", "Tabakaları dikey kesen damar"],
                ["Kaldera", "Magma ocağı boşalınca çökmeyle oluşan geniş çukur"],
              ] },
              { tip: "sinifla", ad: "Hangi Volkan Türü?", acik: "Örnek veya özelliği volkan türüne yerleştir.", kategoriler: ["Tabakalı volkan", "Kalkan volkan", "Tüf konisi"], ogeler: [
                { t: "Fuji", k: 0 }, { t: "Etna", k: 0 }, { t: "Vezüv", k: 0 }, { t: "Dik yamaçlı, binlerce metre yüksek", k: 0 },
                { t: "Mauna Loa", k: 1 }, { t: "Kilauea", k: 1 }, { t: "Akışkan bazaltik lav; yayvan görünüm", k: 1 },
                { t: "Parikutin", k: 2 }, { t: "Kula Divlit", k: 2 }, { t: "Birkaç yüz metre yüksekliğinde", k: 2 },
              ] },
              { tip: "harita", harita: "dunya", ad: "Dağlar ve Volkanlar Haritası", acik: "Sorulan dağ kuşağını veya volkanı haritada bul.", noktalar: [
                { ad: "Alpler", lon: 10, lat: 46.5, s: "Avrupa'daki genç kıvrım dağlarını (Alpler) bul." },
                { ad: "Himalayalar", lon: 84, lat: 28, s: "Asya'daki genç dağ kuşağını (Himalayalar) bul." },
                { ad: "Kayalık Dağları", lon: -110, lat: 45, s: "Kuzey Amerika'nın batısındaki genç dağ kuşağını (Kayalık) bul." },
                { ad: "And Dağları", lon: -70, lat: -20, s: "Güney Amerika'nın batısındaki genç dağ kuşağını (And) bul." },
                { ad: "Appalaş Dağları", lon: -80, lat: 37, s: "Kuzey Amerika'nın doğusundaki yaşlı dağ kuşağını (Appalaş) bul." },
                { ad: "İskandinav Dağları", lon: 14, lat: 64, s: "Kuzey Avrupa'daki yaşlı dağ kuşağını (İskandinav) bul." },
                { ad: "Ural Dağları", lon: 59, lat: 58, s: "Avrupa ile Asya arasındaki yaşlı dağ kuşağını (Ural) bul." },
                { ad: "Fuji", lon: 138.7, lat: 35.4, s: "Japonya'daki tabakalı volkanı (Fuji) bul." },
                { ad: "Mauna Loa (Hawaii)", lon: -155.6, lat: 19.5, s: "Sıcak nokta üzerindeki kalkan volkanı (Mauna Loa) bul." },
              ] },
              { tip: "sinifla", ad: "Genç mi, Yaşlı mı?", acik: "Dağ kuşağını veya özelliği yerleştir.", kategoriler: ["Genç dağlar", "Yaşlı dağlar"], ogeler: [
                { t: "Alp–Himalaya", k: 0 }, { t: "Kayalık Dağları", k: 0 }, { t: "And Dağları", k: 0 }, { t: "Yüksek ve dik yamaçlı", k: 0 }, { t: "Son 100 milyon yılda oluşmuş", k: 0 },
                { t: "Appalaş", k: 1 }, { t: "İskandinav Dağları", k: 1 }, { t: "Ural", k: 1 }, { t: "Aşınmış, alçalmış", k: 1 }, { t: "250–400 milyon yıl önce oluşmuş", k: 1 },
              ] },
            ],
          },
          {
            id: "depremler-turkiye", ad: "Depremler ve Türkiye'nin Tektonik Yapısı", ikon: "🏚️", sayfa: "s. 64–66",
            giris: "Anadolu Levhası üç büyük levha arasında sıkışır ve batıya doğru kayar.",
            bilgi: [
              { b: "Deprem nasıl oluşur?", m: "Konveksiyonel akıntılar levhaları zorlar; fay boyunca sürtünme hareketi engeller. Sürtünme aşılınca biriken enerji boşalır ve deprem dalgaları yayılır." },
              { b: "Kavramlar", l: ["<b>İç merkez (odak):</b> İlk hareketin başladığı nokta.", "<b>Dış merkez (merkez üssü):</b> Odağın yeryüzündeki izdüşümü; etkinin en fazla olduğu yer.", "<b>Fay türleri:</b> Normal, ters, doğrultu atımlı.", "<b>Ölçüm:</b> Sismograf; büyüklük için çoğunlukla Richter ölçeği.", "<b>Tetikledikleri:</b> Kütle hareketleri, yer altı suyu ve akarsuların yatak değiştirmesi, tsunami."] },
              { b: "Anadolu Levhası", l: ["Avrasya, Afrika ve Arabistan levhaları arasındadır.", "Afrika kuzeye, Avrasya güneye hareket eder; Türkiye sıkışır.", "Bu sıkışmayla kuzeyde Kuzey Anadolu Dağları, güneyde Toroslar yükselmiştir.", "Anadolu Levhası yılda yaklaşık 2–3 cm batıya kayar."] },
              { tip: "harita", b: "Türkiye'nin ana fay sistemleri ve volkan konileri", harita: "turkiye", etiket: true, cizgiler: FAYLAR, noktalar: VOLKANLAR.map((v) => ({ ad: v.ad, lon: v.lon, lat: v.lat })) },
              { tip: "tablo", b: "Fay sistemleri", genis: true, bas: ["Fay sistemi", "Özellik", "İlgili ova ve şekiller"], sat: [
                ["Kuzey Anadolu", "Anadolu–Avrasya sınırı; levhalar ters yönde kayar", "Adapazarı, Bolu, Düzce, Tosya, Suluova, Niksar, Erzincan ovaları"],
                ["Doğu Anadolu", "Anadolu ile Arabistan–Afrika sınırı; ters yönde kayma", "Amik, Kahramanmaraş, Elâzığ ovaları"],
                ["Batı Anadolu fay zonları", "Kırıklı arazi; horst ve grabenler", "Horst: Bozdağlar, Aydın, Menteşe. Graben: Bakırçay, Gediz, Küçük Menderes, Büyük Menderes"],
              ] },
              { b: "Volkanik araziler", l: ["<b>Volkan konileri:</b> Büyük ve Küçük Ağrı, Tendürek, Süphan, Nemrut, Erciyes, Karadağ, Hasan, Melendiz, Kula.", "<b>Lav ve tüf platoları:</b> Kars, Ardahan, Nevşehir.", "Jeotermal kaynakların büyük kısmı üç ana fay sistemi çevresindedir."] },
            ],
            oyunlar: [
              { tip: "harita", harita: "turkiye", ad: "Türkiye'nin Volkanları", acik: "Sorulan volkan konisini Türkiye haritasında bul.", cizgiler: FAYLAR, noktalar: VOLKANLAR },
              { tip: "sinifla", ad: "Hangi Fay Sistemi?", acik: "Ova veya yer şeklini ilgili fay sistemine yerleştir.", kategoriler: ["Kuzey Anadolu", "Doğu Anadolu", "Batı Anadolu"], ogeler: [
                { t: "Adapazarı Ovası", k: 0 }, { t: "Düzce Ovası", k: 0 }, { t: "Bolu Ovası", k: 0 }, { t: "Erzincan Ovası", k: 0 }, { t: "Niksar Ovası", k: 0 },
                { t: "Amik Ovası", k: 1 }, { t: "Kahramanmaraş Ovası", k: 1 }, { t: "Elâzığ Ovası", k: 1 },
                { t: "Gediz grabeni", k: 2 }, { t: "Büyük Menderes grabeni", k: 2 }, { t: "Bozdağlar (horst)", k: 2 }, { t: "Bakırçay grabeni", k: 2 },
              ] },
              { tip: "quiz", ad: "Deprem Soruları", acik: "Kavramlar ve Türkiye.", sorular: [
                { s: "Deprem odağının yeryüzündeki izdüşümüne ne ad verilir?", d: "Dış merkez (merkez üssü)", y: ["İç merkez", "Fay hattı", "Sismik boşluk"] },
                { s: "Deprem dalgalarını kaydeden alet hangisidir?", d: "Sismograf", y: ["Barometre", "Higrometre", "Anemometre"] },
                { s: "Anadolu Levhası yılda yaklaşık 2–3 cm hangi yöne kayar?", d: "Batıya", y: ["Doğuya", "Kuzeye", "Güneye"] },
                { s: "Türkiye'nin sıkışmasıyla kuzeyde ve güneyde hangi dağlar yükselmiştir?", d: "Kuzey Anadolu Dağları ve Toroslar", y: ["Bozdağlar ve Aydın Dağları", "Uludağ ve Kaz Dağı", "Ağrı ve Süphan"] },
                { s: "Batı Anadolu'da kırılma sonucu oluşan çöküntü alanlarına ne denir?", d: "Graben", y: ["Horst", "Antiklinal", "Kaldera"] },
                { s: "Aşağıdakilerden hangisi lav ve tüf platolarının görüldüğü yerlerdendir?", d: "Nevşehir", y: ["Edirne", "Sinop", "Antalya"] },
                { s: "Deniz veya okyanus tabanındaki depremlerin tetiklediği dev dalgalara ne denir?", d: "Tsunami", y: ["Gelgit", "Akıntı", "Çığ"] },
                { s: "Anadolu Levhası hangi levhaların arasında yer alır?", d: "Avrasya, Afrika ve Arabistan", y: ["Pasifik, Nazka ve Filipin", "Hint, Avustralya ve Antarktika", "Kuzey Amerika, Güney Amerika ve Karayip"] },
              ] },
            ],
          },
          {
            id: "jeolojik-zamanlar", ad: "Jeolojik Zamanlar", ikon: "⏳", sayfa: "s. 68–69",
            giris: "4,6 milyar yıllık öykü: çizelgede eski dönemler altta, genç dönemler üsttedir.",
            bilgi: [
              { b: "Geçmişi nasıl okuruz?", l: ["Tortul tabakaların yaşı ve istiflenmesi", "Tabakalardaki uyum ve uyumsuzluklar", "Radyometrik tarihleme", "Fosiller"], m: "Çizelgede eskiler altta gösterilir; çünkü arazide yaşlı oluşumlar genellikle alttadır." },
              { tip: "tablo", b: "Jeolojik zaman çizelgesi (eskiden yeniye)", genis: true, bas: ["Zaman", "Dönemler", "Önemli olaylar"], sat: [
                ["Prekambriyen (4,6 milyar – 541 my)", "Hadeen, Arkeen, Proterozoyik", "Atmosfer ve okyanusların oluşumu, ilk kıta çekirdekleri, canlı yaşamının başlaması (algler, bakteriler)"],
                ["Paleozoyik (541 – 251,9 my)", "Kambriyen, Ordovisiyen, Silüriyen, Devoniyen, Karbonifer, Permiyen", "Pangea; Kaledoniyen ve Hersiniyen orojenezleri (İskandinav, Ural, Appalaş); taş kömürü; sık ormanlar"],
                ["Mezozoyik (251,9 – 66 my)", "Triyas, Jura, Kretase", "Kabuğun parçalanmaya başlaması, Tethys Denizi, büyük tortullaşma, dinozorlar, çiçekli bitkiler ve kuşlar"],
                ["Senozoyik – Paleojen ve Neojen", "Paleojen, Neojen", "Alp–Himalaya orojenezinin tamamlanması, Kuzey Anadolu Dağları ve Toroslar, şiddetli volkanizma, linyit, petrol, tuz ve bor yatakları"],
                ["Senozoyik – Kuvaterner", "Kuvaterner", "İnsan, buzul ve buzul arası dönemler, günümüz iklimi, İstanbul ve Çanakkale boğazlarının oluşumu"],
              ] },
            ],
            oyunlar: [
              { tip: "sirala", ad: "Zaman Tüneli", acik: "Jeolojik zamanları eskiden yeniye sırala.", sira: ["Prekambriyen", "Paleozoyik", "Mezozoyik", "Senozoyik – Paleojen ve Neojen", "Senozoyik – Kuvaterner"] },
              { tip: "sinifla", ad: "Bu Olay Ne Zaman Oldu?", acik: "Olayı gerçekleştiği jeolojik zamana yerleştir.", kategoriler: ["Prekambriyen", "Paleozoyik", "Mezozoyik", "Paleojen–Neojen", "Kuvaterner"], ogeler: [
                { t: "Atmosfer ve okyanusların oluşumu", k: 0 }, { t: "İlk kıta çekirdekleri", k: 0 }, { t: "Canlı yaşamının başlaması", k: 0 },
                { t: "Taş kömürü yataklarının oluşumu", k: 1 }, { t: "Kaledoniyen ve Hersiniyen orojenezleri", k: 1 }, { t: "Pangea'nın oluşumu", k: 1 },
                { t: "Dinozorlar", k: 2 }, { t: "Tethys Denizi", k: 2 }, { t: "Çiçekli bitkiler ve kuşların ortaya çıkışı", k: 2 },
                { t: "Alp–Himalaya orojenezinin tamamlanması", k: 3 }, { t: "Linyit, petrol ve bor yataklarının oluşumu", k: 3 }, { t: "Kuzey Anadolu Dağları ve Torosların oluşumu", k: 3 },
                { t: "İnsanın ortaya çıkışı", k: 4 }, { t: "Buzul çağları", k: 4 }, { t: "İstanbul ve Çanakkale boğazlarının oluşumu", k: 4 },
              ] },
              { tip: "quiz", ad: "Zaman Soruları", acik: "Kısa sorular.", sorular: [
                { s: "Jeolojik zaman çizelgesinde eski dönemler neden altta gösterilir?", d: "Arazide yaşlı oluşumlar genellikle altta bulunduğu için", y: ["Daha önemsiz oldukları için", "Daha kısa sürdükleri için", "Alfabetik sıralama gereği"] },
                { s: "Triyas, Jura ve Kretase hangi zamanın dönemleridir?", d: "Mezozoyik", y: ["Paleozoyik", "Senozoyik", "Prekambriyen"] },
                { s: "İskandinav, Ural ve Appalaş dağları hangi zamanda oluşmuştur?", d: "Paleozoyik", y: ["Mezozoyik", "Kuvaterner", "Prekambriyen"], a: "Kaledoniyen ve Hersiniyen orojenezleri Paleozoyik'te gerçekleşmiştir; bu yüzden bu dağlar yaşlıdır." },
                { s: "Hangisi geçmiş jeolojik dönemlere ilişkin kanıtlardan biri değildir?", d: "Günlük hava tahminleri", y: ["Fosiller", "Radyometrik tarihleme", "Tabakaların istiflenmesi"] },
                { s: "Türkiye'deki linyit ve bor yatakları hangi zamanda oluşmuştur?", d: "Senozoyik (Paleojen–Neojen)", y: ["Prekambriyen", "Paleozoyik", "Mezozoyik"] },
              ] },
            ],
          },
          {
            id: "ayrisma", ad: "Ayrışma ve Kayaç Döngüsü", ikon: "🪨", sayfa: "s. 70–75",
            giris: "Dış kuvvetlerin ilk adımı: kayaçların fiziksel ve kimyasal olarak ufalanması.",
            bilgi: [
              { b: "Ayrışma nedir?", m: "Kayaçların fiziksel ve kimyasal olarak ufalanmasıdır; dış etkenlerin yeryüzünü şekillendirme sürecinin <b>ilk aşamasıdır</b>." },
              { tip: "tablo", b: "Fiziksel ayrışma – çatlama türleri", bas: ["Tür", "Neden"], sat: [
                ["Sıcaklık farkı", "Genleşme ve büzüşme"], ["Donma", "Çatlaktaki suyun donup hacminin artması"], ["Tuz çatlatması", "Gözeneklerde biriken tuz kristalleri (kıyı ve kurak alanlar)"],
                ["Yük eksilmesi (kavlama)", "Üstteki yük kalkınca kaya soğan kabuğu gibi soyulur"], ["Islanma–kuruma", "Killi kayaçların şişip büzülmesi"],
              ] },
              { b: "Fiziksel – kimyasal – biyolojik", l: ["<b>Fiziksel ayrışma:</b> Kayacın kimyası bozulmadan parçalanması. Kurak ve soğuk bölgelerde etkilidir.", "<b>Kimyasal çözünme:</b> En önemli etken su; ayrıca karbondioksit ve oksijen. Nemli ve yağışlı bölgelerde etkilidir.", "<b>Biyolojik etki:</b> Bitki köklerinin basıncı, humus asidi; madencilik, inşaat, tarım gibi insan faaliyetleri."] },
              { b: "Ayrışma hızını belirleyenler", l: ["<b>Kayaç:</b> Magmatikler (granit, gabro, siyenit) çok dirençli; başkalaşım kayaçları (şist, gnays) ve özellikle tortullar (kum taşı, kil taşı, kireç taşı) daha az dirençlidir.", "<b>İklim:</b> Sıcak ve nemli → hızlı kimyasal çözünme, gür bitki, kalın toprak. Soğuk veya kurak → yavaş ayrışma, fiziksel ayrışma baskın, ince toprak."] },
              { b: "Kayaç döngüsü", m: "Magmanın soğumasıyla <b>magmatik</b>; aşınıp biriken malzemenin sıkışıp çimentolaşmasıyla <b>tortul</b>; yüksek sıcaklık ve basınçla <b>başkalaşım</b> kayaçları oluşur. Kayaçlar birbirine dönüşür; mantoda eriyerek yeniden magmaya dönüşür." },
            ],
            oyunlar: [
              { tip: "sinifla", ad: "Fiziksel mi, Kimyasal mı?", acik: "Olayı ayrışma türüne göre yerleştir.", kategoriler: ["Fiziksel ayrışma", "Kimyasal çözünme", "Biyolojik etki"], ogeler: [
                { t: "Çatlaktaki suyun donarak kayayı parçalaması", k: 0 }, { t: "Gece–gündüz sıcaklık farkıyla kayaların çatlaması", k: 0 }, { t: "Tuz kristallerinin kayayı çatlatması", k: 0 }, { t: "Kayanın soğan kabuğu gibi soyulması (kavlama)", k: 0 },
                { t: "Karbonik asitli suyun kireç taşını eritmesi", k: 1 }, { t: "Nemli ve sıcak bölgede kayaçların hızla çözünmesi", k: 1 }, { t: "Yeni minerallerin oluşması", k: 1 },
                { t: "Bitki köklerinin kayayı yarması", k: 2 }, { t: "Humus asidinin kayaçları etkilemesi", k: 2 }, { t: "Madencilik faaliyetleri", k: 2 },
              ] },
              { tip: "sinifla", ad: "Kayaç Koleksiyonu", acik: "Kayacı türüne göre yerleştir.", kategoriler: ["Magmatik", "Tortul", "Başkalaşım"], ogeler: [
                { t: "Granit", k: 0 }, { t: "Gabro", k: 0 }, { t: "Siyenit", k: 0 }, { t: "Kum taşı", k: 1 }, { t: "Kil taşı", k: 1 }, { t: "Kireç taşı", k: 1 }, { t: "Şist", k: 2 }, { t: "Gnays", k: 2 },
              ] },
              { tip: "eslestir", ad: "Kaya Neden Çatladı?", acik: "Çatlama türünü nedeniyle eşleştir.", ciftler: [
                ["Sıcaklık farkı çatlaması", "Kayacın genleşip büzüşmesi"], ["Donma çatlaması", "Çatlaktaki suyun donup hacminin artması"], ["Tuz çatlatması", "Gözeneklerde tuz kristallerinin büyümesi"],
                ["Kavlama (yük eksilmesi)", "Üstteki yük kalkınca kayanın kabuk kabuk soyulması"], ["Islanma–kuruma", "Killi kayaçların şişip büzülmesi"],
              ] },
              { tip: "quiz", ad: "Ayrışma Soruları", acik: "İklim ve kayaç ilişkisi.", sorular: [
                { s: "Fiziksel ayrışma en çok hangi bölgelerde etkilidir?", d: "Kurak ve soğuk bölgelerde", y: ["Sıcak ve nemli bölgelerde", "Yalnızca deniz kıyılarında", "Ekvatoral ormanlarda"] },
                { s: "Kimyasal çözünmenin en önemli etkeni nedir?", d: "Su", y: ["Rüzgâr", "Buzul", "Yer çekimi"] },
                { s: "Sıcak ve nemli bir bölgede toprak için hangisi beklenir?", d: "Kalın toprak örtüsü", y: ["Çok ince toprak", "Hiç toprak oluşmaması", "Yalnızca kumul"] },
                { s: "Aşağıdaki kayaçlardan hangisi ayrışmaya karşı en dirençlidir?", d: "Granit", y: ["Kil taşı", "Kireç taşı", "Kum taşı"] },
                { s: "Aşınıp biriken malzemenin sıkışıp çimentolaşmasıyla hangi kayaç türü oluşur?", d: "Tortul", y: ["Magmatik", "Başkalaşım", "Volkanik"] },
                { s: "Fiziksel ayrışma kimyasal ayrışmayı nasıl etkiler?", d: "Yüzey alanını artırarak hızlandırır", y: ["Tamamen durdurur", "Hiç etkilemez", "Yüzey alanını azaltarak yavaşlatır"] },
              ] },
            ],
          },
          {
            id: "akarsular", ad: "Akarsular, Sel Suları ve Kütle Hareketleri", ikon: "🏞️", sayfa: "s. 76–83",
            giris: "Ayrışma → aşınma ve taşınma → biriktirme. Sonuç: yükseltiler aşınır, çukurlar dolar.",
            bilgi: [
              { tip: "tablo", b: "Hangi dış etken nerede etkili?", bas: ["Dış etken", "Etkili olduğu yer"], sat: [["Buzul", "Kutuplara yakın bölgeler, yüksek dağlar"], ["Dalga ve akıntı", "Kıyılar"], ["Akarsu", "Orta ve sıcak kuşakta ılıman, yağışlı bölgeler"], ["Rüzgâr", "Kurak ve yarı kurak bölgeler"]] },
              { b: "Erozyon ve kütle hareketleri", l: ["<b>Erozyon:</b> Toprağın ve küçük malzemenin su, rüzgâr, buzul gibi etkenlerce taşınması. Eğim, bitki örtüsü ve insan faaliyetlerine bağlıdır.", "<b>Kütle hareketleri:</b> Malzemenin yer çekimiyle aşağı hareketi: sürünme, akma, kayma, kaya düşmesi, çökme. Deprem ve çığ tetikler.", "<b>Sel suları:</b> Bitki örtüsü zayıf arazilerde etkilidir; tüf, kil, marn gibi malzemede <b>peribacası</b> ve <b>kırgıbayır</b> oluşur."] },
              { b: "Akarsuyun gücü ve işleyişi", l: ["Aşındırma gücünü belirleyenler: debi, akış hızı, yük miktarı, eğim, kayaç, bitki örtüsü.", "Yük taşıma: çözünmüş, askıda ve taban malzemesi (yuvarlanma, kayma, zıplama).", "Aşındırma yönleri: derine, yana, geriye (ağızdan kaynağa).", "<b>Taban seviyesi:</b> Akarsuyun döküldüğü deniz veya göl seviyesi. Yatak en düşük eğime inince <b>denge profili</b>ne ulaşır."] },
              { tip: "tablo", b: "Vadi tipleri", bas: ["Vadi", "Oluşum"], sat: [
                ["Çentik", "Hızlı akış, derine aşındırma; V profilli, tabansız"], ["Boğaz (yarma)", "Dağ sıralarını enine yarar; derin ve dik yamaçlı"], ["Kanyon", "Yatay tortul tabakalarda; basamaklı yamaçlı, derin"],
                ["Asimetrik", "İki yamaçta direnci farklı kayaçlar; eğimler farklı"], ["Alüvyal tabanlı", "Eğimin çok azaldığı yerlerde"],
              ] },
              { b: "Vadinin gelişimi", m: "Dar ve derin vadi → yana aşındırma ve <b>menderesler</b> → geniş alüvyonlu taban → taban seviyesi değişirse yeniden derine aşındırma: <b>gömük menderes</b> ve <b>taraça (seki)</b>." },
              { b: "Plato, peneplen ve biriktirme şekilleri", l: ["<b>Plato:</b> Akarsuların derin vadilerle parçaladığı yüksek düzlük (lav, tüf, yatay tabaka, karstik).", "<b>Peneplen:</b> Aşındırmanın son evresindeki, taban seviyesine yakın düz yüzey.", "<b>Biriktirme:</b> Birikinti konisi ve yelpazesi (yamaç eteği), taşkın ovası, ırmak adası, delta.", "<b>Delta</b> için: kıyı sığ olmalı, güçlü akıntı ve gelgit olmamalı."] },
            ],
            oyunlar: [
              { tip: "sinifla", ad: "Aşındırma mı, Biriktirme mi?", acik: "Akarsu şeklini oluşum biçimine göre yerleştir.", kategoriler: ["Akarsu aşındırma şekli", "Akarsu biriktirme şekli"], ogeler: [
                { t: "Çentik vadi", k: 0 }, { t: "Kanyon", k: 0 }, { t: "Boğaz (yarma) vadi", k: 0 }, { t: "Peribacası", k: 0 }, { t: "Kırgıbayır", k: 0 }, { t: "Peneplen", k: 0 },
                { t: "Delta", k: 1 }, { t: "Birikinti konisi", k: 1 }, { t: "Taşkın ovası", k: 1 }, { t: "Irmak adası", k: 1 }, { t: "Birikinti yelpazesi", k: 1 },
              ] },
              { tip: "eslestir", ad: "Vadi Tipleri", acik: "Vadiyi oluşum özelliğiyle eşleştir.", ciftler: [
                ["Çentik vadi", "V profilli, tabansız; hızlı akış ve derine aşındırma"], ["Boğaz (yarma) vadi", "Dağ sıralarını enine yarar"], ["Kanyon vadi", "Yatay tortul tabakalarda, basamaklı yamaçlı"],
                ["Asimetrik vadi", "Yamaçlardaki kayaçların direnci farklı"], ["Alüvyal tabanlı vadi", "Eğimin çok azaldığı yerde oluşur"], ["Menderes", "Yana aşındırmayla oluşan büklüm"],
              ] },
              { tip: "sirala", ad: "Bir Vadinin Hayatı", acik: "Vadi gelişiminin aşamalarını sırala.", sira: ["Dar ve derin vadi oluşur", "Yana aşındırma başlar, menderesler gelişir", "Geniş, alüvyonlu vadi tabanı oluşur", "Taban seviyesi değişir; akarsu yeniden derine aşındırır", "Gömük menderes ve taraçalar (seki) oluşur"] },
              { tip: "quiz", ad: "Akarsu Soruları", acik: "Kavramlar ve koşullar.", sorular: [
                { s: "Bir akarsuyun ağzında delta oluşabilmesi için hangisi gerekir?", d: "Kıyının sığ olması, güçlü akıntı ve gelgitin olmaması", y: ["Kıyının çok derin olması", "Gelgitin çok güçlü olması", "Akarsuyun hiç alüvyon taşımaması"] },
                { s: "Akarsuyun döküldüğü deniz veya göl seviyesine ne ad verilir?", d: "Taban seviyesi", y: ["Denge profili", "Kalıcı kar sınırı", "Debi"] },
                { s: "Peribacaları hangi dış kuvvetin eseridir?", d: "Sel suları", y: ["Buzullar", "Dalgalar", "Yalnızca rüzgârlar"], a: "Tüf, kil, marn gibi kolay aşınan malzemede sel sularının aşındırmasıyla oluşur." },
                { s: "Aşındırmanın son evresinde oluşan, taban seviyesine yakın düzlüğe ne denir?", d: "Peneplen", y: ["Plato", "Delta", "Taraça"] },
                { s: "Akarsuların derin vadilerle parçaladığı, çevresine göre yüksek düzlüklere ne denir?", d: "Plato", y: ["Peneplen", "Ova", "Graben"] },
                { s: "Akarsuyun geriye aşındırması hangi yönde ilerler?", d: "Ağızdan kaynağa doğru", y: ["Kaynaktan ağza doğru", "Sadece yanlara doğru", "Sadece derine doğru"] },
                { s: "Aşağıdakilerden hangisi kütle hareketi değildir?", d: "Menderes oluşumu", y: ["Kaya düşmesi", "Sürünme", "Akma"] },
              ] },
            ],
          },
          {
            id: "karst", ad: "Karstik Şekiller", ikon: "🕳️", sayfa: "s. 83–84",
            giris: "Kireç taşı, dolomit, kaya tuzu ve jips gibi kayaçlar suyla çözünür; ortaya karstik şekiller çıkar.",
            bilgi: [
              { b: "Karstlaşma", m: "Kireç taşı (kalker), dolomit, kaya tuzu, alçı taşı (jips) gibi <b>çözünebilen kayaçların</b> su tarafından çözünmesidir." },
              { tip: "tablo", b: "Karstik şekiller", genis: true, bas: ["Şekil", "Tanım"], sat: [
                ["Lapya", "Yamaçtaki oluk ve yarıntılar"], ["Dolin (koyak)", "Çanak şeklinde çukur"], ["Uvala", "Birkaç dolinin birleşmesi"], ["Polye (gölova)", "Dolin ve uvalaların birleştiği çok geniş çukur"],
                ["Düden", "Suyu yer altına sızdıran oyuk ve çatlak"], ["Kör vadi", "Akarsuyun yer altına inmesiyle devamı olmayan vadi"], ["Mağara ve obruk", "Suyun çözmesiyle mağara; tavanı çökünce obruk"],
                ["Sarkıt, dikit, sütun", "Tavandan (sarkıt) ve zeminden (dikit) çökelme; ikisi birleşince sütun"], ["Traverten", "Kalsiyum karbonatlı suyun yeryüzünde çökelmesi"],
              ] },
              { b: "Küçükten büyüğe", m: "<b>Lapya → Dolin → Uvala → Polye.</b> Çözünme ilerledikçe çukurlar birleşerek büyür." },
              { b: "Aşındırma mı, biriktirme mi?", l: ["<b>Çözünme (aşındırma):</b> Lapya, dolin, uvala, polye, düden, mağara, obruk, kör vadi.", "<b>Çökelme (biriktirme):</b> Sarkıt, dikit, sütun, traverten."] },
            ],
            oyunlar: [
              { tip: "eslestir", ad: "Karst Sözlüğü", acik: "Karstik şekli tanımıyla eşleştir.", adet: 6, ciftler: [
                ["Lapya", "Yamaçtaki oluk ve yarıntılar"], ["Dolin", "Çanak şeklinde çukur"], ["Uvala", "Birkaç dolinin birleşmesiyle oluşur"], ["Polye", "Çok geniş karstik çukur (gölova)"],
                ["Düden", "Suyu yer altına sızdıran oyuk"], ["Kör vadi", "Akarsuyun yer altına inmesiyle devamı kalmayan vadi"], ["Obruk", "Mağara tavanının çökmesiyle oluşan derin kuyu"],
                ["Sarkıt", "Mağara tavanından aşağı uzanan çökelti"], ["Dikit", "Mağara zemininden yukarı yükselen çökelti"], ["Traverten", "Kalsiyum karbonatlı suyun yeryüzünde çökelmesi"],
              ] },
              { tip: "sirala", ad: "Küçükten Büyüğe", acik: "Karstik çukurlukları küçükten büyüğe sırala.", sira: ["Lapya", "Dolin", "Uvala", "Polye"] },
              { tip: "sinifla", ad: "Çözünme mi, Çökelme mi?", acik: "Karstik şekil çözünmeyle mi, çökelmeyle mi oluştu?", kategoriler: ["Çözünme (aşındırma)", "Çökelme (biriktirme)"], ogeler: [
                { t: "Lapya", k: 0 }, { t: "Dolin", k: 0 }, { t: "Polye", k: 0 }, { t: "Obruk", k: 0 }, { t: "Mağara", k: 0 }, { t: "Düden", k: 0 },
                { t: "Sarkıt", k: 1 }, { t: "Dikit", k: 1 }, { t: "Sütun", k: 1 }, { t: "Traverten", k: 1 },
              ] },
              { tip: "quiz", ad: "Karst Soruları", acik: "Kısa sorular.", sorular: [
                { s: "Aşağıdaki kayaçlardan hangisinde karstik şekiller oluşmaz?", d: "Granit", y: ["Kireç taşı", "Jips (alçı taşı)", "Kaya tuzu"], a: "Karstlaşma çözünebilen kayaçlarda görülür; granit çok dirençli bir magmatik kayaçtır." },
                { s: "Sarkıt ile dikitin birleşmesiyle ne oluşur?", d: "Sütun", y: ["Obruk", "Traverten", "Lapya"] },
                { s: "Mağara tavanının çökmesiyle oluşan şekil hangisidir?", d: "Obruk", y: ["Uvala", "Dikit", "Lapya"] },
                { s: "Pamukkale'deki beyaz basamaklar hangi karstik şekle örnektir?", d: "Traverten", y: ["Polye", "Dolin", "Obruk"] },
                { s: "Karstlaşmada kayaçları çözen temel etken nedir?", d: "Su (karbondioksitli sular)", y: ["Rüzgâr", "Buzul", "Dalga"] },
              ] },
            ],
          },
          {
            id: "kiyilar", ad: "Kıyılar ve Kıyı Tipleri", ikon: "🌊", sayfa: "s. 85–87",
            giris: "Dalgalar burunları aşındırır, koyların önünü kapatır; kıyıyı zamanla düzleştirir.",
            bilgi: [
              { b: "Dalga ve akıntıların eseri", l: ["<b>Aşındırma:</b> Falez (yalıyar), dalga aşındırma platformu, deniz kemeri.", "<b>Biriktirme:</b> Kumsal, kıyı oku, tombolo, lagün (kıyı set gölü)."] },
              { tip: "tablo", b: "Kıyı tipleri", genis: true, bas: ["Kıyı tipi", "Oluşum", "Yer"], sat: [
                ["Boyuna", "Dağlar kıyıya paralel; az girintili, falezli, sahanlık dar", "Karadeniz, Akdeniz; Amerika'nın batısı"],
                ["Enine", "Dağlar kıyıya dik; girintili çıkıntılı", "Ege, Atlas Okyanusu kıyıları"],
                ["Haliçli (estuar)", "Gelgitle aşınan akarsu ağızları", "ABD'nin doğusu, Kuzey Fransa, Doğu İngiltere"],
                ["Rialı", "Deniz, derin akarsu vadilerini doldurur", "Türkiye'nin güneybatısı, Güney İngiltere–İrlanda, Kuzeybatı İspanya"],
                ["Kalanklı", "Karstik kanyon ağızlarının deniz istilasına uğraması", "Güneydoğu Fransa, Türkiye'nin Akdeniz kıyıları, Malta"],
                ["Dalmaçya", "Kıyıya paralel dağların arası su altında kalır; kıyıya paralel adalar", "Hırvatistan, Türkiye'nin güneybatısı"],
                ["Limanlı", "Koy ve haliçlerin önü kordonla kapanıp lagüne dönüşür", "Odessa, Azak, Güney Baltık"],
                ["Fiyortlu", "Buzul vadilerinin deniz altında kalması", "Norveç, İzlanda, Grönland, Güney Şili"],
                ["Skayerli", "Buzulların işlediği alçak arazinin deniz altında kalması", "İsveç, Finlandiya"],
                ["Resifli", "Mercan iskeletleri; 18 °C üstü, sığ ve temiz deniz", "Maldivler, Filipinler, Endonezya, Avustralya"],
              ] },
            ],
            oyunlar: [
              { tip: "eslestir", ad: "Kıyı Tipleri", acik: "Kıyı tipini oluşumuyla eşleştir.", adet: 6, ciftler: [
                ["Boyuna kıyı", "Dağlar kıyıya paralel uzanır"], ["Enine kıyı", "Dağlar kıyıya dik uzanır"], ["Haliçli kıyı", "Gelgitin akarsu ağzını aşındırması"],
                ["Rialı kıyı", "Akarsu vadilerinin deniz suları altında kalması"], ["Dalmaçya kıyısı", "Kıyıya paralel dağların arası sular altında kalır"],
                ["Fiyortlu kıyı", "Buzul vadilerinin deniz altında kalması"], ["Skayerli kıyı", "Buzulların işlediği alçak arazinin sular altında kalması"],
                ["Resifli kıyı", "Mercan iskeletlerinin birikmesi"], ["Kalanklı kıyı", "Karstik kanyon ağızlarının deniz istilasına uğraması"], ["Limanlı kıyı", "Koyların önünün kordonla kapanması"],
              ] },
              { tip: "harita", harita: "dunya", ad: "Dünya Kıyıları Haritası", acik: "Sorulan kıyı tipinin tipik görüldüğü yeri bul.", noktalar: [
                { ad: "Norveç – fiyortlu kıyı", lon: 7, lat: 61, s: "Buzul vadilerinin deniz altında kalmasıyla oluşan fiyortlu kıyıların tipik örneğini bul." },
                { ad: "İsveç–Finlandiya – skayerli kıyı", lon: 21, lat: 60, s: "Skayerli kıyıların görüldüğü yeri bul." },
                { ad: "Hırvatistan – Dalmaçya kıyısı", lon: 16, lat: 43.5, s: "Kıyıya paralel adalarıyla ünlü Dalmaçya tipi kıyıyı bul." },
                { ad: "Kuzeybatı İspanya – rialı kıyı", lon: -8.8, lat: 42.7, s: "Rialı kıyıların görüldüğü Kuzeybatı İspanya'yı bul." },
                { ad: "Odessa – limanlı kıyı", lon: 30.7, lat: 46.4, s: "Limanlı kıyı tipinin görüldüğü Odessa çevresini bul." },
                { ad: "ABD'nin doğusu – haliçli kıyı", lon: -76, lat: 38, s: "Gelgitin etkili olduğu haliçli kıyıların görüldüğü ABD'nin doğusunu bul." },
                { ad: "Avustralya – resifli kıyı", lon: 146, lat: -18, s: "Mercan resiflerinin oluşturduğu resifli kıyıyı (Avustralya) bul." },
                { ad: "Maldivler – resifli kıyı", lon: 73, lat: 3.2, s: "Hint Okyanusu'ndaki mercan adalarını (Maldivler) bul." },
              ] },
              { tip: "sinifla", ad: "Dalga Ne Yaptı?", acik: "Kıyı şeklini oluşum biçimine göre yerleştir.", kategoriler: ["Dalga aşındırması", "Dalga ve akıntı biriktirmesi"], ogeler: [
                { t: "Falez (yalıyar)", k: 0 }, { t: "Dalga aşındırma platformu", k: 0 }, { t: "Deniz kemeri", k: 0 },
                { t: "Kumsal", k: 1 }, { t: "Kıyı oku", k: 1 }, { t: "Tombolo", k: 1 }, { t: "Lagün", k: 1 },
              ] },
              { tip: "quiz", ad: "Kıyı Soruları", acik: "Türkiye ve dünya kıyıları.", sorular: [
                { s: "Karadeniz ve Akdeniz kıyılarında dağların kıyıya paralel uzanmasıyla hangi kıyı tipi oluşmuştur?", d: "Boyuna kıyı", y: ["Enine kıyı", "Fiyortlu kıyı", "Haliçli kıyı"] },
                { s: "Ege kıyılarının çok girintili çıkıntılı olmasının nedeni nedir?", d: "Dağların kıyıya dik uzanması (enine kıyı)", y: ["Gelgitin çok güçlü olması", "Buzulların aşındırması", "Mercanların birikmesi"] },
                { s: "Mercan resiflerinin oluşması için hangisi gerekir?", d: "Deniz suyunun 18 °C'nin üstünde ve sığ olması", y: ["Deniz suyunun çok soğuk olması", "Denizin çok derin olması", "Güçlü gelgit"] },
                { s: "Fiyortlu ve skayerli kıyıların ortak özelliği nedir?", d: "Oluşumlarında buzulların etkili olması", y: ["Mercanlarla oluşmaları", "Karstik olmaları", "Yalnızca Ekvator çevresinde görülmeleri"] },
                { s: "Bir adanın kıyıya kum birikintisiyle bağlanmasıyla oluşan şekle ne denir?", d: "Tombolo", y: ["Falez", "Lagün", "Delta"] },
                { s: "Dalgaların kıyıyı oyarak oluşturduğu dik yamaçlara ne denir?", d: "Falez (yalıyar)", y: ["Kıyı oku", "Kumsal", "Polye"] },
              ] },
            ],
          },
          {
            id: "buzul-ruzgar", ad: "Buzullar, Rüzgârlar ve Canlılar", ikon: "🧊", sayfa: "s. 88–97",
            giris: "Soğukta buzullar, kurakta rüzgârlar yeryüzünü işler; insan da artık güçlü bir şekillendiricidir.",
            bilgi: [
              { b: "Buzullar", l: ["Kalıcı kar sınırının üzerinde sıkışan kar buza dönüşür; buzullar karaların yaklaşık %10'unu kaplar.", "<b>Kalıcı kar sınırı:</b> Sıcak kuşakta 5.600 m, ılıman kuşakta 3.000 m, soğuk kuşakta 0 m. Türkiye'de bugün yaklaşık 3.500 m; son buzul çağında 2.200 m.", "<b>Türleri:</b> Örtü (Antarktika, Grönland), takke ve vadi buzulları."] },
              { tip: "tablo", b: "Buzul şekilleri", bas: ["Aşındırma", "Biriktirme"], sat: [["Buzul çizikleri, hörgüç kaya, sirk, U profilli buzul vadisi, fiyort", "Moren, cephe moreni (moren seti), sandur, drumlin"]] },
              { b: "Türkiye'de buzul izleri", m: "Ağrı, Süphan, Tendürek, Bingöl, Mercan; Kaçkar, Giresun, Mescit, Yalnızçam; Bolkar, Aladağlar; Buzul ve Sat dağları; Uludağ." },
              { tip: "tablo", b: "Rüzgârlar", bas: ["Süreç", "Sonuç"], sat: [["Süpürme (deflasyon)", "Çöl kaldırımı, tava"], ["Yüzey aşındırması (abrazyon)", "Yardang, mantar kaya"], ["Taşıma", "İri kum sıçrayarak, ince malzeme havada asılı"], ["Biriktirme", "Lös, kumul"]] },
              { b: "Rüzgâr nerede etkili?", m: "Kurak ve yarı kurak alanlar karaların yaklaşık %30'unu kaplar; buralarda hâkim dış etken rüzgârdır. <b>Lös:</b> Rüzgârın taşıyıp biriktirdiği ince, verimli malzeme (Çin, Doğu Avrupa, Kuzey Amerika)." },
              { b: "Canlıların etkisi", l: ["<b>Antroposen:</b> Bazı bilim insanlarına göre insan etkisinin damga vurduğu yeni jeolojik devre.", "İnsan; kıyı dolgusu, maden, yol ve barajlarla topoğrafyayı değiştirir.", "<b>Polder:</b> Hollanda'da denizden kazanılan araziler.", "Bitki kökleri ayrışmaya katkı sağlar; köstebek ve karıncalar toprağı gevşetir."] },
              { b: "Saha çalışması", m: "“Coğrafya biliminin laboratuvarı arazidir.” Aşamaları: <b>hazırlık ve planlama</b> (güzergâh, harita, defter) → <b>sahada uygulama</b> (gözlem, veri toplama) → <b>raporlama ve sunma</b>." },
            ],
            oyunlar: [
              { tip: "sinifla", ad: "Buz mu, Rüzgâr mı?", acik: "Şekli, onu oluşturan sürece yerleştir.", kategoriler: ["Buzul aşındırma", "Buzul biriktirme", "Rüzgâr aşındırma", "Rüzgâr biriktirme"], ogeler: [
                { t: "Sirk", k: 0 }, { t: "Hörgüç kaya", k: 0 }, { t: "U profilli vadi", k: 0 }, { t: "Buzul çizikleri", k: 0 },
                { t: "Moren", k: 1 }, { t: "Sandur", k: 1 }, { t: "Drumlin", k: 1 },
                { t: "Yardang", k: 2 }, { t: "Mantar kaya", k: 2 }, { t: "Çöl kaldırımı", k: 2 }, { t: "Tava", k: 2 },
                { t: "Lös", k: 3 }, { t: "Kumul", k: 3 },
              ] },
              { tip: "sinifla", ad: "Büyük Final: Kimin Eseri?", acik: "Yer şeklini oluşturan dış kuvveti bul. Tüm 3. ünitenin tekrarı!", adet: 16, kategoriler: ["Akarsu ve sel", "Karstlaşma", "Dalga ve akıntı", "Buzul", "Rüzgâr"], ogeler: [
                { t: "Menderes", k: 0 }, { t: "Delta", k: 0 }, { t: "Peribacası", k: 0 }, { t: "Çentik vadi", k: 0 }, { t: "Birikinti konisi", k: 0 }, { t: "Taraça (seki)", k: 0 },
                { t: "Dolin", k: 1 }, { t: "Polye", k: 1 }, { t: "Obruk", k: 1 }, { t: "Traverten", k: 1 }, { t: "Sarkıt ve dikit", k: 1 },
                { t: "Falez", k: 2 }, { t: "Tombolo", k: 2 }, { t: "Kıyı oku", k: 2 }, { t: "Lagün", k: 2 },
                { t: "Sirk", k: 3 }, { t: "Moren", k: 3 }, { t: "Hörgüç kaya", k: 3 }, { t: "Fiyort", k: 3 },
                { t: "Yardang", k: 4 }, { t: "Kumul", k: 4 }, { t: "Lös", k: 4 }, { t: "Mantar kaya", k: 4 },
              ] },
              { tip: "sirala", ad: "Saha Çalışması", acik: "Saha çalışmasının aşamalarını sırala.", sira: ["Güzergâhı belirle, taslak gezi planı hazırla", "Harita, defter, fotoğraf makinesi ve uygun kıyafeti hazırla", "Sahada yer şekillerini gözlemle ve bilgi topla", "Süreçleri çözümle, gelecekteki değişimleri öngör", "Ürün dosyası oluştur ve paylaş"] },
              { tip: "quiz", ad: "Buzul ve Rüzgâr Soruları", acik: "Sayılar ve kavramlar.", sorular: [
                { s: "Türkiye'de günümüzde kalıcı kar sınırı yaklaşık kaç metredir?", d: "3.500 m", y: ["1.000 m", "2.200 m", "5.600 m"], a: "Son buzul çağında bu sınır 2.200 m'ye kadar inmişti." },
                { s: "Kalıcı kar sınırı nerede en yüksektedir?", d: "Sıcak kuşakta", y: ["Ilıman kuşakta", "Soğuk kuşakta", "Her yerde aynıdır"] },
                { s: "Antarktika ve Grönland'ı kaplayan buzul türü hangisidir?", d: "Örtü buzulu", y: ["Vadi buzulu", "Takke buzulu", "Sirk buzulu"] },
                { s: "Buzul vadisinin enine profili hangi harfe benzer?", d: "U", y: ["V", "L", "W"] },
                { s: "Rüzgârların taşıyıp biriktirdiği ince ve verimli malzemeye ne ad verilir?", d: "Lös", y: ["Moren", "Alüvyon", "Tüf"] },
                { s: "Hollanda'da denizden kazanılan arazilere ne ad verilir?", d: "Polder", y: ["Sandur", "Lagün", "Peneplen"] },
                { s: "İnsanın yeryüzü üzerindeki etkisini vurgulayan yeni jeolojik devre önerisinin adı nedir?", d: "Antroposen", y: ["Kuvaterner", "Paleojen", "Kretase"] },
                { s: "Rüzgâr hangi bölgelerde hâkim dış kuvvettir?", d: "Kurak ve yarı kurak bölgelerde", y: ["Ekvatoral bölgelerde", "Kutup çevresinde", "Yağışlı ılıman bölgelerde"] },
              ] },
            ],
          },
        ],
      },
    ],
  };
})();

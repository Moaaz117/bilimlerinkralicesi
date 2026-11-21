/* İklim türleri – 9. sınıf ders kitabı s. 118–120 (Şema 3.3 ve Harita 3.12) sınıflandırmasıyla.
   Aylık ortalama sıcaklık (°C) ve yağış (mm), Ocak→Aralık.
   Akdeniz = kitaptaki Girne (KKTC) grafiği (s. 119), Ilıman karasal (step) = kitaptaki Ankara tablosu (s. 135);
   diğer türlerde değerler temsilîdir (Kuzey Yarım Küre düzeni). */
(function () {
  const CA = window.CA;

  CA.iklim = [
    /* ---------- Sıcak iklimler ---------- */
    {
      id: "ekvatoral", ad: "Ekvatoral İklim", kusak: "Sıcak iklimler", renk: "#1f8a4c",
      t: [26, 27, 27, 27, 27, 27, 27, 27, 27, 27, 26, 26],
      p: [240, 165, 185, 180, 170, 160, 155, 175, 170, 195, 255, 270],
      bitki: "Tropikal yağmur ormanları",
      dagilis: "Ekvator çevresi: Amazon Havzası, Kongo Havzası ve Gine Körfezi kıyıları, Endonezya ve Malezya",
      ozellik: [
        "Yıl boyunca sıcaktır; yıllık sıcaklık farkı çok azdır (Amazon Havzası'nda ortalama 25–30 °C).",
        "Her mevsim yağışlıdır; yıllık yağış fazladır (Amazon Havzası'nda 2.000–4.000 mm). Nem yıl boyu yüksektir.",
        "Termik alçak basınç etkisindedir; yükselim (konveksiyonel) yağışları yıl boyunca görülür.",
      ],
      ipucu: [
        "Yıl boyunca sıcak ve her mevsim yağışlıdır; yıllık sıcaklık farkı çok azdır.",
        "Yükselim (konveksiyonel) yağışları burada yıl boyunca etkilidir; nem oranı hep yüksektir.",
        "Bitki örtüsü, biyoçeşitliliğin en fazla olduğu tropikal yağmur ormanlarıdır.",
        "Amazon ve Kongo havzaları ile Endonezya'da görülür.",
      ],
      grafikIpucu: "Sıcaklık eğrisi yıl boyunca neredeyse düzdür (26–27 °C) ve her ay yağış yüksektir; kurak ay yoktur.",
      sahne: { gok: "#bfe3d0", yer: "#1f7a43", e: ["🌴", "🦜", "🌳", "🌧️", "🌿"] },
    },
    {
      id: "savan", ad: "Savan İklimi", kusak: "Sıcak iklimler", renk: "#c79a1e",
      t: [25, 28, 31, 32, 31, 29, 27, 26, 27, 28, 27, 25],
      p: [0, 0, 5, 20, 60, 140, 230, 300, 200, 60, 5, 0],
      bitki: "Savan: yüksek boylu otlar ve seyrek ağaçlar",
      dagilis: "Ekvatoral iklim alanlarının çevresi: Afrika'da Sahra'nın güneyi ve kıtanın güney yarısı, Brezilya, Venezuela, Orta Amerika",
      ozellik: [
        "Yıl boyunca sıcaktır; ortalama sıcaklıklar yıl içinde çok değişmez.",
        "Mevsimler yağışlı ve kurak dönem olarak belirir: yazlar yağışlı, kışlar kuraktır.",
        "Haritada ekvatoral iklim ile çöl iklimi arasında yer alır.",
      ],
      ipucu: [
        "Bitki örtüsü, yağışlı dönemde yeşeren yüksek boylu otlar ve aralarındaki seyrek ağaçlardır.",
        "Ekvatoral iklim ile çöl iklimi arasındaki alanda görülen, yazı yağışlı ve kışı kurak geçen sıcak iklimdir.",
        "Afrika'da Sahra'nın güneyinde ve Brezilya'nın iç kesimlerinde geniş yer kaplar; yıl boyu sıcaktır, kışı kuraktır.",
      ],
      grafikIpucu: "Sıcaklık hep 20 °C'nin üstünde; yağış yaz aylarında toplanmış, kış ayları neredeyse yağışsız. En yağışlı ay 300 mm dolayında.",
      sahne: { gok: "#f6dfa0", yer: "#c9a441", e: ["🌾", "🦒", "🌳", "🦓", "🌾"] },
    },
    {
      id: "col", ad: "Çöl İklimi", kusak: "Sıcak iklimler", renk: "#d98a2b",
      t: [15, 18, 22, 27, 32, 34, 35, 34, 32, 28, 21, 16],
      p: [1, 1, 2, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      bitki: "Kurakçıl otlar ve dikenli çalılar",
      dagilis: "Dönenceler çevresi ve kara içleri: Sahra, Arabistan, Orta Asya, Avustralya'nın iç kesimleri, Kalahari, Atacama",
      ozellik: [
        "Yağış çok azdır: 30° enlemlerindeki dinamik yüksek basınçta hava alçalır, bulut ve yağış oluşmaz.",
        "Nem az olduğu için gündüz çok ısınır, gece hızla soğur; günlük sıcaklık farkı fazladır.",
        "Yeryüzünün en yüksek sıcaklıkları Kuzey Yarım Küre'de dönence üzerindeki çöllerde ölçülür.",
      ],
      ipucu: [
        "Yağış çok azdır; nem az olduğundan gündüz çok ısınır, gece hızla soğur ve günlük sıcaklık farkı çok fazladır.",
        "Bitki örtüsü çok cılızdır: yalnızca kurakçıl otlar ve dikenli çalılar görülür.",
        "Dönenceler çevresinde, alçalıcı hava hareketinin görüldüğü dinamik yüksek basınç alanlarında yaygındır (Sahra, Arabistan).",
      ],
      grafikIpucu: "Yağış sütunları yok denecek kadar azdır; yıl boyunca neredeyse hiç yağış düşmez.",
      sahne: { gok: "#fbe3b0", yer: "#e2b25e", e: ["🌵", "☀️", "🐪", "🏜️", "🌵"] },
    },
    {
      id: "muson", ad: "Muson İklimi", kusak: "Sıcak iklimler", renk: "#3b8f8a",
      t: [24, 25, 27, 29, 30, 29, 28, 27, 28, 29, 28, 26],
      p: [2, 2, 1, 2, 15, 520, 800, 520, 300, 70, 15, 3],
      bitki: "Kurak mevsimde yaprak döken muson ormanları",
      dagilis: "Güney ve Güneydoğu Asya (Hindistan, Bangladeş, Çin'in güneydoğusu), Avustralya'nın kuzeyi",
      ozellik: [
        "Yaz musonu denizden karaya eser ve karalara bol yağış bırakır.",
        "Kış musonu karadan denize eser; soğuk ve kurudur, kışlar kurak geçer.",
        "Himalaya Dağları'nın güney yamaçlarında yaz musonuyla çok bol yamaç yağışı düşer.",
      ],
      ipucu: [
        "Yazın denizden karaya esen mevsimlik rüzgârlar bol yağış bırakır; kışın karadan denize esen rüzgârlar kuru olduğundan kışlar kurak geçer.",
        "Mevsimlik (devirli) rüzgârların adını taşır; Himalaya Dağları'nın güney yamaçlarına yazın çok bol yağış düşer.",
        "Hindistan, Bangladeş ve Çin'in güneydoğusunda görülür; bitki örtüsü kurak mevsimde yaprağını döken ormanlardır.",
      ],
      grafikIpucu: "Kış ayları neredeyse yağışsızken yaz aylarında yağış birden fırlar (ayda 500–800 mm). Bu aşırı yaz yağışı yaz musonunun işaretidir.",
      sahne: { gok: "#a9c9d8", yer: "#4f9a57", e: ["🌧️", "🌾", "🐘", "🎋", "🌧️"] },
    },

    /* ---------- Ilıman iklimler ---------- */
    {
      id: "akdeniz", ad: "Akdeniz İklimi", kusak: "Ilıman iklimler", renk: "#d9652a",
      // Ders kitabı s. 119: Girne (KKTC) sıcaklık–yağış grafiğinden okunan değerler
      t: [10.5, 11, 13.5, 17.5, 21.5, 25.5, 28.5, 28.5, 25.5, 21.5, 16.5, 12.5],
      p: [59, 51, 37, 29, 30, 8, 2, 3, 11, 39, 38, 57],
      bitki: "Maki (kısa boylu, sert yapraklı çalılar)",
      dagilis: "Akdeniz çevresi (Türkiye'nin Ege ve Akdeniz kıyıları, KKTC), Kaliforniya, Orta Şili, Güney Afrika'nın güneybatı ucu, Avustralya'nın güneybatısı",
      ozellik: [
        "Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır.",
        "Yağışın yıl içindeki dağılımı düzensizdir: en fazla yağış kışın, en az yağış yazın düşer.",
        "Türkiye, mutlak konumu itibarıyla bu iklimin kuşağında yer alır.",
      ],
      ipucu: [
        "Yazlar sıcak ve kurak, kışlar ılık ve yağışlıdır.",
        "Doğal bitki örtüsü, kuraklığa dayanıklı kısa boylu ve sert yapraklı makidir.",
        "Türkiye, mutlak konumu itibarıyla bu iklimin kuşağında yer alır; en fazla yağış kışın düşer, yaz kuraklığı belirgindir.",
        "Kaliforniya, Orta Şili ve Güney Afrika'nın güneybatı ucunda da görülür.",
      ],
      grafikIpucu: "Ders kitabındaki Girne (KKTC) grafiği: Yağış kışın fazla, yazın çok az; sıcaklık eğrisi tepe yaparken yağış sütunları dibe iner. Kış sıcaklıkları 10 °C dolayında, yani ılık.",
      sahne: { gok: "#bfe0f2", yer: "#b9b46a", e: ["🫒", "🌿", "☀️", "🍋", "🌿"] },
    },
    {
      id: "okyanusal", ad: "Okyanusal İklim", kusak: "Ilıman iklimler", renk: "#2f78b5",
      t: [7, 7, 9, 10, 13, 16, 18, 18, 16, 13, 10, 8],
      p: [140, 110, 90, 80, 75, 55, 60, 65, 85, 125, 130, 150],
      bitki: "Yıl boyu yeşil kalan gür çayırlar ve ormanlar",
      dagilis: "Orta kuşakta özellikle kıtaların batı kıyıları: Batı Avrupa, Güney Şili, Yeni Zelanda, Avustralya'nın güneydoğusu",
      ozellik: [
        "Her mevsim yağışlıdır.",
        "Denizellik nedeniyle yazlar serin, kışlar ılıktır; yıllık sıcaklık farkı azdır.",
        "Batı rüzgârları kıtaların batı kıyılarına bol yağış getirir; Gulf Stream Batı Avrupa kıyılarını ılıtır.",
      ],
      ipucu: [
        "Her mevsim yağışlıdır; yazlar serin, kışlar ılık geçer ve yıllık sıcaklık farkı azdır.",
        "Batı rüzgârlarının kıtaların batı kıyılarına bıraktığı bol yağışla ve Gulf Stream gibi sıcak akıntıların ılıtıcı etkisiyle belirir.",
        "Bitki örtüsü, her mevsim düşen yağış sayesinde yıl boyu yeşil kalan gür çayırlar ve ormanlardır.",
        "Batı Avrupa (İngiltere, Fransa'nın batısı, Hollanda) bu iklimin tipik alanıdır.",
      ],
      grafikIpucu: "Her ay yağış var ve kurak ay yok; sıcaklık kışın donma noktasının üstünde (7 °C), yazın ise serin (18 °C). Eğri oldukça yayvan.",
      sahne: { gok: "#c3d3de", yer: "#63a857", e: ["🌳", "🌧️", "🐄", "🌱", "🌳"] },
    },
    {
      id: "step", ad: "Ilıman Karasal (Step) İklim", kusak: "Ilıman iklimler", renk: "#a8963a",
      // Ders kitabı s. 135: Ankara (39° 57' K, 32° 53' D, 890 m) 1927–2023 ortalamaları
      t: [0.3, 1.7, 5.7, 11.3, 16.1, 20.0, 23.4, 23.5, 19.0, 13.2, 7.3, 2.6],
      p: [39.9, 35.1, 39.7, 41.8, 51.4, 36.7, 14.1, 12.7, 17.9, 27.1, 31.8, 44.2],
      bitki: "Step (bozkır): ilkbaharda yeşerip yazın kuruyan otlar",
      dagilis: "Orta kuşakta denizden uzak kara içleri: Anadolu'nun iç kesimleri, Karadeniz'in kuzeyinden Orta Asya'ya uzanan kuşak, ABD'nin iç kesimleri, Çin'in kuzeyi",
      ozellik: [
        "Yazlar sıcak ve kurak, kışlar soğuktur; karasallık nedeniyle sıcaklık farkları fazladır.",
        "Yağış azdır; en fazla yağış ilkbaharda düşer (Ankara'da yıllık 392 mm, en yağışlı ay mayıs).",
        "Dünya iklim haritasında “karasal iklim” adıyla gösterilir.",
      ],
      ipucu: [
        "Yazlar sıcak ve kurak, kışlar soğuktur; yağış azdır ve en fazla yağış ilkbaharda düşer.",
        "Bitki örtüsü, ilkbahar yağmurlarıyla yeşerip yaz sıcağında kuruyan bozkırdır.",
        "Ankara bu iklime örnektir: Yıllık yağış 392 mm'dir, en yağışlı ay mayıs, en kurak mevsim yazdır.",
      ],
      grafikIpucu: "Ders kitabındaki Ankara verileri: Toplam yağış az (ölçeğe dikkat: en yağışlı ay 51 mm), en yağışlı ay mayıs, yaz kurak; ocak ortalaması 0 °C dolayında, temmuz–ağustos 23,5 °C.",
      sahne: { gok: "#d9e4ea", yer: "#cdb86a", e: ["🌾", "🐑", "🌾", "🐎", "🌾"] },
    },
    {
      id: "sert-karasal", ad: "Sert Karasal İklim", kusak: "Ilıman iklimler", renk: "#5a6fb0",
      t: [-18, -16, -8, 2, 10, 16, 19, 16, 9, 1, -9, -16],
      p: [22, 18, 20, 28, 42, 62, 78, 70, 48, 38, 30, 25],
      bitki: "Tayga: iğne yapraklı ormanlar",
      dagilis: "Kuzey Yarım Küre'de kara içlerinin kuzeyi: Sibirya, Kanada, Doğu ve Kuzey Avrupa",
      ozellik: [
        "Kışlar çok soğuk, uzun ve karlıdır; yazlar kısa ve ılıktır.",
        "Denizden uzaklık nedeniyle yıllık sıcaklık farkı çok fazladır.",
        "En fazla yağış yazın düşer; kış yağışları kar şeklindedir.",
      ],
      ipucu: [
        "Kışlar çok soğuk, uzun ve karlı; yazlar kısa ve ılıktır. Yıllık sıcaklık farkı çok fazladır ve en fazla yağış yazın düşer.",
        "Bitki örtüsü, tayga adı verilen iğne yapraklı ormanlardır.",
        "Sibirya'nın ve Kanada'nın geniş iç kesimlerinde görülen ılıman kuşak iklimidir; kış sıcaklıkları 0 °C'nin çok altına iner, yazın ise ağaç yetişecek kadar ısınır.",
      ],
      grafikIpucu: "Kış ayları 0 °C'nin çok altında, yaz ılık (19 °C): eğri çok dik, yıllık fark 35 °C'yi aşıyor. Yağış her ay var ama en yüksek sütunlar yaz aylarında.",
      sahne: { gok: "#cfdbe8", yer: "#e8eef2", e: ["🌲", "❄️", "🌲", "🦌", "🌲"] },
    },

    /* ---------- Soğuk iklimler ---------- */
    {
      id: "tundra", ad: "Tundra (Kutup Altı) İklimi", kusak: "Soğuk iklimler", renk: "#7b8b96",
      t: [-26, -27, -25, -17, -6, 2, 5, 4, 0, -9, -18, -23],
      p: [5, 5, 5, 5, 8, 10, 25, 28, 18, 12, 7, 5],
      bitki: "Tundra: yosun, liken ve bodur çalılar",
      dagilis: "Kuzey Kutup Dairesi çevresi: Kanada'nın ve Sibirya'nın Kuzey Okyanusu kıyıları, Grönland kıyıları",
      ozellik: [
        "Sıcaklıklar yıl boyunca düşüktür; yaz çok kısa ve serindir.",
        "Toprak yılın büyük bölümünde donmuştur (permafrost); yazın yalnızca yüzeyi çözülür.",
        "Yağış azdır ve çoğunlukla kar şeklindedir.",
      ],
      ipucu: [
        "Kutup altı iklimi olarak da adlandırılır; yaz çok kısa ve serindir, toprağın altı sürekli donmuştur (permafrost).",
        "Bitki örtüsü yosun, liken ve bodur çalılardan oluşur; ağaç yetişmez.",
        "Kanada'nın ve Sibirya'nın Kuzey Okyanusu kıyılarında görülür; kısa yazda toprağın yalnızca yüzeyi çözülür.",
      ],
      grafikIpucu: "Sıcaklık yalnızca kısa yaz döneminde 0 °C'nin biraz üstüne çıkıyor (en fazla 5 °C); kış −25 °C dolayında, yağış çok az.",
      sahne: { gok: "#d6e2ea", yer: "#9aa88a", e: ["🪨", "🦌", "🌱", "❄️", "🪨"] },
    },
    {
      id: "kutup", ad: "Kutup İklimi", kusak: "Soğuk iklimler", renk: "#6bb7d6",
      t: [-41, -42, -40, -33, -22, -14, -11, -14, -23, -32, -37, -40],
      p: [8, 8, 7, 8, 9, 10, 12, 12, 11, 10, 9, 8],
      bitki: "Kalıcı kar ve buz (bitki örtüsü yok)",
      dagilis: "Antarktika ve Grönland'ın iç kesimleri",
      ozellik: [
        "Sıcaklık yıl boyunca 0 °C'nin altındadır.",
        "Termik yüksek basınç etkisindedir; alçalıcı hava nedeniyle yağış çok azdır ve kar şeklindedir.",
        "Yeryüzü kalıcı kar ve buz örtüsüyle (kriyosfer) kaplıdır.",
      ],
      ipucu: [
        "Sıcaklık yıl boyunca 0 °C'nin altındadır; yeryüzü kalıcı kar ve buzla kaplıdır.",
        "Bitki örtüsü yoktur; termik yüksek basınç nedeniyle yağış çok azdır ve kar şeklindedir.",
        "Antarktika'da ve Grönland'ın iç kesimlerinde görülür.",
      ],
      grafikIpucu: "Sıcaklık eğrisinin tamamı 0 °C'nin altında kalıyor; en “sıcak” ay bile −10 °C dolayında.",
      sahne: { gok: "#dcecf5", yer: "#f4f9fc", e: ["🧊", "🐧", "❄️", "🐻‍❄️", "🧊"] },
    },
    {
      id: "yuksek-dag", ad: "Yüksek Dağ İklimi", kusak: "Soğuk iklimler", renk: "#6b3fa0",
      t: [-12, -10, -6, -2, 3, 7, 9, 8, 5, -1, -7, -11],
      p: [3, 4, 6, 12, 30, 80, 105, 95, 65, 15, 4, 3],
      bitki: "Dağ çayırları; zirvelerde kalıcı kar ve buzullar",
      dagilis: "Çok yüksek kesimler: Tibet Platosu ve Himalayalar, And Dağları, Kayalık Dağları, Alpler",
      ozellik: [
        "Enlemden değil yükseltiden kaynaklanır: Troposferde yükseldikçe sıcaklık azalır.",
        "Sıcaklıklar yıl boyunca düşüktür; çevresindeki alçak alanlardan belirgin biçimde soğuktur.",
        "Yükseldikçe bitki örtüsü kuşaklar oluşturur; en yüksekte çayırlar ve buzullar bulunur.",
      ],
      ipucu: [
        "Kutuplara yakınlıktan değil, yükseltinin çok fazla olmasından kaynaklanan soğuk iklimdir.",
        "Tibet Platosu, Himalayalar ve And Dağları gibi çok yüksek kesimlerde görülür.",
        "Aynı enlemdeki alçak yerlerden çok daha soğuktur; yükseldikçe bitki örtüsü kuşaklar oluşturur, zirvelerde buzullar bulunur.",
      ],
      grafikIpucu: "Yılın yarısından fazlası 0 °C'nin altında, en sıcak ay bile 10 °C'yi bulmuyor; ama tundra kadar dondurucu değil (ocak −12 °C). Bu temsilî örnekte (Tibet Platosu) yağış yazın düşüyor.",
      sahne: { gok: "#cfe3f2", yer: "#aab8b0", e: ["🏔️", "❄️", "🐐", "🌸", "🏔️"] },
    },
  ];

  /* Dünya haritasında iklim türlerinin örnek alanları (kitaptaki Harita 3.12'ye göre) */
  const yer = (ad, lon, lat, id) => {
    const ik = CA.iklimBul(id);
    return { ad: ad + " – " + ik.ad, lon, lat, s: "", grup: id, a: ik.dagilis };
  };
  CA.iklimNoktalari = [
    yer("Amazon Havzası", -62, -3, "ekvatoral"),
    yer("Kongo Havzası", 22, 0, "ekvatoral"),
    yer("Endonezya", 114, 0, "ekvatoral"),
    yer("Sahra'nın güneyi", 20, 12, "savan"),
    yer("Brezilya'nın iç kesimleri", -48, -15, "savan"),
    yer("Büyük Sahra", 4, 25, "col"),
    yer("Arabistan", 46, 23, "col"),
    yer("Avustralya'nın iç kesimleri", 133, -25, "col"),
    yer("Ganj Ovası (Hindistan–Bangladeş)", 86, 25, "muson"),
    yer("Çin'in güneydoğusu", 112, 26, "muson"),
    yer("Akdeniz kıyıları", 15, 39, "akdeniz"),
    yer("Kaliforniya", -120, 36, "akdeniz"),
    yer("Batı Avrupa", 1, 49, "okyanusal"),
    yer("Yeni Zelanda", 172, -42, "okyanusal"),
    yer("İç Anadolu (Ankara)", 32.9, 39.9, "step"),
    yer("ABD'nin iç kesimleri", -100, 41, "step"),
    yer("Sibirya", 96, 58, "sert-karasal"),
    yer("Kanada'nın iç kesimleri", -105, 56, "sert-karasal"),
    yer("Kanada'nın kuzey kıyıları", -98, 68, "tundra"),
    yer("Sibirya'nın kuzey kıyıları", 100, 73, "tundra"),
    yer("Grönland'ın iç kesimi", -40, 74, "kutup"),
    yer("Antarktika", 30, -80, "kutup"),
    yer("Tibet Platosu", 88, 33, "yuksek-dag"),
    yer("And Dağları", -68, -18, "yuksek-dag"),
  ];
  // Soru metnini düzgün Türkçe ekle yeniden yaz
  const ek = {
    ekvatoral: "Ekvatoral iklimin", savan: "Savan ikliminin", col: "Çöl ikliminin", muson: "Muson ikliminin",
    akdeniz: "Akdeniz ikliminin", okyanusal: "Okyanusal iklimin", step: "Ilıman karasal (step) iklimin", "sert-karasal": "Sert karasal iklimin",
    tundra: "Tundra (kutup altı) ikliminin", kutup: "Kutup ikliminin", "yuksek-dag": "Yüksek dağ ikliminin",
  };
  CA.iklimNoktalari.forEach((n) => (n.s = ek[n.grup] + " görüldüğü bir yeri haritada seç."));

  /* Soru üreticiler */
  // Birbirine çok benzeyen türler aynı soruda çeldirici olmasın
  const benzer = {
    savan: ["muson"], muson: ["savan"],
    tundra: ["kutup", "yuksek-dag"], kutup: ["tundra", "yuksek-dag"], "yuksek-dag": ["tundra", "kutup"],
  };
  const celdirici = (ik) =>
    CA.sec(CA.iklim.filter((k) => k.id !== ik.id && !(benzer[ik.id] || []).includes(k.id)), 3).map((k) => k.ad);

  CA.uret.iklimGrafik = () =>
    CA.iklim.map((ik) => ({
      g: { t: "grafik", id: ik.id },
      s: "Bu sıcaklık–yağış grafiği hangi iklim türüne ait?",
      d: ik.ad, y: celdirici(ik), a: ik.grafikIpucu,
    }));

  CA.uret.iklimOzellik = () =>
    CA.iklim.map((ik) => {
      const ip = ik.ipucu[Math.floor(Math.random() * ik.ipucu.length)];
      return { s: "“" + ip + "”<br>Bu özellik hangi iklim türüne ait?", d: ik.ad, y: celdirici(ik), a: "Grup: " + ik.kusak + ". Bitki örtüsü: " + ik.bitki + ". Görüldüğü yerler: " + ik.dagilis + "." };
    });

  CA.uret.iklimSahne = () =>
    CA.iklim.map((ik) => ({
      g: { t: "sahne", id: ik.id },
      s: "Doğal bitki örtüsü “" + ik.bitki.toLocaleLowerCase("tr") + "” olan bu görünüm hangi iklim türünü anlatıyor?",
      d: ik.ad, y: celdirici(ik), a: ik.ozellik[0] + " " + ik.ozellik[1],
    }));

  CA.uret.iklimKarma = () => CA.karistir([...CA.uret.iklimGrafik(), ...CA.uret.iklimOzellik(), ...CA.uret.iklimSahne()]);
})();

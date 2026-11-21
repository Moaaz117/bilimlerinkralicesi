/* 9. sınıf Coğrafya – ünite ve konu içerikleri */
(function () {
  const CA = window.CA;

  /* Nüfus piramitleri: ders kitabı (s. 154–156) piramitlere şekil adı vermez, demografik dönüşüm
     modelinin aşamalarıyla ilişkilendirir. v = tabandan tepeye 8 yaş kuşağının genişliği.
     Şekiller kitaptaki Etiyopya, Meksika, Kanada ve Japonya (2023) piramitlerine benzetilmiştir. */
  CA.piramitler = {
    a2: { v: [100, 80, 61, 45, 31, 20, 11, 5], asama: "2. aşama", ad: "2. aşama · geniş tabanlı (ör. Etiyopya)", yorum: "Doğum oranı yüksek, ölüm oranı düşmeye başlamış; nüfus artış hızı yüksek, genç nüfus oranı fazla." },
    a3: { v: [84, 96, 98, 90, 78, 60, 40, 22], asama: "3. aşama", ad: "3. aşama · tabanı daralmaya başlayan (ör. Meksika)", yorum: "Ölüm oranı düşük, doğum oranı düşmeye başlamış; nüfus artış hızı yavaşlıyor." },
    a4: { v: [58, 62, 72, 78, 72, 74, 68, 46], asama: "4. aşama", ad: "4. aşama · tabanı ve gövdesi birbirine yakın (ör. Kanada)", yorum: "Doğum ve ölüm oranları düşük; nüfus artış hızı çok düşük, sanayi sonrası toplum." },
    a5: { v: [36, 42, 48, 55, 68, 74, 64, 58], asama: "5. aşama", ad: "5. aşama · dar tabanlı (ör. Japonya)", yorum: "Doğum oranı çok düşük, yaşlı nüfus oranı fazla; ölümler doğumları geçmiş, nüfus azalıyor." },
  };
  CA.uret.piramit = () => {
    const idler = Object.keys(CA.piramitler);
    const a = "Taban genişse doğum oranı yüksektir; taban daralıp tepe genişledikçe doğum oranı düşer, yaşlı nüfus oranı artar ve ülke demografik dönüşümün ileri aşamalarına geçer.";
    return idler.flatMap((id) => {
      const p = CA.piramitler[id];
      const diger = idler.filter((k) => k !== id).map((k) => CA.piramitler[k]);
      return [
        { g: { t: "piramit", id }, s: "Bu nüfus piramidine sahip bir ülke için hangisi söylenebilir?", d: p.yorum, y: diger.map((x) => x.yorum), a },
        { g: { t: "piramit", id }, s: "Bu nüfus piramidi demografik dönüşüm modelinin hangi aşamasına uygundur?", d: p.asama, y: diger.map((x) => x.asama), a: p.yorum },
      ];
    });
  };

  CA.siniflar[9] = {
    ad: "9. Sınıf",
    ozet: "Coğrafyanın doğası, haritalar, hava ve iklim, nüfus, ekonomi, afetler ve bölgeler.",
    uniteler: [],
  };
})();

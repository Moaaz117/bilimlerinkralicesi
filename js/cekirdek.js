/* BilimlerinKraliçesi – ortak çekirdek: ad alanı, yardımcılar, görsel üreticiler */
(function () {
  const CA = (window.CA = { siniflar: {}, uret: {}, iklim: [], piramitler: {} });

  CA.karistir = function (dizi) {
    const a = dizi.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  CA.sec = (dizi, n) => CA.karistir(dizi).slice(0, n);
  CA.iklimBul = (id) => CA.iklim.find((k) => k.id === id);

  const AYLAR = ["O", "Ş", "M", "N", "M", "H", "T", "A", "E", "E", "K", "A"];

  CA.gorsel = {
    /* Sıcaklık (çizgi) – yağış (sütun) grafiği */
    grafik(ik) {
      const W = 380, H = 236, l = 40, r = 44, t = 20, b = 28;
      const iw = W - l - r, ih = H - t - b;
      const pEnBuyuk = Math.max(...ik.p);
      const pMax = [60, 100, 160, 200, 300, 400, 600, 900].find((v) => v >= pEnBuyuk) || Math.ceil(pEnBuyuk / 100) * 100;
      const tEnK = Math.min(...ik.t), tEnB = Math.max(...ik.t);
      const tMin = tEnK >= 0 ? 0 : Math.floor(tEnK / 10) * 10;
      const tMax = tEnB <= 0 ? 0 : Math.max(Math.ceil((tEnB + 1) / 10) * 10, 30);
      const ty = (v) => t + ih * (1 - (v - tMin) / (tMax - tMin));
      const bant = iw / 12;
      let s = `<svg class="grafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="Aylık ortalama sıcaklık ve yağış grafiği">`;
      // yatay çizgiler + sol eksen (sıcaklık)
      for (let v = tMin; v <= tMax; v += 10) {
        const y = ty(v);
        s += `<line x1="${l}" x2="${W - r}" y1="${y}" y2="${y}" stroke="${v === 0 && tMin < 0 ? "#8b979c" : "#e8e2d4"}" stroke-width="${v === 0 && tMin < 0 ? 1.2 : 1}"/>`;
        s += `<text x="${l - 6}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#c4423a">${v}</text>`;
      }
      // sağ eksen (yağış)
      for (let k = 0; k <= 4; k++) {
        const v = (pMax * k) / 4, y = t + ih * (1 - k / 4);
        s += `<text x="${W - r + 6}" y="${y + 4}" font-size="10.5" fill="#2f78b5">${Math.round(v)}</text>`;
      }
      s += `<text x="${l - 6}" y="12" text-anchor="end" font-size="10.5" font-weight="700" fill="#c4423a">°C</text>`;
      s += `<text x="${W - r + 6}" y="12" font-size="10.5" font-weight="700" fill="#2f78b5">mm</text>`;
      // sütunlar
      ik.p.forEach((v, i) => {
        const h = Math.max((ih * v) / pMax, v > 0 ? 1.5 : 0);
        s += `<rect x="${(l + bant * i + bant * 0.19).toFixed(1)}" y="${(t + ih - h).toFixed(1)}" width="${(bant * 0.62).toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="#5aa3d6"><title>${v} mm</title></rect>`;
        s += `<text x="${(l + bant * (i + 0.5)).toFixed(1)}" y="${H - 9}" text-anchor="middle" font-size="10.5" fill="#5d6b72">${AYLAR[i]}</text>`;
      });
      // sıcaklık eğrisi
      const nok = ik.t.map((v, i) => [(l + bant * (i + 0.5)).toFixed(1), ty(v).toFixed(1)]);
      s += `<polyline points="${nok.map((n) => n.join(",")).join(" ")}" fill="none" stroke="#c4423a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
      nok.forEach((n, i) => (s += `<circle cx="${n[0]}" cy="${n[1]}" r="2.8" fill="#fff" stroke="#c4423a" stroke-width="1.6"><title>${ik.t[i]} °C</title></circle>`));
      s += `<rect x="${l}" y="${t}" width="${iw}" height="${ih}" fill="none" stroke="#b9c2c6"/>`;
      return s + "</svg>";
    },

    /* İklimin doğal görünümünü çağrıştıran basit sahne */
    sahne(ik) {
      const sh = ik.sahne;
      return `<div class="sahne" style="--gok:${sh.gok};--yer:${sh.yer}" role="img" aria-label="Doğal görünüm çizimi">${sh.e.map((e) => `<span>${e}</span>`).join("")}</div>`;
    },

    /* Nüfus piramidi: v = tabandan tepeye yaş kuşaklarının genişliği (0-100) */
    piramit(v) {
      const W = 240, bh = 17, ust = 20, H = ust + bh * v.length + 20, cx = W / 2, yari = 100;
      let s = `<svg class="piramit" viewBox="0 0 ${W} ${H}" role="img" aria-label="Nüfus piramidi">`;
      s += `<text x="${cx - 50}" y="12" text-anchor="middle" font-size="10.5" fill="#2f78b5" font-weight="700">Erkek</text>`;
      s += `<text x="${cx + 50}" y="12" text-anchor="middle" font-size="10.5" fill="#d9652a" font-weight="700">Kadın</text>`;
      v.forEach((g, i) => {
        const y = ust + bh * (v.length - 1 - i), w = (yari * g) / 100;
        s += `<rect x="${cx - w - 1}" y="${y}" width="${w}" height="${bh - 2}" fill="#5aa3d6"/>`;
        s += `<rect x="${cx + 1}" y="${y}" width="${w}" height="${bh - 2}" fill="#eb9a66"/>`;
      });
      s += `<text x="4" y="${H - 5}" font-size="10" fill="#5d6b72">↑ yaş</text>`;
      s += `<text x="${cx}" y="${H - 5}" text-anchor="middle" font-size="10" fill="#5d6b72">taban: 0–9 yaş · tepe: 70+</text>`;
      return s + "</svg>";
    },

    /* Soru nesnesindeki g alanından görsel üretir */
    html(g) {
      if (g.t === "grafik") return CA.gorsel.grafik(CA.iklimBul(g.id));
      if (g.t === "sahne") return CA.gorsel.sahne(CA.iklimBul(g.id));
      if (g.t === "piramit") return CA.gorsel.piramit(CA.piramitler[g.id].v);
      return "";
    },
  };
})();

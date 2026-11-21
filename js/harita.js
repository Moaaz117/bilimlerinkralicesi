/* Dünya ve Türkiye haritaları (d3-geo + Natural Earth ülke sınırları) */
(function () {
  const CA = window.CA;
  const ADRES = "https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json";
  const HARF = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let soz = null;

  function yukle() {
    if (!soz) {
      soz = window.d3 && window.topojson
        ? d3.json(ADRES).then((t) => topojson.feature(t, t.objects.countries))
        : Promise.reject(new Error("harita kütüphanesi yok"));
      soz.catch(() => (soz = null));
    }
    return soz;
  }

  const nok = (p) => p[0].toFixed(1) + "," + p[1].toFixed(1);

  CA.harita = {
    /* ayar: { tip:'dunya'|'turkiye', noktalar:[{ad,lon,lat}], cizgiler:[{ad,renk,yol,kesik}], etiket:bool, tikla:fn(i) } */
    async ciz(kap, ayar) {
      kap.innerHTML = '<div class="harita-yukleniyor">Harita yükleniyor…</div>';
      let ulkeler;
      try {
        ulkeler = await yukle();
      } catch (e) {
        kap.innerHTML = '<div class="harita-hata">🗺️ Harita yüklenemedi. Haritalar için internet bağlantısı gerekir; bağlantını kontrol edip sayfayı yenile.</div>';
        return null;
      }
      const tr = ayar.tip === "turkiye";
      const W = 960, H = tr ? 430 : 490;
      const proj = tr
        ? d3.geoMercator().fitExtent([[84, 52], [W - 84, H - 44]], ulkeler.features.find((f) => f.id === "792")).clipExtent([[0, 0], [W, H]])
        : d3.geoNaturalEarth1().fitExtent([[4, 4], [W - 4, H - 4]], { type: "Sphere" });
      const yol = d3.geoPath(proj);
      const noktalar = ayar.noktalar || [];

      let s = `<svg class="harita ${tr ? "turkiye" : "dunya"}${ayar.tikla ? " tiklanir" : ""}" viewBox="0 0 ${W} ${H}" role="group" aria-label="${tr ? "Türkiye" : "Dünya"} haritası">`;
      s += tr ? `<rect class="deniz" width="${W}" height="${H}"/>` : `<path class="deniz" d="${yol({ type: "Sphere" })}"/><path class="ag" d="${yol(d3.geoGraticule().step([30, 30])())}"/>`;
      for (const f of ulkeler.features) {
        const d = yol(f);
        if (d) s += `<path class="ulke${f.id === "792" ? " tr" : ""}" d="${d}"/>`;
      }
      (ayar.cizgiler || []).forEach((c) => {
        const p = c.yol.map((k) => proj(k));
        s += `<path class="cizgi${c.kesik ? " kesik" : ""}" style="stroke:${c.renk}" d="M${p.map(nok).join("L")}"/>`;
        if (c.ad && (!tr || p.length > 2)) {
          // Etiket: çizginin başlangıcına yakın (dünya) veya ortasına (Türkiye)
          const o = tr ? p[Math.floor(p.length / 2)] : [p[0][0] + (p[0][0] === p[p.length - 1][0] ? 6 : 14), p[0][1]];
          const dunyaDikey = !tr && p[0][0] === p[p.length - 1][0];
          s += `<text class="cizgi-ad" x="${o[0].toFixed(1)}" y="${(dunyaDikey ? H - 60 : o[1] - 7).toFixed(1)}" fill="${c.renk}">${c.ad}</text>`;
        }
      });
      noktalar.forEach((n, i) => {
        const p = proj([n.lon, n.lat]);
        const sola = p[0] > W * 0.78;
        s += `<g class="isaret${ayar.etiket ? " acik" : ""}" data-i="${i}" transform="translate(${nok(p)})"${ayar.tikla ? ` tabindex="0" role="button" aria-label="${HARF[i]} noktası"` : ""}>`;
        s += ayar.tikla || ayar.harfli ? `<circle r="${ayar.tikla ? 13 : 11}"/><text class="harf">${HARF[i]}</text>` : `<circle r="6"/>`;
        s += `<text class="ad" x="${sola ? -(ayar.tikla ? 19 : 11) : ayar.tikla ? 19 : 11}" text-anchor="${sola ? "end" : "start"}">${n.ad}</text></g>`;
      });
      kap.innerHTML = '<div class="harita-kap">' + s + "</svg></div>";

      const isaretler = [...kap.querySelectorAll(".isaret")];
      if (ayar.tikla) {
        isaretler.forEach((g) => {
          const sec = () => ayar.tikla(+g.dataset.i);
          g.addEventListener("click", sec);
          g.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sec(); }
          });
        });
      }
      return {
        durum(i, sinif) { isaretler[i].classList.add(sinif); },
        etiket(i) { isaretler[i].classList.add("acik"); },
        sifirla() { isaretler.forEach((g) => g.classList.remove("ok", "hata", "acik")); },
      };
    },
  };
})();

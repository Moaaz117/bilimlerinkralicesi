/* Oyun motorları: quiz, eşleştir, sınıfla, sırala, harita */
(function () {
  const CA = window.CA;
  const { karistir, sec } = CA;

  CA.oyunTurleri = {
    quiz: { ad: "Hangisi?", ikon: "❓" },
    eslestir: { ad: "Eşleştir", ikon: "🔗" },
    sinifla: { ad: "Sınıfla", ikon: "🗂️" },
    sirala: { ad: "Sırala", ikon: "🔢" },
    harita: { ad: "Haritada bul", ikon: "🗺️" },
  };

  const ilerleme = (i, n, dogru) =>
    `<div class="ilerleme"><div class="cubuk"><i style="width:${(i / n) * 100}%"></i></div><span>${Math.min(i + 1, n)} / ${n}</span><span class="skor">✔ ${dogru}</span></div>`;

  function geriBildirim(kutu, dogruMu, baslik, aciklama, sonMu, devam) {
    kutu.innerHTML = `<div class="mesaj${dogruMu ? "" : " h"}" role="status"><b>${baslik}</b>${aciklama ? `<p>${aciklama}</p>` : ""}</div><button class="dugme">${sonMu ? "Sonucu gör" : "Sonraki →"}</button>`;
    const d = kutu.querySelector(".dugme");
    d.onclick = devam;
    d.focus({ preventScroll: true });
    d.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  const noktalariCoz = (n) => (n === "iklim" ? CA.iklimNoktalari : n || []);
  CA.noktalariCoz = noktalariCoz;

  const motor = {
    /* ---------- Çoktan seçmeli (görselli olabilir) ---------- */
    quiz(kap, oyun, bitti) {
      const sorular = sec(oyun.uret ? CA.uret[oyun.uret]() : oyun.sorular, oyun.adet || 10);
      let i = 0, dogru = 0;
      (function goster() {
        const q = sorular[i];
        const secenekler = karistir([q.d, ...q.y]);
        kap.innerHTML =
          ilerleme(i, sorular.length, dogru) +
          (q.g ? `<div class="gorsel">${CA.gorsel.html(q.g)}</div>` : "") +
          `<h3 class="soru">${q.s}</h3><div class="secenekler">${secenekler.map((s) => `<button class="sec">${s}</button>`).join("")}</div><div class="geri"></div>`;
        const dugmeler = [...kap.querySelectorAll(".sec")];
        dugmeler.forEach((b, k) => {
          b.onclick = () => {
            const ok = secenekler[k] === q.d;
            if (ok) dogru++;
            dugmeler.forEach((x, m) => {
              x.disabled = true;
              if (secenekler[m] === q.d) x.classList.add("dogru");
            });
            if (!ok) b.classList.add("yanlis");
            geriBildirim(kap.querySelector(".geri"), ok, ok ? "✔ Doğru!" : "✘ Doğru cevap: " + q.d, q.a, i === sorular.length - 1, () => {
              i++;
              i < sorular.length ? goster() : bitti({ dogru, toplam: sorular.length });
            });
          };
        });
      })();
    },

    /* ---------- Eşleştirme ---------- */
    eslestir(kap, oyun, bitti) {
      const ciftler = sec(oyun.ciftler, oyun.adet || 6);
      const sag = karistir(ciftler.map((c, i) => i));
      const hatali = new Set();
      let secili = null, kalan = ciftler.length;
      kap.innerHTML =
        `<p class="ipucu">Önce soldan bir kavram seç, sonra sağdan karşılığına dokun.</p><div class="esles">` +
        `<div class="sutun">${ciftler.map((c, i) => `<button class="es sol" data-i="${i}">${c[0]}</button>`).join("")}</div>` +
        `<div class="sutun">${sag.map((i) => `<button class="es sag" data-i="${i}">${ciftler[i][1]}</button>`).join("")}</div></div>`;
      const sollar = [...kap.querySelectorAll(".sol")];
      sollar.forEach((b) => {
        b.onclick = () => {
          sollar.forEach((x) => x.classList.remove("secili"));
          b.classList.add("secili");
          secili = +b.dataset.i;
        };
      });
      kap.querySelectorAll(".sag").forEach((b) => {
        b.onclick = () => {
          if (secili === null) {
            const ip = kap.querySelector(".ipucu");
            ip.classList.remove("salla"); void ip.offsetWidth; ip.classList.add("salla");
            return;
          }
          const sol = sollar[secili];
          if (+b.dataset.i === secili) {
            [b, sol].forEach((x) => { x.classList.remove("secili"); x.classList.add("tamam"); x.disabled = true; });
            secili = null;
            if (--kalan === 0) setTimeout(() => bitti({ dogru: ciftler.length - hatali.size, toplam: ciftler.length }), 650);
          } else {
            hatali.add(secili);
            [b, sol].forEach((x) => { x.classList.remove("salla"); void x.offsetWidth; x.classList.add("salla"); });
          }
        };
      });
    },

    /* ---------- Sınıflama: öğeyi doğru kategoriye gönder ---------- */
    sinifla(kap, oyun, bitti) {
      const ogeler = sec(oyun.ogeler, oyun.adet || 12);
      let i = 0, dogru = 0;
      (function goster() {
        const o = ogeler[i];
        kap.innerHTML =
          ilerleme(i, ogeler.length, dogru) +
          `<div class="oge-kart">${o.t}</div><div class="kovalar">${oyun.kategoriler.map((k) => `<button class="kova">${k}</button>`).join("")}</div><div class="geri"></div>`;
        const kovalar = [...kap.querySelectorAll(".kova")];
        const sonraki = () => {
          i++;
          i < ogeler.length ? goster() : bitti({ dogru, toplam: ogeler.length });
        };
        kovalar.forEach((b, k) => {
          b.onclick = () => {
            const ok = k === o.k;
            kovalar.forEach((x) => (x.disabled = true));
            kovalar[o.k].classList.add("dogru");
            kap.querySelector(".oge-kart").classList.add(ok ? "d" : "y");
            if (ok) {
              dogru++;
              setTimeout(sonraki, 550);
            } else {
              b.classList.add("yanlis");
              geriBildirim(kap.querySelector(".geri"), false, "✘ Doğrusu: " + oyun.kategoriler[o.k], "", i === ogeler.length - 1, sonraki);
            }
          };
        });
      })();
    },

    /* ---------- Sıralama: sıradaki adımı seç ---------- */
    sirala(kap, oyun, bitti) {
      const sira = oyun.sira;
      const havuz = karistir(sira.map((_, i) => i));
      const hatali = new Set();
      let siradaki = 0;
      kap.innerHTML =
        `<p class="ipucu">Sıradaki adımı aşağıdan seç. Yanlış seçersen yerine oturmaz.</p>` +
        `<ol class="sira-liste">${sira.map(() => "<li>…</li>").join("")}</ol>` +
        `<div class="havuz">${havuz.map((i) => `<button data-i="${i}">${sira[i]}</button>`).join("")}</div>`;
      const yerler = kap.querySelectorAll(".sira-liste li");
      kap.querySelectorAll(".havuz button").forEach((b) => {
        b.onclick = () => {
          if (+b.dataset.i === siradaki) {
            yerler[siradaki].textContent = sira[siradaki];
            yerler[siradaki].classList.add("dolu");
            b.remove();
            if (++siradaki === sira.length) setTimeout(() => bitti({ dogru: sira.length - hatali.size, toplam: sira.length }), 700);
          } else {
            hatali.add(siradaki);
            b.classList.remove("salla"); void b.offsetWidth; b.classList.add("salla");
          }
        };
      });
    },

    /* ---------- Haritada bul ---------- */
    async harita(kap, oyun, bitti) {
      const noktalar = noktalariCoz(oyun.noktalar);
      const sorular = sec([...new Set(noktalar.map((n) => n.s))], oyun.adet || 10);
      let i = 0, dogru = 0, kilit = false;
      kap.classList.add("genis");
      kap.innerHTML = `<div class="ust-alan"></div><div class="h-alan"></div><div class="geri"></div>`;
      const ust = kap.querySelector(".ust-alan"), geri = kap.querySelector(".geri");
      const h = await CA.harita.ciz(kap.querySelector(".h-alan"), {
        tip: oyun.harita, noktalar, cizgiler: oyun.cizgiler,
        tikla(k) {
          if (kilit) return;
          kilit = true;
          const soru = sorular[i], ok = noktalar[k].s === soru;
          const dogrular = noktalar.map((n, m) => (n.s === soru ? m : -1)).filter((m) => m >= 0);
          if (ok) { dogru++; h.durum(k, "ok"); h.etiket(k); }
          else { h.durum(k, "hata"); h.etiket(k); dogrular.forEach((m) => { h.durum(m, "ok"); h.etiket(m); }); }
          const n = noktalar[ok ? k : dogrular[0]];
          geriBildirim(geri, ok, ok ? "✔ Doğru: " + noktalar[k].ad : "✘ Seçtiğin yer: " + noktalar[k].ad + ". Doğrusu yeşille gösterildi.", n.a || "", i === sorular.length - 1, () => {
            i++;
            if (i < sorular.length) { h.sifirla(); geri.innerHTML = ""; kilit = false; soruYaz(); }
            else bitti({ dogru, toplam: sorular.length });
          });
        },
      });
      if (!h) return;
      function soruYaz() {
        ust.innerHTML = ilerleme(i, sorular.length, dogru) + `<h3 class="soru">${sorular[i]}</h3>`;
      }
      soruYaz();
    },
  };

  CA.oyun = {
    baslat(kap, oyun, bitti) {
      kap.className = "oyun-alan";
      motor[oyun.tip](kap, oyun, bitti);
    },
    /* Bir oyunda kaç soru/öğe olacağını tahmin eder (kartlarda gösterim için) */
    boyut(oyun) {
      if (oyun.tip === "quiz") return Math.min(oyun.adet || 10, oyun.sorular ? oyun.sorular.length : oyun.adet || 10);
      if (oyun.tip === "eslestir") return Math.min(oyun.adet || 6, oyun.ciftler.length);
      if (oyun.tip === "sinifla") return Math.min(oyun.adet || 12, oyun.ogeler.length);
      if (oyun.tip === "sirala") return oyun.sira.length;
      if (oyun.tip === "harita") return Math.min(oyun.adet || 10, new Set(noktalariCoz(oyun.noktalar).map((n) => n.s)).size);
      return 0;
    },
  };
})();

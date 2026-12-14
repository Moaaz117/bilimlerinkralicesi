/* Sayfa yönlendirme ve görünüm */
(function () {
  const CA = window.CA;
  const uyg = document.getElementById("uyg");
  const iz = document.getElementById("iz");
  const toplamKutu = document.getElementById("toplam-yildiz");

  /* ---------- ilerleme kaydı (tarayıcıda saklanır) ---------- */
  const depo = {
    oku(k) { try { return parseFloat(localStorage.getItem("ca:" + k)) || 0; } catch (e) { return 0; } },
    yaz(k, v) { try { localStorage.setItem("ca:" + k, String(v)); } catch (e) {} },
  };
  const yildizSay = (oran) => (oran >= 0.9 ? 3 : oran >= 0.6 ? 2 : oran > 0 ? 1 : 0);
  const yildizHTML = (n, en = 3) => `<span class="yildizlar" aria-label="${n} / ${en} yıldız">${"★".repeat(n)}<i>${"★".repeat(en - n)}</i></span>`;
  const anahtar = (s, konu, oi) => `${s}/${konu.id}/${oi}`;
  const konuYildiz = (s, konu) => konu.oyunlar.reduce((t, _, oi) => t + yildizSay(depo.oku(anahtar(s, konu, oi))), 0);
  const tumKonular = (s) => CA.siniflar[s].uniteler.flatMap((u) => u.konular);

  function toplamGuncelle() {
    let t = 0, en = 0;
    Object.keys(CA.siniflar).forEach((s) => tumKonular(s).forEach((k) => { t += konuYildiz(s, k); en += k.oyunlar.length * 3; }));
    toplamKutu.textContent = `★ ${t} / ${en}`;
  }

  /* ---------- bilgi blokları ---------- */
  const bekleyenHaritalar = [];
  function blok(b) {
    const cls = "kart bilgi" + (b.genis || b.tip === "harita" || b.tip === "piramitler" ? " genis" : "");
    const bas = b.b ? `<h3>${b.b}</h3>` : "";
    if (b.tip === "iklimKartlari") {
      return `<div class="bilgi genis iklim-grid">${CA.iklim.map((ik) => `
        <article class="kart iklim-kart" style="--renk:${ik.renk}">
          <header><h3>${ik.ad}</h3><span class="kusak">${ik.kusak}</span></header>
          ${CA.gorsel.sahne(ik)}${CA.gorsel.grafik(ik)}
          <ul>${ik.ozellik.map((o) => `<li>${o}</li>`).join("")}</ul>
          <p class="kunye"><b>Bitki örtüsü:</b> ${ik.bitki}</p>
          <p class="kunye"><b>Nerede:</b> ${ik.dagilis}</p>
        </article>`).join("")}</div>`;
    }
    if (b.tip === "tablo") {
      return `<section class="${cls}">${bas}<div class="tablo-kap"><table class="tablo"><thead><tr>${b.bas.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.sat.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></section>`;
    }
    if (b.tip === "harita") {
      const id = "h" + bekleyenHaritalar.length;
      bekleyenHaritalar.push({ id, b });
      const lej = (b.cizgiler || []).filter((c) => c.ad).map((c) => `<span><i style="background:${c.renk}"></i>${c.ad}</span>`).join("");
      // Çok noktalı haritalarda etiketler üst üste biner: harfli işaret + altta liste kullan
      const nk = CA.noktalariCoz(b.noktalar);
      const liste = nk.length > 10 ? `<ol class="nokta-liste">${nk.map((n, i) => `<li><b>${"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[i]}</b> ${n.ad}</li>`).join("")}</ol>` : "";
      return `<section class="${cls}">${bas}<div id="${id}"></div>${lej ? `<div class="lejant">${lej}</div>` : ""}${liste}</section>`;
    }
    if (b.tip === "piramitler") {
      return `<section class="${cls}">${bas}<p>Yatay çubuklar yaş gruplarını gösterir: taban doğumları, tepe yaşlı nüfusu anlatır.</p><div class="piramit-grid">${Object.values(CA.piramitler).map((p) => `<figure>${CA.gorsel.piramit(p.v)}<figcaption><b>${p.ad}</b>${p.yorum}</figcaption></figure>`).join("")}</div></section>`;
    }
    return `<section class="${cls}">${bas}${b.l ? `<ul>${b.l.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${b.m ? `<p>${b.m}</p>` : ""}</section>`;
  }

  /* ---------- görünümler ---------- */
  function ana() {
    iz.innerHTML = "";
    const say = (s) => { const k = tumKonular(s); return `${k.length} konu · ${k.reduce((t, x) => t + x.oyunlar.length, 0)} oyun`; };
    // Öne çıkan: her açılışta rastgele bir konu ve o konudan bir oyun
    const havuz = Object.keys(CA.siniflar).flatMap((s) => tumKonular(s).map((k) => ({ s, k })));
    const one = havuz[Math.floor(Math.random() * havuz.length)];
    const oi = Math.floor(Math.random() * one.k.oyunlar.length), oy = one.k.oyunlar[oi], tur = CA.oyunTurleri[oy.tip];
    const iklimMi = one.k.id === "iklim-tipleri";
    const rastIklim = CA.iklim[Math.floor(Math.random() * CA.iklim.length)];
    const yan = iklimMi
      ? `${CA.gorsel.grafik(rastIklim)}<p class="vitrin-not">Bu grafik hangi iklim türüne ait?</p>`
      : `<div class="vitrin-ikon" aria-hidden="true">${one.k.ikon}</div><div class="vitrin-oyun"><span class="tur">${tur.ikon} ${tur.ad}</span><b>${oy.ad}</b><small>${oy.acik || ""}</small></div>`;
    uyg.innerHTML = `<div class="sarmal">
      <section class="hero"><span class="rozet">9. ve 10. sınıf coğrafya</span>
        <h1>Oku, haritada bul, oynayarak pekiştir.</h1>
        <blockquote class="soz">“Coğrafya bilen insan ufku geniş insandır.”</blockquote>
        <p>Ders kitabındaki ünite sırasıyla her konu için kısa bilgi kartları, haritalar, iklim grafikleri ve konuya özel oyunlar.</p></section>
      <div class="kartlar">
        ${Object.keys(CA.siniflar).map((s, i) => `<a class="kart sinif-kart${i ? " on" : ""}" href="#/s/${s}"><div class="no">${s}</div><h2 style="margin:.2em 0 0">${CA.siniflar[s].ad} Coğrafya</h2><p>${CA.siniflar[s].ozet}</p><p><b>${say(s)}</b></p></a>`).join("")}
      </div>
      <a class="kart vitrin" href="#/s/${one.s}/k/${one.k.id}">
        <div><span class="rozet">Öne çıkan · ${CA.siniflar[one.s].ad}</span><h2 style="margin-top:0">${one.k.ikon} ${one.k.ad}</h2>
          <p style="margin:0;color:var(--soluk)">${one.k.giris}</p>
          <p style="margin:.6em 0 0"><b>${one.k.oyunlar.length} oyun</b> seni bekliyor. Kısa bilgileri oku, sonra kendini sına.</p></div>
        <div>${yan}</div>
      </a>
      <h2>Nasıl çalışır?</h2>
      <ol class="adimlar">
        <li><b>1. Konunu seç</b>Sınıfını ve üniteni aç, çalışacağın konuya gir.</li>
        <li><b>2. Kısa bilgileri oku</b>Tablolar, haritalar ve grafiklerle özet.</li>
        <li><b>3. Oyna</b>Eşleştir, sınıfla, sırala, haritada bul.</li>
        <li><b>4. Yıldız topla</b>Her oyunda en fazla 3 yıldız; ilerlemen bu cihazda saklanır.</li>
      </ol></div>`;
  }

  function sinifGor(s) {
    const sn = CA.siniflar[s];
    iz.innerHTML = `<a href="#/">Ana sayfa</a> › ${sn.ad}`;
    uyg.innerHTML = `<div class="sarmal"><a class="geri-link" href="#/">← Ana sayfa</a><h1>${sn.ad} Coğrafya</h1><p style="color:var(--soluk);margin:0">${sn.ozet}</p>
      ${sn.not ? `<div class="uyari">ℹ️ ${sn.not}</div>` : ""}
      ${sn.uniteler.map((u, ui) => `<section class="unite"><h2><small>${ui + 1}. Ünite</small>${u.ad}</h2><div class="konular">
        ${u.konular.map((k) => `<a class="kart konu-kart" href="#/s/${s}/k/${k.id}"><span class="ikon" aria-hidden="true">${k.ikon}</span><span><b>${k.ad}</b><small>${k.oyunlar.length} oyun${k.sayfa ? " · " + k.sayfa : ""}</small><br>${yildizHTML(konuYildiz(s, k), k.oyunlar.length * 3)}</span></a>`).join("")}
      </div></section>`).join("")}</div>`;
  }

  function konuGor(s, konu) {
    const sn = CA.siniflar[s];
    iz.innerHTML = `<a href="#/">Ana sayfa</a> › <a href="#/s/${s}">${sn.ad}</a> › ${konu.ad}`;
    bekleyenHaritalar.length = 0;
    uyg.innerHTML = `<div class="sarmal"><a class="geri-link" href="#/s/${s}">← ${sn.ad} konuları</a>
      <header class="konu-bas"><span class="rozet">${sn.ad}${konu.sayfa ? " · ders kitabı " + konu.sayfa : ""}</span>
        <h1>${konu.ikon} ${konu.ad}</h1><p class="giris">${konu.giris}</p>
        <div class="cipler"><a class="cip" href="#bilgiler" data-kaydir="bilgiler">📖 Kısa bilgiler</a><a class="cip dolu" href="#oyunlar" data-kaydir="oyunlar">🎮 ${konu.oyunlar.length} oyun</a></div></header>
      <h2 id="bilgiler">Kısa Bilgiler</h2><div class="bilgi-grid">${konu.bilgi.map(blok).join("")}</div>
      <h2 id="oyunlar">Oyunlar</h2><div class="oyunlar">
        ${konu.oyunlar.map((o, oi) => { const t = CA.oyunTurleri[o.tip]; return `<a class="kart oyun-kart" href="#/s/${s}/k/${konu.id}/o/${oi}"><span class="tur">${t.ikon} ${t.ad} · ${CA.oyun.boyut(o)} adım</span><b>${o.ad}</b><small>${o.acik || ""}</small>${yildizHTML(yildizSay(depo.oku(anahtar(s, konu, oi))))}</a>`; }).join("")}
      </div></div>`;
    uyg.querySelectorAll("[data-kaydir]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); document.getElementById(a.dataset.kaydir).scrollIntoView(); }));
    bekleyenHaritalar.forEach(({ id, b }) => CA.harita.ciz(document.getElementById(id), { tip: b.harita, noktalar: CA.noktalariCoz(b.noktalar), cizgiler: b.cizgiler, etiket: b.etiket && CA.noktalariCoz(b.noktalar).length <= 10, harfli: CA.noktalariCoz(b.noktalar).length > 10 }));
  }

  function oyunGor(s, konu, oi) {
    const sn = CA.siniflar[s], oyun = konu.oyunlar[oi], t = CA.oyunTurleri[oyun.tip];
    const konuAdres = `#/s/${s}/k/${konu.id}`;
    iz.innerHTML = `<a href="#/">Ana sayfa</a> › <a href="#/s/${s}">${sn.ad}</a> › <a href="${konuAdres}">${konu.ad}</a> › ${oyun.ad}`;
    uyg.innerHTML = `<div class="sarmal"><a class="geri-link" href="${konuAdres}">← ${konu.ad}</a>
      <h1>${t.ikon} ${oyun.ad}</h1><p style="color:var(--soluk);margin:0">${oyun.acik || ""}</p><div class="oyun-alan" id="alan"></div></div>`;
    const alan = document.getElementById("alan");
    const baslat = () => CA.oyun.baslat(alan, oyun, (sonuc) => {
      const oran = sonuc.toplam ? sonuc.dogru / sonuc.toplam : 0, y = yildizSay(oran), k = anahtar(s, konu, oi);
      if (oran > depo.oku(k)) depo.yaz(k, oran);
      toplamGuncelle();
      const mesaj = y === 3 ? "Harika! Bu konuya hâkimsin." : y === 2 ? "İyi gidiyorsun. Bir tur daha ile üç yıldız senin." : "Kısa bilgilere göz atıp yeniden denemeye ne dersin?";
      const sonraki = konu.oyunlar[oi + 1];
      alan.className = "oyun-alan";
      alan.innerHTML = `<div class="sonuc"><div class="buyuk" aria-hidden="true">${"★".repeat(y)}<i>${"★".repeat(3 - y)}</i></div>
        <h2>${sonuc.dogru} / ${sonuc.toplam} doğru</h2><p>${mesaj}</p>
        <div class="dugmeler"><button class="dugme ikincil" id="tekrar">↻ Tekrar oyna</button>
        ${sonraki ? `<a class="dugme" href="${konuAdres}/o/${oi + 1}">Sıradaki oyun: ${sonraki.ad} →</a>` : ""}
        <a class="dugme ikincil" href="${konuAdres}">Konuya dön</a></div></div>`;
      document.getElementById("tekrar").onclick = baslat;
    });
    baslat();
  }

  function yonlendir() {
    const p = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/").filter(Boolean);
    const s = p[0] === "s" ? p[1] : null, sn = s && CA.siniflar[s];
    const konu = sn && p[2] === "k" ? tumKonular(s).find((k) => k.id === p[3]) : null;
    const ustGeri = document.getElementById("ust-geri");
    const oyunMu = konu && p[4] === "o" && konu.oyunlar[+p[5]];
    if (ustGeri) ustGeri.hidden = !sn;
    if (ustGeri) ustGeri.href = oyunMu ? `#/s/${s}/k/${konu.id}` : konu ? `#/s/${s}` : "#/";
    if (konu && p[4] === "o" && konu.oyunlar[+p[5]]) oyunGor(s, konu, +p[5]);
    else if (konu) konuGor(s, konu);
    else if (sn) sinifGor(s);
    else ana();
    toplamGuncelle();
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", yonlendir);
  yonlendir();
})();

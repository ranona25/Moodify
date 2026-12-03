"use strict";

/* مفتاح TMDB: ضعي مفتاح API الخاص بك هنا */
const TMDB_KEY = "";

/* تصحيح أسماء ملفات محلية */
const POSTER_FIX = {
  "El Sett": "img/posters/e-sett.jpg"
};

/* روابط بوسترات تضيفينها يدويًا عند الحاجة */
const POSTER_URLS = {
  // "Bahr": "https://example.com/bahr.jpg",
};

/* كاش جديد حتى لا يستخدم روابط قديمة أو صورًا متكررة */
const pc8 = JSON.parse(localStorage.getItem("mf_pc8") || "{}");
const pm8 = {};

function savePosterCache() {
  try {
    localStorage.setItem("mf_pc8", JSON.stringify(pc8));
  } catch (e) {}
}

/* الصور المحلية */
async function local8(m) {
  return POSTER_URLS[m.en]
    || POSTER_FIX[m.en]
    || (typeof LOCAL_POSTERS !== "undefined" && LOCAL_POSTERS[m.en])
    || "";
}

/* البحث عن البوستر في TMDB */
async function tmdb8(m) {
  if (!TMDB_KEY) return "";

  const query = encodeURIComponent(m.en);
  const url =
    `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_KEY}&query=${query}&include_adult=false`;

  const response = await fetch(url);
  if (!response.ok) return "";

  const data = await response.json();
  const movie = data.results?.find(x => x.poster_path);

  return movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "";
}

/* تحميل بوستر الفيلم */
function poster(i) {
  const m = mv(i);
  if (!m || !m.en) return Promise.resolve("");

  const key = m.en.trim();

  if (pc8[key]) return Promise.resolve(pc8[key]);
  if (pm8[key]) return pm8[key];

  pm8[key] = (async () => {
    let acquired = false;

    try {
      await slot();
      acquired = true;

      let url = "";

      const sources = [
        local8,
        tmdb8,
        wikiP,
        itunesP
      ];

      for (const source of sources) {
        try {
          const candidate = await source(m);

          if (candidate && await okImg(candidate)) {
            url = candidate;
            break;
          }
        } catch (e) {}
      }

      if (url) {
        pc8[key] = url;
        savePosterCache();
      }

      return url;

    } catch (e) {
      return "";

    } finally {
      if (acquired) freeSlot();
      delete pm8[key];
    }
  })();

  return pm8[key];
}

/* عرض بوسترات جميع الأفلام */
function loadPosters(root = document) {
  $$("img[data-m]", root).forEach(img => {
    const index = Number(img.dataset.m);
    const m = mv(index);

    if (!m) return;

    img.onerror = null;

    /* صورة مؤقتة أثناء التحميل */
    img.src = art("film", GEN[m.g].c[0], GEN[m.g].c[1], L(m));

    poster(index).then(url => {
      if (url && img.isConnected) {
        img.onerror = null;
        img.src = url;
      }
    });
  });
}
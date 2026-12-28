// stats.js — ÚNICA fuente de números del media kit (media.10am.pro).
// Actualizado semanalmente por la tarea programada de Claude ("Media kit · update semanal").
// Fuente: https://growth.10am.pro/api/media-kit-stats (snapshot Supabase + YouTube/IG en vivo + conteo de episodios).
// Regla: solo editar valores, nunca la forma del objeto. El JSX importa STATS y formatea.

export const STATS = {
  updatedAt: "2026-12-28",          // YYYY-MM-DD — fecha del último refresh de datos
  episodes: 237,                    // episodios largos publicados (uploads ≥ 20 min, sin Shorts)
  avgWatchTime: "23:23",            // YouTube Studio · avg view duration episodios

  // Seguidores por plataforma de podcast (enteros). YouTube se sobreescribe en vivo en el cliente.
  // spotify = Spotify + Apple Podcasts: Apple ya viene incluido en las stats de Spotify for Creators.
  // NO volver a agregar un campo "apple" ni sumarlo aparte (doble conteo; el 6,000 anterior era un estimado fijo).
  podcast: {
    youtube: 26900,
    spotify: 39343,
    x: 8107,
    substack: 8452,
  },

  // Audio en todas las apps — exports de Spotify for Creators (Apps y GeoLocationAllPlatforms). En %.
  // Refrescar ambos con cada export nuevo.
  audio: {
    window: { es: "26 nov – 25 dic 2026", en: "Nov 26 – Dec 25, 2026" },
    apps: { spotify: 80.7, apple: 12.9, other: 3.5, chrome: 2.8 },
    geo: { colombia: 74.0, usa: 11.2, spain: 2.8, mexico: 1.2, canada: 1.5 },
  },

  // Entrega por episodio — YouTube Data API, episodios numerados/especiales (≥ 20 min, sin versiones 📱).
  // Mediana de los últimos 20 episodios con ≥ 30 días publicados. Recalcular mensualmente (ver README).
  episodeStats: {
    asOf: "2026-12-28",
    sampleWindow: "E215–E232 · jul–nov 2026",
    medianViews: 4848,            // views YouTube por episodio (mediana, 20 eps maduros)
    avgViews: 6527,
    medianLikes: 161,
    medianComments: 37,
    engagementRate: "3.4%",       // (likes + comentarios) / views · mediana por episodio
    attentionHours: 1900,         // medianViews × avg watch time 23:23 ≈ 1,889 h
    // Alcance por episodio en todas las plataformas donde sale el episodio completo. method "measured" = leído de la plataforma.
    // audio: Spotify for Creators (panel del show, leído en vivo 2026-12-28): 15,399 reproducciones + descargas en 30 días (incluye Apple),
    //        ÷ 7 episodios largos publicados en esos 30 días ≈ 2,200 por episodio (incluye escucha de catálogo).
    // x: X Analytics export 23-ago→19-nov-2026, 19 posts con el episodio completo, mediana 1,091 impresiones.
    perEpisode: {
      youtube: { views: 4848, method: "measured" },
      x:       { views: 1100, method: "measured" },
      audio:   { views: 2200, method: "measured" },
      total:   8100,
      rate:    "18%",
      audioMonthly: 15400, audioDailyListeners: 400, audioWindow: "28 nov – 27 dic 2026", xSample: 19,
    },
    last12m: { episodes: 58, views: 387686, hoursPublished: 80, attentionHours: 151088, engagementRate: "4.0%" },
    // últimos 24 episodios (orden cronológico): [fecha, etiqueta, views YouTube]
    recent: [
      ["2026-07-16", "E217", 4322], ["2026-07-23", "E218", 4603], ["2026-07-30", "E219", 3537], ["2026-08-13", "E220", 4006],
      ["2026-08-20", "E221", 3648], ["2026-08-27", "E222", 21752], ["2026-09-03", "E223", 2666], ["2026-09-10", "E224", 5005],
      ["2026-09-17", "E225", 8633], ["2026-09-24", "E226", 12205], ["2026-10-01", "E227", 7577], ["2026-10-08", "E228", 10907],
      ["2026-10-15", "E229", 7704], ["2026-11-05", "E230", 3157], ["2026-11-12", "E231", 3248], ["2026-11-14", "ESP", 8951],
      ["2026-11-19", "E232", 5001], ["2026-12-05", "E234", 4500], ["2026-12-11", "E235", 8190], ["2026-12-14", "ESP", 4218],
      ["2026-12-18", "ESP", 6967], ["2026-12-18", "E236", 5370], ["2026-12-23", "ESP", 8734], ["2026-12-25", "E237", 5880],
    ],
    // top episodios históricos por views YouTube
    topEpisodes: [
      { ep: "E64",   guest: "Santiago Botero",           views: 64366, id: "oYLcI_ZeFvQ" },
      { ep: "E177",  guest: "Abelardo De La Espriella",  views: 62993, id: "y7fzSK5M5g0" },
      { ep: "E126",  guest: "Santiago Botero",           views: 46007, id: "RjozFTf6Sqk" },
      { ep: "E99",   guest: "Andrés Felipe Arias",       views: 44501, id: "9Xy3xPoapyw" },
      { ep: "E59",   guest: "Wilder Zapata",             views: 31764, id: "YF8YzaYunGs" },
    ],
    // mejor corto por plataforma (views en esa plataforma)
    topClips: [
      { platform: "TikTok",    views: 106200, title: "El espejismo del salario mínimo",               url: "https://www.tiktok.com/@10ampro/video/7593741679954332939" },
      { platform: "Instagram", views: 146762, title: "El rol de los empresarios colombianos",         url: "https://www.instagram.com/reel/DTQebHRjUso/" },
      { platform: "X",         views: 18122,  title: "Repartir pobreza: el modelo económico de izquierda", url: "https://x.com/10ampro/status/2066677147335324110" },
      { platform: "YouTube",   views: 10695,  title: "El espejismo del salario mínimo",               url: "https://youtube.com/shorts/NrBQdZNldGE" },
    ],
  },

  // Cortos — totales calculados desde la hoja "Gordo clips 10ampro" (YT/IG/X/TikTok en vivo, solo cuentas @10ampro)
  shorts: {
    totalViews: "3.7M",
    clips: 414,
    avgPerClip: "8.8K",
    engagementRate: "4.0%",
    totalLikes: "120.8K",
    // orden = orden visual (descendente por views)
    platforms: [
      { platform: "Instagram", followers: 21382, views: "1.75M",  pct: 47.9, color: "#e1306c" },
      { platform: "TikTok",    followers: 50800, views: "866.7K", pct: 23.7, color: "#ff4466" },
      { platform: "X",         followers: 8107,  views: "651.3K", pct: 17.8, color: "#1da1f2" },
      { platform: "YouTube",   followers: 26900, views: "386.8K", pct: 10.6, color: "#ff0000" },
    ],
  },

};

// 26500 → "26,500+"
export const fmtFollowers = (n) => Number(n).toLocaleString("en-US") + "+";

// Suma de audiencia de podcast; permite sobreescribir YouTube con el valor en vivo.
export const totalAudience = (ytLive) => {
  const p = STATS.podcast;
  return (ytLive || p.youtube) + p.spotify + p.x + p.substack;
};

// "2026-10-19" → "19 oct 2026" / "Oct 19, 2026"
export const fmtUpdated = (lang) => {
  const [y, m, d] = STATS.updatedAt.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString(lang === "en" ? "en-US" : "es-CO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

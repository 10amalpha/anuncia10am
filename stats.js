// stats.js — ÚNICA fuente de números del media kit (media.10am.pro).
// Actualizado semanalmente por la tarea programada de Claude ("Media kit · update semanal").
// Fuente: https://growth.10am.pro/api/media-kit-stats (snapshot Supabase + YouTube/IG en vivo + conteo de episodios).
// Regla: solo editar valores, nunca la forma del objeto. El JSX importa STATS y formatea.

export const STATS = {
  updatedAt: "2026-12-14",          // YYYY-MM-DD — fecha del último refresh de datos
  episodes: 235,                    // episodios largos publicados (uploads ≥ 20 min, sin Shorts)
  avgWatchTime: "23:23",            // YouTube Studio · avg view duration episodios

  // Seguidores por plataforma de podcast (enteros). YouTube se sobreescribe en vivo en el cliente.
  podcast: {
    youtube: 26800,
    spotify: 38919,
    apple: 6000,
    x: 7812,
    substack: 6725,
  },

  // Entrega por episodio — YouTube Data API, episodios numerados/especiales (≥ 20 min, sin versiones 📱).
  // Mediana de los últimos 20 episodios con ≥ 30 días publicados. Recalcular mensualmente (ver README).
  episodeStats: {
    asOf: "2026-12-14",
    sampleWindow: "E214–E231 · jun–nov 2026",
    medianViews: 4635,            // views YouTube por episodio (mediana, 20 eps maduros)
    avgViews: 6459,
    medianLikes: 162,
    medianComments: 37,
    engagementRate: "3.7%",       // (likes + comentarios) / views · mediana por episodio
    attentionHours: 1800,         // medianViews × avg watch time 23:23 ≈ 1,804 h
    // Alcance por episodio en todas las plataformas donde sale el episodio completo. method "measured" = leído de la plataforma.
    // audio: Spotify for Creators export (plays + downloads = Spotify + Apple + otros), 22-oct→19-nov-2026: 19,519 en 29 días ≈ 20,200/mes,
    //        ÷ 8 episodios largos publicados en ese mes ≈ 2,400 por episodio (incluye escucha de catálogo). ~400 oyentes diarios.
    // x: X Analytics export 23-ago→19-nov-2026, 19 posts con el episodio completo, mediana 1,091 impresiones.
    perEpisode: {
      youtube: { views: 4635, method: "measured" },
      x:       { views: 1100, method: "measured" },
      audio:   { views: 2400, method: "measured" },
      total:   8100,
      rate:    "17%",
      audioMonthly: 20200, audioDailyListeners: 400, audioWindow: "22 oct – 19 nov 2026", xSample: 19,
    },
    last12m: { episodes: 55, views: 365440, hoursPublished: 76, attentionHours: 142418, engagementRate: "4.1%" },
    // últimos 24 episodios (orden cronológico): [fecha, etiqueta, views YouTube]
    recent: [
      ["2026-06-18", "E213", 3057], ["2026-06-25", "E214", 4525], ["2026-07-02", "E215", 4676], ["2026-07-09", "E216", 3730],
      ["2026-07-13", "ESP", 5150], ["2026-07-16", "E217", 4310], ["2026-07-23", "E218", 4594], ["2026-07-30", "E219", 3517],
      ["2026-08-13", "E220", 3930], ["2026-08-20", "E221", 3638], ["2026-08-27", "E222", 21581], ["2026-09-03", "E223", 2659],
      ["2026-09-10", "E224", 4990], ["2026-09-17", "E225", 8567], ["2026-09-24", "E226", 12159], ["2026-10-01", "E227", 7565],
      ["2026-10-08", "E228", 10781], ["2026-10-15", "E229", 7586], ["2026-11-05", "E230", 3097], ["2026-11-12", "E231", 3211],
      ["2026-11-14", "ESP", 8907], ["2026-11-19", "E232", 4861], ["2026-12-05", "E234", 4073], ["2026-12-11", "E235", 6168],
    ],
    // top episodios históricos por views YouTube
    topEpisodes: [
      { ep: "E64",   guest: "Santiago Botero",           views: 64317, id: "oYLcI_ZeFvQ" },
      { ep: "E177",  guest: "Abelardo De La Espriella",  views: 62951, id: "y7fzSK5M5g0" },
      { ep: "E126",  guest: "Santiago Botero",           views: 45998, id: "RjozFTf6Sqk" },
      { ep: "E99",   guest: "Andrés Felipe Arias",       views: 44460, id: "9Xy3xPoapyw" },
      { ep: "E59",   guest: "Wilder Zapata",             views: 31754, id: "YF8YzaYunGs" },
    ],
    // mejor corto por plataforma (views en esa plataforma)
    topClips: [
      { platform: "TikTok",    views: 106200, title: "El espejismo del salario mínimo",               url: "https://www.tiktok.com/@10ampro/video/7593741679954332939" },
      { platform: "Instagram", views: 146760, title: "El rol de los empresarios colombianos",         url: "https://www.instagram.com/reel/DTQebHRjUso/" },
      { platform: "X",         views: 18108,  title: "Repartir pobreza: el modelo económico de izquierda", url: "https://x.com/10ampro/status/2066677147335324110" },
      { platform: "YouTube",   views: 10423,  title: "El espejismo del salario mínimo",               url: "https://youtube.com/shorts/NrBQdZNldGE" },
    ],
  },

  // Cortos — totales calculados desde la hoja "Gordo clips 10ampro" (YT/IG/X/TikTok en vivo, solo cuentas @10ampro)
  shorts: {
    totalViews: "3.5M",
    clips: 376,
    avgPerClip: "9.3K",
    engagementRate: "4.0%",
    totalLikes: "116.9K",
    // orden = orden visual (descendente por views)
    platforms: [
      { platform: "Instagram", followers: 20943, views: "1.69M",   pct: 48.4, color: "#e1306c" },
      { platform: "TikTok",    followers: 50800, views: "839.3K",  pct: 24.0, color: "#ff4466" },
      { platform: "X",         followers: 7812,  views: "595.1K",  pct: 17.0, color: "#1da1f2" },
      { platform: "YouTube",   followers: 26800, views: "371.0K",  pct: 10.6, color: "#ff0000" },
    ],
  },

};

// 26500 → "26,500+"
export const fmtFollowers = (n) => Number(n).toLocaleString("en-US") + "+";

// Suma de audiencia de podcast; permite sobreescribir YouTube con el valor en vivo.
export const totalAudience = (ytLive) => {
  const p = STATS.podcast;
  return (ytLive || p.youtube) + p.spotify + p.apple + p.x + p.substack;
};

// "2026-10-19" → "19 oct 2026" / "Oct 19, 2026"
export const fmtUpdated = (lang) => {
  const [y, m, d] = STATS.updatedAt.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString(lang === "en" ? "en-US" : "es-CO", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};

// Utregninger for Tempokalk. Ingen avhengigheter til siden, så de kan testes alene.
(function (root) {
  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 ? n : 0;
  }

  // Timer, minutter og sekunder til totalt antall sekunder.
  function toSeconds(h, m, s) {
    return num(h) * 3600 + num(m) * 60 + num(s);
  }

  const pad = (n) => String(n).padStart(2, '0');

  // Sekunder til "t:mm:ss", eller "m:ss" under én time.
  function formatTime(sec) {
    const t = Math.round(sec);
    const h = Math.floor(t / 3600);
    const m = Math.floor((t % 3600) / 60);
    const s = t % 60;
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
  }

  // Sekunder per km til "m:ss".
  function formatPace(secPerKm) {
    const t = Math.round(secPerKm);
    return `${Math.floor(t / 60)}:${pad(t % 60)}`;
  }

  function formatSpeed(km, totalSec) {
    return (km / (totalSec / 3600)).toFixed(1).replace('.', ',');
  }

  function formatKm(km) {
    return String(Math.round(km * 1000) / 1000).replace('.', ',');
  }

  // Passeringstid for hver hele km, pluss målgang.
  function splits(km, secPerKm) {
    if (!(km > 0) || !(secPerKm > 0)) return [];
    const rows = [];
    for (let k = 1; k < km - 1e-9; k++) rows.push({ km: k, sec: k * secPerKm });
    rows.push({ km, sec: km * secPerKm });
    return rows;
  }

  const api = { num, toSeconds, formatTime, formatPace, formatSpeed, formatKm, splits };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Tempo = api;
})(this);

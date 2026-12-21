// Brukes ikke lenger: utregningene ligger nå i index.html. Filen beholdes en stund
// så eldre lagrede kopier av siden på telefoner fortsatt virker. Kan slettes senere.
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

  // Navn på kjente distanser, ellers "x km".
  function distanceName(km) {
    if (Math.abs(km - 21.0975) < 1e-6) return 'Halvmaraton';
    if (Math.abs(km - 42.195) < 1e-6) return 'Maraton';
    return formatKm(km) + ' km';
  }

  // Passeringstider: hver km, eller hver 5. km på distanser over 15 km. Pluss målgang.
  function splits(km, secPerKm) {
    if (!(km > 0) || !(secPerKm > 0)) return [];
    const step = km > 15 ? 5 : 1;
    const rows = [];
    for (let k = step; k < km - 1e-9; k += step) rows.push({ km: k, sec: k * secPerKm });
    rows.push({ km, sec: km * secPerKm });
    return rows;
  }

  // Tredemølle: hastigheter rundt tempoet, i steg på 0,5 km/t.
  function treadmill(secPerKm) {
    if (!(secPerKm > 0)) return [];
    const mid = Math.round((3600 / secPerKm) * 2) / 2;
    const rows = [];
    for (let d = -1; d <= 1.001; d += 0.5) {
      const speed = Math.round((mid + d) * 10) / 10;
      if (speed > 0) rows.push({ speed, pace: 3600 / speed });
    }
    return rows;
  }

  // Løpsprognose med Riegels formel: T2 = T1 * (D2 / D1)^1.06
  function predict(sec, fromKm, toKm) {
    if (!(sec > 0) || !(fromKm > 0) || !(toKm > 0)) return 0;
    return sec * Math.pow(toKm / fromKm, 1.06);
  }

  const api = { num, toSeconds, formatTime, formatPace, formatSpeed, formatKm, distanceName, splits, treadmill, predict };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Tempo = api;
})(this);

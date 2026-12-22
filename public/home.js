import { esc } from "/shared/rankings.js";
try {
  const { entries } = await (await fetch("/api/takeaway/entries")).json();
  if (entries.length) {
    const top = [...entries].sort((a, b) => b.overall - a.overall)[0];
    const score = top.overall >= 10 ? "10" : (Math.round(top.overall * 10) / 10).toFixed(1);
    document.getElementById("takeaway-facts").innerHTML =
      `${entries.length} spot${entries.length === 1 ? "" : "s"} ranked, number one is<strong>${esc(top.brand)} ${esc(top.location)}, ${score}</strong>`;
  }
} catch {}

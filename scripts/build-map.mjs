// Builds data/map.json: real county outlines (US Census via us-atlas) projected to SVG paths.
import { readFileSync, writeFileSync } from "node:fs";
import { feature } from "topojson-client";
import { geoMercator, geoPath } from "d3-geo";

const topo = JSON.parse(readFileSync("node_modules/us-atlas/counties-10m.json", "utf8"));
const all = feature(topo, topo.objects.counties).features;
const served = { "12031": "Duval County", "12089": "Nassau County", "12003": "Baker County", "12019": "Clay County" };
const near = ["12109", "12007", "12023", "12107", "12125", "12001", "13039", "13049", "13065", "13025", "13127", "13101", "12035"];
const W = 1000, H = 860;
const pick = (ids) => all.filter((f) => ids.includes(f.id));
const main = { type: "FeatureCollection", features: pick(Object.keys(served)) };
const proj = geoMercator().fitExtent([[40, 40], [W - 90, H - 40]], main).clipExtent([[0, 0], [W, H]]);
const path = geoPath(proj).digits(1);
const towns = [
  ["jacksonville", "Jacksonville", -81.6557, 30.3322],
  ["bryceville-fl", "Bryceville", -81.9387, 30.385],
  ["callahan-fl", "Callahan", -81.8306, 30.5622],
  ["hilliard-fl", "Hilliard", -81.9173, 30.6911],
  ["yulee-fl", "Yulee", -81.6065, 30.6319],
  ["fernandina-beach-fl", "Fernandina Beach", -81.4626, 30.6697],
  ["baldwin-fl", "Baldwin", -81.9754, 30.3027],
  ["macclenny-fl", "Macclenny", -82.122, 30.2819],
  ["orange-park-fl", "Orange Park", -81.7065, 30.1661],
  ["middleburg-fl", "Middleburg", -81.8604, 30.0688],
];
const r1 = (n) => Math.round(n * 10) / 10;
const mile = proj([-81.6, 30.2])[0] - proj([-81.6 - 1 / 59.8, 30.2])[0];
writeFileSync("data/map.json", JSON.stringify({
  width: W, height: H, tenMiles: r1(mile * 10),
  counties: main.features.map((f) => ({ name: served[f.id], d: path(f), at: path.centroid(f).map(r1) })),
  neighbors: pick(near).map((f) => path(f)).filter(Boolean),
  towns: towns.map(([slug, name, lng, lat]) => { const [x, y] = proj([lng, lat]); return { slug, name, x: r1(x), y: r1(y) }; }),
}));

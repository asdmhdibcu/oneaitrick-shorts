// Build SVG paths for the video's maps from Natural Earth (world-atlas, public domain) -> ../assets/maps.js
import fs from "fs";
import * as d3 from "d3-geo";
import * as topo from "topojson-client";
const load = (f) => JSON.parse(fs.readFileSync(`node_modules/world-atlas/${f}`));
const W110 = load("countries-110m.json"), W50 = load("countries-50m.json");
const feats = (t) => topo.feature(t, t.objects.countries).features;
const PINS = { lisbon:[-9.14,38.72], accra:[-0.19,5.6], joburg:[28.05,-26.2], culiacan:[-107.39,24.8], mumbai:[72.88,19.07],
  myawaddy:[98.5,16.7], sihanoukville:[103.5,10.6], bangkok:[100.5,13.75], florida:[-81.5,27.9], guangzhou:[113.3,23.1],
  phoenix:[-112.07,33.45], vallarta:[-105.23,20.65], philly:[-75.16,39.95], tijuana:[-117.0,32.5], syria:[38.3,35.0],
  mexicocity:[-99.13,19.43], la:[-118.24,34.05], sacramento:[-121.49,38.58], newyork:[-74.0,40.7], delhi:[77.2,28.6] };
function make(name, src, box, size, keep, projName) {
  const fc = feats(src);
  const P = (projName === "merc" ? d3.geoMercator() : d3.geoNaturalEarth1());
  const bboxFeat = !box ? null : { type: "Feature", geometry: { type: "MultiPoint", coordinates: [[box[0],box[1]],[box[2],box[3]],[box[0],box[3]],[box[2],box[1]]] } };
  P.fitExtent([[0,0],[size[0],size[1]]], name === "world" ? { type: "Sphere" } : bboxFeat);
  const path = d3.geoPath(P);
  const out = [];
  for (const f of fc) {
    const b = d3.geoBounds(f);
    const wrap = b[0][0] > b[1][0];
    const hit = !box || (!(b[1][1] < box[1]-3 || b[0][1] > box[3]+3) && (wrap || !(b[1][0] < box[0]-3 || b[0][0] > box[2]+3)));
    if (!hit) continue;
    const d = path(f); if (!d) continue;
    out.push({ n: f.properties.name, d: d.replace(/(\.\d)\d+/g, "$1") , c: path.centroid(f).map(Math.round) });
  }
  const pins = {}; for (const [k, ll] of Object.entries(PINS)) { const p = P(ll); if (p) pins[k] = p.map(Math.round); }
  return { w: size[0], h: size[1], countries: out, pins };
}
const MAPS = {
  world: make("world", W110, null, [1700, 860], null, "ne"),
  sea: make("sea", W50, [88, 4, 112, 29], [1500, 900], null, "merc"),
  na: make("na", W50, [-126, 13, -72, 50], [1600, 900], null, "merc"),
  iberia: make("iberia", W50, [-12, 35, 6, 44.5], [1200, 760], null, "merc"),
  wafrica: make("wafrica", W50, [-12, 2, 8, 15], [1300, 800], null, "merc"),
};
const js = "window.MAPS=" + JSON.stringify(MAPS) + ";";
fs.writeFileSync("../assets/maps.js", js);
for (const [k, m] of Object.entries(MAPS)) console.log(k, m.countries.length, "countries", Object.keys(m.pins).length, "pins", (JSON.stringify(m).length/1024).toFixed(0)+"KB");

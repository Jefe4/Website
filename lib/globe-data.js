/*
 * globe-data.js — data layer for the portfolio globe (browser + Node, no dependencies).
 *
 * Perspective lens : headlines -> places (gazetteer match) -> pins + "causal thread" arcs
 * Watchtower lens  : Watchtower's open JSON feeds -> KEV list, service status, ransomware-claim countries
 *
 * Everything returns plain objects so the renderer never cares whether the data is live or a snapshot.
 */
(function (root) {
  "use strict";

  /* ---- country centroids (ISO-3166 alpha-2 -> [lat, lon]) ---- */
  var CC = {US:[39.8,-98.6],BR:[-10,-52],IT:[42.8,12.5],AE:[24.3,54.3],JP:[36.2,138.3],IL:[31.4,35.0],AU:[-25.7,134.5],DE:[51.1,10.4],CH:[46.8,8.2],CU:[21.6,-79.0],RU:[60,90],GB:[54,-2.5],FR:[46.6,2.4],CA:[56,-96],IN:[22.9,79.0],CN:[35.0,103.8],KR:[36.5,127.8],ES:[40.2,-3.6],NL:[52.2,5.5],MX:[23.6,-102.5],AR:[-34,-64],ZA:[-29,24.7],NG:[9.1,8.7],EG:[26.8,30.8],TR:[39,35.2],SA:[24,45],ID:[-2.5,118],SG:[1.35,103.8],PL:[52,19.4],UA:[48.4,31.2],TW:[23.7,121],TH:[15.9,101],VN:[14.1,108.3],PH:[12.9,121.8],CO:[4.6,-74.1],CL:[-35.7,-71.5],PK:[30.4,69.3],BD:[23.7,90.3],IE:[53.4,-8],SE:[62,15],NO:[61,8.5],BE:[50.6,4.6],AT:[47.6,14.1],PT:[39.5,-8],GR:[39,22],IR:[32.4,53.7],KE:[0,37.9],MY:[4.2,102],NZ:[-41,174],HK:[22.3,114.2],DK:[56,9.5],FI:[64,26],CZ:[49.8,15.5],RO:[45.9,25],HU:[47.2,19.5],IL2:[31.4,35.0],PE:[-9.2,-75],VE:[7,-66],MA:[31.8,-7.1],GH:[7.9,-1.0]};

  /* ---- headline gazetteer: [keyword, [lat, lon], isUS] ---- */
  var GAZ = [
    ["Ukraine",[48.4,31.2]],["Kyiv",[50.45,30.5]],["Russia",[55.7,37.6]],["Russian",[55.7,37.6]],["Putin",[55.7,37.6]],["Moscow",[55.7,37.6]],
    ["Gaza",[31.4,34.4]],["Israel",[31.5,35.0]],["Israeli",[31.5,35.0]],["Iran",[32.4,53.7]],["Syria",[34.8,38.9]],["Lebanon",[33.9,35.9]],["Yemen",[15.6,48.5]],["Sudan",[15.5,30.2]],
    ["China",[35,103.8]],["Chinese",[35,103.8]],["Xi",[39.9,116.4]],["Beijing",[39.9,116.4]],["Taiwan",[23.7,121]],["Hong Kong",[22.3,114.2]],["Japan",[36.2,138.3]],["Tokyo",[35.7,139.7]],["Korea",[36.5,127.8]],["Seoul",[37.6,127.0]],
    ["India",[22.9,79.0]],["Indian",[22.9,79.0]],["Pakistan",[30.4,69.3]],["Vietnam",[14.1,108.3]],["Thailand",[15.9,101]],["Philippines",[12.9,121.8]],["Indonesia",[-2.5,118]],["Australia",[-25.7,134.5]],["Singapore",[1.35,103.8]],
    ["South Africa",[-29,24.7]],["Ghana",[7.9,-1.0]],["Nigeria",[9.1,8.7]],["Kenya",[0,37.9]],["Egypt",[26.8,30.8]],["Ethiopia",[9.1,40.5]],
    ["Venezuela",[7,-66]],["Brazil",[-10,-52]],["Mexico",[23.6,-102.5]],["Argentina",[-34,-64]],["Colombia",[4.6,-74.1]],["Canada",[56,-96]],["Cuba",[21.6,-79.0]],
    ["UK",[54,-2.5]],["Britain",[54,-2.5]],["British",[54,-2.5]],["London",[51.5,-0.1]],["France",[46.6,2.4]],["Paris",[48.85,2.35]],["Germany",[51.1,10.4]],["Berlin",[52.5,13.4]],["Italy",[42.8,12.5]],["Spain",[40.2,-3.6]],["Poland",[52,19.4]],["Turkey",[39,35.2]],
    ["EU",[50.85,4.35]],["European Union",[50.85,4.35]],["Brussels",[50.85,4.35]],["United Nations",[40.75,-73.97]],["NATO",[50.88,4.42]],
    ["US",[38.9,-77.0],1],["U.S.",[38.9,-77.0],1],["United States",[38.9,-77.0],1],["Trump",[38.9,-77.0],1],["America",[38.9,-77.0],1],["American",[38.9,-77.0],1],["Washington",[38.9,-77.0],1],["White House",[38.9,-77.0],1],["Pentagon",[38.87,-77.06],1],["FBI",[38.9,-77.0],1],["Congress",[38.9,-77.0],1],["Comey",[38.9,-77.0],1],
    ["Oklahoma",[35.5,-97.5],1],["Texas",[31,-99],1],["California",[37,-120],1],["New York",[40.7,-74.0],1]
  ].map(function (g) {
    var esc = g[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return { k: g[0], ll: g[1], us: !!g[2], re: new RegExp("(?<![A-Za-z])" + esc + "(?![A-Za-z])") };
  });

  function placesIn(title) {
    var hits = [];
    GAZ.forEach(function (g) { var m = g.re.exec(title); if (m) hits.push({ i: m.index, ll: g.ll, us: g.us, k: g.k }); });
    hits.sort(function (a, b) { return a.i - b.i; });
    return hits;
  }

  function sameLL(a, b) { return Math.abs(a[0] - b[0]) < 0.5 && Math.abs(a[1] - b[1]) < 0.5; }

  /* items: [{title, source, url, publishedAt}] -> {pins:[{ll,label,source,url}], arcs:[[ll,ll]]}
     Rule: the pin goes where the story *happens* (first non-US place, else the US).
     A "causal thread" joins a US actor to the foreign place, or two foreign places named together. */
  function newsToPoints(items, max) {
    max = max || 18;
    var pins = [], arcs = [], seen = [];
    function addPin(ll, extra) {
      for (var i = 0; i < pins.length; i++) if (sameLL(pins[i].ll, ll)) { if (extra && !pins[i].label) { pins[i].label = extra.label; pins[i].source = extra.source; pins[i].url = extra.url; } return; }
      var p = { ll: ll }; if (extra) { p.label = extra.label; p.source = extra.source; p.url = extra.url; } pins.push(p);
    }
    for (var n = 0; n < items.length && pins.length < max; n++) {
      var it = items[n], h = placesIn(it.title || "");
      if (!h.length) continue;
      var foreign = h.filter(function (x) { return !x.us; }), us = h.filter(function (x) { return x.us; });
      var main = foreign[0] || us[0];
      addPin(main.ll, { label: it.title, source: it.source || "", url: it.url || "" });
      if (foreign.length && us.length) { addPin(us[0].ll); arcs.push([us[0].ll, foreign[0].ll]); }
      for (var k = 1; k < foreign.length && k < 3; k++) { if (!sameLL(foreign[0].ll, foreign[k].ll)) { addPin(foreign[k].ll); arcs.push([foreign[0].ll, foreign[k].ll]); } }
    }
    return { pins: pins, arcs: arcs.slice(0, 16) };
  }

  /* Watchtower public JSON (CORS is open on /api/*.json) -> render model */
  function fromWatchtower(feed, status, breaches) {
    feed = feed || {}; status = status || {}; breaches = breaches || {};
    var kev = (feed.items || []).filter(function (i) { return i.category === "exploited"; }).slice(0, 3).map(function (i) {
      return { cve: (i.id.split(":")[1] || ""), title: i.title, date: i.publishedAt, url: i.url };
    });
    var c = status.counts || {};
    var cut = Date.now() - 48 * 3600e3, claims = {}, total = 0;
    (breaches.items || []).forEach(function (i) {
      if (i.sourceId !== "ransomware-claims") return;
      if (Date.parse(i.publishedAt) < cut) return;
      total++;
      var m = /\(([A-Z]{2})\)\s*$/.exec(i.title);
      if (m) claims[m[1]] = (claims[m[1]] || 0) + 1;
    });
    return {
      generatedAt: feed.generatedAt || status.generatedAt || null,
      kev: kev,
      status: { degraded: c.degraded || 0, maintenance: c.maintenance || 0, outage: c.outage || 0, total: c.total || 0 },
      claims: claims, claimTotal: total
    };
  }

  function claimPoints(claims, max) {
    return Object.keys(claims || {}).filter(function (k) { return CC[k]; })
      .map(function (k) { return { code: k, n: claims[k], ll: CC[k] }; })
      .sort(function (a, b) { return b.n - a.n; }).slice(0, max || 12);
  }

  /* Real data captured 15 Dec 2026 12:13 UTC — used when live fetch is unavailable */
  var SNAPSHOT = {
    at: "2026-12-15T12:13:00Z",
    headlines: [
      { title: "Trump says 'it takes two to tango' to end war in Ukraine after Putin addresses G20", source: "BBC News" },
      { title: "US signs trade deals with Vietnam and India at G20", source: "BBC News" },
      { title: "What's at stake as Trump and Xi meet for the fourth time this year?", source: "BBC News" },
      { title: "Hope and anguish as Indian miners remain trapped since Sunday", source: "BBC News" },
      { title: "Venezuela pardons more than 1,000 people detained over political protests", source: "BBC News" },
      { title: "South Africa's top court strikes down rape law in landmark ruling on consent", source: "BBC News" },
      { title: "Oklahoma town reels after police force quits following violent traffic stop", source: "BBC News" },
      { title: "UK stance on Ukraine unchanged, Burnham says after Johnson criticism", source: "BBC News" },
      { title: "Ghana's controversial anti-LGBT bill heads to president for approval", source: "BBC News" },
      { title: "Guterres laments deepening conflict and division in farewell to United Nations", source: "BBC News" },
      { title: "Judge throws out classified leak case against former FBI boss James Comey", source: "BBC News" }
    ],
    ai: [{ title: "Oracle says it is fully funded through 2030 for its AI build-out", source: "TechCrunch" }],
    wt: {
      generatedAt: "2026-12-15T12:13:48Z",
      kev: [
        { cve: "CVE-2026-140097", title: "Vite improper encoding or escaping of output", date: "2026-12-11T00:00:00Z" },
        { cve: "CVE-2026-136858", title: "JetBrains TeamCity authorization bypass", date: "2026-12-10T00:00:00Z" },
        { cve: "CVE-2026-147577", title: "Fortinet FortiAnalyzer/FortiManager improper authentication", date: "2026-12-10T00:00:00Z" }
      ],
      status: { degraded: 4, maintenance: 2, outage: 0, total: 37 },
      claims: { BR: 1, US: 10, IT: 4, AE: 1, JP: 1, IL: 1, AU: 1, DE: 2, CH: 5, CU: 1, RU: 1 },
      claimTotal: 40
    }
  };

  var api = { CC: CC, placesIn: placesIn, newsToPoints: newsToPoints, fromWatchtower: fromWatchtower, claimPoints: claimPoints, SNAPSHOT: SNAPSHOT };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.GlobeData = api;
})(typeof window !== "undefined" ? window : globalThis);

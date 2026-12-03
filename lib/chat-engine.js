// Ask Jeffrey: a fact-sheet matcher. No AI model, no network, no storage.
// Works in a browser (window.ChatEngine) and in Node (module.exports).
(function (root) {
  "use strict";
  var STOP = "a an the is are was were be been do does did he his him jeffrey jeff gomez you your i me my we to of in on for with and or at by it its this that what which who how where when why can could would should has have had any some about tell show give please there their them as from".split(" ");
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/c\+\+/g, "cpp").replace(/[^a-z0-9#+ ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function words(s) { return norm(s).split(" ").filter(function (w) { return w && STOP.indexOf(w) < 0; }); }
  function has(hay, needle) { return (" " + hay + " ").indexOf(" " + needle + " ") > -1; }
  function stem(w) { return w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w; }
  function list(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }

  function findProjects(data, q) {
    var hits = [];
    data.projects.forEach(function (p) {
      var names = [p.name].concat(p.aliases || []), best = 0;
      names.forEach(function (n) { var k = norm(n); if (k.length > 2 && has(q, k)) best = Math.max(best, k.length + (n === p.name ? 5 : 0)); });
      if (best) hits.push({ p: p, s: best });
    });
    hits.sort(function (a, b) { return b.s - a.s; });
    return hits.map(function (h) { return h.p; });
  }
  function links(p) {
    var l = [];
    if (p.page) l.push({ label: p.name + " page", href: p.page });
    if (p.live) l.push({ label: "Open it", href: p.live });
    if (!l.length) l.push({ label: "All projects", href: "/projects" });
    return l;
  }
  function projectAnswer(p, q) {
    var done = p.features.filter(function (f) { return f.state === "done"; }).map(function (f) { return f.text; });
    var prog = p.features.filter(function (f) { return f.state === "progress"; }).map(function (f) { return f.text; });
    var plan = p.features.filter(function (f) { return f.state === "planned"; }).map(function (f) { return f.text; });
    var t;
    if (/\b(status|finished|done|complete|ready|working|progress|state|left|missing|not done|next|roadmap|planned)\b/.test(q)) {
      t = p.name + " is marked " + p.status + ". ";
      if (done.length) t += "Done: " + done.join("; ") + ". ";
      if (prog.length) t += "In progress: " + prog.join("; ") + ". ";
      if (plan.length) t += "Not started: " + plan.join("; ") + ".";
      if (p.stage) t += " By layer: " + Object.keys(p.stage).map(function (k) { return k.toLowerCase() + " " + p.stage[k]; }).join("; ") + ".";
    } else if (/\b(tech|technical|stack|built with|language|languages|how does it work|how it works|architecture|under the hood|made with|written in|framework|tools)\b/.test(q)) {
      t = p.name + ", under the hood: " + p.tech + " Skills it shows: " + list(p.skills) + ".";
    } else {
      t = p.name + " (" + p.status + ", " + p.field + "). " + p.plain + " Under the hood: " + p.tech;
    }
    return { kind: "project", text: t.trim(), links: links(p), follow: ["What is the status of " + p.name + "?", "How is " + p.name + " built?"] };
  }
  function skillIndex(data) {
    var m = {};
    data.projects.forEach(function (p) { p.skills.forEach(function (s) { (m[s] = m[s] || []).push(p.name); }); });
    return m;
  }
  function facts(data, q, ws) {
    var best = null, bs = 0;
    data.facts.forEach(function (f) {
      var s = 0;
      f.keys.forEach(function (k) {
        var nk = norm(k);
        if (nk.indexOf(" ") > -1) { if (q.indexOf(nk) > -1) s += 3 + nk.split(" ").length; }
        else if (has(q, nk)) s += 3;
        else if (ws.some(function (w) { return stem(w) === stem(nk) && w.length > 3; })) s += 2;
      });
      if (s > bs) { bs = s; best = f; }
    });
    return bs >= 2 ? { f: best, s: bs } : null;
  }

  function ask(data, input) {
    var q = norm(input), ws = words(input);
    if (!q) return { kind: "empty", text: "Type a question, or pick one of the suggestions.", links: [], follow: data.starters };
    var projs = findProjects(data, q), fact = facts(data, q, ws), sk = skillIndex(data);

    // status lists
    var statuses = { live: "Live", "working build": "Working build", "in progress": "In progress", prototype: "Prototype", paused: "Paused", "early stage": "Early stage" };
    for (var key in statuses) {
      if (has(q, key) && /\b(which|what|list|projects|show|all|anything|any)\b/.test(q) && !projs.length) {
        var names = data.projects.filter(function (p) { return p.status === statuses[key]; }).map(function (p) { return p.name; });
        return { kind: "list", text: names.length + " project" + (names.length === 1 ? " is" : "s are") + " marked " + statuses[key] + ": " + list(names) + ".", links: [{ label: "All projects", href: "/projects" }], follow: names.slice(0, 2).map(function (n) { return "Tell me about " + n; }) };
      }
    }
    if (/\bhow many\b/.test(q) && /\bprojects?\b/.test(q)) {
      var by = {}; data.projects.forEach(function (p) { by[p.field] = (by[p.field] || 0) + 1; });
      return { kind: "list", text: "There are " + data.projects.length + " projects on this site: " + Object.keys(by).map(function (k) { return by[k] + " in " + k; }).join(", ") + ".", links: [{ label: "All projects", href: "/projects" }], follow: ["Which projects are live?"] };
    }
    // one or two named projects
    if (projs.length >= 2 && /\b(compare|versus|vs|difference|between)\b/.test(q)) {
      var a = projs[0], b = projs[1];
      return { kind: "compare", text: a.name + " (" + a.status + "): " + a.plain + " " + b.name + " (" + b.status + "): " + b.plain, links: links(a).concat(links(b)), follow: ["How is " + a.name + " built?", "How is " + b.name + " built?"] };
    }
    if (projs.length) return projectAnswer(projs[0], q);
    // skill: "where has he used X"
    var skillHit = null;
    Object.keys(sk).forEach(function (s) { var ns = norm(s); if (has(q, ns) && (!skillHit || ns.length > norm(skillHit).length)) skillHit = s; });
    if (skillHit && (!fact || /\b(used|use|uses|using|projects?|where|experience|example|examples|shown|know)\b/.test(q))) {
      var ps = sk[skillHit];
      return { kind: "skill", text: skillHit + " is used in " + ps.length + " project" + (ps.length === 1 ? "" : "s") + " here: " + list(ps) + ".", links: [{ label: "Projects using " + skillHit, href: "/projects?skill=" + encodeURIComponent(skillHit) }], follow: ps.slice(0, 2).map(function (n) { return "Tell me about " + n; }) };
    }
    // field: "embedded projects", "security projects"
    var fieldHit = null;
    data.projects.forEach(function (p) { var first = norm(p.field).split(" ")[0]; if (has(q, first) && /\bprojects?\b/.test(q)) fieldHit = p.field; });
    if (fieldHit) {
      var fp = data.projects.filter(function (p) { return p.field === fieldHit; });
      return { kind: "list", text: fieldHit + " has " + fp.length + " projects: " + fp.map(function (p) { return p.name + " (" + p.status + ")"; }).join(", ") + ".", links: [{ label: "All projects", href: "/projects" }], follow: fp.slice(0, 2).map(function (p) { return "Tell me about " + p.name; }) };
    }
    if (fact) return { kind: "fact", id: fact.f.id, text: fact.f.answer, links: fact.f.links, follow: fact.f.follow && fact.f.follow.length ? fact.f.follow : [] };
    return { kind: "none", text: data.fallback, links: [{ label: "Email Jeffrey", href: "mailto:" + data.email }], follow: data.starters.slice(0, 3) };
  }
  var api = { ask: ask, norm: norm };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ChatEngine = api;
})(typeof window !== "undefined" ? window : this);

// Ask Jeffrey: a fact-sheet matcher. No AI model, no network, no storage.
// Works in a browser (window.ChatEngine) and in Node (module.exports).
// ask(data, input, ctx) -> { kind, text, links, follow, ctx }. Pass the returned ctx back in on the next call
// so follow-ups like "tell me more" or "what is its status?" know what "it" is.
(function (root) {
  "use strict";
  var STOP = "a an the is are was were be been do does did he his him jeffrey jeff gomez you your i me my we to of in on for with and or at by it its this that what which who how where when why can could would should has have had any some about tell show give please there their them as from so just also really very much many".split(" ");
  var SYN = { resume: "resume", cv: "resume", jobs: "job", roles: "role", hire: "hire", hiring: "hire", salary: "salary", wage: "salary", located: "based", lives: "live", remote: "remote", wfh: "remote", code: "code", coding: "code", programming: "programming", languages: "languages", lang: "languages", tests: "test", tested: "test", qa: "test", flaws: "weaknesses", cons: "weaknesses", pros: "strengths", contact: "contact", email: "email", mail: "email", reach: "reach", schooling: "education", college: "education", uni: "education", llm: "llms", genai: "ai", robots: "robotics", robot: "robotics", hardware: "hardware", secure: "security", infosec: "security", cyber: "security", cybersecurity: "security" };
  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/c\+\+/g, "cpp").replace(/[^a-z0-9#+ ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function expand(q) { return q.split(" ").map(function (w) { return SYN[w] || w; }).join(" "); }
  function words(q) { return q.split(" ").filter(function (w) { return w && STOP.indexOf(w) < 0; }); }
  function has(hay, needle) { return (" " + hay + " ").indexOf(" " + needle + " ") > -1; }
  function stem(w) { return w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w; }
  function list(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }
  // edit distance, capped: enough to forgive one typo in a longer word
  function near(a, b) {
    if (a === b) return true;
    if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    var i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; }
    }
    return edits + (a.length - i) + (b.length - j) <= 1;
  }

  function findProjects(data, q, ws) {
    var hits = [];
    data.projects.forEach(function (p) {
      var names = [p.name].concat(p.aliases || []), best = 0;
      names.forEach(function (n) {
        var k = norm(n);
        if (k.length > 2 && has(q, k)) best = Math.max(best, k.length + (n === p.name ? 5 : 0));
        else if (k.indexOf(" ") < 0 && k.length >= 6 && ws.some(function (w) { return near(w, k); })) best = Math.max(best, k.length - 1);
      });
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
  var RE_STATUS = /\b(status|finished|done|complete|completed|ready|working|progress|state|left|missing|not done|next|roadmap|planned|plan|todo|far along|how far)\b/;
  var RE_TECH = /\b(tech|technical|stack|built with|built|build|language|languages|how does it work|how it works|architecture|under the hood|made with|written in|framework|tools|code|design|details|detail)\b/;
  function projectAnswer(p, q, mode) {
    var by = function (st) { return p.features.filter(function (f) { return f.state === st; }).map(function (f) { return f.text; }); };
    var done = by("done"), prog = by("progress"), plan = by("planned"), t;
    if (!mode) mode = RE_STATUS.test(q) ? "status" : RE_TECH.test(q) ? "tech" : "about";
    if (mode === "status") {
      t = p.name + " is marked " + p.status + ". ";
      if (done.length) t += "Done: " + done.join("; ") + ". ";
      if (prog.length) t += "In progress: " + prog.join("; ") + ". ";
      if (plan.length) t += "Not started: " + plan.join("; ") + ".";
      if (p.stage) t += " By layer: " + Object.keys(p.stage).map(function (k) { return k.toLowerCase() + " " + p.stage[k]; }).join("; ") + ".";
    } else if (mode === "tech") {
      t = p.name + ", under the hood: " + p.tech + " Skills it shows: " + list(p.skills) + ".";
    } else {
      t = p.name + " (" + p.status + ", " + p.field + "). " + p.plain;
    }
    var follow = mode === "about" ? ["How is " + p.name + " built?", "What is the status of " + p.name + "?"] : mode === "tech" ? ["What is the status of " + p.name + "?", "What has he built?"] : ["How is " + p.name + " built?", "What has he built?"];
    return { kind: "project", text: t.trim(), links: links(p), follow: follow, ctx: { project: p.name, mode: mode } };
  }
  function skillIndex(data) {
    var m = {};
    data.projects.forEach(function (p) { p.skills.forEach(function (s) { (m[s] = m[s] || []).push(p.name); }); });
    return m;
  }
  function scoreFacts(data, q, ws) {
    var out = [];
    data.facts.forEach(function (f) {
      var s = 0;
      f.keys.forEach(function (k) {
        if (k.charAt(0) === "=") { if (q === norm(k.slice(1))) s += 6; return; } // whole-question match only
        var nk = norm(k);
        if (nk.indexOf(" ") > -1) { if (q.indexOf(nk) > -1) s += 3 + nk.split(" ").length; }
        else if (has(q, nk)) s += 3;
        else if (ws.some(function (w) { return w.length > 3 && (stem(w) === stem(nk) || near(w, nk)); })) s += 2;
      });
      if (s) out.push({ f: f, s: s });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    return out;
  }
  function overview(data) {
    var by = {}; data.projects.forEach(function (p) { by[p.field] = (by[p.field] || 0) + 1; });
    var live = data.projects.filter(function (p) { return p.status === "Live"; }).map(function (p) { return p.name; });
    return "There are " + data.projects.length + " projects on this site: " + Object.keys(by).map(function (k) { return by[k] + " in " + k; }).join(", ") + ". " + live.length + " are live for anyone to open: " + list(live) + ". Ask about any project by name, or ask for a field such as embedded or security.";
  }
  function helpText(data) {
    return "You can ask about: " + data.menu.map(function (m) { return m.group.toLowerCase(); }).join(", ") + ". Short questions work, for example \"projects\", \"skills\", \"embedded\", \"contact\" or a project name. Pick a topic below to see questions that work.";
  }
  function factAnswer(data, f) {
    var text = f.answer === "__PROJECTS__" ? overview(data) : f.answer === "__HELP__" ? helpText(data) : f.answer;
    return { kind: f.id === "help" ? "help" : "fact", id: f.id, text: text, links: f.links, follow: f.follow && f.follow.length ? f.follow : data.starters.slice(0, 3), ctx: { fact: f.id } };
  }

  function ask(data, input, ctx) {
    ctx = ctx || {};
    var q = expand(norm(input)), ws = words(q);
    if (/^\s*\?+\s*$/.test(String(input || ""))) q = "help";
    if (!q) return { kind: "empty", text: "Type a question, or pick one below.", links: [], follow: data.starters, ctx: ctx };
    if (q === "?" || !ws.length && /^(what|who|how|why|huh)$/.test(q)) return factAnswer(data, data.facts.filter(function (f) { return f.id === "help"; })[0]);
    var projs = findProjects(data, q, ws), facts = scoreFacts(data, q, ws), fact = facts[0] && facts[0].s >= 2 ? facts[0] : null, sk = skillIndex(data);
    var byName = function (n) { return data.projects.filter(function (p) { return p.name === n; })[0]; };

    // follow-ups: "tell me more", "more", "and its status?", "how is it built?"
    var moreOnly = /^(tell me more|more|more please|go on|continue|what else|anything else|and|details|more details|more info|explain|elaborate|ok|okay|yes|sure)$/.test(norm(input));
    var pronoun = /\b(it|its|that|this one|that one|that project|this project)\b/.test(norm(input));
    if (!projs.length && ctx.project && (moreOnly || (pronoun && (RE_STATUS.test(q) || RE_TECH.test(q))))) {
      var p0 = byName(ctx.project);
      if (p0) return projectAnswer(p0, q, moreOnly ? (ctx.mode === "about" ? "tech" : ctx.mode === "tech" ? "status" : "about") : null);
    }
    if (moreOnly && ctx.fact) {
      var prev = data.facts.filter(function (f) { return f.id === ctx.fact; })[0];
      if (prev && prev.follow && prev.follow.length) return ask(data, prev.follow[0], {});
    }

    // status lists
    var statuses = { live: "Live", "working build": "Working build", "in progress": "In progress", prototype: "Prototype", paused: "Paused", "early stage": "Early stage" };
    for (var key in statuses) {
      if (has(q, key) && /\b(which|what|list|projects|project|show|all|anything|any|ones)\b/.test(q) && !projs.length) {
        var names = data.projects.filter(function (p) { return p.status === statuses[key]; }).map(function (p) { return p.name; });
        return { kind: "list", text: names.length + " project" + (names.length === 1 ? " is" : "s are") + " marked " + statuses[key] + ": " + list(names) + ".", links: [{ label: "All projects", href: "/projects?status=" + encodeURIComponent(statuses[key]) }], follow: names.slice(0, 2).map(function (n) { return "Tell me about " + n; }), ctx: {} };
      }
    }
    if (/\bhow many\b/.test(q) && /\bprojects?\b/.test(q)) return { kind: "list", text: overview(data), links: [{ label: "All projects", href: "/projects" }], follow: ["Which projects are live?"], ctx: {} };
    if (projs.length >= 2 && /\b(compare|versus|vs|difference|between)\b/.test(q)) {
      var a = projs[0], b = projs[1];
      return { kind: "compare", text: a.name + " (" + a.status + "): " + a.plain + " " + b.name + " (" + b.status + "): " + b.plain, links: links(a).concat(links(b)), follow: ["How is " + a.name + " built?", "How is " + b.name + " built?"], ctx: { project: a.name, mode: "about" } };
    }
    if (projs.length) return projectAnswer(projs[0], q);

    // field: "embedded projects", "security work", or just "embedded" when no stronger fact matches
    var fieldHit = null;
    data.projects.forEach(function (p) { var first = norm(p.field).split(" ")[0]; if (has(q, first) && (/\b(projects?|work|apps|ones|list|show)\b/.test(q))) fieldHit = p.field; });
    if (fieldHit) {
      var fp = data.projects.filter(function (p) { return p.field === fieldHit; });
      return { kind: "list", text: fieldHit + " has " + fp.length + " projects: " + fp.map(function (p) { return p.name + " (" + p.status + ")"; }).join(", ") + ".", links: [{ label: fieldHit + " projects", href: "/projects?field=" + encodeURIComponent(norm(fieldHit).split(" ")[0]) }], follow: fp.slice(0, 2).map(function (p) { return "Tell me about " + p.name; }), ctx: {} };
    }
    // skill: "where has he used X", "does he know X", or just "python"
    var skillHit = null;
    Object.keys(sk).forEach(function (s) { var ns = norm(s); if (has(q, ns) && (!skillHit || ns.length > norm(skillHit).length)) skillHit = s; });
    if (skillHit && (!fact || fact.s < 5 || /\b(used|use|uses|using|projects?|where|example|examples|shown|know|knows)\b/.test(q))) {
      var ps = sk[skillHit];
      return { kind: "skill", text: skillHit + " is used in " + ps.length + " project" + (ps.length === 1 ? "" : "s") + " here: " + list(ps) + ".", links: [{ label: "Projects using " + skillHit, href: "/projects?skill=" + encodeURIComponent(skillHit) }], follow: ps.slice(0, 2).map(function (n) { return "Tell me about " + n; }), ctx: {} };
    }
    if (fact) return factAnswer(data, fact.f);
    // nothing matched: say so, and offer the closest topics plus the menu
    var close = facts.slice(0, 2).map(function (x) { return x.f.follow && x.f.follow[0]; }).filter(Boolean);
    return { kind: "none", text: data.fallback, links: [{ label: "Email Jeffrey", href: "mailto:" + data.email }], follow: close.concat(data.starters).slice(0, 4), ctx: ctx };
  }
  var api = { ask: ask, norm: norm };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.ChatEngine = api;
})(typeof window !== "undefined" ? window : this);

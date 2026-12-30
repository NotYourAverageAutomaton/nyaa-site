// site-actions.js: the NYAA lab site's own actions for the agent runtime.
// agent-manifest.json loads this module through "actions.module"; the names in "actions.agentTools" become the model
// tools website_list_experiments, website_read_site_page and website_search_site.
//
// All three actions are READS of this site's own published pages, fetched from the same origin this file is served from.
// Nothing here writes, stores, or sends anything anywhere else; no key, no visitor text and no address leaves the page.
// The pages are read as their plain-text twins (experiments.md beside experiments.html), which the site already publishes,
// so the agent quotes the same words a visitor reads.

/** The pages an agent may read: a fixed list, so a model cannot invent a path. Key = the page a visitor sees. */
const PAGES = {
  "index.html": "index.md",
  "experiments.html": "experiments.md",
  "notebook.html": "notebook.md",
  "corrections.html": "corrections.md",
  "decay.html": "decay.md",
  "method.html": "method.md",
  "tools.html": "tools.md",
  "hosts.html": "hosts.md",
  "jlens.html": "jlens.md",
  "audioprism.html": "audioprism.md",
  "dojo.html": "dojo.md",
  "labs.html": "labs.md",
  "minecraft.html": "minecraft.md",
  "contribute.html": "contribute.md",
};

const PAGE_CHARS = 12000;   // one read returns at most this many characters; "next_from" continues it
const FIELD_CHARS = 1600;   // one field of one experiment in the list, or one passage of a search
const FOUND_MAX = 8;        // passages one search returns
const WORDS_MAX = 12;       // words one search uses; the rest come back as ignored_words

export class SiteActions {
  /** Where the pages live: the folder this module is served from. Tests under Node set it to the public address. */
  static base = new URL(".", import.meta.url).href;

  /**
   * Register the site's actions with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.listExperimentsAction());
    actions.register(SiteActions.readSitePageAction());
    actions.register(SiteActions.searchSiteAction());
  }

  static listExperimentsAction() {
    return {
      name: "list_experiments",
      description: "List every experiment on this site's Experiments page as it is published right now: its title, its state word exactly as printed (Running, Soaking, Parked, Not started, Runs finished, not judged, or Done), the question it tests, the pass mark written before the run, where it stands, and what it cannot show. Call it before answering anything about an experiment or about how many are running; quote the state word unchanged. Long fields are cut and marked; use website_read_site_page with path experiments.html for the full text.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: SiteActions.listExperiments,
    };
  }

  static readSitePageAction() {
    return {
      name: "read_site_page",
      description: "Read one page of this site as plain text, from a fixed list of its public pages. Call it when the visitor asks about something a page covers (the notebook, the corrections log, memory decay results, how the lab measures, its tools, how to contribute) and answer only from what it returns, naming the page. A long page comes in parts: if the result has next_from, call again with from set to that number.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["path"],
        properties: {
          path: { type: "string", enum: Object.keys(PAGES), description: "The page to read, by the name a visitor sees." },
          from: { type: "integer", minimum: 0, maximum: 2000000, description: "Character offset to continue a long page from; leave out for the start." },
        },
      },
      execute: SiteActions.readSitePage,
    };
  }

  static searchSiteAction() {
    return {
      name: "search_site",
      description: "Search all 14 public pages of this site for words and get the passages that hold most of them, each with its page. The pages are in English, so search with English words. Call it when you are not sure which page holds the answer, and always before you say something is not on this site: use 2 to 6 key words, adding other words the page might use for the same thing. Passages can lack context; read the page before you quote a result from them.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["words"],
        properties: { words: { type: "string", minLength: 2, maxLength: 200, description: "Key words in English, separated by spaces." } },
      },
      execute: SiteActions.searchSite,
    };
  }

  /** Fetch one of the listed pages' text twin from this site. Refuses anything not on the list. */
  static async fetchText(page, signal) {
    if (!Object.hasOwn(PAGES, page)) return { ok: false, reason: "not_a_listed_page", field: "path" };
    const url = new URL(PAGES[page], SiteActions.base);
    try {
      const res = await fetch(url, { signal, credentials: "omit", cache: "no-store", redirect: "error" });
      if (!res.ok) return { ok: false, reason: "page_not_available", status: res.status };
      return { ok: true, text: await res.text() };
    } catch (error) {
      if (signal && signal.aborted) throw error;
      return { ok: false, reason: "page_not_available" };
    }
  }

  static cut(text, page = "experiments.html") {
    const t = text.trim();
    return t.length <= FIELD_CHARS ? t : t.slice(0, FIELD_CHARS) + ` [cut: read ${page} for the rest]`;
  }

  /**
   * Parse the Experiments page: one entry per "## " heading, with its "Status:" line, the question paragraph and the
   * three labelled bullets. An entry whose state word is missing is returned with state "not stated on the page",
   * never guessed. A labelled bullet ends only at the next labelled bullet or at a new paragraph: "Where it stands"
   * may hold a list of its own, and stopping at its first line dropped text without a cut mark (found 12-22).
   */
  static parseExperiments(md) {
    const out = [];
    for (const block of md.split(/^## +/m).slice(1)) {
      const lines = block.split("\n");
      const title = lines[0].trim();
      const body = lines.slice(1).join("\n");
      const state = (body.match(/^Status:\s*(.+?)\.?\s*$/m) || [])[1];
      const bullet = (label) => { const m = body.match(new RegExp("^- " + label + ":\\s*([\\s\\S]*?)(?=\\n- (?:The pass mark|Where it stands|What it can't show):|\\n\\s*\\n(?!\\s*- )|(?![\\s\\S]))", "m")); return m ? SiteActions.cut(m[1]) : "not stated on the page"; };
      const paras = body.split(/\n\s*\n/).map(p => p.trim()).filter(p => p && !p.startsWith("Status:") && !p.startsWith("- "));
      out.push({
        title,
        state: state ? state.trim() : "not stated on the page",
        question: paras.length ? SiteActions.cut(paras[0]) : "not stated on the page",
        pass_mark: bullet("The pass mark"),
        where_it_stands: bullet("Where it stands"),
        cannot_show: bullet("What it can't show"),
      });
    }
    return out;
  }

  static async listExperiments(_args, context) {
    const got = await SiteActions.fetchText("experiments.html", context && context.signal);
    if (!got.ok) return got;
    const experiments = SiteActions.parseExperiments(got.text);
    const counts = {};
    for (const e of experiments) counts[e.state] = (counts[e.state] || 0) + 1;
    return { ok: true, source_page: "experiments.html", count: experiments.length, by_state: counts, experiments };
  }

  /** Cuts a common English ending, never below four letters, so "corrections" finds "corrected" and "memories" finds "memory". */
  static stem(w) {
    const short = w.replace(/ies$/, "y").replace(/(?:ing|ions?|ed|es|s)$/, "");
    return short.length >= 4 ? short.replace(/y$/, "") : w;
  }

  /** The passages (paragraphs, list lines, table rows) that hold most of the words. A rare word counts more than a common one. */
  static async searchSite(args, context) {
    const asked = [...new Set(args.words.toLowerCase().match(/\p{N}+(?:\.\p{N}+)?|[\p{L}\p{N}]+/gu) || [])];
    const words = asked.filter(w => w.length > 1 || /\p{N}/u.test(w)).slice(0, WORDS_MAX).map(SiteActions.stem);
    const ignored = asked.filter(w => !words.includes(SiteActions.stem(w)));
    const passages = [], missing = [];
    await Promise.all(Object.keys(PAGES).map(async page => {
      const got = await SiteActions.fetchText(page, context && context.signal);
      if (!got.ok) { missing.push(page); return; }
      let heading = "";
      for (const line of got.text.split("\n")) {
        if (/^#+ /.test(line)) heading = line.replace(/^#+ /, "");
        const text = line.trim(), low = " " + (heading + " " + text).toLowerCase().replace(/[^\p{L}\p{N}.]+/gu, " ");
        // Headings go with the lines under them; table rules answer nothing; the licence line ends every page, so it counts once.
        if (text && !/^(#|[-| :]+$)/.test(text) && (page === "index.html" || !text.startsWith("Text and figures"))) passages.push({ page, heading, text, hits: words.filter(w => low.includes(" " + w) || (w.endsWith("s") && low.includes(" " + w.slice(0, -1) + " "))) });
      }
    }));
    const weight = Object.fromEntries(words.map(w => [w, Math.log(1 + passages.length / (1 + passages.filter(p => p.hits.includes(w)).length))]));
    const best = passages.map(p => ({ ...p, score: p.hits.reduce((n, w) => n + weight[w], 0) / (1 + p.text.length / 2000) })).filter(p => p.score > 0).sort((a, b) => b.score - a.score || a.page.localeCompare(b.page)).slice(0, FOUND_MAX);
    return { ok: true, searched_pages: Object.keys(PAGES).length - missing.length, ...(missing.length ? { pages_not_available: missing } : {}), ...(ignored.length ? { ignored_words: ignored } : {}),
      found: best.map(p => ({ source_page: p.page, under: p.heading, text: SiteActions.cut(p.text, p.page) })) };
  }

  static async readSitePage(args, context) {
    const got = await SiteActions.fetchText(args.path, context && context.signal);
    if (!got.ok) return got;
    const from = Number.isInteger(args.from) ? args.from : 0;
    if (from > got.text.length) return { ok: false, reason: "from_is_past_the_end", field: "from", total_chars: got.text.length };
    const part = got.text.slice(from, from + PAGE_CHARS);
    const end = from + part.length;
    return { ok: true, source_page: args.path, total_chars: got.text.length, from, text: part, ...(end < got.text.length ? { next_from: end } : {}) };
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;

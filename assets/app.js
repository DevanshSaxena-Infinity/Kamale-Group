/* Kamale Group interactive client runtime & Google Drive integration */
window.CONFIG = window.CONFIG || { apiKey: "" };
window.SOURCES = window.SOURCES || [];
window.LINKS = window.LINKS || [];

(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const WA = "https://wa.me/916388881679";
  const MAIL = "kamalegroup@gmail.com";

  /* ------------------------------------------------------------------------
     1. WhatsApp Links
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = `${WA}?text=${encodeURIComponent("Hi Kamale Group, I’d like to talk about a project.")}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  document.querySelectorAll("#fin [data-wa]").forEach((a) => {
    a.href = `${WA}?text=${encodeURIComponent("Hi Kamale Group, I’d like to enquire about financial services.")}`;
  });

  document.querySelectorAll("#studio [data-wa]").forEach((a) => {
    a.href = `${WA}?text=${encodeURIComponent("Hi Kamale Group, I’d like to start a writing project.")}`;
  });

  /* ------------------------------------------------------------------------
     2. Domain Data & Page Hydration (only renders elements on current page)
     ------------------------------------------------------------------------ */
  const CREATIVE = [
    ["AI Video Creation", "Turn ideas into visual experiences.", ["Product and commercial videos", "Creative visual storytelling", "Promotional video concepts"]],
    ["Video Editing", "Every cut has a purpose. Your footage, a clearer story.", ["Reels and Shorts", "YouTube videos", "Cuts and transitions", "Visual polish"]],
    ["YouTube Thumbnails", "Designed to make your ideas stand out.", ["Bold visuals", "Clear typography", "Strong composition", "Distinctive styles"]],
    ["Logo and Brand Identity", "Distinctive identities. Thoughtful design.", ["Custom logo concepts", "Brand wordmarks and symbols", "Business card design"]]
  ];

  const GUIDE = [
    ["YouTube Guidance", "Build a clearer approach to your YouTube journey.", ["Channel planning: niche, ideas and structure", "Content strategy for your goals and audience", "Thumbnail guidance", "Practical insights from experience"]],
    ["Instagram Guidance", "Build a stronger presence with the right approach.", ["Profile presentation", "Reels strategy", "Content ideas for your niche", "Consistency and growth"]],
    ["Content Strategy", "Turn your ideas into a clear and practical plan.", ["Idea development", "Content planning", "Workflow and execution", "Review and improve"]]
  ];

  const WRITE = [
    ["Content Writing", "Good content does more than fill a page. It communicates, connects and makes an impression.", ["Articles and blog writing", "Website content", "Social media content", "Captions and creative copy", "Scripts and written communication"]],
    ["Lyrics Writing", "Some feelings deserve to become songs. From a single line to a complete lyrical idea.", ["Song concepts", "Hooks and choruses", "Verses", "Complete lyrics", "Theme and emotion development"]],
    ["Ghostwriting", "Your story. Your voice. The words to express it.", ["Books and manuscripts", "Personal stories", "Articles and long-form content", "Speeches", "Other custom writing projects"]],
    ["Novel and Story Writing", "Every great story begins with an idea. Let’s develop it into a world of its own.", ["Fiction and short stories", "Novel writing", "Plot development", "Character creation", "Narrative development", "Story concepts"]]
  ];

  const IDEAS = [
    ["Ideation", "Big ideas can start small. Sometimes all you need is the right starting point.", ["Content ideas", "Creative project ideas", "Story and script ideas", "Campaign concepts", "Original creative directions", "Business concept brainstorming"]],
    ["Conceptualisation", "From a thought to a clear concept. Let’s give it structure and direction.", ["Story concepts", "Creative project concepts", "Campaign concepts", "Narrative structures", "Video and content concepts", "Creative directions"]],
    ["Brainstorming", "One idea can lead to a hundred more. Thinking together opens up new possibilities.", ["Content and creative projects", "Stories and scripts", "Business ideas", "Campaigns and concepts", "Personal creative projects", "Problem-solving and new directions"]]
  ];

  const renderCard = (s, linkService = null) => {
    const bullets = s[2].map((x) => `<li>${esc(x)}</li>`).join("");
    const foot = linkService
      ? `<div class="card-foot"><a class="card-link" href="contact.html?service=${encodeURIComponent(linkService)}">Enquire about ${esc(s[0])} →</a></div>`
      : "";
    return `<article class="card"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p><ul>${bullets}</ul>${foot}</article>`;
  };

  const svcEl = byId("svc");
  if (svcEl) svcEl.innerHTML = CREATIVE.map((s) => renderCard(s, s[0])).join("");

  const svc2El = byId("svc2");
  if (svc2El) svc2El.innerHTML = GUIDE.map((s) => renderCard(s, s[0])).join("");

  const st1El = byId("st1");
  if (st1El) st1El.innerHTML = WRITE.map((s) => renderCard(s, "Writing and Creative Studio")).join("");

  const st2El = byId("st2");
  if (st2El) st2El.innerHTML = IDEAS.map((s) => renderCard(s, "Writing and Creative Studio")).join("");

  const flowEl = byId("flow");
  if (flowEl) {
    flowEl.innerHTML = ["Learn", "Create", "Earn", "Reinvest", "Grow"]
      .map((x, i) => `<li><small>Step ${i + 1}</small>${x}.</li>`)
      .join("");
  }

  const valsEl = byId("vals");
  if (valsEl) {
    valsEl.innerHTML = [
      ["01", "Honest communication", "Say what we mean. Be clear about what we deliver."],
      ["02", "Clear expectations", "Discuss scope, pricing and timelines upfront."],
      ["03", "Accountability", "Take responsibility for the commitments we make."],
      ["04", "Professionalism", "Treat every client with fairness and respect."]
    ]
      .map((v) => `<div><small>${v[0]}</small><h3>${v[1]}</h3><p>${v[2]}</p></div>`)
      .join("");
  }

  const stepsEl = byId("steps");
  if (stepsEl) {
    stepsEl.innerHTML = [
      ["Discuss your idea", "Tell us about your goals, niche and current situation."],
      ["Get personalised guidance", "Recommendations based on your needs and experience level."],
      ["Explore possibilities", "Content ideas, planning, strategy and practical steps."],
      ["Grow at your pace", "Learn, apply and keep improving with ongoing support."]
    ]
      .map((v) => `<li><h3>${v[0]}</h3><p>${v[1]}</p></li>`)
      .join("");
  }

  const pillEl = byId("pill");
  if (pillEl) {
    pillEl.innerHTML = ["Build new capabilities", "Explore new opportunities", "Grow with purpose"]
      .map((x) => `<div>${x}</div>`)
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Marquee Ticker & Pause/Play Control
     ------------------------------------------------------------------------ */
  const mqEl = byId("mq");
  const mqBar = byId("mq-bar");
  const mqToggle = byId("mq-toggle");
  if (mqEl) {
    const items = [
      "AI Videos",
      "Video Editing",
      "YouTube Thumbnails",
      "Logo Design",
      "Writing Studio",
      "Ideation",
      "Social Media Guidance",
      "Financial Services"
    ];
    mqEl.innerHTML = items.map((x) => `<span>${x}</span>`).join("").repeat(2);
    if (mqToggle && mqBar) {
      mqToggle.addEventListener("click", () => {
        const paused = mqBar.classList.toggle("paused");
        mqToggle.textContent = paused ? "Play" : "Pause";
        mqToggle.setAttribute(
          "aria-label",
          paused ? "Play scrolling capabilities ticker" : "Pause scrolling capabilities ticker"
        );
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Native Lightbox Modal (<dialog id="lb">)
     ------------------------------------------------------------------------ */
  const lb = byId("lb");
  const stage = byId("stage");
  const lbTitle = byId("lt");
  const lbCount = byId("lc-count");
  const lbOpen = byId("lo");
  const lbCap = byId("cp");
  const lbPrev = byId("pv");
  const lbNext = byId("nx");
  const lbClose = byId("lc");

  let L = [];
  let cur = 0;

  const kind = (f) =>
    f.mime?.startsWith("image/")
      ? "image"
      : f.mime?.startsWith("video/")
        ? "video"
        : f.mime === "application/pdf"
          ? "pdf"
          : "file";
  const thumb = (id, w = 600) => `https://drive.google.com/thumbnail?id=${id}&sz=w${w}`;

  async function openLB(list, i) {
    if (!lb || !list.length) return;
    L = list;
    cur = (i + L.length) % L.length;
    const f = L[cur];
    let m = null;
    let html = "";

    stage.innerHTML = "";
    lbCap.textContent = "";
    if (lbCount) lbCount.textContent = `${cur + 1} / ${L.length}`;
    if (!lb.open) lb.showModal();

    if (f.link) {
      m = await enrich(f);
      if (L[cur] !== f) return;
      html = m.embed
        ? `<iframe class="${m.plat === "Instagram" ? "ig" : ""}" title="${esc(m.title)}" src="${esc(m.embed)}" allow="autoplay; fullscreen; encrypted-media" allowfullscreen></iframe>`
        : `<a class="btn f" href="${esc(f.url)}" target="_blank" rel="noopener">Open link</a>`;
    } else if (f.src) {
      html = `<img src="${esc(f.src)}" alt="${esc(f.title)}">`;
    } else if (kind(f) === "image") {
      html = `<img src="${thumb(f.id, 2000)}" alt="${esc(f.title)}">`;
    } else {
      html = `<iframe title="${esc(f.title)}" src="https://drive.google.com/file/d/${esc(f.id)}/preview" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    }

    stage.innerHTML = html;
    lbTitle.textContent = m ? m.title : f.title;
    lbCap.textContent = m ? `${m.by ? m.by + "\n\n" : ""}${m.cap || ""}`.slice(0, 900) : "";

    const u = f.link ? f.url : f.id ? `https://drive.google.com/file/d/${f.id}/view` : "";
    lbOpen.hidden = !u;
    if (u) {
      lbOpen.href = u;
      lbOpen.textContent = f.link ? "Open original" : "Open in Drive";
    }
  }

  if (lb) {
    const closeLB = () => {
      if (lb.open) lb.close();
    };
    lb.addEventListener("close", () => {
      stage.innerHTML = "";
      lbCap.textContent = "";
    });
    lbClose?.addEventListener("click", closeLB);
    lbPrev?.addEventListener("click", () => openLB(L, cur - 1));
    lbNext?.addEventListener("click", () => openLB(L, cur + 1));

    // Clicking empty stage backdrop outside media dismisses lightbox
    stage.addEventListener("click", (e) => {
      if (e.target === stage) closeLB();
    });

    // Safari fallback for closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedStage = false;
      lb.addEventListener("pointerdown", (e) => {
        pressedStage = e.target === lb || e.target === stage;
      });
      lb.addEventListener("pointerup", (e) => {
        if (pressedStage && (e.target === lb || e.target === stage)) closeLB();
      });
    }

    // Touch swipe prev/next inside lightbox
    let touchX = null;
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) touchX = e.touches[0].clientX;
      },
      { passive: true }
    );
    stage.addEventListener("touchend", (e) => {
      if (touchX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 54 && L.length > 1) {
        openLB(L, dx > 0 ? cur - 1 : cur + 1);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.open) return;
      if (e.key === "ArrowLeft") openLB(L, cur - 1);
      else if (e.key === "ArrowRight") openLB(L, cur + 1);
    });
  }

  /* ------------------------------------------------------------------------
     5. Creative Showcase & Studio Posters
     ------------------------------------------------------------------------ */
  const POSTERS = [
    ["ai-video", "AI video creation"],
    ["editing", "Video editing"],
    ["thumbnails", "YouTube thumbnails"],
    ["logos", "Logo design and brand identity"],
    ["youtube", "YouTube guidance"],
    ["instagram", "Instagram guidance"],
    ["social", "Social media guidance"],
    ["content", "Content strategy"],
    ["services", "Creative and digital services"],
    ["finance", "Financial services"],
    ["many", "One group, many possibilities"]
  ].map((p) => ({ src: `assets/${p[0]}.webp`, title: p[1] }));

  const postersEl = byId("posters");
  if (postersEl) {
    postersEl.innerHTML = POSTERS.map(
      (p, i) =>
        `<button type="button" class="tile sk-tilt" data-p="${i}"><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"><i class="gl" aria-hidden="true"></i><span>${esc(p.title)}</span></button>`
    ).join("");
    postersEl.addEventListener("click", (e) => {
      const t = e.target.closest("[data-p]");
      if (t) openLB(POSTERS, +t.dataset.p);
    });
  }

  const homePostersEl = byId("home-posters");
  if (homePostersEl) {
    const FEATURED_IDX = [0, 1, 3, 9];
    const featuredList = FEATURED_IDX.map((idx) => POSTERS[idx]);
    homePostersEl.innerHTML = featuredList
      .map(
        (p, i) =>
          `<button type="button" class="tile sk-tilt" data-hp="${i}"><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"><i class="gl" aria-hidden="true"></i><span>${esc(p.title)}</span></button>`
      )
      .join("");
    homePostersEl.addEventListener("click", (e) => {
      const t = e.target.closest("[data-hp]");
      if (t) openLB(featuredList, +t.dataset.hp);
    });
  }

  const SPOSTERS = [
    ["w-content", "Content writing"],
    ["w-lyrics", "Lyrics writing"],
    ["w-ghost", "Ghostwriting"],
    ["w-novel", "Novel and story writing"],
    ["w-ideation", "Ideation"],
    ["w-concept", "Conceptualisation"],
    ["w-contact", "Have an idea? Let’s put it into words"]
  ].map((p) => ({ src: `assets/${p[0]}.webp`, title: p[1] }));

  const spostersEl = byId("sposters");
  if (spostersEl) {
    spostersEl.innerHTML = SPOSTERS.map(
      (p, i) =>
        `<button type="button" class="tile sk-book" data-p="${i}" aria-label="${esc(p.title)}" style="--d:${(i % 4) * 0.6}s"><i class="pg"><img loading="lazy" src="${p.src}" alt="${esc(p.title)}"></i><i class="cv" aria-hidden="true"><i class="fr"><img src="assets/logo-k.png" alt=""><b>${esc(p.title)}</b></i><i class="bk"></i></i></button>`
    ).join("");
    spostersEl.addEventListener("click", (e) => {
      const t = e.target.closest("[data-p]");
      if (t) openLB(SPOSTERS, +t.dataset.p);
    });
  }

  /* ------------------------------------------------------------------------
     6. Live Google Drive + Links Portfolio (preserves config.js contract)
     ------------------------------------------------------------------------ */
  const yt = (u) => (u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/) || [])[1];
  const ig = (u) => u.match(/instagram\.com\/(p|reel|reels|tv)\/([\w-]+)/);
  const parseL = (t) =>
    t
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => /^https?:\/\//.test(l))
      .map((l) => {
        const [u, ti, ca] = l.split("|").map((s) => s.trim());
        return { link: 1, url: u, title: ti, cap: ca };
      });
  const tabOf = (u) => (yt(u) ? "YouTube" : ig(u) ? "Instagram" : "Links");
  const MC = new Map();

  async function enrich(o) {
    if (MC.has(o.url)) return MC.get(o.url);
    const m = { plat: tabOf(o.url), title: o.title, cap: o.cap, thumb: "", embed: "", by: "" };
    const y = yt(o.url);
    const i = ig(o.url);

    if (y) {
      m.thumb = `https://img.youtube.com/vi/${y}/hqdefault.jpg`;
      m.embed = `https://www.youtube.com/embed/${y}`;
      try {
        if (window.CONFIG?.apiKey) {
          const r = await fetch(
            `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${y}&key=${window.CONFIG.apiKey}`
          );
          if (r.ok) {
            const v = ((await r.json()).items || [])[0];
            const s = v && v.snippet;
            if (s) {
              m.title = m.title || s.title;
              m.cap = m.cap || s.description;
              m.by = s.channelTitle;
              const T = s.thumbnails;
              m.thumb = (T.maxres || T.high || T.medium || { url: m.thumb }).url;
            }
          }
        }
        if (!m.title) {
          const r = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(o.url)}&format=json`);
          if (r.ok) {
            const d = await r.json();
            m.title = d.title;
            m.by = d.author_name;
          }
        }
      } catch (e) {}
      m.title = m.title || "YouTube video";
    } else if (i) {
      m.embed = `https://www.instagram.com/${i[1] === "reels" ? "reel" : i[1]}/${i[2]}/embed/captioned/`;
      m.title = m.title || `Instagram ${i[1] === "p" ? "post" : "reel"}`;
    } else {
      try {
        m.title = m.title || new URL(o.url).hostname.replace(/^www\./, "");
      } catch (e) {
        m.title = m.title || "Link";
      }
    }
    MC.set(o.url, m);
    return m;
  }

  const skinOf = (n) =>
    (window.SKINS && window.SKINS[n]) ||
    (/(^|[^a-z])ai([^a-z]|$)/i.test(n)
      ? "bot"
      : /writ|story|lyric|book|novel|script|ghost/i.test(n)
        ? "book"
        : /edit|video|reel|film|clip|motion/i.test(n)
          ? "clap"
          : /3d|anim|model|render|vfx|game/i.test(n)
            ? "cube"
            : "tilt");

  const tileHTML = (o, i, sk = "tilt") => {
    const isLink = !!o.link;
    const y = isLink && yt(o.url);
    const p = isLink ? tabOf(o.url) : "";
    const ttl = esc(o.title || "Loading…");
    const src = isLink ? (y ? `https://img.youtube.com/vi/${y}/hqdefault.jpg` : "") : thumb(o.id);
    const im = src ? `<img loading="lazy" src="${src}" alt=""${isLink ? "" : ' onerror="this.remove()"'}>` : "";
    const attrs = `data-i="${i}"` + (!isLink && (o.mime || "").startsWith("video/") ? ` data-vid="${o.id}"` : "");
    const bd = isLink ? `<i class="bd">${esc(p)}</i>` : "";
    const br = isLink && !y ? " brand-link" : "";
    const cap = `<span>${ttl}</span>`;

    if (sk === "book") {
      return `<button type="button" class="tile sk-book" ${attrs} aria-label="${ttl}" style="--d:${(i % 5) * 0.5}s"><i class="pg">${im}</i><i class="cv" aria-hidden="true"><i class="fr"><img src="assets/logo-k.png" alt=""><b>${ttl}</b></i><i class="bk"></i></i></button>`;
    }
    if (sk === "clap") {
      return `<button type="button" class="tile sk-clap" ${attrs}><i class="cl" aria-hidden="true"><i class="arm"></i><i class="stk"></i><i class="brd"><i class="sl"><u>SCENE</u><u>TAKE</u><u>ROLL</u></i><i class="scr">${im}<em>▶</em></i></i></i>${bd}${cap}</button>`;
    }
    if (sk === "bot") {
      return `<button type="button" class="tile sk-bot" ${attrs}><i class="holo" aria-hidden="true"><i class="hs">${im}<em>▶</em></i></i><i class="bot" aria-hidden="true"><i class="hd"><u class="ey"></u><u class="ey"></u></i><i class="bdy"></i></i>${bd}${cap}</button>`;
    }
    return `<button type="button" class="tile sk-tilt${sk === "cube" ? " sk-cube" : ""}${br}" ${attrs} data-pl="${esc(p)}">${im}<i class="gl" aria-hidden="true"></i>${sk === "cube" ? '<i class="cube" aria-hidden="true"><u></u><u></u><u></u><u></u><u></u><u></u></i>' : ""}${bd}${cap}</button>`;
  };

  const FOLDER = "application/vnd.google-apps.folder";
  const DOC = "application/vnd.google-apps.document";
  const clean = (n) => n.replace(/\.[^.]{2,5}$/, "").replace(/[_-]+/g, " ").trim();
  const nat = (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true });
  const isL = (i) => i.mimeType === DOC && /^links?\b/i.test(i.name);

  async function listDrive(id, k) {
    const out = [];
    let token = "";
    do {
      const r = await fetch(
        `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(`'${id}' in parents and trashed=false`)}&fields=nextPageToken,files(id,name,mimeType,shortcutDetails)&pageSize=1000&key=${k}${token ? `&pageToken=${token}` : ""}`
      );
      if (!r.ok) throw new Error("Drive " + r.status);
      const d = await r.json();
      out.push(
        ...d.files.map((f) =>
          f.shortcutDetails ? { ...f, id: f.shortcutDetails.targetId, mimeType: f.shortcutDetails.targetMimeType } : f
        )
      );
      token = d.nextPageToken || "";
    } while (token);
    return out;
  }

  async function walkDrive(id, k, d = 0) {
    const it = await listDrive(id, k);
    const sub = it.filter((i) => i.mimeType === FOLDER).sort(nat);
    const links = (
      await Promise.all(
        it
          .filter(isL)
          .map((x) =>
            fetch(`https://www.googleapis.com/drive/v3/files/${x.id}/export?mimeType=text/plain&key=${k}`)
              .then((r) => (r.ok ? r.text() : ""))
              .catch(() => "")
          )
      )
    ).flatMap(parseL);
    return {
      files: [...it.filter((i) => i.mimeType !== FOLDER && !isL(i)).sort(nat), ...links],
      folders: d < 2 ? await Promise.all(sub.map(async (f) => ({ ...f, ...(await walkDrive(f.id, k, d + 1)) }))) : []
    };
  }

  const flatDrive = (f) => [...f.files, ...f.folders.flatMap(flatDrive)];
  const driveEl = byId("drive");
  const driveLoading = byId("drive-loading");
  const driveNote = byId("drive-note");
  const tabsEl = byId("tabs");
  const domsEl = byId("doms");

  let doms = [];
  let activeTab = "All";

  function drawDrive() {
    if (!tabsEl || !domsEl) return;
    const countOf = (d) => d.secs.reduce((sum, sec) => sum + sec.files.length, 0);
    const totalCount = doms.reduce((sum, d) => sum + countOf(d), 0);

    const tabItems = [
      { name: "All", count: totalCount },
      ...doms.map((d) => ({ name: d.name, count: countOf(d) }))
    ];

    tabsEl.innerHTML = tabItems
      .map(
        (t) =>
          `<button type="button" role="tab" class="tab" data-t="${esc(t.name)}" aria-selected="${t.name === activeTab}" tabindex="${t.name === activeTab ? "0" : "-1"}">${esc(t.name)}<span class="cnt">${t.count}</span></button>`
      )
      .join("");

    const items = [];
    domsEl.innerHTML = (activeTab === "All" ? doms : doms.filter((d) => d.name === activeTab))
      .map(
        (d) =>
          `<div class="dom"><h3>${esc(d.name)}</h3>` +
          d.secs
            .map(
              (s) =>
                (s.title ? `<h4>${esc(s.title)}</h4>` : "") +
                `<div class="tiles">${s.files
                  .map((f) => {
                    const o = f.link ? { ...f, mime: "link" } : { id: f.id, mime: f.mimeType, title: clean(f.name) };
                    items.push(o);
                    return tileHTML(o, items.length - 1, skinOf(d.name));
                  })
                  .join("")}</div>`
            )
            .join("") +
          `</div>`
      )
      .join("");

    domsEl.onclick = (e) => {
      const t = e.target.closest("[data-i]");
      if (t) openLB(items, +t.dataset.i);
    };

    items.forEach((o, i) => {
      if (o.link) {
        enrich(o).then((m) => {
          const t = domsEl.querySelector(`[data-i="${i}"]`);
          if (!t) return;
          const sp = t.querySelector("span, .fr b");
          if (sp) sp.textContent = m.title;
          const im = t.querySelector("img");
          if (im && m.thumb) im.src = m.thumb;
        });
      }
    });

    reveal(domsEl);
    watch(domsEl);
    window.dispatchEvent(new Event("kamale:layout"));
  }

  if (tabsEl) {
    tabsEl.addEventListener("click", (e) => {
      const t = e.target.closest("[data-t]");
      if (!t) return;
      activeTab = t.dataset.t;
      drawDrive();
      const next = tabsEl.querySelector(`[data-t="${CSS.escape(activeTab)}"]`);
      next?.scrollIntoView({ block: "nearest", inline: "nearest" });
      next?.focus();
    });

    tabsEl.addEventListener("keydown", (e) => {
      const tabs = [...tabsEl.querySelectorAll('[role="tab"]')];
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      let nextIdx = -1;
      if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = tabs.length - 1;
      if (nextIdx !== -1) {
        e.preventDefault();
        activeTab = tabs[nextIdx].dataset.t;
        drawDrive();
        const nextBtn = tabsEl.querySelector(`[data-t="${CSS.escape(activeTab)}"]`);
        nextBtn?.scrollIntoView({ block: "nearest", inline: "nearest" });
        nextBtn?.focus();
      }
    });
  }

  if (driveEl) {
    (async () => {
      const hasDriveSources = Boolean(window.CONFIG?.apiKey && Array.isArray(window.SOURCES) && window.SOURCES.length);
      if (hasDriveSources && driveLoading) driveLoading.hidden = false;

      let hadError = false;
      const roots = await Promise.all(
        (hasDriveSources ? window.SOURCES : []).map(async (s) => {
          const id = (s.folder.match(/folders\/([\w-]+)/) || s.folder.match(/[?&]id=([\w-]+)/) || [])[1];
          if (!id) return null;
          try {
            return { s, root: await walkDrive(id, window.CONFIG.apiKey) };
          } catch (e) {
            hadError = true;
            console.error("Could not load Drive folder " + s.folder, e);
            return null;
          }
        })
      );

      if (driveLoading) driveLoading.hidden = true;

      const map = new Map();
      const add = (name, secs) => {
        if (!secs.length) return;
        const entry = map.get(name) || map.set(name, { name, secs: [] }).get(name);
        entry.secs.push(...secs);
      };
      const secsOf = (d) => {
        const out = [];
        if (d.files.length) out.push({ title: "", files: d.files });
        d.folders.forEach((x) => {
          const f = flatDrive(x);
          if (f.length) out.push({ title: x.name, files: f });
        });
        return out;
      };

      for (const r of roots) {
        if (!r) continue;
        if (r.s.name) {
          add(r.s.name, secsOf(r.root));
          continue;
        }
        if (r.root.files.length) add("Highlights", [{ title: "", files: r.root.files }]);
        r.root.folders.forEach((d) => add(d.name, secsOf(d)));
      }

      if (Array.isArray(window.LINKS) && window.LINKS.length) {
        const g = {};
        window.LINKS.map((l) => parseL(l)[0])
          .filter(Boolean)
          .forEach((o) => (g[tabOf(o.url)] = g[tabOf(o.url)] || []).push(o));
        for (const n in g) add(n, [{ title: "", files: g[n] }]);
      }

      doms = [...map.values()];
      if (doms.length) {
        driveEl.hidden = false;
        drawDrive();
      } else if (driveNote) {
        driveNote.hidden = false;
        driveNote.innerHTML = hadError
          ? `<strong>Drive sync paused:</strong> Could not reach the Google Drive folder right now. Check your API key permissions in <code>config.js</code> or explore our Creative Showcase below.`
          : `<strong>Drive portfolio ready for <code>config.js</code>:</strong> Live Drive folders and links populate here automatically once <code>config.js</code> is present in the site root. Explore our Creative Showcase below.`;
      }
    })();
  }

  /* ------------------------------------------------------------------------
     7. Contact Page: Service Prefill, Copy Buttons & Accessible Validation
     ------------------------------------------------------------------------ */
  const selectEl = byId("s");
  if (selectEl) {
    const options = [...CREATIVE, ...GUIDE]
      .map((s) => s[0])
      .concat(["Writing and Creative Studio", "Financial Services", "Something else"]);
    selectEl.innerHTML = options.map((x) => `<option value="${esc(x)}">${esc(x)}</option>`).join("");
    const prefill = new URLSearchParams(location.search).get("service");
    if (prefill && options.includes(prefill)) {
      selectEl.value = prefill;
    }
  }

  const form = byId("form");
  const formStatus = byId("form-status");
  if (form) {
    const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
    const fields = [...form.querySelectorAll("input, select, textarea")];

    const syncFieldAria = (el, interacted = false) => {
      if (!el.checkValidity) return true;
      const valid = el.validity.valid;
      if (!supportsUserInvalid && interacted) {
        el.classList.toggle("user-invalid-fallback", !valid);
        el.classList.toggle("user-valid-fallback", valid);
      }
      const showErr = !valid && (interacted || (supportsUserInvalid && el.matches(":user-invalid")));
      el.setAttribute("aria-invalid", showErr ? "true" : "false");
      const errId = el.dataset.error;
      if (errId) {
        const ids = (el.getAttribute("aria-describedby") || "").split(/\s+/).filter((id) => id && id !== errId);
        if (showErr) ids.push(errId);
        if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
        else el.removeAttribute("aria-describedby");
      }
      return valid;
    };

    fields.forEach((el) => {
      el.setAttribute("aria-invalid", "false");
      el.addEventListener("blur", () => syncFieldAria(el, true));
      el.addEventListener("input", () => {
        if (el.getAttribute("aria-invalid") === "true" || el.classList.contains("user-invalid-fallback")) {
          syncFieldAria(el, true);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let firstBad = null;
      fields.forEach((el) => {
        const ok = syncFieldAria(el, true);
        if (!ok && !firstBad) firstBad = el;
      });
      if (firstBad) {
        firstBad.focus();
        if (formStatus) formStatus.textContent = "Please fill in the highlighted required field before sending.";
        return;
      }
      const nameVal = form.n.value.trim();
      const serviceVal = form.s.value;
      const msgVal = form.m.value.trim();
      const msg = `Hi Kamale Group, I’m ${nameVal}. I’m interested in ${serviceVal}.${msgVal ? "\n\n" + msgVal : ""}`;

      if (e.submitter && e.submitter.value === "mail") {
        if (formStatus) formStatus.textContent = "Opening your email composer…";
        location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Enquiry: " + serviceVal)}&body=${encodeURIComponent(msg)}`;
      } else {
        if (formStatus) formStatus.textContent = "Opening WhatsApp chat with your brief…";
        window.open(`${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      }
    });
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = btn.dataset.copy;
      if (!val) return;
      const orig = btn.textContent;
      try {
        await navigator.clipboard.writeText(val);
        btn.textContent = "Copied";
        if (formStatus) formStatus.textContent = `Copied ${val} to clipboard.`;
      } catch (e) {
        btn.textContent = val;
      }
      setTimeout(() => {
        btn.textContent = orig;
      }, 1800);
    });
  });

  /* ------------------------------------------------------------------------
     8. Mobile Native <dialog> Navigation Drawer
     ------------------------------------------------------------------------ */
  const hb = byId("hb");
  const drawer = byId("drawer");
  const drawerClose = byId("drawer-close");

  if (hb && drawer) {
    const openDrawer = () => {
      if (!drawer.open) {
        drawer.showModal();
        hb.setAttribute("aria-expanded", "true");
      }
    };
    const closeDrawer = () => {
      if (drawer.open) drawer.close();
    };

    hb.addEventListener("click", () => (drawer.open ? closeDrawer() : openDrawer()));
    drawerClose?.addEventListener("click", closeDrawer);

    drawer.addEventListener("close", () => {
      hb.setAttribute("aria-expanded", "false");
    });

    drawer.addEventListener("click", (e) => {
      if (e.target === drawer || e.target.closest(".drawer-nav a, [data-wa]")) {
        closeDrawer();
      }
    });

    addEventListener("resize", () => {
      if (innerWidth > 900 && drawer.open) closeDrawer();
    });
  }

  /* ------------------------------------------------------------------------
     9. Motion: Tile Tilt/Spotlight, Sticky Nav Condense, Scroll Reveal & Touch
     ------------------------------------------------------------------------ */
  document.documentElement.classList.add("js");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function setHot(t, on) {
    t.classList.toggle("hot", on);
    const k = t.dataset.vid;
    const h = t.querySelector(".scr, .hs");
    if (!h) return;
    let v = h.querySelector("video");
    if (on && k && window.CONFIG?.apiKey) {
      if (!v) {
        v = document.createElement("video");
        v.muted = true;
        v.loop = true;
        v.playsInline = true;
        v.preload = "none";
        v.onerror = () => v.remove();
        v.src = `https://www.googleapis.com/drive/v3/files/${k}?alt=media&key=${window.CONFIG.apiKey}`;
        h.appendChild(v);
      }
      v.play().catch(() => {});
    } else if (v) {
      v.pause();
      v.remove();
    }
  }

  const tileOf = (e) => e.target?.closest && e.target.closest(".tile");
  if (matchMedia("(hover: hover)").matches) {
    document.addEventListener("mouseover", (e) => {
      const t = tileOf(e);
      if (t && !t.contains(e.relatedTarget)) setHot(t, true);
    });
    document.addEventListener("mouseout", (e) => {
      const t = tileOf(e);
      if (t && !t.contains(e.relatedTarget)) {
        setHot(t, false);
        t.style.setProperty("--rx", "0deg");
        t.style.setProperty("--ry", "0deg");
      }
    });
  }

  document.addEventListener("focusin", (e) => {
    const t = tileOf(e);
    if (t) setHot(t, true);
  });
  document.addEventListener("focusout", (e) => {
    const t = tileOf(e);
    if (t) setHot(t, false);
  });

  if (finePointer && !reduceMotion) {
    document.addEventListener(
      "pointermove",
      (e) => {
        const target = e.target?.closest ? e.target : document.body;
        const tile = target.closest(".sk-tilt");
        const card = target.closest(".card, .ch");
        const hero = target.closest(".hero");
        if (tile) {
          const r = tile.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          tile.style.setProperty("--rx", ((0.5 - y) * 9).toFixed(1) + "deg");
          tile.style.setProperty("--ry", ((x - 0.5) * 11).toFixed(1) + "deg");
          tile.style.setProperty("--gx", x * 100 + "%");
          tile.style.setProperty("--gy", y * 100 + "%");
        }
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", e.clientX - r.left + "px");
          card.style.setProperty("--my", e.clientY - r.top + "px");
        }
        if (hero) {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty("--hx", e.clientX + "px");
          hero.style.setProperty("--hy", e.clientY - r.top + "px");
        }
      },
      { passive: true }
    );
  }

  const wio = matchMedia("(hover: none)").matches
    ? new IntersectionObserver(
        (es) => es.forEach((e) => setHot(e.target, e.isIntersecting)),
        { rootMargin: "-38% 0px -38% 0px" }
      )
    : null;

  function watch(root = document) {
    if (wio) root.querySelectorAll(".tile[class*=sk-]").forEach((t) => wio.observe(t));
  }

  const supportsViewTimeline = CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
  const rio =
    !supportsViewTimeline && !reduceMotion
      ? new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                const el = e.target;
                el.classList.add("in");
                rio.unobserve(el);
                el.addEventListener("transitionend", () => (el.style.transitionDelay = ""), { once: true });
              }
            }),
          { threshold: 0.1 }
        )
      : null;

  function reveal(root = document) {
    const els = root.querySelectorAll(".card, .tile, .vals div, .steps li, .pill div, .flow li, .why div, .ch-row, h2, .quote, .quote2, .fp, .st-img, .banner-card");
    els.forEach((el, i) => {
      if (el.dataset.rv) return;
      el.dataset.rv = "1";
      if (supportsViewTimeline && !reduceMotion) {
        el.classList.add("rv-native");
      } else if (rio) {
        el.classList.add("rv");
        el.style.transitionDelay = (i % 5) * 60 + "ms";
        rio.observe(el);
      }
    });
  }

  reveal();
  watch();

  // Fallback scroll bar & condensing header
  const pb = byId("pb");
  const navW = document.querySelector(".site-nav .w");
  const supportsScrollTimeline = CSS.supports("animation-timeline", "scroll()");
  function updateScrollUI() {
    if (navW) navW.classList.toggle("sm", scrollY > 36);
    if (pb && !supportsScrollTimeline) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      pb.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / maxScroll))})`;
    }
  }
  addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* ------------------------------------------------------------------------
     10. Custom Theme Interactive Cursor (Desktop Fine Pointers Only)
     ------------------------------------------------------------------------ */
  if (finePointer && !reduceMotion) {
    const curEl = document.createElement("div");
    curEl.className = "k-cur";
    curEl.setAttribute("aria-hidden", "true");
    curEl.innerHTML = `<div class="k-cur-ring"><span class="k-cur-lbl"></span></div><div class="k-cur-dot"></div>`;
    document.body.appendChild(curEl);
    document.documentElement.classList.add("has-cursor");

    const dot = curEl.querySelector(".k-cur-dot");
    const ring = curEl.querySelector(".k-cur-ring");
    const lbl = curEl.querySelector(".k-cur-lbl");

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;
    let rafId = 0;

    const LABELS = {
      explore: "3D",
      drag: "DRAG",
      chat: "CHAT",
      view: "VIEW"
    };

    const tick = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(tx - rx) > 0.25 || Math.abs(ty - ry) > 0.25) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const updateContext = (target) => {
      if (!target || !target.closest) return;
      const onFormOrFrame = Boolean(target.closest("input, textarea, select, iframe"));
      curEl.classList.toggle("off", onFormOrFrame);
      if (onFormOrFrame) return;

      const onLight = Boolean(target.closest(".lt"));
      curEl.classList.toggle("on-light", onLight);

      const customZone = target.closest("[data-cursor]");
      const tile = target.closest(".tile");
      const interactive = target.closest("a, button, .tab, .stage3d-pill, .copy-btn");

      let text = "";
      if (customZone) text = LABELS[customZone.dataset.cursor] || customZone.dataset.cursor.toUpperCase();
      else if (tile) text = LABELS.view;

      if (text) {
        lbl.textContent = text;
        curEl.classList.add("has-lbl");
        curEl.classList.remove("is-hover");
      } else {
        curEl.classList.remove("has-lbl");
        curEl.classList.toggle("is-hover", Boolean(interactive));
      }
    };

    document.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        tx = e.clientX;
        ty = e.clientY;
        if (!curEl.classList.contains("vis")) {
          rx = tx;
          ry = ty;
          curEl.classList.add("vis");
        }
        dot.style.transform = `translate3d(${tx}px, ${ty}px, 0) rotate(45deg)`;
        updateContext(e.target);
        if (!rafId) rafId = requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener("pointerdown", () => curEl.classList.add("is-down"), { passive: true });
    document.addEventListener("pointerup", () => curEl.classList.remove("is-down"), { passive: true });
    document.addEventListener("mouseleave", () => curEl.classList.remove("vis"));
    window.addEventListener("blur", () => curEl.classList.remove("vis"));
  }
})();

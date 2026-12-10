/* ------------------------------------------------------------------
   PHOTOS AND VIDEOS. Fill these in when the files are ready.
   For a photo:  image: "assets/img/your-photo.jpg"  (put the file in assets/img/ first)
   For a video:  video: "assets/video/your-clip.mp4" (plays muted and looping)
            or   youtubeId: "abc123"  (the part after watch?v= in a YouTube link)
   poster:       optional still image shown before a video plays.
   Left empty, the page shows a dashed placeholder box with the label.
------------------------------------------------------------------- */
const MEDIA = {
  // page 4, Bodystorming
  teamWorking:      { type: "video", label: "Team working together", video: "", youtubeId: "", poster: "" },
  // page 8, Making the shoe (the big box on the right)
  wearing:          { type: "video", label: "Me wearing the prototype", video: "", youtubeId: "", poster: "" },
  // page 8, Making the shoe (second row of photos)
  photoPrint:       { type: "photo", label: "Printed shoe", image: "" },
  photoFirstDevice: { type: "photo", label: "First clip-on (Cash)", image: "" },
  photoOther:       { type: "photo", label: "Another prototype", image: "" },
  // page 10, Final prototype
  photoFinal:       { type: "photo", label: "Final prototype", image: "" },
  photoWearing:     { type: "photo", label: "Me wearing the final prototype", image: "" },
  // page 11, Testing with people
  peopleUsing:      { type: "video", label: "People playing with the shoes", video: "", youtubeId: "", poster: "" },
};

document.documentElement.classList.add("js");

{
  const pad = (n) => String(n).padStart(2, "0");
  const sections = [...document.querySelectorAll(".page")];
  const indexList = document.getElementById("index-list");
  const current = document.getElementById("current");
  const total = sections.length;
  document.getElementById("total").textContent = pad(total);

  /* ---------- Labels and side index, built from each page's data-title ---------- */
  sections.forEach((section, i) => {
    const n = i + 1;
    const title = section.dataset.title || "";
    section.id = `page-${n}`;
    section.setAttribute("aria-label", `Page ${n} of ${total}: ${title}`);

    const label = document.createElement("p");
    label.className = "page-label";
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = `${pad(n)} / ${pad(total)}`;
    label.append(num, title);
    section.prepend(label);

    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = `#page-${n}`;
    a.setAttribute("aria-label", `Page ${n}: ${title}`);
    const tip = document.createElement("span");
    tip.textContent = `${pad(n)} · ${title}`;
    a.append(tip);
    li.append(a);
    indexList.append(li);
  });
  const dots = [...indexList.querySelectorAll("a")];

  /* ---------- Video placeholders ---------- */
  document.querySelectorAll(".ph[data-media]").forEach((box) => {
    const m = MEDIA[box.dataset.media];
    if (!m) return;
    if (m.image) {
      box.classList.add("filled");
      const img = document.createElement("img");
      img.src = m.image; img.alt = m.label; img.loading = "lazy";
      box.append(img);
      return;
    }
    if (m.video) {
      box.classList.add("filled");
      const v = document.createElement("video");
      Object.assign(v, { autoplay: true, muted: true, loop: true, playsInline: true });
      if (m.poster) v.poster = m.poster;
      v.setAttribute("aria-label", m.label);
      const src = document.createElement("source");
      src.src = m.video; src.type = "video/mp4";
      v.append(src);
      box.append(v);
      return;
    }
    if (m.youtubeId) {
      box.classList.add("filled");
      const id = encodeURIComponent(m.youtubeId);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `Play video: ${m.label}`);
      btn.style.backgroundImage = `url("${m.poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}")`;
      const play = document.createElement("span");
      play.className = "play";
      btn.append(play);
      btn.addEventListener("click", () => {
        box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1"
          title="${m.label.replace(/"/g, "&quot;")}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      }, { once: true });
      box.append(btn);
      return;
    }
    // Empty: show the placeholder
    const play = document.createElement("span");
    play.className = m.type === "photo" ? "ph-icon" : "play";
    const lab = document.createElement("p");
    lab.className = "ph-label";
    lab.textContent = m.label;
    const hint = document.createElement("p");
    hint.textContent = m.type === "photo" ? "Photo coming soon" : "Video coming soon";
    box.append(play, lab, hint);
  });

  /* ---------- Current page tracking ---------- */
  let active = 0;
  const setActive = (i) => {
    active = i;
    current.textContent = pad(i + 1);
    dots.forEach((d, j) => d.setAttribute("aria-current", j === i ? "true" : "false"));
  };
  setActive(0);

  const pageObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("seen"); setActive(sections.indexOf(e.target)); }
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  sections.forEach((s) => pageObserver.observe(s));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.isIntersecting && e.target.classList.add("seen"));
  }, { threshold: 0.12 });
  sections.forEach((s) => revealObserver.observe(s));

  // Pages get their ids from this script, so a link like #page-8 is honored here
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target) {
    target.classList.add("seen");
    requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
  }

  /* ---------- Keyboard: one page at a time ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "IFRAME") return;
    let next = null;
    if (e.key === "ArrowDown" || e.key === "PageDown") next = Math.min(active + 1, total - 1);
    if (e.key === "ArrowUp" || e.key === "PageUp") next = Math.max(active - 1, 0);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = total - 1;
    if (next === null) return;
    e.preventDefault();
    sections[next].scrollIntoView({ block: "start" });
  });
}

(() => {
  "use strict";

  const S = window.SITE;
  const app = document.getElementById("app");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TIPOS = { personal: "Personal", encargo: "Encargo" };
  const bySlug = Object.fromEntries(S.proyectos.map((p) => [p.slug, p]));

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad2 = (n) => String(n).padStart(2, "0");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const img = (f, alt, attrs = "") =>
    `<img src="${esc(f.src)}" width="${f.w}" height="${f.h}" alt="${esc(f.alt || alt)}" ${attrs}>`;

  document.querySelectorAll("[data-nombre]").forEach((el) => (el.textContent = S.nombre));

  /* ================================================================
     Vistas: cada una devuelve { html, title, mount }.
     mount() se ejecuta tras pintar y puede devolver una función
     de limpieza.
     ================================================================ */

  function home() {
    const slides = S.portada
      .map((e) => ({ p: bySlug[e.proyecto], f: bySlug[e.proyecto]?.fotos[e.foto] }))
      .filter((s) => s.p && s.f);
    const first = slides[0];

    return {
      title: "",
      html: `
        <section class="home">
          <div class="home__inner">
            <a class="home__frame" href="#/proyecto/${first.p.slug}">
              ${slides.map((s, i) => img(s.f, s.p.titulo, i === 0 ? 'class="is-on"' : 'loading="lazy"')).join("")}
            </a>
            <p class="home__caption">${esc(first.p.titulo)}, ${first.p.año}</p>
          </div>
        </section>`,
      mount() {
        if (slides.length < 2) return;
        const frame = app.querySelector(".home__frame");
        const imgs = frame.querySelectorAll("img");
        const cap = app.querySelector(".home__caption");
        let i = 0;
        const t = setInterval(() => {
          imgs[i].classList.remove("is-on");
          i = (i + 1) % slides.length;
          imgs[i].classList.add("is-on");
          frame.href = `#/proyecto/${slides[i].p.slug}`;
          cap.style.opacity = 0;
          setTimeout(() => {
            cap.textContent = `${slides[i].p.titulo}, ${slides[i].p.año}`;
            cap.style.opacity = 1;
          }, 400);
        }, 5000);
        return () => clearInterval(t);
      },
    };
  }

  function work() {
    const cards = S.proyectos
      .map((p) => {
        const cover = p.portada || p.fotos[0];
        return `
          <a class="card" href="#/proyecto/${p.slug}" data-tipo="${p.tipo}">
            <div class="card__media">${img(cover, p.titulo, 'loading="lazy"')}</div>
            <span class="card__info"><span>${esc(p.titulo)}</span><span>${p.año}</span></span>
          </a>`;
      })
      .join("");

    return {
      title: "Trabajo",
      html: `
        <section class="work">
          <div class="filters" role="group" aria-label="Filtrar proyectos">
            <button type="button" data-f="" aria-pressed="true">Todo</button>
            <button type="button" data-f="personal" aria-pressed="false">Personal</button>
            <button type="button" data-f="encargo" aria-pressed="false">Encargos</button>
          </div>
          <div class="grid">${cards}</div>
        </section>`,
      mount() {
        const buttons = app.querySelectorAll(".filters button");
        const all = app.querySelectorAll(".card");
        buttons.forEach((b) =>
          b.addEventListener("click", () => {
            buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
            all.forEach((c) => (c.hidden = !!b.dataset.f && c.dataset.tipo !== b.dataset.f));
          })
        );
      },
    };
  }

  function project(slug) {
    const p = bySlug[slug];
    if (!p) return work();
    const n = S.proyectos.length;
    const next = S.proyectos[(S.proyectos.indexOf(p) + 1) % n];
    const total = p.fotos.length;

    const intro = `
      <article class="slide slide--text">
        <div>
          <h1 class="caps">${esc(p.titulo)}</h1>
          <p class="mute">${p.año} · ${TIPOS[p.tipo] || ""}</p>
        </div>
        <div class="texto">${(p.texto || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
        ${p.ficha?.length ? `<dl class="ficha">${p.ficha.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>` : ""}
        <p class="hint">Desliza →</p>
      </article>`;

    const photos = p.fotos
      .map((f, i) => `<figure class="slide slide--img">${img(f, `${p.titulo}, imagen ${i + 1} de ${total}`, i > 2 ? 'loading="lazy"' : "")}</figure>`)
      .join("");

    const end = `
      <article class="slide slide--end">
        <a href="#/proyecto/${next.slug}"><span>Siguiente proyecto</span><span>${esc(next.titulo)} →</span></a>
      </article>`;

    return {
      title: p.titulo,
      html: `
        <section class="project">
          <div class="track" tabindex="0" aria-label="${esc(p.titulo)}: imágenes, desplazamiento lateral">${intro}${photos}${end}</div>
          <div class="project__bar">
            <a href="#/trabajo">← Trabajo</a>
            <span class="counter" aria-live="polite"></span>
            <span class="arrows">
              <button type="button" data-dir="-1" aria-label="Anterior">←</button>
              <button type="button" data-dir="1" aria-label="Siguiente">→</button>
            </span>
          </div>
        </section>`,
      mount() {
        const track = app.querySelector(".track");
        const slides = [...track.children];
        const counter = app.querySelector(".counter");
        const [prevBtn, nextBtn] = app.querySelectorAll(".arrows button");
        const last = slides.length - 1;

        const current = () => {
          const max = track.scrollWidth - track.clientWidth;
          if (track.scrollLeft <= 2) return 0;
          if (track.scrollLeft >= max - 2) return last;
          const mid = track.scrollLeft + track.clientWidth / 2;
          let best = 0, dist = Infinity;
          slides.forEach((s, i) => {
            const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
            if (d < dist) { dist = d; best = i; }
          });
          return best;
        };

        // Mientras dura el desplazamiento suave recordamos a dónde vamos,
        // para que varias pulsaciones seguidas avancen varias imágenes.
        let pending = null, pendingTimer = 0;
        const goTo = (i) => {
          i = Math.max(0, Math.min(last, i));
          const s = slides[i];
          const left = i === 0 ? 0 : s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2;
          pending = i;
          clearTimeout(pendingTimer);
          pendingTimer = setTimeout(() => (pending = null), 900);
          track.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
        };
        const go = (dir) => goTo((pending ?? current()) + dir);
        track.addEventListener("scrollend", () => { pending = null; });

        const update = () => {
          const i = current();
          counter.textContent = i === 0 ? `${total} imágenes` : i === last ? "Fin" : `${pad2(i)} / ${pad2(total)}`;
          prevBtn.disabled = i === 0;
          nextBtn.disabled = i === last;
        };
        let raf = 0;
        track.addEventListener("scroll", () => {
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(update);
        }, { passive: true });
        update();

        // La rueda vertical del ratón mueve la galería en horizontal,
        // una imagen por gesto.
        let locked = false, unlockTimer = 0;
        track.addEventListener("wheel", (e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // trackpad lateral: nativo
          e.preventDefault();
          if (!locked && Math.abs(e.deltaY) > 3) {
            go(e.deltaY > 0 ? 1 : -1);
            locked = true;
          }
          clearTimeout(unlockTimer);
          unlockTimer = setTimeout(() => (locked = false), 200);
        }, { passive: false });

        app.querySelectorAll(".arrows button").forEach((b) =>
          b.addEventListener("click", () => go(Number(b.dataset.dir)))
        );
        track.querySelectorAll(".slide--img img").forEach((im) =>
          im.addEventListener("click", () => goTo(slides.indexOf(im.parentElement) + 1))
        );

        const onKey = (e) => {
          if (e.target.closest("input, textarea")) return;
          if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
          else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
          else if (e.key === "Escape") location.hash = "#/trabajo";
        };
        addEventListener("keydown", onKey);
        addEventListener("resize", update);
        return () => {
          removeEventListener("keydown", onKey);
          removeEventListener("resize", update);
          clearTimeout(unlockTimer);
          clearTimeout(pendingTimer);
        };
      },
    };
  }

  function about() {
    return {
      title: "Sobre mí",
      html: `
        <section class="about">
          <div>
            <div class="about__portrait">${img(S.retrato, `Retrato de ${S.nombre}`)}</div>
            <div class="bio">${S.bio.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          </div>
          <div class="cv">
            ${S.cv
              .map(
                (sec) => `
              <section>
                <h2>${esc(sec.apartado)}</h2>
                <ul>${sec.items.map(([y, t]) => `<li><span>${esc(y)}</span><span>${esc(t)}</span></li>`).join("")}</ul>
              </section>`
              )
              .join("")}
          </div>
        </section>`,
    };
  }

  function contact() {
    const c = S.contacto;
    const ig = c.instagram ? c.instagram.replace(/^@/, "") : "";
    return {
      title: "Contacto",
      html: `
        <section class="contact">
          <p class="contact__lead">${esc(c.texto)}</p>
          <dl>
            <dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd>
            ${ig ? `<dt>Instagram</dt><dd><a href="https://instagram.com/${esc(ig)}" target="_blank" rel="noopener">@${esc(ig)}</a></dd>` : ""}
            ${c.ciudad ? `<dt>Ciudad</dt><dd>${esc(c.ciudad)}</dd>` : ""}
          </dl>
        </section>`,
    };
  }

  /* ================================================================
     Router con transición suave entre apartados
     ================================================================ */
  const views = { "": home, trabajo: work, proyecto: project, sobre: about, contacto: contact };
  let cleanup = null;
  let seq = 0;
  let firstRender = true;

  async function route() {
    const my = ++seq;
    const [name = "", arg] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    const view = views[name] || home;
    const animate = !firstRender && !reduceMotion;

    if (animate) {
      app.classList.add("is-leaving");
      await wait(380);
      if (my !== seq) return; // el usuario ya ha ido a otro sitio
    }

    if (cleanup) { cleanup(); cleanup = null; }
    const v = view(arg);
    app.innerHTML = v.html;
    document.title = v.title ? `${v.title} — ${S.nombre}` : `${S.nombre} — ${S.disciplina}`;

    const active = name === "proyecto" ? "trabajo" : name;
    document.querySelectorAll(".nav a").forEach((a) =>
      a.dataset.route === active ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current")
    );

    window.scrollTo(0, 0);
    if (v.mount) cleanup = v.mount() || null;

    if (animate) {
      app.classList.replace("is-leaving", "is-entering");
      void app.offsetHeight; // fuerza el reflow para que la entrada se anime
      app.classList.remove("is-entering");
      app.focus({ preventScroll: true });
    }
    if (name === "proyecto") app.querySelector(".track")?.focus({ preventScroll: true });
    firstRender = false;
  }

  addEventListener("hashchange", route);
  route();
})();

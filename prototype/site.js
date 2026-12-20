// Shared by every page: header state, mobile menu, scroll progress, reveals.
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");
  if (!reduceMotion) root.classList.add("motion");
  window.COVE_SITE = { reduceMotion };

  /* ---------- Header: transparent over a hero, solid elsewhere ---------- */

  const header = document.querySelector("[data-header]");
  const hero = document.querySelector("[data-hero]");
  if (hero) {
    new IntersectionObserver(([entry]) => header.classList.toggle("is-solid", !entry.isIntersecting), {
      rootMargin: "-80px 0px 0px 0px",
    }).observe(hero);
  } else {
    header.classList.add("is-solid");
  }

  // Thin gold reading-progress line under the header.
  const progress = document.querySelector("[data-progress]");
  if (progress) {
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- Mobile / tablet menu ---------- */

  const toggle = document.querySelector("[data-menu-toggle]");
  const sheet = document.querySelector("[data-menu-sheet]");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".menu-toggle__label").textContent = open ? "Close" : "Menu";
    sheet.hidden = !open;
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", () => setMenu(sheet.hidden));
  sheet.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !sheet.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- Headings reveal word by word ---------- */

  // Screen readers get the heading text from aria-label; the split spans are hidden.
  document.querySelectorAll("[data-split]").forEach((el) => {
    const text = el.textContent.trim().replace(/\s+/g, " ");
    el.setAttribute("aria-label", text);
    el.innerHTML = text
      .split(" ")
      .map((word, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${word}</span></span>`)
      .join(" ");
  });

  /* ---------- Scroll reveals ---------- */

  const revealTargets = document.querySelectorAll("[data-reveal], [data-split], [data-reveal-group] > *");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  } else {
    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      [...group.children].forEach((child, i) => child.style.setProperty("--i", String(i)));
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ---------- Footer: beam, pointer glow, lit wordmark (after 21st.dev "Beam Wordmark Footer") ---------- */

  const footer = document.querySelector("[data-footer]");
  if (footer) {
    const wordBox = footer.querySelector("[data-footer-word]");
    const wordIn = footer.querySelector("[data-footer-word-in]");
    const letters = [...footer.querySelectorAll("[data-footer-letter]")];
    // Where the bottom edge cuts the wordmark, in em below the baseline. Negative cuts into the letters.
    const CUT = -0.06;

    // Reveal order: each label, then the items under it, 70ms apart; the letters follow on their own clock.
    let delay = 0;
    footer.querySelectorAll(".site-footer__label, .site-footer__top li, .site-footer__note, .site-footer__legal").forEach((el) => {
      el.style.setProperty("--d", `${(delay += 70)}ms`);
    });
    footer.querySelectorAll(".site-footer__lw").forEach((el, i) => el.style.setProperty("--d", `${260 + i * 75}ms`));

    // The baseline of the wordmark's real font, as a fraction of its size, read off a canvas.
    function baselineOf(font) {
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return 0.8;
      ctx.font = font;
      const m = ctx.measureText("Cove");
      const { fontBoundingBoxAscent: asc, fontBoundingBoxDescent: desc } = m;
      if (!(asc > 0) || !(desc >= 0)) return 0.8;
      return Math.min(1.2, Math.max(0.5, ((100 - asc - desc) / 2 + asc) / 100));
    }

    // Fit the wordmark to the column, crop it, then tell each letter where it sits inside the footer
    // so its slice of the light lines up with the sky behind it.
    function fitWord() {
      const target = wordIn.parentElement.clientWidth;
      wordIn.style.fontSize = "100px";
      const measured = wordIn.offsetWidth;
      if (!(measured > 0) || !(target > 0)) return;
      // A four-letter word would grow into a tower at full width, so cap it.
      const size = Math.min((100 * target) / measured, target * 0.42);
      wordIn.style.fontSize = `${size}px`;
      const style = getComputedStyle(wordIn);
      const baseline = baselineOf(`${style.fontWeight} 100px ${style.fontFamily}`);
      wordBox.style.height = `${Math.max(0, size * (baseline + CUT))}px`;

      const rect = footer.getBoundingClientRect();
      footer.style.setProperty("--rw", `${rect.width}px`);
      footer.style.setProperty("--rh", `${rect.height}px`);
      let top = 0;
      letters.forEach((letter, i) => {
        // offsetLeft/Top ignore the reveal translate, so the light is aligned while letters are still rising.
        let x = 0;
        let y = 0;
        for (let el = letter; el && el !== footer; el = el.offsetParent) {
          x += el.offsetLeft;
          y += el.offsetTop;
        }
        letter.style.setProperty("--x", `${x}px`);
        letter.style.setProperty("--y", `${y}px`);
        if (i === 0) top = y;
      });
      footer.style.setProperty("--top", `${top}px`);
      footer.style.setProperty("--bot", `${top + size * 0.92}px`);
    }
    let fitFrame = 0;
    const scheduleFit = () => {
      cancelAnimationFrame(fitFrame);
      fitFrame = requestAnimationFrame(fitWord);
    };
    fitWord();
    new ResizeObserver(scheduleFit).observe(footer);
    document.fonts?.ready.then(scheduleFit);

    // Letters hop when clicked.
    letters.forEach((letter) => {
      letter.addEventListener("click", () => {
        if (reduceMotion) return;
        letter.classList.remove("is-hop");
        void letter.offsetWidth; // restart the animation
        letter.classList.add("is-hop");
      });
      letter.addEventListener("animationend", () => letter.classList.remove("is-hop"));
    });

    // Pointer state stays out of the DOM until a frame writes it as CSS variables.
    const pointer = { u: 0.5, x: 0, y: 0, inside: false };
    const setLight = (b, px, py, g) => {
      footer.style.setProperty("--b", `${b.toFixed(2)}%`);
      footer.style.setProperty("--px", `${px.toFixed(1)}px`);
      footer.style.setProperty("--py", `${py.toFixed(1)}px`);
      footer.style.setProperty("--g", g.toFixed(3));
    };
    const trackPointer = (event) => {
      const rect = footer.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.u = rect.width ? pointer.x / rect.width : 0.5;
      pointer.inside = event.type !== "pointerleave";
      if (reduceMotion) setLight(58, pointer.x, pointer.y, pointer.inside ? 1 : 0);
    };
    footer.addEventListener("pointerenter", trackPointer);
    footer.addEventListener("pointermove", trackPointer);
    footer.addEventListener("pointerleave", trackPointer);

    const clampTo = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    // Two slow, unrelated waves, so the drift never visibly repeats.
    const drift = (t) => 58 + 9 * (0.7 * Math.sin(t * 0.21) + 0.3 * Math.sin(t * 0.077 + 1.3));
    // Frame-rate independent easing: k is the share of the gap closed per 1/60 s.
    const approach = (from, to, k, dt) => to + (from - to) * Math.pow(1 - k, clampTo(dt, 0, 0.1) * 60);

    let running = false;
    let raf = 0;
    const light = { b: 58, px: 0, py: 0, g: 0, t: performance.now() / 1000, last: performance.now() };
    function tick(now) {
      const dt = Math.min(0.1, (now - light.last) / 1000);
      light.last = now;
      light.t += dt;
      const idle = drift(light.t);
      // With the pointer inside, the beam leans toward it (30% to 82% across) but keeps a little of its drift.
      const target = pointer.inside ? (30 + 52 * clampTo(pointer.u, 0, 1)) * 0.75 + idle * 0.25 : idle;
      light.b = approach(light.b, target, 0.035, dt);
      light.px = approach(light.px, pointer.x, 0.16, dt);
      light.py = approach(light.py, pointer.y, 0.16, dt);
      light.g = approach(light.g, pointer.inside ? 1 : 0, 0.06, dt);
      setLight(light.b, light.px, light.py, light.g);
      raf = requestAnimationFrame(tick);
    }

    // Reveal once on first sight; the light only runs while the footer is on screen.
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) footer.classList.add("is-in");
      if (reduceMotion) return;
      if (entry.isIntersecting && !running) {
        running = true;
        light.last = performance.now();
        raf = requestAnimationFrame(tick);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }, { threshold: 0.12 }).observe(footer);
  }

  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();

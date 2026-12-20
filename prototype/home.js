(() => {
  const { buildSchedule, firstOpenSlots, dayFmt, longFmt } = window.COVE;
  const { reduceMotion } = window.COVE_SITE;

  /* ---------- Hero intro ---------- */

  // Waits for the fonts so the line masks measure the real serif, not the fallback.
  const startIntro = () => document.body.classList.add("is-loaded");
  if (document.fonts?.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(startIntro);
  } else {
    startIntro();
  }

  /* ---------- Hero video: pause control, and no autoplay for reduced motion ---------- */

  const video = document.querySelector("[data-hero-video]");
  const videoToggle = document.querySelector("[data-video-toggle]");
  function syncToggle() {
    const paused = video.paused;
    videoToggle.classList.toggle("is-paused", paused);
    videoToggle.setAttribute("aria-label", paused ? "Play background video" : "Pause background video");
  }
  // The video is a desktop-only backdrop (hidden by CSS on small screens), and it never
  // starts on its own for people who asked for less motion; the poster frame shows instead.
  const wide = window.matchMedia("(min-width: 960px)");
  const allowVideo = () => wide.matches && !reduceMotion;
  if (allowVideo()) {
    video.preload = "auto";
    video.play().catch(() => {});
  }
  wide.addEventListener("change", () => (allowVideo() ? video.play().catch(() => {}) : video.pause()));
  video.addEventListener("play", syncToggle);
  video.addEventListener("pause", syncToggle);
  videoToggle.addEventListener("click", () => (video.paused ? video.play().catch(() => {}) : video.pause()));
  // Don't spend battery decoding video nobody can see.
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && !video.paused) {
      video.dataset.autoPaused = "true";
      video.pause();
    } else if (entry.isIntersecting && video.dataset.autoPaused) {
      delete video.dataset.autoPaused;
      video.play().catch(() => {});
    }
  }).observe(video);
  syncToggle();

  /* ---------- Inside the studio: one panel open at a time ---------- */

  const panels = [...document.querySelectorAll("[data-panel]")];
  function activate(index, focus = false) {
    panels.forEach((panel, i) => {
      const active = i === index;
      panel.classList.toggle("is-active", active);
      panel.querySelector(".panel__btn").setAttribute("aria-expanded", String(active));
    });
    if (focus) panels[index].querySelector(".panel__btn").focus();
  }
  panels.forEach((panel, i) => {
    const btn = panel.querySelector(".panel__btn");
    btn.addEventListener("click", () => activate(i));
    btn.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      activate((i + step + panels.length) % panels.length, true);
    });
  });

  /* ---------- Hero open slots → booking page ---------- */

  const schedule = buildSchedule();
  const heroSlots = document.querySelector("[data-hero-slots]");
  firstOpenSlots(schedule, 3).forEach(({ day, time }, i) => {
    const li = document.createElement("li");
    li.style.setProperty("--i", String(i));
    const params = new URLSearchParams({ day: day.id, time });
    li.innerHTML = `<a class="slot" href="book.html?${params}" aria-label="Book ${longFmt.format(day.date)} at ${time}">
      <span class="slot__day">${dayFmt.format(day.date)}</span><span class="slot__time">${time}</span>
      <svg class="icon"><use href="#i-arrow"/></svg></a>`;
    heroSlots.append(li);
  });

  /* ---------- Before / after comparison ---------- */

  const compare = document.querySelector("[data-compare]");
  const handle = compare.querySelector(".compare__handle");
  let dragging = false;
  let touched = false;
  let sweepFrame = 0;

  function setPos(pct) {
    const value = Math.min(100, Math.max(0, pct));
    compare.style.setProperty("--pos", `${value}%`);
    handle.setAttribute("aria-valuenow", String(Math.round(value)));
    handle.setAttribute("aria-valuetext", `${Math.round(value)}% before`);
  }
  const posFromEvent = (event) => {
    const rect = compare.getBoundingClientRect();
    return ((event.clientX - rect.left) / rect.width) * 100;
  };
  const interrupt = () => {
    touched = true;
    cancelAnimationFrame(sweepFrame);
    compare.classList.remove("is-sweeping");
  };

  compare.addEventListener("pointerdown", (event) => {
    interrupt();
    dragging = true;
    compare.setPointerCapture(event.pointerId);
    compare.classList.add("is-dragging");
    setPos(posFromEvent(event));
  });
  compare.addEventListener("pointermove", (event) => {
    if (dragging) setPos(posFromEvent(event));
  });
  const stop = () => {
    dragging = false;
    compare.classList.remove("is-dragging");
  };
  compare.addEventListener("pointerup", stop);
  compare.addEventListener("pointercancel", stop);

  handle.addEventListener("keydown", (event) => {
    const now = Number(handle.getAttribute("aria-valuenow"));
    const step = event.shiftKey ? 10 : 2;
    const keys = { ArrowLeft: now - step, ArrowRight: now + step, Home: 0, End: 100 };
    if (event.key in keys) {
      event.preventDefault();
      interrupt();
      setPos(keys[event.key]);
    }
  });

  // One demonstration sweep the first time the study scrolls into view,
  // so visitors see it's draggable. Any interaction cancels it.
  if (!reduceMotion) {
    const keyframes = [50, 18, 82, 50];
    const duration = 2600;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const sweep = () => {
      const start = performance.now();
      compare.classList.add("is-sweeping");
      const frame = (now) => {
        if (touched) return;
        const t = Math.min(1, (now - start) / duration);
        const seg = Math.min(keyframes.length - 2, Math.floor(t * (keyframes.length - 1)));
        const local = ease(t * (keyframes.length - 1) - seg);
        setPos(keyframes[seg] + (keyframes[seg + 1] - keyframes[seg]) * local);
        if (t < 1) sweepFrame = requestAnimationFrame(frame);
        else compare.classList.remove("is-sweeping");
      };
      sweepFrame = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        io.disconnect();
        setTimeout(() => !touched && sweep(), 450);
      }
    }, { threshold: 0.6 });
    io.observe(compare);
  }

  /* ---------- Treatments: one open at a time, with a slow, pausable timer ---------- */

  const tx = document.querySelector("[data-tx]");
  const txItems = [...tx.querySelectorAll("[data-tx-item]")];
  const txFigures = [...tx.querySelectorAll("[data-tx-figure]")];
  const txToggle = tx.querySelector("[data-tx-toggle]");
  const txToggleLabel = tx.querySelector("[data-tx-toggle-label]");
  // The timer only runs on wide screens: on a phone the list is the whole section, and rows
  // opening by themselves would move the text someone is reading.
  const txWide = window.matchMedia("(min-width: 1000px)");
  const txState = { current: 0, stopped: reduceMotion, hovering: false, focused: false, inView: false };

  function openTreatment(index) {
    txState.current = index;
    txItems.forEach((item, i) => {
      const active = i === index;
      item.classList.toggle("is-active", active);
      item.querySelector(".tx__trigger").setAttribute("aria-expanded", String(active));
      item.querySelector(".tx__body").inert = !active;
    });
    txFigures.forEach((figure, i) => figure.classList.toggle("is-active", i === index));
  }

  function syncTimer() {
    const autoplay = txWide.matches && !txState.stopped;
    tx.classList.toggle("is-autoplay", autoplay);
    tx.classList.toggle("is-running", autoplay && txState.inView && !txState.hovering && !txState.focused);
    txToggle.hidden = reduceMotion || !txWide.matches;
    txToggle.classList.toggle("is-stopped", txState.stopped);
    txToggleLabel.textContent = txState.stopped ? "Play" : "Pause";
    txToggle.setAttribute("aria-label", txState.stopped ? "Play: open each treatment in turn" : "Pause: stop opening treatments automatically");
  }

  txItems.forEach((item, i) => {
    item.querySelector(".tx__trigger").addEventListener("click", () => {
      // Choosing a treatment means the visitor is in charge now: the timer stops for good.
      txState.stopped = true;
      openTreatment(i);
      syncTimer();
    });
    // The fill animation is the timer, so pausing it (hover, focus, off screen) pauses the countdown too.
    item.querySelector("[data-tx-progress]").addEventListener("animationend", () => {
      openTreatment((txState.current + 1) % txItems.length);
    });
  });
  txToggle.addEventListener("click", () => {
    txState.stopped = !txState.stopped;
    syncTimer();
  });
  // Only the list pauses the timer: pressing Play below it must actually start things moving.
  const txList = tx.querySelector(".tx__list");
  txList.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") { txState.hovering = true; syncTimer(); }
  });
  txList.addEventListener("pointerleave", () => { txState.hovering = false; syncTimer(); });
  txList.addEventListener("focusin", () => { txState.focused = true; syncTimer(); });
  txList.addEventListener("focusout", (event) => {
    if (!txList.contains(event.relatedTarget)) { txState.focused = false; syncTimer(); }
  });
  new IntersectionObserver(([entry]) => {
    txState.inView = entry.isIntersecting;
    syncTimer();
  }, { threshold: 0.4 }).observe(tx);
  txWide.addEventListener("change", syncTimer);
  openTreatment(0);
  syncTimer();

  /* ---------- Parallax (hero photo + experience photos) ---------- */

  if (!reduceMotion) {
    const layers = [...document.querySelectorAll("[data-parallax]")];
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      layers.forEach((el) => {
        const rect = el.parentElement.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const speed = Number(el.dataset.parallax);
        // Offset relative to the element's centre crossing the viewport centre.
        const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
        el.style.setProperty("--parallax", `${offset.toFixed(1)}px`);
      });
      const heroProgress = Math.min(1, window.scrollY / vh);
      document.documentElement.style.setProperty("--hero-scroll", heroProgress.toFixed(3));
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
})();

(() => {
  const { buildSchedule, treatments, dayFmt, longFmt } = window.COVE;
  const { reduceMotion } = window.COVE_SITE;
  const DAYS_PER_PAGE = 7;

  const form = document.querySelector("[data-booking]");
  const steps = [...form.querySelectorAll("[data-step]")];
  const schedule = buildSchedule(28);
  const monthFmt = new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric" });
  const weekdayFmt = new Intl.DateTimeFormat("en-AU", { weekday: "short" });

  const state = { interest: null, dayId: null, time: null, page: 0, open: 1 };

  /* ---------- Prefill from the home page (?interest= / ?day=&time=) ---------- */

  const params = new URLSearchParams(location.search);
  if (treatments.some((t) => t.id === params.get("interest"))) state.interest = params.get("interest");
  const preDay = schedule.find((d) => d.id === params.get("day"));
  if (preDay && preDay.times.some((t) => t.label === params.get("time") && !t.booked)) {
    state.dayId = preDay.id;
    state.time = params.get("time");
    state.page = Math.floor(schedule.indexOf(preDay) / DAYS_PER_PAGE);
    // Coming from a slot: the treatment is still unknown, so default to "Not sure yet".
    state.interest ??= "unsure";
  }

  /* ---------- Step 1: treatment options ---------- */

  treatments.forEach((t) => {
    const label = document.createElement("label");
    label.className = t.id === "unsure" ? "option option--wide" : "option";
    label.innerHTML = `<input type="radio" name="interest" value="${t.id}" ${state.interest === t.id ? "checked" : ""}>
      <span class="option__body"><span class="option__name">${t.name}</span><span class="option__line">${t.line}</span></span>
      <span class="option__mark" aria-hidden="true"><svg class="icon"><use href="#i-check"/></svg></span>`;
    label.querySelector("input").addEventListener("change", () => {
      state.interest = t.id;
      showError("interest", false);
      renderSummary();
    });
    form.querySelector(`[data-options="${t.group}"]`).append(label);
  });

  /* ---------- Step 2: calendar ---------- */

  const daysEl = form.querySelector("[data-days]");
  const timesEl = form.querySelector("[data-times]");
  const monthEl = form.querySelector("[data-month]");
  const pageCount = Math.ceil(schedule.length / DAYS_PER_PAGE);

  function renderDays() {
    const pageDays = schedule.slice(state.page * DAYS_PER_PAGE, (state.page + 1) * DAYS_PER_PAGE);
    const months = [...new Set(pageDays.map((d) => monthFmt.format(d.date)))];
    monthEl.textContent = months.join(" – ");
    form.querySelector('[data-week="-1"]').disabled = state.page === 0;
    form.querySelector('[data-week="1"]').disabled = state.page >= pageCount - 1;

    daysEl.querySelectorAll(".day").forEach((n) => n.remove());
    pageDays.forEach((day, i) => {
      const open = day.times.filter((t) => !t.booked).length;
      const label = document.createElement("label");
      label.className = "day";
      label.style.setProperty("--i", String(i));
      label.innerHTML = `<input type="radio" name="day" value="${day.id}" ${open ? "" : "disabled"} ${state.dayId === day.id ? "checked" : ""}
          aria-label="${longFmt.format(day.date)}, ${open ? `${open} times free` : "fully booked"}">
        <span class="day__body"><span class="day__wd">${weekdayFmt.format(day.date)}</span>
        <span class="day__num">${day.date.getDate()}</span>
        <span class="day__free">${open ? `${open} free` : "Full"}</span></span>`;
      label.querySelector("input").addEventListener("change", () => {
        state.dayId = day.id;
        state.time = null;
        renderTimes(true);
        renderSummary();
      });
      daysEl.append(label);
    });
  }

  function period(label) {
    const [h, rest] = label.split(":");
    let hour = Number(h) % 12;
    if (rest.endsWith("pm")) hour += 12;
    if (hour < 12) return "Morning";
    return hour < 17 ? "Afternoon" : "Evening";
  }

  function renderTimes(animate = false) {
    timesEl.innerHTML = "";
    const day = schedule.find((d) => d.id === state.dayId);
    if (!day) {
      timesEl.innerHTML = `<p class="times__empty">Pick a day to see the times.</p>`;
      return;
    }
    const groups = {};
    day.times.forEach((t) => (groups[period(t.label)] ??= []).push(t));
    Object.entries(groups).forEach(([name, times]) => {
      const group = document.createElement("fieldset");
      group.className = "times__group";
      group.innerHTML = `<legend class="times__label">${name}</legend>`;
      const row = document.createElement("div");
      row.className = "times__row";
      times.forEach((t, i) => {
        const label = document.createElement("label");
        label.className = "time";
        label.style.setProperty("--i", String(i));
        label.innerHTML = `<input type="radio" name="time" value="${t.label}" ${t.booked ? "disabled" : ""} ${state.time === t.label ? "checked" : ""}>
          <span>${t.label}${t.booked ? '<span class="visually-hidden"> (booked)</span>' : ""}</span>`;
        label.querySelector("input").addEventListener("change", () => {
          state.time = t.label;
          showError("slot", false);
          renderSummary();
        });
        row.append(label);
      });
      group.append(row);
      timesEl.append(group);
    });
    if (animate && !reduceMotion) {
      timesEl.classList.remove("is-entering");
      void timesEl.offsetWidth; // restart the stagger
      timesEl.classList.add("is-entering");
    }
  }

  form.querySelectorAll("[data-week]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.page = Math.min(pageCount - 1, Math.max(0, state.page + Number(btn.dataset.week)));
      daysEl.dataset.dir = btn.dataset.week;
      renderDays();
    });
  });

  /* ---------- Steps: open one at a time, completed ones collapse ---------- */

  const stepValue = {
    1: () => treatments.find((t) => t.id === state.interest)?.name,
    2: () => {
      const day = schedule.find((d) => d.id === state.dayId);
      return day && state.time ? `${longFmt.format(day.date)}, ${state.time}` : "";
    },
    3: () => String(new FormData(form).get("name") || "").trim(),
  };
  const stepValid = {
    1: () => Boolean(state.interest),
    2: () => Boolean(state.dayId && state.time),
  };

  function openStep(n, focus = true) {
    state.open = n;
    steps.forEach((step) => {
      const i = Number(step.dataset.step);
      const done = i < 3 ? stepValid[i]() : false;
      step.classList.toggle("is-open", i === n);
      step.classList.toggle("is-done", i !== n && done);
      step.querySelector("[data-step-value]").textContent = i !== n && done ? stepValue[i]() : "";
      step.querySelector(".step__body").inert = i !== n;
    });
    if (focus) {
      const step = steps[n - 1];
      step.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      setTimeout(() => step.querySelector("input:not(:disabled), button")?.focus({ preventScroll: true }), reduceMotion ? 0 : 450);
    }
  }

  form.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const n = Number(btn.dataset.next);
      if (!stepValid[n]()) {
        showError(n === 1 ? "interest" : "slot", true);
        focusProblem(n);
        return;
      }
      openStep(firstIncomplete(n + 1));
    });
  });
  form.querySelectorAll("[data-edit]").forEach((btn) => {
    btn.addEventListener("click", () => openStep(Number(btn.dataset.edit)));
  });

  function firstIncomplete(from = 1) {
    for (let i = from; i <= 2; i++) if (!stepValid[i]()) return i;
    return 3;
  }

  /* ---------- Live summary ---------- */

  const sum = {
    interest: document.querySelector('[data-sum="interest"]'),
    day: document.querySelector('[data-sum="day"]'),
    time: document.querySelector('[data-sum="time"]'),
  };
  const barText = document.querySelector("[data-bar-text]");
  const sumTitle = document.querySelector("[data-sum-title]");
  const sumLength = document.querySelector("[data-sum-length]");
  const sumFee = document.querySelector("[data-sum-fee]");
  const sumFeeNote = document.querySelector("[data-sum-fee-note]");

  // Until something is picked, show the consultation: it's what most people arrive to book.
  const chosenVisit = () => treatments.find((t) => t.id === state.interest) ?? treatments.find((t) => t.id === "unsure");

  function setSum(el, value) {
    const text = value || "Not chosen";
    if (el.textContent === text) return;
    el.textContent = text;
    el.classList.toggle("is-empty", !value);
    if (!reduceMotion && value) {
      el.classList.remove("is-changed");
      void el.offsetWidth;
      el.classList.add("is-changed");
    }
  }

  function renderSummary() {
    const day = schedule.find((d) => d.id === state.dayId);
    setSum(sum.interest, treatments.find((t) => t.id === state.interest)?.name);
    setSum(sum.day, day ? longFmt.format(day.date) : "");
    setSum(sum.time, state.time);
    const visit = chosenVisit();
    sumTitle.textContent = visit.group === "care" ? "Your check-up" : "Your consultation";
    sumLength.textContent = `${visit.minutes} minutes`;
    sumFee.textContent = visit.fee;
    sumFeeNote.textContent = visit.feeNote;
    barText.textContent = day && state.time ? `${dayFmt.format(day.date)} · ${state.time}` : "Choose a time";
  }

  /* ---------- Validation + submit ---------- */

  // The radio groups have one message for many inputs; every other message belongs to one field.
  function errorTargets(key) {
    if (key === "interest") return [...form.querySelectorAll('[name="interest"]')];
    if (key === "slot") return [...form.querySelectorAll('[name="day"]:not(:disabled), [name="time"]:not(:disabled)')];
    const field = form.elements[key];
    return field instanceof HTMLElement ? [field] : [];
  }

  function showError(key, visible) {
    const el = form.querySelector(`[data-error="${key}"]`);
    if (el) el.hidden = !visible;
    // Only reference the message while it shows: aria-describedby reads hidden text too.
    errorTargets(key).forEach((field) => {
      field.setAttribute("aria-invalid", visible ? "true" : "false");
      const ids = (field.getAttribute("aria-describedby") || "").split(" ").filter((id) => id && id !== el?.id);
      if (visible && el) ids.push(el.id);
      if (ids.length) field.setAttribute("aria-describedby", ids.join(" "));
      else field.removeAttribute("aria-describedby");
    });
  }

  // Where focus goes when a step can't continue: its first unanswered control, which now reads the error.
  function focusProblem(n) {
    const target = n === 1
      ? form.querySelector('[name="interest"]')
      : form.querySelector(state.dayId ? '[name="time"]:not(:disabled)' : '[name="day"]:not(:disabled)');
    target?.focus();
  }

  function validateDetails() {
    const data = new FormData(form);
    const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
    const checks = {
      name: String(data.get("name") || "").trim().length > 1,
      phone: /^(\+?61|0)4\d{8}$/.test(phone),
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") || "")),
      consent: data.get("consent") === "on",
    };
    let firstBad = null;
    Object.entries(checks).forEach(([key, ok]) => {
      showError(key, !ok);
      if (!ok && !firstBad) firstBad = key;
    });
    return firstBad;
  }

  form.querySelectorAll("input, textarea").forEach((el) => {
    el.addEventListener("input", () => {
      if (el.getAttribute("aria-invalid") === "true") showError(el.name, false);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    for (const n of [1, 2]) {
      if (!stepValid[n]()) {
        showError(n === 1 ? "interest" : "slot", true);
        openStep(n, false);
        steps[n - 1].scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        focusProblem(n);
        return;
      }
    }
    if (state.open !== 3) openStep(3, false);
    const bad = validateDetails();
    if (bad) {
      form.elements[bad].focus();
      return;
    }

    const buttons = document.querySelectorAll('[type="submit"][form="booking"]');
    const label = document.querySelector("[data-submit-label]");
    buttons.forEach((b) => (b.disabled = true));
    label.textContent = "Sending…";

    // Mock round-trip. Phase 2: a Server Action that validates with Zod and writes to the PMS.
    setTimeout(() => showConfirmation(), 900);
  });

  /* ---------- Confirmation ---------- */

  function showConfirmation() {
    const data = new FormData(form);
    const day = schedule.find((d) => d.id === state.dayId);
    const first = String(data.get("name")).trim().split(" ")[0];
    const confirm = document.querySelector("[data-confirm]");
    confirm.querySelector("[data-confirm-title]").textContent = `Thank you, ${first}.`;
    const visit = chosenVisit();
    confirm.querySelector("[data-confirm-text]").textContent =
      `We've got your request for ${longFmt.format(day.date)} at ${state.time}. We'll text ${String(data.get("phone")).trim()} within the hour to confirm it, during opening hours.`;
    const rows = [
      [visit.group === "care" ? "Visit" : "Consultation", visit.name],
      ["When", `${longFmt.format(day.date)}, ${state.time} (${visit.minutes} minutes)`],
      ["With", "Dr Amara Okafor"],
      ["Where", "Level 1, 12 Notts Avenue, Bondi Beach"],
    ];
    confirm.querySelector("[data-confirm-details]").innerHTML = rows
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    confirm.querySelector("[data-ics]").href = icsUrl(day.date, state.time, visit);

    document.querySelector("[data-book-layout]").hidden = true;
    document.querySelector(".book-head").hidden = true;
    document.querySelector("[data-book-bar]").hidden = true;
    confirm.hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => confirm.classList.add("is-in"));
    confirm.focus();
  }

  const sydneyParts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney", hourCycle: "h23",
    year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
  });

  // How far Sydney's clock is ahead of UTC at a given instant (it changes with daylight saving).
  function sydneyOffset(ms) {
    const p = Object.fromEntries(sydneyParts.formatToParts(new Date(ms)).map(({ type, value }) => [type, Number(value)]));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute) - ms;
  }

  function sydneyTime(date, hour, minute) {
    const wall = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate(), hour, minute);
    // Second pass picks the right offset on the night the clocks change.
    return new Date(wall - sydneyOffset(wall - sydneyOffset(wall)));
  }

  function icsUrl(date, time, visit) {
    const [h, rest] = time.split(":");
    let hour = Number(h) % 12;
    if (rest.endsWith("pm")) hour += 12;
    const start = sydneyTime(date, hour, Number(rest.slice(0, 2)));
    const end = new Date(start.getTime() + visit.minutes * 60000);
    const stamp = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cove Dental//Booking//EN", "BEGIN:VEVENT",
      `UID:${stamp(start)}@cove-dental.example`, `DTSTAMP:${stamp(new Date())}`,
      `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
      `SUMMARY:${visit.name} at Cove Dental`, "LOCATION:Level 1\\, 12 Notts Avenue\\, Bondi Beach NSW 2026",
      `DESCRIPTION:${visit.minutes}-minute ${visit.group === "care" ? "visit" : "consultation"} with Dr Amara Okafor.`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    return URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  }

  /* ---------- Initial render ---------- */

  renderDays();
  renderTimes();
  renderSummary();
  openStep(firstIncomplete(), false);
})();

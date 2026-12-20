// Mock data for the prototype. In Next.js this becomes GET /api/slots, backed by
// the practice-management system, and the treatments come from the CMS.
(() => {
  const sessions = {
    // 0 = Sunday. Matches the opening hours shown on the site.
    1: ["8:30am", "10:00am", "11:30am", "2:00pm", "3:30pm", "5:30pm"],
    2: ["8:30am", "10:00am", "11:30am", "2:00pm", "3:30pm", "5:30pm"],
    3: ["8:30am", "10:00am", "11:30am", "2:00pm", "3:30pm", "5:30pm"],
    4: ["8:30am", "10:00am", "11:30am", "2:00pm", "3:30pm", "5:30pm"],
    5: ["8:30am", "10:00am", "11:30am", "2:00pm", "3:30pm"],
    6: ["9:00am", "10:30am", "12:00pm"],
  };
  // Public holidays the studio is closed (MM-DD).
  const closed = ["12-25", "12-26", "01-01", "01-26"];

  // Deterministic "already booked" pattern so the mock looks lived-in.
  const isBooked = (dayIndex, timeIndex) => (dayIndex * 7 + timeIndex * 3) % 5 === 0;

  const pad = (n) => String(n).padStart(2, "0");
  // Local date parts, not toISOString(): that is UTC and lands a day early in Sydney.
  const toId = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  function buildSchedule(daysAhead = 21) {
    const days = [];
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    // Start tomorrow: same-day bookings go through the phone line.
    for (let i = 1; days.length < daysAhead && i < 60; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      const times = sessions[date.getDay()];
      if (!times || closed.includes(`${pad(date.getMonth() + 1)}-${pad(date.getDate())}`)) continue;
      const dayIndex = days.length;
      days.push({
        id: toId(date),
        date,
        times: times.map((label, t) => ({ label, booked: isBooked(dayIndex, t) })),
      });
    }
    return days;
  }

  function firstOpenSlots(schedule, count) {
    const out = [];
    for (const day of schedule) {
      for (const t of day.times) {
        if (!t.booked) out.push({ day, time: t.label });
        if (out.length === count) return out;
      }
    }
    return out;
  }

  // Two kinds of visit. Treatment questions start with the $250 consultation; everyday care is booked
  // directly, with its own fee and length. The credit wording matches the fees section word for word.
  const CONSULT = {
    group: "consult", minutes: 45, fee: "$250",
    feeNote: "Comes off your first treatment if you go ahead within six months",
  };
  const treatments = [
    { id: "veneers", name: "Porcelain veneers", line: "Reshape and refine the front teeth.", ...CONSULT },
    { id: "implants", name: "Dental implants", line: "Replace one or more missing teeth.", ...CONSULT },
    { id: "invisalign", name: "Invisalign", line: "Straighten teeth with clear aligners.", ...CONSULT },
    { id: "whitening", name: "Teeth whitening", line: "Lift stains safely, in the chair or at home.", ...CONSULT },
    { id: "unsure", name: "Not sure yet", line: "Talk it through with Dr Okafor first.", ...CONSULT },
    {
      id: "checkup", name: "Check-up & clean", line: "Exam, X-rays if due, and a gentle hygiene clean.",
      group: "care", minutes: 60, fee: "from $240", feeNote: "HICAPS on the day, so you only pay the gap",
    },
    {
      id: "child", name: "Children\u2019s check-up", line: "For children and teens, with a parent or carer.",
      group: "care", minutes: 30, fee: "from $120", feeNote: "Ask us about the Child Dental Benefits Schedule",
    },
  ];

  window.COVE = {
    buildSchedule,
    firstOpenSlots,
    treatments,
    dayFmt: new Intl.DateTimeFormat("en-AU", { weekday: "short", day: "numeric", month: "short" }),
    longFmt: new Intl.DateTimeFormat("en-AU", { weekday: "long", day: "numeric", month: "long" }),
  };
})();

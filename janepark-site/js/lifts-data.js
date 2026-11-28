/* =========================================================
   YOUR MEET DATA: the only file you edit after a new meet.
   Source: OpenPowerlifting CSV (openpowerlifting.org/u/janepark → "Download CSV")
   and powerliftingtrends.com/lifter?id=37469606.
   All weights in KG; the page converts to lb.
   Attempts: positive = made, negative = missed, null = not taken.
   Last updated: Nov 27, 2026
   ========================================================= */
window.LIFT_DATA = {
  lifter: {
    name: "Jane Park",
    sex: "F",
    equipment: "Raw",
    weightClassKg: 75,          // USAPL 75 kg = 165 lb class
    division: "Junior",
    startedPowerlifting: "2026",
    openpowerlifting: "https://www.openpowerlifting.org/u/janepark",
    powerliftingtrends: "https://powerliftingtrends.com/lifter?id=37469606"
  },

  // Newest first.
  meets: [
    {
      date: "2026-11-14",
      name: "NorCal Novice Open II",
      federation: "USAPL",
      location: "California",
      division: "FR-Jr",
      bodyweightKg: 72.2,
      place: 1,
      squat:    [105, 112.5, 120],
      bench:    [60, -65, -65],
      deadlift: [-132.5, 132.5, 137.5],
      best: { squat: 120, bench: 60, deadlift: 137.5 },
      totalKg: 317.5,
      dots: 315.62,
      wilks: 309.32,
      goodlift: 64.20
    },
    {
      date: "2026-07-26",
      name: "California Open II",
      federation: "100% RAW",
      location: "Santa Clara, CA",
      division: "Juniors 20-24",
      bodyweightKg: 72.05,
      place: 1,
      // Individual attempts weren't published for this meet.
      squat: null, bench: null, deadlift: null,
      fourthAttempt: { squat: 115 },
      best: { squat: 112.5, bench: 60, deadlift: 132.5 },
      totalKg: 305,
      dots: 303.54,
      wilks: 297.55,
      goodlift: 61.74
    }
  ],

  // Training (gym) PRs, shown as a marker on the bars. Not meet results.
  gymPRs: {
    squatKg: 120.2,      // 265 lb
    benchKg: 65.8,       // 145 lb
    deadliftKg: 147.4,   // 325 lb, Oct 11, 2026
    note: "Deadlift PR of 325 lb on Oct 11, 2026, six months after I started powerlifting."
  },

  // From powerliftingtrends.com (snapshot, Nov 2026). Totals in lb as published there.
  projection: [
    { label: "+1 year",  by: "Nov 2027", totalLb: 756.2, low: 724.5, high: 792.2 },
    { label: "+2 years", by: "Nov 2028", totalLb: 796.8, low: 753.6, high: 846.0 },
    { label: "+3 years", by: "Nov 2029", totalLb: 823.6, low: 770.5, high: 884.5 }
  ],
  cohort: {
    size: 9872,
    blurb: "lifters were at a similar point (about 2 full-power meets in, around 316 Dots, my age or older). Share who went on to reach each Dots score within 5 years:",
    milestones: [
      { dots: 350, pct: 18.1 },
      { dots: 375, pct: 7.9 },
      { dots: 400, pct: 3.2 },
      { dots: 425, pct: 1.2 }
    ]
  }
};

import type { Mystery } from "@/lib/types";

/**
 * Third exploration line: the 1977 Wow! signal —
 * a narrowband radio transient that still has no consensus explanation.
 */
export const wowSignal: Mystery = {
  slug: "wow-signal",
  title: "The Wow! signal",
  subtitle:
    "Seventy-two seconds of narrowband radio in 1977 — hydrogen-line neighbor, never cleanly repeated, still unexplained",
  domain: "astronomy",
  status: "open",
  startedAt: "1977",
  tags: [
    "seti",
    "radio-astronomy",
    "wow-signal",
    "transient",
    "fermi-adjacent",
  ],
  summary:
    "On 15 August 1977, Ohio State’s Big Ear radio telescope recorded a strong, narrowband signal near the 21-cm hydrogen line. Volunteer Jerry Ehman circled the printout and wrote “Wow!” No equally convincing re-detection has locked down the source. Explanations fork across technology of the era, natural astrophysics, and the extraterrestrial hypothesis — each with real problems.",
  whyHere:
    "An empirical open mystery with structured hypothesis space, not a pure mathematical conjecture. Adjacent Fermi / Drake reasoning is conceptual; the live object is one stubborn observation.",
  mathlabUrl: "https://mathlab.drummerduck.com",
  mathlabLabel: "Math Lab — for formal open problems",
  rootId: "root",
  nodes: [
    {
      id: "root",
      title: "What was the Wow! signal?",
      summary:
        "Account for a ~72s narrowband radio transient detected by Big Ear in 1977 near 1420 MHz.",
      body: "Big Ear surveyed the sky with a fixed horn and Earth's rotation (drift-scan). Intensity was printed as alphanumeric codes; one sequence rose and fell over about 72 seconds — consistent with a point source drifting through the telescope beam — peaking at a ratio that made Ehman write “Wow!” in the margin.\n\nCoordinates were reported toward Sagittarius (two possible beams complicate exact sky position). Frequency was near the protected hydrogen line, long favored in SETI as a natural “hailing channel.”\n\nThe mystery is not that a blip happened. Radio astronomy is full of blips. The mystery is the combination of narrowband character, intensity, beam-shaped duration, frequency neighborhood, and the failure of easy terrestrial dismissal — plus the failure of easy confirmation.",
      status: "root",
      tags: ["observation", "big-ear"],
      openQuestions: [
        "Exact sky position (which feed horn)?",
        "Exactly how narrowband, given the instrument?",
        "Why no equally strong repeat?",
      ],
    },
    {
      id: "instrument",
      title: "What the instrument could actually see",
      summary:
        "Drift-scan geometry, dual horns, and coarse spectroscopy bound every interpretation.",
      body: "Big Ear did not track the source. The 72-second envelope matches the antenna pattern for a distant point-like emitter as the sky drifted past. That already kills many “local glitch lasting arbitrarily long” stories — unless the glitch somehow mimicked the beam shape.\n\nTwo feed horns produced two possible coordinates. Frequency resolution was limited: “near the hydrogen line” is not a precision radial-velocity measurement. Any theory that needs sub-kHz fine structure or perfect polarization data is overclaiming the instrument.\n\nGood exploration practice: steelman the detection, then list which degrees of freedom were never measured.",
      status: "promising",
      weight: 80,
      tags: ["instrument", "beam", "method"],
      findings: [
        "Beam-shaped duration is a real constraint, not folklore.",
        "Positional ambiguity is structural, not a minor footnote.",
      ],
    },
    {
      id: "terrestrial",
      title: "Fork: terrestrial / human technology",
      summary:
        "Aircraft, satellites, ground transmitters, reflections — the default class for weird radio events.",
      body: "Human transmitters dominate the radio sky in clever ways: harmonics, intermodulation, reflections off space debris, military tests, and poorly documented satellites. A terrestrial hypothesis is the correct Bayesian starting point.\n\nTension: many simple RFI stories struggle with the beam-shaped 72s profile and with surveys of known transmitters at the time. That does not prove non-terrestrial origin; it means the easy RFI dismissals need a mechanism that *looks* like a sidereal point source for one transit.\n\nRecent popular claims (e.g. comet-related) have been debated and often do not fit the original data well. The terrestrial fork remains open but not “already solved by a blog post.”",
      status: "active",
      weight: 50,
      tags: ["rfi", "satellites", "comets"],
      openQuestions: [
        "Is there a documented 1977 emitter geometry that reproduces the printout?",
      ],
    },
    {
      id: "natural-astro",
      title: "Fork: natural astrophysical source",
      summary:
        "Masers, scintillation, transient plasma processes — natural, but narrowband strong bursts are not free.",
      body: "Natural radio astronomy includes OH masers, pulsars, fast radio bursts (discovered much later), and propagation effects. The Wow! event’s reported narrowband character near 1420 MHz is awkward for many broadband natural processes, while hydrogen itself is a line — so “near HI” invites both SETI romance and natural-line speculation.\n\nA natural theory needs a source class that can be bright, brief (as seen through a drift beam), and non-repeating on the cadences people checked — or a rare propagation path that has not recurred for Big Ear’s successors.",
      status: "open",
      weight: 35,
      tags: ["astrophysics", "masers", "propagation"],
      findings: [
        "Natural is not the same as easy; the spectrum matters.",
      ],
    },
    {
      id: "seti",
      title: "Fork: extraterrestrial technology",
      summary:
        "The romantic hypothesis: a narrowband beacon near the hydrogen line. Predictive power is limited without a repeat.",
      body: "SETI deliberately watched the hydrogen-line neighborhood because independent engineering cultures might meet there. Wow! sits almost perfectly on that cultural prior — which is a reason for excitement *and* for selection bias.\n\nFor the ETI fork to become science rather than lore, it needs either:\n1. A repeat with better instrumentation, or\n2. Multi-messenger / multi-site coincidence rules that exclude terrestrial classes, or\n3. A population of similar events with extragalactic or otherwise non-local statistics.\n\nOne beautiful non-repeating event is a hypothesis generator, not a discovery of neighbors.",
      status: "open",
      weight: 25,
      tags: ["seti", "beacon", "hydrogen-line"],
      findings: [
        "Hydrogen-line preference is shared by human SETI strategy — circularity risk.",
      ],
      openQuestions: [
        "What would a decisive confirmation observation look like in 2020s hardware?",
      ],
    },
    {
      id: "non-repeat",
      title: "The non-repetition problem",
      summary:
        "Decades of revisits have not produced a consensus twin event from the same sky patch.",
      body: "Many teams have re-observed the Wow! coordinates with more sensitive equipment. The absence of a matching ongoing beacon kills continuous-transmitter stories. It does not kill one-off bursts, intermittent beacons, or moving sources.\n\nNon-repetition is often misread as “debunked.” Correctly read, it prunes the hypothesis tree: whatever it was, it was not a persistent radio lighthouse on a short duty cycle aimed at us forever.",
      status: "active",
      weight: 70,
      tags: ["follow-up", "negative-evidence"],
      findings: [
        "Prunes continuous ETI beacons and steady astrophysical sources in that direction.",
      ],
    },
    {
      id: "data-archeology",
      title: "Data archaeology & reanalysis",
      summary:
        "Original printouts, coordinate reconstructions, and modern digital re-reductions still matter.",
      body: "Like Satoshi’s marketplace fossil, progress may come from re-examining primary artifacts: the exact printout encoding, horn assignment, frequency calibration, and contemporaneous RFI logs. Several modern papers re-reduce coordinates and intensity scales; disagreement among reconstructions is itself informative.\n\nThis fork is methodological: treat Wow! as a historical scientific instrument problem, not only as a mythic SETI parable.",
      status: "promising",
      weight: 75,
      tags: ["archives", "calibration", "history-of-science"],
      openQuestions: [
        "Are there still unexamined Big Ear logs around the event window?",
      ],
    },
    {
      id: "fermi-link",
      title: "Adjacent: Fermi quiet vs. one blip",
      summary:
        "A single ambiguous event does not resolve the Fermi paradox — but it shows how thin the empirical SETI record is.",
      body: "Popular conversation often inflates Wow! into proof of cosmic company or dismisses it as nothing. Both moves skip the actual structure of the evidence. The Fermi question (“where is everybody?”) is a population argument; Wow! is one light curve on one day from one telescope.\n\nHealthy exploration keeps the scales separate: improve the single-event forensics without smuggling galactic sociology into a 72-second printout.",
      status: "active",
      weight: 40,
      tags: ["fermi", "meta", "seti-policy"],
      findings: [
        "Category error: one transient ≠ census of civilizations.",
      ],
    },
    {
      id: "claim-hygiene",
      title: "Claim hygiene (comet episode & friends)",
      summary:
        "High-visibility “solved” announcements need mechanism + fit to original bandpass and beam — most fail.",
      body: "Periodic media cycles announce that Wow! was a comet, a secret plane, or a computer error. Some proposals are serious enough to test; many are vibes. The evaluation checklist is stable:\n\n1. Does it reproduce the 72s beam envelope?\n2. Does it match frequency behavior within Big Ear’s channels?\n3. Is the putative source actually where the horns pointed?\n4. Is there independent archival evidence of that emitter that day?\n\nExploration graphs help here: dead-end claims should stay visible as labeled prunings, not vanish until the next press cycle revives them.",
      status: "promising",
      weight: 65,
      tags: ["method", "media", "debunking"],
      findings: [
        "Keep a public ledger of failed explanations with reasons.",
      ],
    },
    {
      id: "next-obs",
      title: "What would close a fork?",
      summary:
        "Decisive progress is either a class of repeats with modern spectra or a documented terrestrial mechanism that fits all constraints.",
      body: "Closure conditions differ by branch:\n\n- **Terrestrial**: a reconstructed emitter path that matches intensity, time, and coordinates.\n- **Natural**: a source class with observed analogs and a reason for non-repeat at those coordinates.\n- **ETI**: multi-site detection of a similar narrowband event with localization excluding Earth tech.\n\nUntil then, honesty is a posterior spread — not a single named answer. The value of the graph is preventing premature collapse to the most cinematic node.",
      status: "open",
      weight: 85,
      tags: ["criteria", "future-work"],
    },
  ],
  edges: [
    { from: "root", to: "instrument", kind: "leads-to", label: "what we measured" },
    { from: "root", to: "terrestrial", kind: "forks-to", label: "human tech" },
    { from: "root", to: "natural-astro", kind: "forks-to", label: "natural" },
    { from: "root", to: "seti", kind: "forks-to", label: "ETI" },
    { from: "instrument", to: "non-repeat", kind: "leads-to", label: "follow-ups" },
    { from: "instrument", to: "data-archeology", kind: "leads-to", label: "re-reduce" },
    { from: "terrestrial", to: "claim-hygiene", kind: "leads-to", label: "test claims" },
    { from: "natural-astro", to: "claim-hygiene", kind: "leads-to", label: "test claims" },
    { from: "seti", to: "non-repeat", kind: "undermines", label: "no beacon" },
    { from: "seti", to: "fermi-link", kind: "leads-to", label: "don't overclaim" },
    { from: "non-repeat", to: "next-obs", kind: "leads-to", label: "closure criteria" },
    { from: "data-archeology", to: "next-obs", kind: "leads-to", label: "better priors" },
    { from: "claim-hygiene", to: "next-obs", kind: "supports", label: "standards" },
    { from: "terrestrial", to: "data-archeology", kind: "supports", label: "find the emitter" },
  ],
};

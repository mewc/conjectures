import type { Mystery } from "@/lib/types";

/**
 * Second exploration line: the Voynich Manuscript as a branching
 * language / authorship / purpose graph — a non-math mystery with
 * deep open forks that reward structured exploration.
 */
export const voynich: Mystery = {
  slug: "voynich-manuscript",
  title: "The Voynich Manuscript",
  subtitle:
    "Cipher, natural language, constructed tongue, or elaborate hoax? Carbon-dated parchment, unreadable text, and a century of dead ends",
  domain: "linguistics",
  status: "open",
  startedAt: "1912 (modern rediscovery)",
  tags: [
    "voynich",
    "cipher",
    "linguistics",
    "medieval",
    "manuscript",
    "authorship",
  ],
  summary:
    "A ~240-page illustrated codex written in an unknown script, filled with unidentifiable plants, astronomical diagrams, and nude figures in green baths. Radiocarbon dating places the parchment in the early 15th century. No widely accepted decipherment exists. Every major explanatory fork remains open — and several popular “solutions” fail basic checks.",
  whyHere:
    "Not a formal math conjecture, but a multi-branch open problem at the intersection of linguistics, cryptography, history, and materials science. Statistical structure invites computational attack without requiring a single closed-form theorem.",
  rootId: "root",
  nodes: [
    {
      id: "root",
      title: "What is the Voynich Manuscript?",
      summary:
        "Explain the script, language, authorship, and purpose of Beinecke MS 408.",
      body: "The Voynich Manuscript (Yale, Beinecke Rare Book & Manuscript Library, MS 408) is written left-to-right in an unknown alphabet conventionally called “Voynichese.” Illustrations suggest herbal, astronomical/astrological, biological, cosmological, and pharmaceutical sections, plus recipes.\n\nWilfrid Voynich acquired it in 1912. Earlier provenance traces (imperfectly) through Rudolf II’s court and Jesuit collections. Radiocarbon dating of the vellum clusters in the early 1400s — a hard constraint that kills many romantic late-author theories unless one posits blank-parchment hoarding or deliberate antique faking with period materials.\n\nThe core problem is not one question but a bundle: script encoding, underlying language (if any), author community, and intended function.",
      status: "root",
      tags: ["manuscript", "beinecke"],
      openQuestions: [
        "Is there linguistic content at all?",
        "One author or a workshop?",
        "Working manual, fraud, or art object?",
      ],
    },
    {
      id: "materials",
      title: "Materials & dating constraint",
      summary:
        "Early-15th-century European parchment is a strong prior; ink and pigment studies further bound the production story.",
      body: "Multi-lab radiocarbon results on parchment samples center on the first decades of the 1400s. That does not automatically date the ink or the binding, but it sharply limits “modern forgery on modern vellum” stories and many 16th–17th century celebrity-author theories unless they invent elaborate material-reuse plots.\n\nMaterials work is one of the few forks that has actually *closed* options rather than only spawning new ones. Any serious theory must explain period-consistent production in (most likely) central Europe.",
      status: "promising",
      weight: 75,
      tags: ["c14", "codicology", "constraint"],
      findings: [
        "Parchment age is among the strongest hard facts in the case.",
        "“Famous later polymath wrote it” theories need extra machinery.",
      ],
    },
    {
      id: "stat-structure",
      title: "Statistical structure of the text",
      summary:
        "Word-length distributions, conditional character patterns, and section-wise vocabulary shifts look language-like — but also like clever gibberish generators.",
      body: "Voynichese shows strong positional character preferences, limited alphabet size, word-length curves that roughly resemble natural language, and topic-like vocabulary differences across illustrated sections.\n\nThis is double-edged:\n- **Pro-language**: hard to get “for free” from pure random typing.\n- **Pro-hoax/generator**: medieval and modern pseudo-language methods (and some cipher systems) can induce similar regularities.\n\nLine effects, repeating “labels” near drawings, and strange resistance to standard cryptanalysis keep this fork lively. Statistics alone have not forced a unique solution class.",
      status: "active",
      weight: 65,
      tags: ["statistics", "nlp", "structure"],
      openQuestions: [
        "Which generator models fit as well as natural-language models?",
        "Are section differences topical or encipherment-regime changes?",
      ],
    },
    {
      id: "cipher-fork",
      title: "Fork: ciphertext of a known language",
      summary:
        "Classical and verbose ciphers have been proposed for decades; none has produced a reproducible plaintext that unlocks the whole book.",
      body: "If Voynichese is a cipher, candidates include simple substitution (basically ruled out), verbose/null-heavy systems, steganographic encoding into artificial “words,” and more exotic Renaissance methods projected backward onto 15th-century materials.\n\nThe recurring failure mode: a claimed key yields suggestive fragments, then collapses under longer passages, independent verification, or circular reading of illustrations. A successful cipher theory must scale across sections and produce consistent morphology/syntax — not a handful of plant-name coincidences.",
      status: "open",
      weight: 40,
      tags: ["cipher", "cryptanalysis"],
      findings: [
        "Simple monoalphabetic substitution is a dead end.",
        "Public “I’ve solved it” announcements have a near-perfect false-positive rate.",
      ],
    },
    {
      id: "natural-lang",
      title: "Fork: unknown or obscure natural language",
      summary:
        "An ordinary language in an invented script — or a poorly attested dialect — remains possible but unproven.",
      body: "Perhaps someone wrote a natural language (Romance, Germanic, Slavic, Semitic, East Asian — all have been proposed) in a private alphabet. Illustration labels would then be ordinary nouns; repeating formulas might be boilerplate medical/herbal phrasing.\n\nProblems: no consensus language family has absorbed the full glyph statistics; proposed readings rarely survive outside their proposer’s method. Without a bilingual or a large consistent lexicon, this fork stays underdetermined.",
      status: "open",
      weight: 35,
      tags: ["linguistics", "natural-language"],
      openQuestions: [
        "Would a large multilingual alignment search beat human cherry-picking?",
      ],
    },
    {
      id: "conlang",
      title: "Fork: constructed language",
      summary:
        "A designed philosophical or private language could explain regularity without mapping to any living tongue.",
      body: "Medieval and early modern Europe experimented with a priori languages and symbolic systems. A constructed language (or highly systematic artificial jargon) could produce Voynichese’s regularities while remaining undecipherable without the design document.\n\nThis fork is hard to falsify — which is both its appeal and its weakness. It predicts internal consistency more than external translation. Progress would look like a compact generative grammar that covers the corpus better than cipher-of-Latin models, plus a plausible intellectual context for inventing it in the early 1400s.",
      status: "open",
      weight: 30,
      tags: ["conlang", "philosophy-of-language"],
    },
    {
      id: "hoax",
      title: "Fork: hoax / glossolalia / nonsense",
      summary:
        "Meaningful-looking nonsense for sale, prestige, or mystique — possibly with semi-algorithmic generation.",
      body: "If the manuscript was made to impress a patron or buyer, the optimal product is text that *looks* deep: repeated “words,” section structure, scientific drawings, recipe-like endings. A skilled scribe using tables, wheels, or memorized patterns could generate pages quickly.\n\nModern experiments show people can invent Voynich-like text with surprising statistical depth. The hoax fork must still explain labor cost, materials quality, and why the product is *this* coherent. “Total random scribble” is weaker than “structured nonsense.”",
      status: "promising",
      weight: 45,
      tags: ["hoax", "generator", "market"],
      findings: [
        "Coexists with partial-meaning theories (meaningful drawings, empty text).",
      ],
    },
    {
      id: "authorship",
      title: "Authorship candidates",
      summary:
        "Roger Bacon fantasies faded under C14; courtly and monastic workshop models fit materials better than lone modern genius myths.",
      body: "Popular culture loves a famous author. Hard dating undercuts many late celebrities. More sober models: a small scriptorium or medical/astrological workshop in early-15th-century Europe producing a practical or prestige object.\n\nAuthorship may be the wrong bottleneck. Identifying *purpose* and *encoding class* might identify the community faster than naming a single hand.",
      status: "weak",
      weight: 25,
      tags: ["authorship", "provenance"],
      findings: [
        "Name-hunting without a decipherment is mostly narrative.",
      ],
    },
    {
      id: "illustrations",
      title: "Illustration as evidence",
      summary:
        "Unidentifiable plants and odd astronomy may be symbolic, distorted, or invented — each reading changes which text fork is plausible.",
      body: "If plants are real but stylized, herbal-language theories gain weight. If plants are imaginary, pharmaceutical “content” may be decorative. Astronomical pages have been read as real sky, as occult diagrams, and as pure ornament.\n\nCross-linking illustration clusters with glyph vocabulary (labels near drawings) is one of the more empirical ongoing approaches: even without full decipherment, consistent label–image structure would constrain the nonsense generator story.",
      status: "active",
      weight: 50,
      tags: ["iconography", "botany", "astronomy"],
      openQuestions: [
        "Do repeated labels near similar drawings form a stable lexicon?",
      ],
    },
    {
      id: "compute-attack",
      title: "Computational attack surface",
      summary:
        "Open corpora, transcription standards, and ML make this a living research program — still short of a consensus plaintext.",
      body: "Unlike pure historical riddles with no digital trace, Voynich has multiple public transcriptions (EVA and others), page images, and a community that publishes negative results. Productive work looks like: better transcription uncertainty models, generative null models for hoax testing, constrained decipherment search, and rigorous pre-registration of “solution” claims.\n\nThis is the fork most analogous to Math Lab’s computational dossiers: define the attack, measure progress, avoid unfalsifiable storytelling.",
      status: "promising",
      weight: 70,
      tags: ["computation", "open-data", "method"],
      findings: [
        "Field needs more null-model discipline than more press releases.",
      ],
    },
    {
      id: "dead-celebrity",
      title: "Dead end: late celebrity authors",
      summary:
        "Bacon, Dee-era occultists-as-sole-authors, and modern forgers on new vellum conflict with the material timeline without heavy epicycles.",
      body: "Romantic attributions made sense when the manuscript floated free of hard dates. With early-1400s parchment as a baseline, theories that need a 13th-century or 16th–20th-century sole author must invent storage of blank quires, later overwriting, or material fraud sophisticated enough to fool multi-lab C14 — possible in principle, costly in practice, and currently unevidenced.",
      status: "dead-end",
      weight: 10,
      tags: ["debunked", "dating"],
    },
  ],
  edges: [
    { from: "root", to: "materials", kind: "leads-to", label: "hard constraint" },
    { from: "root", to: "stat-structure", kind: "leads-to", label: "text facts" },
    { from: "root", to: "illustrations", kind: "leads-to", label: "images" },
    { from: "materials", to: "dead-celebrity", kind: "undermines", label: "C14" },
    { from: "materials", to: "authorship", kind: "supports", label: "period workshop" },
    { from: "stat-structure", to: "cipher-fork", kind: "forks-to", label: "encoding?" },
    { from: "stat-structure", to: "natural-lang", kind: "forks-to", label: "language?" },
    { from: "stat-structure", to: "conlang", kind: "forks-to", label: "invented?" },
    { from: "stat-structure", to: "hoax", kind: "forks-to", label: "nonsense?" },
    { from: "illustrations", to: "natural-lang", kind: "supports", label: "if plants real" },
    { from: "illustrations", to: "hoax", kind: "supports", label: "if invented flora" },
    { from: "cipher-fork", to: "compute-attack", kind: "leads-to", label: "test keys" },
    { from: "hoax", to: "compute-attack", kind: "leads-to", label: "null models" },
    { from: "natural-lang", to: "compute-attack", kind: "leads-to", label: "alignment" },
    { from: "conlang", to: "compute-attack", kind: "leads-to", label: "grammar search" },
    { from: "authorship", to: "dead-celebrity", kind: "alternative", label: "vs fame hunt" },
  ],
};

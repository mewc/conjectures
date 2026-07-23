import type { Mystery } from "@/lib/types";

/**
 * Exploration graph distilled from the shared ChatGPT investigation:
 * https://chatgpt.com/share/6a618775-5a44-83e8-87bb-d0def941277c
 *
 * Core thesis: mainstream discourse answers "who intellectually anticipated
 * Bitcoin?" rather than "who wrote this peculiar 2007–09 Windows application?"
 */
export const satoshi: Mystery = {
  slug: "satoshi-nakamoto",
  title: "Who is Satoshi Nakamoto?",
  subtitle:
    "Code archaeology vs. the cypherpunk suspect canon — marketplace fossils, compiler fingerprints, and open-set search",
  domain: "identity",
  status: "open",
  startedAt: "2026",
  tags: [
    "bitcoin",
    "code-archaeology",
    "stylometry",
    "cypherpunks",
    "windows-cpp",
  ],
  sourceConversation:
    "https://chatgpt.com/share/6a618775-5a44-83e8-87bb-d0def941277c",
  summary:
    "Bitcoin's author remains unidentified. Most public hunting has treated the problem as intellectual genealogy — Finney, Dai, Szabo, Back — while a code-forensic trail points toward a different profile: a veteran Windows C++ product engineer who may have been building a broader P2P marketplace long before the whitepaper.",
  whyHere:
    "This is an open identity / forensics problem, not a pure math conjecture. Adjacent crypto-math (hashcash, elliptic curves) lives elsewhere; the live puzzle is authorship and the neglected marketplace fossil in the early source tree.",
  rootId: "root",
  nodes: [
    {
      id: "root",
      title: "The Satoshi problem",
      summary:
        "Identify the person(s) who wrote and released Bitcoin (2008–09), given limited public artifacts and a biased suspect list.",
      body: "Satoshi Nakamoto published the Bitcoin whitepaper in October 2008, released code in January 2009, corresponded on mailing lists, and disappeared around 2011. The surviving evidence includes mailing-list prose, the whitepaper, early source trees, the v0.1 Windows binary, and a thin social graph (first transaction to Hal Finney; citations of Hashcash and b-money).\n\nTwo different questions get conflated:\n\n1. Who intellectually anticipated Bitcoin?\n2. Who actually wrote this peculiar 2007–09 Windows application?\n\nThe first question selected the cypherpunk canon. The second points at code archaeology.",
      status: "root",
      tags: ["identity", "forensics"],
      openQuestions: [
        "Single author or small team?",
        "Was Bitcoin built alone or inside a larger product?",
        "Does any pre-2008 public code share Satoshi's personal framework?",
      ],
    },
    {
      id: "suspect-canon",
      title: "Suspect canon: digital-money theorists",
      summary:
        "Finney, Dai, Szabo, Back — formed by contact graph, prior art, and searchable essays rather than code ancestry.",
      body: "Once journalists drew the social graph, four names were almost preselected: Satoshi appeared on a cryptography list, cited Adam Back's Hashcash and Wei Dai's b-money, closely resembled Nick Szabo's bit gold, and sent the first transaction to Hal Finney.\n\nBiases baked into that canon:\n\n- **Contact-graph bias** — experts consulted become suspects. Consulting someone is often evidence you are *not* them.\n- **Prior-art bias** — closest earlier idea looks like the inventor even when invention was implementation.\n- **Archive bias** — essayists leave searchable prose; a commercial Windows developer may leave proprietary ZIPs and silence.\n- **Narrative bias** — “famous cypherpunk completes life's work” beats “unknown shareware programmer invents world money.”\n- **Stylometry bias** — closed-set classifiers always pick a winner among the six you feed them.",
      status: "active",
      weight: 40,
      tags: ["suspects", "media", "bias"],
      findings: [
        "Canon answers intellectual ancestry more than authorship.",
        "Discourse has been substantially overfocused on theorists for understandable magazine-story reasons.",
      ],
    },
    {
      id: "hal",
      title: "Hal Finney",
      summary:
        "Strong conceptual fit and early interaction — but RPOW style and direct correspondence argue against Hal-alone.",
      body: "Hal received the first bitcoin transaction and was a genuine digital-cash implementer. His 2004 RPOW code survives (preserved “exactly as Hal wrote it”).\n\nStyle contrast with Bitcoin:\n- RPOW is mostly straight C; Bitcoin is sprawling C++ with STL.\n- RPOW: lowercase names (`dokeygen`, `dolisten`), spaces before call parens, Linux + IBM 4758 orientation.\n- Bitcoin: PascalCase, `C`-prefixed classes, quasi-Hungarian (`nVersion`, `fSpent`, `strAddress`), homemade serialization and locking macros.\n\nA 2022 deep-learning paper claiming to rule Hal out is methodologically unusable: it represented him with one 2011 file (`bc_key.c`), generated synthetic mutants, and compared 400-character fragments — ignoring the large relevant RPOW corpus.",
      status: "weak",
      weight: 15,
      tags: ["suspect", "rpow", "c"],
      findings: [
        "Language and project differences can disguise one programmer — not a full alibi.",
        "Direct interactions with Satoshi are strong negative evidence for identity.",
        "The ML paper's Hal conclusion should be ignored.",
      ],
      openQuestions: [
        "Could Hal have contributed without being the primary Windows/wxWidgets author?",
      ],
    },
    {
      id: "wei",
      title: "Wei Dai",
      summary:
        "Closest named contemporary C++ corpus (Crypto++), but idioms differ and direct correspondence with Satoshi is awkward.",
      body: "Crypto++ 5.5.2 (Sept 2007) is a huge contemporary C++ cryptographic library supporting Windows and GCC 3.3–4.2 — era, language, compiler, and domain all align with Bitcoin.\n\nA closed-set ML paper classified much of Bitcoin as similar to Crypto++ or TrueCrypt. Manual inspection finds shared era fingerprints, but different personal idioms: Crypto++ uses `m_` prefixes, `CRYPTOPP_` macros, abstract library classes; Bitcoin uses `CTransaction`/`CBlock`, type-encoded locals, enormous application functions, and its own serialization DSL.\n\nInterpretation: shared environment explains much of the match. Wei gets a tiny code-similarity update, nothing that overcomes awkward direct correspondence with Satoshi.",
      status: "weak",
      weight: 20,
      tags: ["suspect", "crypto++", "cpp"],
      findings: [
        "Best technical code resemblance among named suspects.",
        "Not literal ancestry; closed-set ML cannot establish open-world identity.",
      ],
    },
    {
      id: "szabo",
      title: "Nick Szabo",
      summary:
        "Extremely high conceptual fit (bit gold) — relatively weak product/code fit for the Windows application profile.",
      body: "Bit gold is the closest conceptual ancestor in public writing. That makes Szabo the strongest *idea* match and a recurring media favorite.\n\nUnder a product-engineer profile, conceptual fit is not decisive. Szabo's public work is essayistic and design-oriented; the early Bitcoin codebase looks like shipping-oriented Windows C++ with marketplace and poker scaffolding, not an academic prototype of a monetary theory paper.\n\nConceptual ancestry ≠ implementation authorship.",
      status: "weak",
      weight: 18,
      tags: ["suspect", "bit-gold", "theory"],
      findings: [
        "Prior-art bias elevates the closest theorist even when implementation came from elsewhere.",
      ],
    },
    {
      id: "adam",
      title: "Adam Back",
      summary:
        "Strongest named candidate on linguistic/historical grounds; public Hashcash code is C, not a clean Bitcoin match.",
      body: "Adam designed Hashcash, corresponded with Satoshi, and has been proposed since at least 2020 (later elevated by major investigative journalism). The textual/historical case is stronger than the public-code case.\n\nHashcash is substantial pre-Bitcoin C with portable Unix-ish orientation and explicit BSD indentation standardization. That neither rules him out nor strengthens a code match: a private C++ Windows project could look entirely different from public C utilities.\n\nUnder the updated profile, Adam remains alive because of language and history — not because Hashcash looks like Bitcoin.",
      status: "promising",
      weight: 28,
      tags: ["suspect", "hashcash", "linguistics"],
      findings: [
        "Public code supplies little support; candidacy rests on other evidence classes.",
      ],
      openQuestions: [
        "Is there any private or semi-private Windows C++ corpus from Adam in the relevant window?",
      ],
    },
    {
      id: "code-trail",
      title: "Surviving code trail",
      summary:
        "v0.1 binary + makefile fingerprint a specific MinGW/wxWidgets/BDB/OpenSSL/Boost stack — rarer than “cypherpunk who liked digital money.”",
      body: "Bitcoin was not developed as a public git project from day one. Most GitHub copies are later mirrors; commit timestamps often tell us nothing.\n\nWhat survives:\n- Purported Nov 15, 2008 private pre-release and Jan 9, 2009 v0.1 release, binaries, hashes\n- Normal VCS history only around v0.1.5+\n- Parallel corpora: Hal's RPOW, Wei's Crypto++, Adam's Hashcash releases\n\nThe original `bitcoin.exe` analysis is especially sharp: stripped 32-bit Windows PE built with MinGW GCC 3.4.5, GNU ld, wxWidgets; imports `mingwm10.dll`, OpenSSL `libeay32.dll`, Windows GUI/network libs. Debug symbols externalized to a missing PDB.\n\nMakefile paths reinforce: `/boost`, `/DB/build_unix`, `/OpenSSL/include`, `/wxWidgets/lib/gcc_lib`, `g++`, `windres`, debug default, note that “gcc 3.x profile doesn’t work.” Also simultaneous accommodations for ancient Visual C++ 6.0.\n\nFingerprint: old-school commercial/shareware C++ culture — `CClass` names, Hungarian-ish variables, macro-heavy serialization, native Windows locks, handmade bigints, compiler workarounds.",
      status: "promising",
      weight: 70,
      tags: ["forensics", "binary", "mingw", "wxwidgets"],
      findings: [
        "Hybrid stack (old GCC + MinGW + native Windows GUI + BDB + OpenSSL + Boost + wxWidgets) is a useful population filter.",
        "Contemporary mailing lists, SourceForge, package bugs, Usenet could shrink the candidate set.",
      ],
    },
    {
      id: "marketplace-fossil",
      title: "Marketplace & poker code fossil",
      summary:
        "Early Bitcoin contains a developed P2P marketplace, reputation “atoms,” and poker UI scaffolding — not abandoned variable names.",
      body: "The original source includes a surprisingly developed P2P marketplace/reputation system:\n\n- `CProduct` with categories, prices, descriptions, order forms\n- Signed `CReview`s with 1–5 star ratings\n- `CUser` reputation via probabilistically circulating “atoms”\n- Directed trust graph; reviews create links; reputation propagates\n- Product advertisement and subscription machinery wired into networking/DB\n\nThe same wxFormBuilder project holds Bitcoin’s main UI, marketplace, product reviews, and skeletal online poker dialogs (lobby, tables, deal, fold, call, raise) — designed inside one project file around April 2008. Poker is mostly interface scaffolding; marketplace code survived into the public January 2009 release.\n\nTwo histories fit:\n1. **Older-project** — Satoshi already building a P2P marketplace client and inserted the blockchain currency into it.\n2. **Grand-product** — Bitcoin was one component of a larger simultaneous app; vision later stripped to currency/network.\n\nEither way, “monetary theorist sits down and writes Bitcoin from scratch” is probably wrong.",
      status: "promising",
      weight: 85,
      tags: ["marketplace", "reputation", "poker", "product"],
      findings: [
        "Code enthusiasts noticed marketplace/poker UI years ago (public discussion by ~2014); profiling implication is neglected.",
        "Atoms mechanism lives in the early-2000s P2P reputation literature neighborhood (e.g. EigenTrust) but is a homemade discrete-atom flow, not copied EigenTrust.",
      ],
      openQuestions: [
        "Can any pre-2008 shareware/P2P marketplace share this exact framework?",
        "Was poker a serious product goal or exploratory UI doodling?",
      ],
      sources: [
        {
          label: "Shared investigation source",
          url: "https://chatgpt.com/share/6a618775-5a44-83e8-87bb-d0def941277c",
        },
      ],
    },
    {
      id: "reputation-algo",
      title: "Atoms reputation algorithm",
      summary:
        "Homemade discrete reputation atoms flowing through trust links — same problem space as EigenTrust, different mechanism.",
      body: "Local transaction ratings become directed trust links; reputation propagates through the network toward a global score. EigenTrust uses normalized scores and eigenvector-style iteration; Satoshi's code imagines discrete reputation atoms randomly flowing through outgoing links.\n\nSame intellectual neighborhood (Kazaa, eBay fraud, file sharing, decentralized marketplaces), different invention. That expands the population of interest beyond “people who posted about digital cash” to people who followed P2P trust literature or reinvented it while shipping network apps.",
      status: "active",
      weight: 60,
      tags: ["reputation", "p2p", "eigentrust-adjacent"],
      findings: [
        "Points at marketplace/trust builders, not only monetary theorists.",
      ],
    },
    {
      id: "rare-fingerprints",
      title: "Rare identifier search (negative so far)",
      summary:
        "No pre-2009 non-Bitcoin hit for IMPLEMENT_SERIALIZE, CRITICAL_BLOCK, AddAtomsAndPropagate, poker labels, etc.",
      body: "Searches for rare Bitcoin fingerprints outside Bitcoin descendants:\n\n- `CDataStream` + `IMPLEMENT_SERIALIZE`\n- `READWRITE` + `IMPLEMENT_SERIALIZE`\n- `CRITICAL_BLOCK(cs_...)`\n- `AddAtomsAndPropagate`, `nFlowthroughRate`\n- `IMPLEMENT_RANDOMIZE_STACK`\n- Distinctive IRC-bootstrap comments\n- Exact poker labels (“Deal Me Out”)\n\nIndexed hits were overwhelmingly Bitcoin itself or later tutorials. No convincing pre-2009 non-Bitcoin ancestor chunk found.\n\nWeak negative evidence: old SourceForge tarballs, mailing-list attachments, Google Code, and private commercial code are badly indexed. Still suggests the strange little architecture may be Satoshi’s invention rather than a wholesale lift from a recognizable public project.",
      status: "open",
      weight: 55,
      tags: ["search", "negative-evidence", "software-heritage"],
      openQuestions: [
        "Would Software Heritage + Debian sources + old SourceForge bulk crawl change this?",
      ],
    },
    {
      id: "open-set-archaeology",
      title: "Open-set code archaeology (the real experiment)",
      summary:
        "Search millions of pre-2009 C/C++ projects first for code relatives; only then inspect authors. Nobody has done the competent version.",
      body: "Prior academic ML attribution forced Bitcoin to resemble one of a small handpicked library set and conceded open-set problems. The useful experiment is inverted:\n\n1. Search Software Heritage, old SourceForge, Google Code archives, Debian sources, mailing-list attachments for pre-2008 Windows C++ projects.\n2. Look first for **literal code ancestry** (serialization macros, class-prefix habits, error-message grammar, marketplace structures).\n3. Only secondarily run stylometry.\n\nA single obscure 2005 project containing Satoshi’s serialization macros and habits would beat another classifier choosing among six celebrities.\n\nTarget profile: author of an obscure Windows P2P marketplace/reputation framework, possibly with poker ambitions, written before 2008 — not “another digital-cash essayist.”",
      status: "promising",
      weight: 90,
      tags: ["methodology", "software-heritage", "open-set"],
      findings: [
        "Glaring opportunity; competent open-set search appears undone at scale.",
      ],
      openQuestions: [
        "Who will run the bulk search and publish negative results cleanly?",
      ],
    },
    {
      id: "unknown-profile",
      title: "Updated unknown-author profile",
      summary:
        "Veteran Windows C++ app programmer (late 90s/early 2000s), P2P/network software, marketplaces/reputation/gambling interest — not necessarily a research cryptographer.",
      body: "Sharper unknown-Satoshi sketch:\n\n- Professional Windows C/C++ programmer, active since late 1990s / early 2000s\n- Accustomed to shipping complete desktop apps, not merely publishing algorithms\n- Familiar with P2P networking, databases, crypto libraries, ugly compiler compatibility\n- Interested in online marketplaces, reputation, payments, possibly gambling\n- Politically sympathetic to cypherpunk ideas without being socially central\n- Capable of reading crypto literature without being a research cryptographer\n- Possible backgrounds: shareware, poker software, financial software, anti-spam, file sharing, gaming, payment processing\n\nPsychological possibility: comparative advantage was **integration**. Hashcash, signatures, Merkle trees, and P2P networking already existed. The person who succeeded may have been willing to weld them, implement every layer, debug Windows sockets with Hal, and release the damn thing. Theorists may have been too aware of impossibility results; an outsider product engineer could be just knowledgeable enough — and stubbornly concrete enough — to try.",
      status: "promising",
      weight: 75,
      tags: ["profile", "unknown", "product-engineer"],
      findings: [
        "Qualitative posterior (from the investigation): unknown individual up (~50%); Adam strongest named but weakly code-supported; Wei closest C++ environment; Hal-alone down; small team roughly unchanged.",
        "Strongest meta-clue may be that Satoshi contacted the canonical theorists — evidence he was not one of them.",
      ],
    },
    {
      id: "discourse-bias",
      title: "Discourse overfocused on theorists?",
      summary:
        "Yes, substantially — the hunt answered intellectual anticipation more than “who wrote this Windows app?”",
      body: "Familiar discussions name Dai, Finney, and Szabo; Back is less familiar to some readers but not historically new as a suspect.\n\nThe marketplace fossil and compiler stack are known among code enthusiasts yet treated as amusing trivia rather than profiling evidence. Mainstream discourse still optimizes for magazine narratives and closed-set celebrity matching.\n\nReframing the hunt: find the author of an obscure pre-2008 Windows P2P marketplace/reputation framework (maybe with poker ambitions). That is a different search problem from ranking cypherpunk essayists.",
      status: "resolved",
      weight: 80,
      tags: ["meta", "discourse", "methodology"],
      findings: [
        "Suspect canon ≠ exhaustive author list.",
        "Code fossil is the best neglected lead.",
      ],
    },
  ],
  edges: [
    { from: "root", to: "suspect-canon", kind: "forks-to", label: "classic hunt" },
    { from: "root", to: "code-trail", kind: "forks-to", label: "forensic hunt" },
    { from: "root", to: "discourse-bias", kind: "leads-to", label: "meta" },
    { from: "suspect-canon", to: "hal", kind: "forks-to", label: "named" },
    { from: "suspect-canon", to: "wei", kind: "forks-to", label: "named" },
    { from: "suspect-canon", to: "szabo", kind: "forks-to", label: "named" },
    { from: "suspect-canon", to: "adam", kind: "forks-to", label: "named" },
    { from: "code-trail", to: "marketplace-fossil", kind: "leads-to", label: "in the tree" },
    { from: "code-trail", to: "rare-fingerprints", kind: "leads-to", label: "search" },
    { from: "marketplace-fossil", to: "reputation-algo", kind: "leads-to", label: "detail" },
    { from: "marketplace-fossil", to: "unknown-profile", kind: "supports", label: "reprofile" },
    { from: "code-trail", to: "unknown-profile", kind: "supports", label: "stack fingerprint" },
    { from: "rare-fingerprints", to: "open-set-archaeology", kind: "leads-to", label: "next experiment" },
    { from: "unknown-profile", to: "open-set-archaeology", kind: "leads-to", label: "how to find them" },
    { from: "hal", to: "unknown-profile", kind: "undermines", label: "style mismatch" },
    { from: "wei", to: "unknown-profile", kind: "alternative", label: "env match only" },
    { from: "discourse-bias", to: "open-set-archaeology", kind: "leads-to", label: "better method" },
    { from: "adam", to: "code-trail", kind: "alternative", label: "code weak" },
  ],
};

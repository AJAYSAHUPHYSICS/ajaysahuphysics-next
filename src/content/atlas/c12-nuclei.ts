// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12Nuclei: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-nuclei",
  "cls": "12",
  "slug": "nuclei",
  "title": "Nuclei",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 13 Nuclei (rationalised)",
    "neetUnit": "Unit 18 Atoms and Nuclei",
    "jeeMainUnit": "Unit 18 Atoms and Nuclei",
    "jeeAdvancedArea": "Modern Physics — atomic nucleus, α, β, γ radiations, law of radioactive decay, half-life and mean life, binding energy, fission and fusion",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "The nucleus holds almost all the mass of an atom in about a million-millionth of its volume. This chapter looks inside it: what nuclei are made of and how their size and density follow a simple rule; how Einstein's E = mc² shows up as a measurable mass defect; how the binding energy per nucleon varies across the elements and why that makes both splitting heavy nuclei (fission) and joining light ones (fusion) release energy; and what kind of force can hold protons together against their electric repulsion. A final part (not in the CBSE 2025-26 syllabus; coverage in NEET, JEE Main and JEE Advanced pending official confirmation) treats radioactive decay — the α, β and γ processes and the exponential decay law with its half-life and mean life.",
    "learningOutcomes": [
      "Describe the composition of nuclei and use the notation A, Z and N; distinguish isotopes, isobars and isotones.",
      "Use R = R₀A^{1/3} and show that nuclear density is the same for all nuclei.",
      "Convert between mass and energy using E = mc² and 1 u = 931.5 MeV/c².",
      "Calculate mass defect, binding energy and binding energy per nucleon.",
      "Explain the binding-energy curve and use it to account for energy release in fission and fusion.",
      "State the properties of the nuclear force.",
      "Calculate Q-values of nuclear reactions.",
      "Describe α, β and γ decay and apply the radioactive decay law, half-life and mean life (beyond the CBSE 2025-26 syllabus)."
    ],
    "provenance": {
      "origin": "original",
      "sources": [],
      "author": "AjaySahuPhysics (AI-assisted draft)",
      "aiAssisted": true,
      "review": {
        "reviewer": null,
        "status": "pending"
      }
    }
  },
  "parts": [
    {
      "id": "part-structure",
      "title": "Composition and Size of Nuclei",
      "sectionIds": [
        "composition",
        "nuclear-size"
      ]
    },
    {
      "id": "part-binding",
      "title": "Mass–Energy and Binding Energy",
      "sectionIds": [
        "mass-energy",
        "binding-energy",
        "be-curve",
        "nuclear-force"
      ]
    },
    {
      "id": "part-energy",
      "title": "Nuclear Energy",
      "sectionIds": [
        "fission",
        "fusion"
      ]
    },
    {
      "id": "part-radioactivity",
      "title": "Radioactivity",
      "sectionIds": [
        "decay-modes",
        "decay-law"
      ]
    }
  ],
  "notes": [
    {
      "id": "composition",
      "heading": "Composition of the nucleus",
      "body": "A nucleus is made of protons (charge +e) and neutrons (no charge), together called nucleons. A nuclide is written ᴬ_Z X, where\n\n- Z, the atomic number, is the number of protons (and of electrons in the neutral atom);\n- N = A − Z is the number of neutrons;\n- A, the mass number, is the total number of nucleons.\n\nFor example, ⁵⁶₂₆Fe has 26 protons and 30 neutrons.\n\n- Isotopes have the same Z but different A (¹²C, ¹³C, ¹⁴C) — same chemistry, different mass.\n- Isobars have the same A but different Z (³H and ³He).\n- Isotones have the same N but different Z (¹⁹⁸Hg and ¹⁹⁷Au, both N = 118).\n\nNuclear and atomic masses are measured in unified atomic mass units: 1 u is one-twelfth of the mass of a neutral ¹²C atom,\n\n  1 u = 1.660 54 × 10⁻²⁷ kg.\n\nOn this scale m_p = 1.007 276 u, m_n = 1.008 665 u, and the hydrogen atom m_H = 1.007 825 u. The neutron was discovered by Chadwick in 1932; before then, the extra mass of nuclei beyond their protons was a puzzle.",
      "points": [
        "A = Z + N.",
        "Isotopes: same Z; isobars: same A; isotones: same N.",
        "1 u = 1.6605 × 10⁻²⁷ kg = mass of ¹²C/12.",
        "m_n slightly greater than m_p."
      ],
      "formulaRefs": [
        "f-amu"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "nuclear-size",
      "heading": "Size and density of nuclei",
      "body": "Scattering experiments with fast electrons and α particles show that nuclei are roughly spherical, with radius\n\n  R = R₀A^{1/3}, R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m).\n\nSo the volume (4/3)πR³ is proportional to A: each nucleon takes up about the same space, as in a drop of liquid. A ²⁷Al nucleus has R ≈ 3.6 fm; ²³⁸U about 7.4 fm.\n\nBecause volume and mass are both proportional to A, the density of nuclear matter is the same for all nuclei, about 2.3 × 10¹⁷ kg m⁻³ — some 10¹⁴ times the density of water. A matchbox of nuclear matter would weigh billions of tonnes; neutron stars are made of matter close to this density.\n\nDerivation — Nuclear density is independent of A\n1. Mass of a nucleus ≈ A m_u, where m_u ≈ 1.66 × 10⁻²⁷ kg (nucleon mass ≈ 1 u).\n2. Volume V = (4/3)πR³ = (4/3)πR₀³A.\n3. Density ρ = A m_u/[(4/3)πR₀³A] = 3m_u/(4πR₀³): A cancels.\n4. With R₀ = 1.2 × 10⁻¹⁵ m: ρ = 3 × 1.66 × 10⁻²⁷/(4π × 1.728 × 10⁻⁴⁵) ≈ 2.3 × 10¹⁷ kg m⁻³.\nResult: ρ = 3m_u/(4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³ for every nucleus.",
      "points": [
        "R = R₀A^{1/3}; R₀ ≈ 1.2 fm.",
        "Volume ∝ A.",
        "Nuclear density ≈ 2.3 × 10¹⁷ kg m⁻³, independent of A."
      ],
      "figures": [
        {
          "id": "fig-d01-nuclear-radius",
          "src": "/content/c12-nuclei/D01-nuclear-radius.svg",
          "alt": "Graph of nuclear radius R in femtometres against mass number A from 0 to 250. The curve R = 1.2 A^{1/3} fm rises steeply at first and then more slowly. Points mark ⁴He (about 1.9 fm), ¹⁶O (3.0 fm), ⁵⁶Fe (4.6 fm), ¹²⁰Sn (5.9 fm) and ²³⁸U (7.4 fm).",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        }
      ],
      "formulaRefs": [
        "f-nuclear-radius",
        "f-nuclear-density"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "mass-energy",
      "heading": "Mass and energy",
      "body": "Einstein's special relativity shows that mass is a form of energy: a mass m is equivalent to energy\n\n  E = mc².\n\nIn everyday chemical changes the mass change is far too small to detect, but in nuclear processes it is a measurable fraction of the masses involved.\n\nA useful conversion: the energy equivalent of 1 u is\n\n  (1.660 54 × 10⁻²⁷ kg)(2.998 × 10⁸ m s⁻¹)² = 1.4924 × 10⁻¹⁰ J = 931.5 MeV,\n\nso 1 u ≡ 931.5 MeV/c². Masses in nuclear physics are often quoted directly in MeV/c²: m_p ≈ 938.3 MeV/c², m_n ≈ 939.6 MeV/c², m_e ≈ 0.511 MeV/c².\n\n1 g of mass converted completely gives 9 × 10¹³ J — about the energy released by burning 3000 tonnes of coal.",
      "points": [
        "E = mc².",
        "1 u ≡ 931.5 MeV.",
        "m_p ≈ 938.3 MeV/c²; m_e ≈ 0.511 MeV/c²."
      ],
      "formulaRefs": [
        "f-mass-energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "binding-energy",
      "heading": "Mass defect and binding energy",
      "body": "The mass of a nucleus is always less than the total mass of its separate protons and neutrons. The difference is the mass defect\n\n  Δm = Zm_p + Nm_n − M_nucleus.\n\nTo pull a nucleus apart into free nucleons, energy must be supplied, and that energy appears as the extra mass of the free particles. The binding energy of the nucleus is\n\n  E_b = Δm c²,\n\nthe energy released when the nucleus is formed from its nucleons, or equivalently the energy needed to separate it completely.\n\nTables usually list atomic masses (including electrons). Using the hydrogen-atom mass m_H in place of m_p makes the electron masses cancel:\n\n  Δm = Zm_H + Nm_n − M_atom.\n\nFor ⁴He: Δm = 2(1.007 825) + 2(1.008 665) − 4.002 603 = 0.030 377 u, so E_b = 0.030 377 × 931.5 ≈ 28.3 MeV, or 7.07 MeV per nucleon.\n\nThe binding energy per nucleon E_b/A measures how tightly a nucleus is held together: the larger it is, the more stable the nucleus.\n\nDerivation — Binding energy from atomic masses\n1. Nuclear mass M_nucleus = M_atom − Zm_e (neglecting the tiny electron binding energies).\n2. Δm = Zm_p + Nm_n − (M_atom − Zm_e) = Z(m_p + m_e) + Nm_n − M_atom.\n3. m_p + m_e = m_H, the mass of a hydrogen atom, so Δm = Zm_H + Nm_n − M_atom.\n4. E_b = Δm × 931.5 MeV/u.\nResult: E_b = [Zm_H + Nm_n − M_atom] × 931.5 MeV (masses in u).",
      "points": [
        "Mass defect Δm = Zm_p + Nm_n − M.",
        "E_b = Δm c²; with atomic masses use m_H.",
        "⁴He: E_b ≈ 28.3 MeV, 7.07 MeV per nucleon.",
        "Higher E_b/A ⇒ more stable."
      ],
      "formulaRefs": [
        "f-binding-energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "be-curve",
      "heading": "The binding-energy curve",
      "body": "A graph of binding energy per nucleon against mass number shows the key features of nuclear stability:\n\n- E_b/A rises steeply for light nuclei, with ⁴He, ¹²C and ¹⁶O lying above their neighbours.\n- It reaches a broad maximum of about 8.8 MeV near A ≈ 56–62 (iron and nickel), the most tightly bound nuclei.\n- Between about A = 30 and A = 170 it is nearly constant, around 8 MeV.\n- For heavy nuclei it falls slowly, to about 7.6 MeV for uranium, because the Coulomb repulsion of many protons grows.\n\nThe nearly constant middle shows that the nuclear force saturates: each nucleon binds only to its near neighbours, so adding nucleons adds a roughly fixed amount of energy each.\n\nTwo ways of releasing nuclear energy follow directly. A heavy nucleus (A ≈ 240, E_b/A ≈ 7.6 MeV) that splits into two medium nuclei (A ≈ 120, E_b/A ≈ 8.5 MeV) gains about 0.9 MeV per nucleon — roughly 200 MeV per fission. Light nuclei that join to form a heavier one also move up the steep left side of the curve: this is fusion. Either way, the products are more tightly bound, so mass decreases and energy is released.",
      "points": [
        "Peak ≈ 8.8 MeV near A ≈ 56 (Fe).",
        "Nearly constant ≈ 8 MeV for 30 < A < 170: saturation.",
        "Heavy → medium (fission) or light → heavier (fusion) releases energy.",
        "≈ 0.9 MeV per nucleon gained in fission of uranium."
      ],
      "figures": [
        {
          "id": "fig-d02-be-curve",
          "src": "/content/c12-nuclei/D02-be-curve.svg",
          "alt": "Graph of binding energy per nucleon (MeV) against mass number A. Light nuclei have low values (²H about 1.1 MeV) rising steeply, with ⁴He (7.1 MeV), ¹²C (7.7 MeV) and ¹⁶O (8.0 MeV) marked. The curve reaches a broad maximum of about 8.8 MeV near A = 56 (iron) and then falls slowly to about 7.6 MeV for uranium near A = 235. Arrows indicate that fusion of light nuclei and fission of heavy nuclei both move towards the higher middle of the curve.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        }
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "nuclear-force",
      "heading": "The nuclear force",
      "body": "Protons a few femtometres apart repel each other electrically with forces of tens of newtons, yet nuclei are stable. A different, much stronger attraction must act between nucleons: the nuclear force (strong force). Its main properties:\n\n- Very strong — at nuclear distances far stronger than the Coulomb force.\n- Short range — strongly attractive at separations of about 1–2 fm, but negligible beyond a few femtometres.\n- Repulsive at very short range — below about 0.8 fm it becomes strongly repulsive, keeping nucleons from merging, which is why nuclear density is fixed.\n- Charge independent — roughly the same between p–p, n–n and n–p.\n- Saturating — each nucleon interacts only with its nearest neighbours.\n\nThe potential energy of a pair of nucleons therefore has a deep, narrow well with a minimum near 0.8–1 fm (figure D03). Gravity is utterly negligible in comparison.",
      "points": [
        "Strongest force at ~1 fm; short range.",
        "Repulsive core below ~0.8 fm.",
        "Charge independent; saturating."
      ],
      "figures": [
        {
          "id": "fig-d03-nuclear-potential",
          "src": "/content/c12-nuclei/D03-nuclear-potential.svg",
          "alt": "Schematic graph of the potential energy U of a pair of nucleons against their separation r in femtometres. Below about 0.8 fm U rises steeply (strong repulsion). It has a deep minimum near 0.8–1 fm, and from about 1 fm to 3 fm it climbs back towards zero (attraction), being essentially zero beyond a few femtometres.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        }
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "fission",
      "heading": "Nuclear fission",
      "body": "When a slow neutron is absorbed by a ²³⁵U nucleus, the compound nucleus ²³⁶U is so excited that it splits into two medium-mass fragments and releases two or three neutrons, for example\n\n  ¹n + ²³⁵U → ²³⁶U* → ¹⁴¹Ba + ⁹²Kr + 3 ¹n.\n\nThe energy released in any reaction is its Q-value:\n\n  Q = (total mass before − total mass after) c².\n\nQ > 0 means energy is released (exothermic). For uranium fission Q ≈ 200 MeV, most of it as kinetic energy of the fragments, the rest shared among neutrons, γ rays and the later decay of the radioactive fragments. Per kilogram of ²³⁵U this is about 8 × 10¹³ J — millions of times more than burning a kilogram of coal.\n\nChain reaction. The neutrons released can cause further fissions. If on average more than one neutron from each fission causes another fission, the number of fissions grows rapidly; a sufficiently large mass (the critical mass) is needed so that not too many neutrons escape.\n\nIn a nuclear reactor the chain reaction is kept steady (each fission causes exactly one more on average). A moderator (water, heavy water or graphite) slows the fast neutrons, because ²³⁵U captures slow neutrons far more readily; control rods of cadmium or boron absorb neutrons to adjust the rate; a coolant carries the heat to turbines. Fission fragments are radioactive, so spent fuel must be stored safely for a very long time.",
      "points": [
        "Q = (m_before − m_after)c²; Q > 0 exothermic.",
        "²³⁵U fission: ≈ 200 MeV; 2–3 neutrons released.",
        "Chain reaction; critical mass.",
        "Reactor: moderator, control rods, coolant."
      ],
      "figures": [
        {
          "id": "fig-d04-fission-chain",
          "src": "/content/c12-nuclei/D04-fission-chain.svg",
          "alt": "Schematic of a chain reaction. A slow neutron strikes a uranium-235 nucleus, which splits into two fission fragments and releases three neutrons. Each of these neutrons strikes another uranium-235 nucleus, which in turn splits and releases three more neutrons, so the number of neutrons and fissions multiplies from one generation to the next.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        }
      ],
      "formulaRefs": [
        "f-q-value"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "fusion",
      "heading": "Nuclear fusion",
      "body": "In fusion, light nuclei join to form a heavier one. Because the binding energy per nucleon rises steeply for light nuclei, fusion releases energy. Examples:\n\n- ²H + ³H → ⁴He + n + 17.6 MeV (the reaction planned for fusion reactors);\n- ²H + ²H → ³He + n + 3.27 MeV.\n\nPer nucleon, fusion releases more energy than fission (17.6 MeV/5 ≈ 3.5 MeV per nucleon, against about 0.85 MeV per nucleon for fission).\n\nThe nuclei must come within a few femtometres for the nuclear force to act, which means overcoming their Coulomb repulsion — a barrier of several hundred keV. This needs temperatures of the order of 10⁷–10⁸ K, at which matter is a fully ionised plasma; hence the name thermonuclear fusion.\n\nThe Sun and other stars shine by fusion. In the Sun's core (about 1.5 × 10⁷ K) the proton–proton cycle converts four protons, step by step, into a helium nucleus:\n\n  4 ¹H → ⁴He + 2e⁺ + 2ν + about 24.7 MeV;\n\nthe two positrons then annihilate with electrons, bringing the total energy released to about 26.7 MeV.\n\nControlled fusion on Earth requires confining a plasma at these temperatures long enough; this has been achieved only briefly so far.",
      "points": [
        "D + T → ⁴He + n + 17.6 MeV.",
        "More energy per nucleon than fission.",
        "Needs ~10⁷–10⁸ K to overcome Coulomb repulsion.",
        "Sun: 4 ¹H → ⁴He, ≈ 26.7 MeV."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "decay-modes",
      "heading": "Radioactive decay processes",
      "body": "Unstable nuclei change spontaneously into other nuclei by emitting radiation — radioactivity, discovered by Becquerel in 1896. The three common types:\n\n- α decay — emission of a ⁴He nucleus: ᴬ_Z X → ᴬ⁻⁴_{Z−2} Y + ⁴₂He. Typical of heavy nuclei (²³⁸U, ²²⁶Ra). α particles are strongly ionising and stopped by a sheet of paper.\n- β⁻ decay — a neutron in the nucleus changes into a proton, emitting an electron and an antineutrino: n → p + e⁻ + ν̄. A is unchanged, Z increases by 1. β⁺ decay — a proton changes into a neutron, emitting a positron and a neutrino: Z decreases by 1. β particles are stopped by a few millimetres of aluminium.\n- γ decay — an excited nucleus drops to a lower energy state by emitting a high-energy photon; A and Z are unchanged. γ rays are the most penetrating and need thick lead or concrete.\n\nIn every decay, charge, nucleon number, energy and momentum are conserved. The kinetic energy released (Q) is shared between the products: in α decay the α particle, being much lighter than the daughter, takes almost all of it, a fraction (A − 4)/A. In β decay the energy is shared three ways, which is why β particles have a continuous range of energies — the observation that led Pauli to propose the neutrino.",
      "points": [
        "α: A − 4, Z − 2.",
        "β⁻: Z + 1 (n → p + e⁻ + ν̄); β⁺: Z − 1.",
        "γ: no change in A or Z.",
        "α particle gets fraction (A − 4)/A of Q."
      ],
      "formulaRefs": [
        "f-decay-changes"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "decay-law",
      "heading": "The law of radioactive decay",
      "body": "Radioactive decay is random: we cannot say when a particular nucleus will decay, but each nucleus has the same probability per unit time of decaying, the decay constant λ. In a sample of N nuclei the number decaying per second is therefore proportional to N:\n\n  dN/dt = −λN, giving N = N₀e^{−λt}.\n\nThe activity R = −dN/dt = λN is the decay rate; it falls exponentially in the same way, R = R₀e^{−λt}. Its SI unit is the becquerel (1 Bq = 1 decay per second); the older curie is 1 Ci = 3.7 × 10¹⁰ Bq.\n\n- The half-life T½ is the time for half the nuclei (and the activity) to decay: T½ = ln 2/λ = 0.693/λ. After n half-lives, N = N₀/2ⁿ.\n- The mean life τ is the average lifetime of a nucleus: τ = 1/λ, so T½ = 0.693τ. After one mean life, N = N₀/e ≈ 0.37N₀.\n\nHalf-lives range from fractions of a microsecond to billions of years (²³⁸U: 4.5 × 10⁹ years), and are not affected by temperature, pressure or chemical combination.\n\nDerivation — Exponential decay, half-life and mean life\n1. Rate of decay ∝ number present: dN/dt = −λN.\n2. Separate variables: dN/N = −λ dt; integrate from N₀ at t = 0: ln(N/N₀) = −λt, so N = N₀e^{−λt}.\n3. Half-life: N₀/2 = N₀e^{−λT½} ⇒ λT½ = ln 2 ⇒ T½ = 0.693/λ.\n4. Mean life: τ = (1/N₀)∫₀^∞ t λN dt = ∫₀^∞ λt e^{−λt} dt = 1/λ.\nResult: N = N₀e^{−λt}; T½ = ln 2/λ; τ = 1/λ = T½/0.693.",
      "points": [
        "N = N₀e^{−λt}; R = λN.",
        "T½ = 0.693/λ; τ = 1/λ.",
        "After n half-lives: N₀/2ⁿ.",
        "1 Bq = 1 s⁻¹; 1 Ci = 3.7 × 10¹⁰ Bq."
      ],
      "figures": [
        {
          "id": "fig-d05-decay-curve",
          "src": "/content/c12-nuclei/D05-decay-curve.svg",
          "alt": "Graph of the number of undecayed nuclei N against time t measured in half-lives. The exponential curve starts at N₀ and falls to N₀/2 at one half-life, N₀/4 at two and N₀/8 at three, with dashed guide lines. A marked point at t = τ, about 1.44 half-lives, shows N = N₀/e ≈ 0.37N₀.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        }
      ],
      "formulaRefs": [
        "f-decay-law",
        "f-half-life"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "shortNotes": [
    {
      "id": "sn-001",
      "text": "A = Z + N; isotopes same Z, isobars same A, isotones same N.",
      "ref": "composition",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-002",
      "text": "1 u = 1.6605 × 10⁻²⁷ kg.",
      "ref": "composition",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-003",
      "text": "R = 1.2 A^{1/3} fm.",
      "ref": "nuclear-size",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-004",
      "text": "Nuclear density ≈ 2.3 × 10¹⁷ kg m⁻³ for all nuclei.",
      "ref": "nuclear-size",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-005",
      "text": "E = mc²; 1 u ≡ 931.5 MeV.",
      "ref": "mass-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-006",
      "text": "Δm = Zm_H + Nm_n − M_atom; E_b = Δm × 931.5 MeV.",
      "ref": "binding-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-007",
      "text": "Higher E_b/A ⇒ more stable; peak ≈ 8.8 MeV at A ≈ 56.",
      "ref": "be-curve",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-008",
      "text": "Saturation: E_b/A ≈ 8 MeV for 30 < A < 170.",
      "ref": "be-curve",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-009",
      "text": "Nuclear force: strong, short-range, charge-independent, repulsive core.",
      "ref": "nuclear-force",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-010",
      "text": "Q = (m_before − m_after)c²; ²³⁵U fission ≈ 200 MeV.",
      "ref": "fission",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-011",
      "text": "Reactor: moderator slows neutrons; control rods absorb them.",
      "ref": "fission",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-012",
      "text": "D + T → ⁴He + n + 17.6 MeV; needs ~10⁷–10⁸ K.",
      "ref": "fusion",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-013",
      "text": "α: A − 4, Z − 2; β⁻: Z + 1; β⁺: Z − 1; γ: none.",
      "ref": "decay-modes",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-014",
      "text": "N = N₀e^{−λt}; R = λN.",
      "ref": "decay-law",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-015",
      "text": "T½ = 0.693/λ; τ = 1/λ; N₀/2ⁿ after n half-lives.",
      "ref": "decay-law",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "formulaSheet": [
    {
      "id": "f-amu",
      "label": "Atomic mass unit",
      "expression": "1 u = (mass of ¹²C atom)/12 = 1.6605 × 10⁻²⁷ kg",
      "variables": [
        {
          "symbol": "u",
          "name": "unified atomic mass unit",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "neutral-atom scale"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "confusing mass number A (an integer) with mass in u"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-nuclear-radius",
      "label": "Nuclear radius",
      "expression": "R = R₀A^{1/3}, R₀ ≈ 1.2 fm",
      "variables": [
        {
          "symbol": "R",
          "name": "nuclear radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "A",
          "name": "mass number",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "R₀",
          "name": "constant ≈ 1.2 × 10⁻¹⁵ m",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "approximately spherical nuclei"
      ],
      "derivedFrom": "Scattering experiments; volume ∝ A",
      "commonMistakes": [
        "using R ∝ A"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-nuclear-density",
      "label": "Nuclear density",
      "expression": "ρ = 3m_u/(4πR₀³) ≈ 2.3 × 10¹⁷ kg m⁻³",
      "variables": [
        {
          "symbol": "ρ",
          "name": "density of nuclear matter",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        }
      ],
      "conditions": [
        "same for all nuclei"
      ],
      "derivedFrom": "Mass ∝ A and volume ∝ A",
      "commonMistakes": [
        "expecting heavier nuclei to be denser"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-mass-energy",
      "label": "Mass–energy equivalence",
      "expression": "E = mc²; 1 u ≡ 931.5 MeV",
      "variables": [
        {
          "symbol": "E",
          "name": "energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "c",
          "name": "speed of light",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "any process"
      ],
      "derivedFrom": "Special relativity",
      "commonMistakes": [
        "multiplying u by 931.5 and calling it joules"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-binding-energy",
      "label": "Mass defect and binding energy",
      "expression": "Δm = Zm_H + Nm_n − M_atom; E_b = Δm c² = Δm (u) × 931.5 MeV; E_bn = E_b/A",
      "variables": [
        {
          "symbol": "Δm",
          "name": "mass defect",
          "unit": "u or kg",
          "dimension": "[M]"
        },
        {
          "symbol": "E_b",
          "name": "binding energy",
          "unit": "MeV or J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "N",
          "name": "neutron number A − Z",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "atomic masses (electrons cancel via m_H)"
      ],
      "derivedFrom": "E = mc² applied to the mass deficit",
      "commonMistakes": [
        "using m_p with atomic masses",
        "forgetting to divide by A for E_b per nucleon"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-q-value",
      "label": "Q-value of a reaction",
      "expression": "Q = (Σm_initial − Σm_final)c²",
      "variables": [
        {
          "symbol": "Q",
          "name": "energy released",
          "unit": "MeV",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "masses including all particles; Q > 0 exothermic"
      ],
      "derivedFrom": "Energy conservation with E = mc²",
      "commonMistakes": [
        "reversing the order (sign error)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-decay-changes",
      "label": "Changes in decay",
      "expression": "α: (A, Z) → (A − 4, Z − 2); β⁻: (A, Z + 1); β⁺: (A, Z − 1); γ: no change",
      "variables": [
        {
          "symbol": "A",
          "name": "mass number",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "Z",
          "name": "atomic number",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "charge and nucleon number conserved"
      ],
      "derivedFrom": "Conservation of charge and nucleon number",
      "commonMistakes": [
        "changing A in β decay"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-decay-law",
      "label": "Radioactive decay law",
      "expression": "N = N₀e^(−λt); activity R = −dN/dt = λN = R₀e^(−λt)",
      "variables": [
        {
          "symbol": "λ",
          "name": "decay constant",
          "unit": "s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "R",
          "name": "activity",
          "unit": "Bq",
          "dimension": "[T-1]"
        },
        {
          "symbol": "N",
          "name": "number of undecayed nuclei",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "large numbers of nuclei"
      ],
      "derivedFrom": "dN/dt = −λN",
      "commonMistakes": [
        "treating activity as the number of nuclei"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-half-life",
      "label": "Half-life and mean life",
      "expression": "T½ = ln 2/λ = 0.693/λ; τ = 1/λ; N = N₀(½)^{t/T½}",
      "variables": [
        {
          "symbol": "T½",
          "name": "half-life",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "τ",
          "name": "mean life",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "exponential decay"
      ],
      "derivedFrom": "N = N₀/2 at t = T½",
      "commonMistakes": [
        "writing T½ = λ/0.693",
        "subtracting halves linearly"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "formulaGroups": [
    {
      "id": "g-structure",
      "title": "G1 — Composition, size and density",
      "formulaIds": [
        "f-amu",
        "f-nuclear-radius",
        "f-nuclear-density"
      ]
    },
    {
      "id": "g-binding",
      "title": "G2 — Mass–energy and binding energy",
      "formulaIds": [
        "f-mass-energy",
        "f-binding-energy"
      ]
    },
    {
      "id": "g-energy",
      "title": "G3 — Nuclear reactions",
      "formulaIds": [
        "f-q-value"
      ]
    },
    {
      "id": "g-decay",
      "title": "G4 — Radioactivity (beyond the CBSE 2025-26 syllabus)",
      "formulaIds": [
        "f-decay-changes",
        "f-decay-law",
        "f-half-life"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-amu",
    "f-nuclear-radius",
    "f-nuclear-density",
    "f-mass-energy",
    "f-binding-energy",
    "f-q-value",
    "f-decay-changes",
    "f-decay-law"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "How many protons, neutrons and nucleons are there in the nucleus ⁵⁶₂₆Fe?",
      "steps": [
        "Given: A = 56; Z = 26",
        "Required: Z, N, A",
        "Principle: A = Z + N. — The mass number counts all nucleons; the atomic number counts protons.",
        "Protons: Z = 26; nucleons: A = 56.",
        "Neutrons: N = A − Z = 56 − 26 = 30.",
        "Alternative: ⁵⁴Fe, with 28 neutrons, is an isotope of ⁵⁶Fe.",
        "Trap: Taking N = A."
      ],
      "answer": "30 neutrons (26 protons, 56 nucleons)",
      "answerUnit": "neutrons",
      "formulaRefs": [
        "f-amu"
      ],
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-02",
      "level": "neet",
      "problem": "Find the radius of the ²⁷Al nucleus, taking R₀ = 1.2 fm.",
      "steps": [
        "Given: A = 27; R₀ = 1.2 fm",
        "Required: R",
        "Principle: R = R₀A^{1/3}. — Nuclear volume is proportional to A.",
        "A^{1/3} = 27^{1/3} = 3.",
        "R = 1.2 × 3 = 3.6 fm.",
        "Alternative: That is 3.6 × 10⁻¹⁵ m, about 1/30 000 of the atom's radius.",
        "Trap: Using R ∝ A, giving 32 fm."
      ],
      "answer": "3.6 fm",
      "answerUnit": "fm",
      "formulaRefs": [
        "f-nuclear-radius"
      ],
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-03",
      "level": "neet",
      "problem": "Find the ratio of the radius of a ⁶⁴Cu nucleus to that of a ²⁷Al nucleus.",
      "steps": [
        "Given: A₁ = 64; A₂ = 27",
        "Required: R₁/R₂",
        "Principle: R ∝ A^{1/3}. — R₀ cancels in the ratio.",
        "R₁/R₂ = (64/27)^{1/3}.",
        "= 4/3 ≈ 1.33.",
        "Alternative: The volume ratio is 64/27 ≈ 2.37, the same as the mass-number ratio.",
        "Trap: Writing 64/27 for the radius ratio."
      ],
      "answer": "1.33",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-nuclear-radius"
      ],
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-04",
      "level": "board",
      "problem": "Find the energy equivalent of 1.0 g of mass.",
      "steps": [
        "Given: m = 1.0 × 10⁻³ kg; c = 3 × 10⁸ m s⁻¹",
        "Required: E",
        "Principle: E = mc². — Mass and energy are equivalent.",
        "E = 10⁻³ × (3 × 10⁸)².",
        "E = 9.0 × 10¹³ J.",
        "Alternative: This is roughly the energy of burning 3000 tonnes of coal.",
        "Trap: Using grams instead of kilograms."
      ],
      "answer": "9.0 × 10¹³ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-mass-energy"
      ],
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-05",
      "level": "neet",
      "problem": "Find the binding energy and the binding energy per nucleon of ⁴He. (m_H = 1.007 825 u, m_n = 1.008 665 u, M(⁴He) = 4.002 603 u.)",
      "steps": [
        "Given: Z = 2, N = 2; M = 4.002 603 u",
        "Required: E_b, E_b/A",
        "Principle: Δm = Zm_H + Nm_n − M_atom; E_b = Δm × 931.5 MeV. — Using m_H with atomic masses cancels the electrons.",
        "Zm_H + Nm_n = 2.015 650 + 2.017 330 = 4.032 980 u.",
        "Δm = 4.032 980 − 4.002 603 = 0.030 377 u.",
        "E_b = 0.030 377 × 931.5 = 28.30 MeV; E_b/A = 7.07 MeV.",
        "Alternative: In joules: 28.30 × 1.6 × 10⁻¹³ = 4.53 × 10⁻¹² J per nucleus.",
        "Trap: Using the proton mass with the atomic mass of helium."
      ],
      "answer": "28.30 MeV (7.07 MeV per nucleon)",
      "answerUnit": "MeV",
      "formulaRefs": [
        "f-binding-energy"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-06",
      "level": "jee-main",
      "problem": "Find the binding energy per nucleon of ⁵⁶Fe, whose atomic mass is 55.934 937 u.",
      "steps": [
        "Given: Z = 26, N = 30; M = 55.934 937 u",
        "Required: E_b/A",
        "Principle: E_b/A = [Zm_H + Nm_n − M] × 931.5/A. — ⁵⁶Fe sits near the peak of the binding-energy curve.",
        "26 × 1.007 825 + 30 × 1.008 665 = 26.203 450 + 30.259 950 = 56.463 400 u.",
        "Δm = 56.463 400 − 55.934 937 = 0.528 463 u; E_b = 492.3 MeV.",
        "E_b/A = 492.3/56 = 8.79 MeV.",
        "Alternative: Compare ⁴He at 7.07 MeV: iron's nucleons are about 1.7 MeV each more tightly bound.",
        "Trap: Quoting the total binding energy as the measure of stability."
      ],
      "answer": "8.79 MeV per nucleon",
      "answerUnit": "MeV",
      "formulaRefs": [
        "f-binding-energy"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-07",
      "level": "neet",
      "problem": "Estimate the density of nuclear matter, taking the mass of a nucleon as 1.66 × 10⁻²⁷ kg and R₀ = 1.2 fm.",
      "steps": [
        "Given: m_u = 1.66 × 10⁻²⁷ kg; R₀ = 1.2 × 10⁻¹⁵ m",
        "Required: ρ",
        "Principle: ρ = 3m_u/(4πR₀³), independent of A. — Mass and volume are both proportional to A.",
        "R₀³ = 1.728 × 10⁻⁴⁵ m³; 4πR₀³ = 2.171 × 10⁻⁴⁴ m³.",
        "ρ = 3 × 1.66 × 10⁻²⁷/2.171 × 10⁻⁴⁴ = 2.29 × 10¹⁷ kg m⁻³.",
        "Alternative: A 1 cm³ drop of nuclear matter would have a mass of about 2.3 × 10¹¹ kg.",
        "Trap: Expecting the density to grow with A."
      ],
      "answer": "2.29 × 10¹⁷ kg m⁻³",
      "answerUnit": "kg m⁻³",
      "formulaRefs": [
        "f-nuclear-density"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-08",
      "level": "jee-main",
      "problem": "Find the energy released in ²H + ³H → ⁴He + n. (Masses in u: ²H 2.014 102, ³H 3.016 049, ⁴He 4.002 603, n 1.008 665.)",
      "steps": [
        "Given: masses as listed",
        "Required: Q",
        "Principle: Q = (m_before − m_after) × 931.5 MeV. — Mass lost appears as kinetic energy of the products.",
        "Before: 2.014 102 + 3.016 049 = 5.030 151 u.",
        "After: 4.002 603 + 1.008 665 = 5.011 268 u.",
        "Δm = 0.018 883 u; Q = 0.018 883 × 931.5 = 17.59 MeV.",
        "Alternative: About 3.5 MeV per nucleon, four times the ≈ 0.85 MeV per nucleon of uranium fission.",
        "Trap: Subtracting the masses the wrong way round and getting a negative Q."
      ],
      "answer": "17.59 MeV",
      "answerUnit": "MeV",
      "formulaRefs": [
        "f-q-value"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-09",
      "level": "jee-main",
      "problem": "Each fission of ²³⁵U releases about 200 MeV. Estimate the energy released by the complete fission of 1.0 kg of ²³⁵U.",
      "steps": [
        "Given: 200 MeV per fission; molar mass 235 g",
        "Required: E",
        "Principle: Number of nuclei × energy per fission. — Each nucleus undergoes one fission.",
        "Nuclei in 1 kg = 6.022 × 10²³ × 1000/235 = 2.56 × 10²⁴.",
        "E = 2.56 × 10²⁴ × 200 × 1.6 × 10⁻¹³ J = 8.2 × 10¹³ J.",
        "Alternative: Burning 1 kg of coal gives only about 3 × 10⁷ J.",
        "Trap: Forgetting to convert MeV to joules."
      ],
      "answer": "8.2 × 10¹³ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-q-value"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-10",
      "level": "jee-main",
      "problem": "A nucleus with A = 240 and binding energy 7.6 MeV per nucleon splits into two nuclei with A = 120 and 8.5 MeV per nucleon each. Estimate the energy released.",
      "steps": [
        "Given: A = 240, 7.6 MeV/nucleon; 2 × (A = 120, 8.5 MeV/nucleon)",
        "Required: Q",
        "Principle: Q = E_b(products) − E_b(reactant). — Tighter binding of the products means less mass.",
        "E_b before = 240 × 7.6 = 1824 MeV.",
        "E_b after = 2 × 120 × 8.5 = 2040 MeV.",
        "Q = 2040 − 1824 = 216 MeV.",
        "Alternative: This matches the usual figure of about 200 MeV per fission.",
        "Trap: Subtracting binding energies per nucleon directly (0.9 MeV)."
      ],
      "answer": "216 MeV",
      "answerUnit": "MeV",
      "formulaRefs": [
        "f-q-value",
        "f-binding-energy"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-11",
      "level": "jee-advanced",
      "problem": "A reactor produces 1000 MW of heat from the fission of ²³⁵U, each fission releasing 200 MeV. How many fissions occur per second?",
      "steps": [
        "Given: P = 1.0 × 10⁹ W; 200 MeV per fission",
        "Required: fission rate",
        "Principle: Rate = P/(energy per fission). — Power is energy per unit time.",
        "Energy per fission = 200 × 1.6 × 10⁻¹³ = 3.2 × 10⁻¹¹ J.",
        "Rate = 10⁹/(3.2 × 10⁻¹¹) = 3.13 × 10¹⁹ s⁻¹.",
        "Alternative: That consumes about 12 mg of ²³⁵U per second, roughly 1 kg per day.",
        "Trap: Leaving the energy per fission in MeV."
      ],
      "answer": "3.13 × 10¹⁹ fissions per second",
      "answerUnit": "s⁻¹",
      "formulaRefs": [
        "f-q-value"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-12",
      "level": "jee-advanced",
      "problem": "²³⁸₉₂U decays through a series of α and β⁻ decays to ²⁰⁶₈₂Pb. How many α and β⁻ particles are emitted?",
      "steps": [
        "Given: ²³⁸₉₂U → ²⁰⁶₈₂Pb",
        "Required: number of α and β⁻",
        "Principle: Only α decay changes A (by 4); then balance Z with β⁻ decays. — β⁻ decay leaves A unchanged and raises Z by 1.",
        "ΔA = 238 − 206 = 32 ⇒ 8 α decays, lowering Z by 16 to 76.",
        "Z must reach 82, so 82 − 76 = 6 β⁻ decays.",
        "Alternative: Check: Z = 92 − 2 × 8 + 6 = 82. ✓",
        "Trap: Trying to balance Z before fixing the number of α decays."
      ],
      "answer": "8 α and 6 β⁻",
      "answerUnit": "α particles",
      "formulaRefs": [
        "f-decay-changes"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-13",
      "level": "jee-advanced",
      "problem": "A radioactive isotope has a decay constant of 0.0231 per day. Find its half-life and mean life.",
      "steps": [
        "Given: λ = 0.0231 day⁻¹",
        "Required: T½, τ",
        "Principle: T½ = 0.693/λ; τ = 1/λ. — Both follow from N = N₀e^{−λt}.",
        "T½ = 0.693/0.0231 = 30.0 days.",
        "τ = 1/0.0231 = 43.3 days.",
        "Alternative: The mean life is always 1.44 times the half-life.",
        "Trap: Writing T½ = λ/0.693."
      ],
      "answer": "30.0 days (τ = 43.3 days)",
      "answerUnit": "days",
      "formulaRefs": [
        "f-half-life"
      ],
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-14",
      "level": "jee-advanced",
      "problem": "A sample has a half-life of 5.0 days. What fraction of the original nuclei remains after 20 days?",
      "steps": [
        "Given: T½ = 5.0 days; t = 20 days",
        "Required: N/N₀",
        "Principle: N/N₀ = (½)^{t/T½}. — Each half-life halves what remains.",
        "t/T½ = 20/5 = 4.",
        "N/N₀ = (½)⁴ = 1/16 = 0.0625.",
        "Alternative: So 15/16 (93.75%) of the nuclei have decayed.",
        "Trap: Subtracting a fixed amount each half-life and concluding nothing remains after two."
      ],
      "answer": "0.0625 (one-sixteenth)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-half-life"
      ],
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-15",
      "level": "jee-advanced",
      "problem": "Find the activity of 1.0 g of ²²⁶Ra, whose half-life is 1600 years. (1 year = 3.156 × 10⁷ s.)",
      "steps": [
        "Given: m = 1.0 g, molar mass 226 g; T½ = 1600 y",
        "Required: R",
        "Principle: R = λN with λ = 0.693/T½. — Activity is the number of decays per second.",
        "N = 6.022 × 10²³/226 = 2.665 × 10²¹.",
        "T½ = 1600 × 3.156 × 10⁷ = 5.05 × 10¹⁰ s; λ = 0.693/5.05 × 10¹⁰ = 1.372 × 10⁻¹¹ s⁻¹.",
        "R = 1.372 × 10⁻¹¹ × 2.665 × 10²¹ = 3.66 × 10¹⁰ Bq.",
        "Alternative: The curie was originally defined as roughly the activity of 1 g of radium.",
        "Trap: Leaving the half-life in years while wanting the activity in becquerel."
      ],
      "answer": "3.66 × 10¹⁰ Bq (about 1 Ci)",
      "answerUnit": "Bq",
      "formulaRefs": [
        "f-decay-law",
        "f-half-life"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-16",
      "level": "jee-advanced",
      "problem": "²²⁶Ra at rest decays by α emission to ²²²Rn with Q = 4.87 MeV. Find the kinetic energy of the α particle.",
      "steps": [
        "Given: Q = 4.87 MeV; A = 226",
        "Required: K_α",
        "Principle: Momentum conservation: p_α = p_Rn, so K ∝ 1/m; K_α = Q(A − 4)/A. — The lighter particle carries off most of the energy.",
        "p_α = p_Rn ⇒ K_α/K_Rn = m_Rn/m_α = 222/4.",
        "K_α = Q × 222/226 = 4.87 × 0.9823 = 4.78 MeV.",
        "K_Rn = 4.87 − 4.78 = 0.09 MeV.",
        "Alternative: Because the energies are fixed by momentum conservation, α particles from a given decay are mono-energetic.",
        "Trap: Giving the α particle all of Q."
      ],
      "answer": "4.78 MeV",
      "answerUnit": "MeV",
      "formulaRefs": [
        "f-q-value",
        "f-decay-changes"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "se-17",
      "level": "jee-advanced",
      "problem": "The ¹⁴C activity per gram of carbon in an old wooden object is 10% of that in living wood. Estimate its age. (T½ of ¹⁴C = 5730 years.)",
      "steps": [
        "Given: R/R₀ = 0.10; T½ = 5730 y",
        "Required: t",
        "Principle: R = R₀e^{−λt} ⇒ t = (T½/ln 2) ln(R₀/R). — Living wood keeps its ¹⁴C topped up; after death it simply decays.",
        "ln(R₀/R) = ln 10 = 2.303.",
        "t = 5730 × 2.303/0.693 = 1.90 × 10⁴ years.",
        "Alternative: Check: between 3 half-lives (12.5%, 17 190 y) and 4 half-lives (6.25%, 22 920 y). ✓",
        "Trap: Dividing 90% by 50% to count half-lives."
      ],
      "answer": "1.90 × 10⁴ years",
      "answerUnit": "years",
      "formulaRefs": [
        "f-decay-law",
        "f-half-life"
      ],
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "dpp": [
    {
      "id": "dpp-p01",
      "number": 1,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The particles that make up an atomic nucleus are called nucleons. They are",
      "options": [
        "protons only",
        "protons and neutrons",
        "protons and electrons",
        "neutrons and electrons"
      ],
      "correctIndex": 1,
      "solution": "A nucleus contains Z protons and N neutrons; together these A = Z + N particles are the nucleons. Electrons are outside the nucleus.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p02",
      "number": 2,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Taking R₀ = 1.2 fm, the radius of a nucleus of mass number 64 is",
      "options": [
        "4.8 fm",
        "76.8 fm",
        "9.6 fm",
        "2.4 fm"
      ],
      "correctIndex": 0,
      "solution": "R = R₀A^{1/3} = 1.2 × 64^{1/3} = 1.2 × 4 = 4.8 fm.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p03",
      "number": 3,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The ratio of the radii of two nuclei with mass numbers 125 and 8 is",
      "options": [
        "15.6",
        "1.25",
        "5",
        "2.5"
      ],
      "correctIndex": 3,
      "solution": "R ∝ A^{1/3}: (125/8)^{1/3} = 5/2 = 2.5.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p04",
      "number": 4,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Assertion (A): The density of nuclear matter is nearly the same for all nuclei.\n\nReason (R): Since R ∝ A^{1/3}, the volume of a nucleus is proportional to its mass number.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Mass ∝ A and volume ∝ R³ ∝ A, so their ratio does not depend on A. Both true; the reason explains the assertion.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p05",
      "number": 5,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The energy equivalent of one atomic mass unit is about",
      "options": [
        "1.6605 MeV",
        "931.5 MeV",
        "9.315 MeV",
        "0.511 MeV"
      ],
      "correctIndex": 1,
      "solution": "E = (1.660 54 × 10⁻²⁷ kg)(2.998 × 10⁸ m s⁻¹)² = 1.4924 × 10⁻¹⁰ J = 931.5 MeV.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p06",
      "number": 6,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Isotopes of an element have the same",
      "options": [
        "number of protons",
        "number of neutrons",
        "mass number",
        "number of nucleons"
      ],
      "correctIndex": 0,
      "solution": "Isotopes have the same atomic number Z (protons) but different numbers of neutrons, so their mass numbers differ.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p07",
      "number": 7,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The mass defect of a nucleus is 0.1 u. Its binding energy is",
      "options": [
        "931.5 MeV",
        "9.315 MeV",
        "0.1 MeV",
        "93.15 MeV"
      ],
      "correctIndex": 3,
      "solution": "E_b = Δm × 931.5 MeV/u = 0.1 × 931.5 = 93.15 MeV.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p08",
      "number": 8,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The nuclear force between nucleons is",
      "options": [
        "the same as the electrostatic force",
        "weaker than gravity between nucleons",
        "short-ranged and nearly charge independent",
        "long-ranged and charge dependent"
      ],
      "correctIndex": 2,
      "solution": "The nuclear force acts only over a few femtometres and is about the same for n–n, p–p and n–p pairs; at those distances it is far stronger than the Coulomb force.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p10",
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A nucleus with mass number 20 has a binding energy of 160 MeV. Its binding energy per nucleon is",
      "options": [
        "3200 MeV",
        "0.125 MeV",
        "16 MeV",
        "8 MeV"
      ],
      "correctIndex": 3,
      "solution": "E_b/A = 160/20 = 8 MeV per nucleon.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p11",
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The Sun's energy comes mainly from",
      "options": [
        "nuclear fusion",
        "nuclear fission",
        "chemical burning",
        "gravitational collapse alone"
      ],
      "correctIndex": 0,
      "solution": "In the Sun's core, hydrogen nuclei fuse into helium (the proton–proton chain), converting mass into energy.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p12",
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Statement I: The mass of a nucleus is less than the total mass of its separate nucleons.\nStatement II: The binding energy per nucleon is largest for the heaviest nuclei.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 1,
      "solution": "The mass defect Δm is always positive: I is true. E_b/A peaks near A ≈ 56 and falls for heavy nuclei: II is false.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p13",
      "number": 12,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A fission releases about 200 MeV. In joules this is about",
      "options": [
        "2.0 × 10⁻¹¹ J",
        "3.2 × 10⁻⁸ J",
        "3.2 × 10⁻¹¹ J",
        "3.2 × 10⁻¹³ J"
      ],
      "correctIndex": 2,
      "solution": "1 MeV = 1.6 × 10⁻¹³ J, so 200 MeV = 3.2 × 10⁻¹¹ J.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p14",
      "number": 13,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In a nuclear reactor, the moderator is used to",
      "options": [
        "absorb all the neutrons",
        "shield the operators from γ rays",
        "speed up the neutrons",
        "slow down the neutrons"
      ],
      "correctIndex": 3,
      "solution": "²³⁵U captures slow neutrons far more readily, so a moderator (water, heavy water or graphite) slows the fast fission neutrons by collisions.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p15",
      "number": 14,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Assertion (A): Nuclear fusion requires extremely high temperatures.\n\nReason (R): Nuclei must overcome their Coulomb repulsion to come within range of the nuclear force.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Only at temperatures of about 10⁷–10⁸ K do nuclei collide fast enough to get within a few femtometres. Both true; the reason explains the assertion.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p16",
      "number": 15,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The number of neutrons in the nucleus ²³⁸₉₂U is",
      "options": [
        "330",
        "146",
        "238",
        "92"
      ],
      "correctIndex": 1,
      "solution": "The neutron number is N = A − Z = 238 − 92 = 146.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p41",
      "number": 16,
      "level": "board",
      "label": "Practice question",
      "question": "The mass number A of a nucleus is the number of",
      "options": [
        "electrons",
        "nucleons",
        "protons",
        "neutrons"
      ],
      "correctIndex": 1,
      "solution": "A = Z + N counts all the protons and neutrons, i.e. all the nucleons, in the nucleus.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p42",
      "number": 17,
      "level": "board",
      "label": "Practice question",
      "question": "One fermi (femtometre), the unit used for nuclear sizes, equals",
      "options": [
        "10⁻¹⁵ m",
        "10⁻¹² m",
        "10⁻¹⁰ m",
        "10⁻¹⁸ m"
      ],
      "correctIndex": 0,
      "solution": "1 fm = 10⁻¹⁵ m; nuclear radii are a few femtometres, while atoms are about 10⁻¹⁰ m across.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p43",
      "number": 18,
      "level": "board",
      "label": "Practice question",
      "question": "Isobars have the same",
      "options": [
        "atomic number",
        "neutron number",
        "chemical properties",
        "mass number"
      ],
      "correctIndex": 3,
      "solution": "Isobars, such as ³H and ³He, have the same mass number A but different atomic numbers, so they are different elements.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dpp-p44",
      "number": 19,
      "level": "board",
      "label": "Practice question",
      "question": "The fuel planned for the first fusion power reactors is",
      "options": [
        "plutonium-239",
        "thorium-232",
        "deuterium and tritium",
        "uranium-235"
      ],
      "correctIndex": 2,
      "solution": "The D–T reaction ²H + ³H → ⁴He + n releases 17.6 MeV and has the lowest ignition temperature of practical fusion reactions.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "examPractice": [
    {
      "id": "xp-p21",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Two nuclei with A = 2 and binding energy 1.1 MeV per nucleon fuse to form a nucleus with A = 4 and binding energy 7.1 MeV per nucleon. The energy released is about",
      "options": [
        "6 MeV",
        "28.4 MeV",
        "32.8 MeV",
        "24 MeV"
      ],
      "correctIndex": 3,
      "solution": "E_b after = 4 × 7.1 = 28.4 MeV; before = 2 × 2 × 1.1 = 4.4 MeV. Q = 28.4 − 4.4 = 24 MeV.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p23",
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): Energy is released when a heavy nucleus splits into two medium-mass nuclei.\n\nReason (R): The fragments have a higher binding energy per nucleon than the original nucleus.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Higher E_b/A means the products are more tightly bound and have less total mass; the difference is released. Both true; the reason explains the assertion.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p24",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The mass equivalent of 1 MeV of energy, in atomic mass units, is about",
      "options": [
        "1.07 × 10⁻³ u",
        "931.5 u",
        "1.07 × 10⁻² u",
        "0.511 u"
      ],
      "correctIndex": 0,
      "solution": "1 u ≡ 931.5 MeV, so 1 MeV ≡ 1/931.5 u = 1.07 × 10⁻³ u.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p25",
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The ratio of the nuclear density of ²³⁸U to that of ⁴He is about",
      "options": [
        "59.5",
        "3.9",
        "0.017",
        "1"
      ],
      "correctIndex": 3,
      "solution": "Nuclear density 3m_u/(4πR₀³) does not depend on A, so the ratio is 1.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p28",
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Which of these is NOT a property of the nuclear force?",
      "options": [
        "It follows an inverse-square law over all distances",
        "It is short-ranged",
        "It is nearly charge independent",
        "It saturates"
      ],
      "correctIndex": 0,
      "solution": "The nuclear force falls off much faster than 1/r² and is negligible beyond a few femtometres. The other three are genuine properties.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p29",
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: At the same separation, the nuclear force between two neutrons is about the same as between two protons.\nStatement II: The nuclear force is repulsive at all separations.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "The nuclear force is charge independent: I is true. It is strongly attractive at 1–2 fm and repulsive only below about 0.8 fm: II is false.",
      "difficulty": "easy",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p30",
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The binding energy per nucleon of ¹⁶O is 7.98 MeV. Its total binding energy is about",
      "options": [
        "63.8 MeV",
        "127.7 MeV",
        "7.98 MeV",
        "0.5 MeV"
      ],
      "correctIndex": 1,
      "solution": "E_b = A × (E_b/A) = 16 × 7.98 = 127.7 MeV.",
      "difficulty": "medium",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "xp-p40",
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Samples A and B start with equal numbers of nuclei. A has half-life 1 h and B has half-life 2 h. After 4 h, the ratio N_A/N_B is",
      "options": [
        "4",
        "2",
        "0.25",
        "0.5"
      ],
      "correctIndex": 2,
      "solution": "N_A = N₀/2⁴ = N₀/16; N_B = N₀/2² = N₀/4. Ratio = 1/4.",
      "difficulty": "hard",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "experiments": [],
  "revisionChecklist": [
    {
      "id": "rev-01",
      "text": "Nuclide notation; isotopes, isobars, isotones.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-02",
      "text": "R = R₀A^{1/3}; constant density (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-03",
      "text": "E = mc²; 931.5 MeV per u.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-04",
      "text": "Mass defect and binding energy (derivation with atomic masses).",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-05",
      "text": "BE/A curve; fission and fusion.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-06",
      "text": "Properties of the nuclear force.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-07",
      "text": "α, β, γ decay; decay law, half-life and mean life (derivation): beyond the CBSE 2025-26 syllabus; exam coverage pending official confirmation.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    }
  ],
  "pyqs": []
};

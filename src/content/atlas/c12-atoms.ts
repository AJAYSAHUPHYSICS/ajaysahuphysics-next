// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12Atoms: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-atoms",
  "cls": "12",
  "slug": "atoms",
  "title": "Atoms",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 12 Atoms (rationalised)",
    "neetUnit": "Unit 18 Atoms and Nuclei",
    "jeeMainUnit": "Unit 18 Atoms and Nuclei",
    "jeeAdvancedArea": "Modern Physics — Bohr model, hydrogen spectrum, characteristic and continuous X-rays, Moseley's law",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "What does an atom look like inside? This chapter follows the experiments that answered the question. Firing alpha particles at a thin gold foil showed that almost all of an atom's mass and all of its positive charge sit in a tiny nucleus. A nucleus orbited by electrons should, by classical physics, collapse in a flash and give a continuous spectrum — yet atoms are stable and hydrogen emits sharp lines. Bohr resolved this with quantised orbits, deriving the radii, speeds and energies of hydrogen-like atoms and explaining the hydrogen spectral series, and de Broglie's matter waves gave the quantisation a natural meaning. The chapter ends, for JEE Advanced, with X-ray spectra and Moseley's law, which fixed the order of elements by atomic number.",
    "learningOutcomes": [
      "Describe the alpha-scattering experiment and the conclusions that led to the nuclear model.",
      "Calculate the distance of closest approach and relate impact parameter to scattering angle.",
      "Explain why the classical nuclear atom fails.",
      "State Bohr's postulates and derive the radius, speed and energy of the nth orbit of a hydrogen-like atom.",
      "Use the energy-level diagram to find wavelengths of spectral lines and identify the hydrogen series.",
      "Interpret Bohr's quantisation condition using de Broglie waves.",
      "Describe continuous and characteristic X-ray spectra and apply Moseley's law (JEE Advanced)."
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
      "id": "part-nuclear-atom",
      "title": "The Nuclear Atom",
      "sectionIds": [
        "alpha-scattering",
        "impact-parameter",
        "rutherford-limits"
      ]
    },
    {
      "id": "part-bohr",
      "title": "Bohr's Model of the Hydrogen Atom",
      "sectionIds": [
        "atomic-spectra",
        "bohr-postulates",
        "bohr-radius-energy",
        "energy-levels"
      ]
    },
    {
      "id": "part-xrays",
      "title": "X-ray Spectra",
      "sectionIds": [
        "xray-spectrum",
        "moseley"
      ]
    }
  ],
  "notes": [
    {
      "id": "alpha-scattering",
      "heading": "Alpha-particle scattering and the nucleus",
      "body": "In the early model proposed by J. J. Thomson, an atom was a sphere of positive charge with electrons embedded in it. Such a spread-out charge can only deflect a fast alpha particle by a tiny angle.\n\nTo test this, Geiger and Marsden, working with Rutherford, directed a narrow beam of alpha particles (helium nuclei, charge +2e, energy a few MeV) from a radioactive source at a very thin gold foil and counted the scattered particles at different angles with a fluorescent screen viewed through a microscope. They found:\n\n- Most alpha particles passed straight through or were deflected by only a degree or two.\n- A small fraction were deflected by large angles, and roughly 1 in 8000 was turned back by more than 90°.\n\nRutherford concluded that the positive charge and almost all the mass of an atom are concentrated in a nucleus that is tiny compared with the atom. Only an alpha particle that happens to come very close to a nucleus meets a field strong enough to turn it sharply; most pass far from any nucleus.\n\nDistance of closest approach. An alpha particle fired straight at a nucleus slows down as it climbs the Coulomb potential hill, stops momentarily, and is turned back. At that point all its kinetic energy K has become potential energy, so the closest distance r₀ satisfies K = (1/4πε₀)(2e)(Ze)/r₀. For 7.7 MeV alpha particles on gold (Z = 79), r₀ ≈ 3 × 10⁻¹⁴ m, which gives an upper limit to the size of the nucleus — about 10⁻⁴ of the atomic size of about 10⁻¹⁰ m.\n\nDerivation — Distance of closest approach\n1. An alpha particle (charge 2e) with kinetic energy K moves directly towards a nucleus of charge Ze; the nucleus is heavy and stays at rest.\n2. Energy is conserved: K + 0 = 0 + U(r₀) at the turning point, where the particle is momentarily at rest.\n3. U(r₀) = (1/4πε₀)(2e)(Ze)/r₀.\n4. Hence r₀ = (1/4πε₀)(2Ze²)/K.\nResult: r₀ = 2Ze²/(4πε₀K); r₀ ∝ Z/K.",
      "points": [
        "Most α particles pass through: the atom is mostly empty.",
        "A few deflect sharply: charge and mass are concentrated in a tiny nucleus.",
        "r₀ = 2kZe²/K for head-on approach.",
        "Nuclear size ~10⁻¹⁵–10⁻¹⁴ m; atom ~10⁻¹⁰ m."
      ],
      "figures": [
        {
          "id": "fig-d01-alpha-scattering",
          "src": "/content/c12-atoms/D01-alpha-scattering.svg",
          "alt": "Paths of alpha particles approaching a small positive nucleus from the left along parallel lines at different distances from it. Particles aimed far from the nucleus are deflected only slightly; those aimed closer are bent through larger angles; the one aimed almost directly at the nucleus is turned back towards the left. Particles passing above the nucleus are deflected upwards and those passing below it downwards.",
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
        "f-closest-approach"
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
      "id": "impact-parameter",
      "heading": "Impact parameter and scattering angle",
      "body": "The impact parameter b is the perpendicular distance from the nucleus to the line along which the alpha particle was initially travelling — the distance by which it would miss the nucleus if there were no force. The repulsion bends the path into a hyperbola, and the angle between the initial and final directions is the scattering angle θ.\n\nApplying Newton's laws to this Coulomb trajectory gives\n\n  b = (1/4πε₀)(Ze²/K) cot(θ/2) = (r₀/2) cot(θ/2),\n\nwhere r₀ is the head-on closest-approach distance for the same energy.\n\n- b = 0 (head-on): cot(θ/2) = 0, θ = 180° — the particle bounces straight back.\n- Small b: large θ. Large b: θ is small.\n\nBecause only alpha particles with very small b are scattered through large angles, and the chance of a small b is tiny, large-angle scattering is rare — exactly as observed. Rutherford used this relation to predict how the number of scattered particles should vary with angle, and the measured counts agreed over a very wide range of angles, confirming the nuclear model.",
      "points": [
        "b = (r₀/2) cot(θ/2).",
        "b = 0 ⇒ θ = 180°.",
        "Smaller b ⇒ larger scattering angle."
      ],
      "figures": [
        {
          "id": "fig-d02-impact-parameter",
          "src": "/content/c12-atoms/D02-impact-parameter.svg",
          "alt": "One alpha-particle path near a nucleus. The particle comes in from the left along a horizontal line that would pass at a perpendicular distance b above the nucleus; b, the impact parameter, is marked between the nucleus and this line. The repulsion bends the path upward into a hyperbola. Dashed straight lines extend the incoming and outgoing directions; they meet, and the angle θ between them is the scattering angle.",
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
        "f-impact-parameter"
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
      "id": "rutherford-limits",
      "heading": "Limits of the classical nuclear atom",
      "body": "In Rutherford's model, electrons circle the nucleus like planets round the Sun, the Coulomb attraction providing the centripetal force. Classical electromagnetism raises two serious problems:\n\n1. Stability. An electron in circular motion is accelerating, and an accelerating charge radiates electromagnetic waves. It should therefore lose energy continuously and spiral into the nucleus — in a time estimated at about 10⁻¹¹ s. Real atoms are stable.\n2. Spectra. As the electron spirals in, its orbital frequency would rise continuously, so the atom should emit a continuous range of frequencies. Instead, each element emits light only at a set of sharp, characteristic wavelengths.\n\nThe nuclear model correctly describes where the charge and mass are, but classical physics cannot explain how electrons behave around the nucleus. Bohr's model, which follows, breaks with classical physics precisely here.",
      "points": [
        "Accelerating electron should radiate and spiral in.",
        "Classical prediction: continuous spectrum; observed: line spectrum.",
        "Nuclear model kept; classical electron motion abandoned."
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
      "id": "atomic-spectra",
      "heading": "Atomic spectra and the hydrogen series",
      "body": "A gas of free atoms, excited by an electric discharge or heating, emits light only at certain wavelengths: its emission line spectrum. White light passed through the same cool gas shows dark lines at the same wavelengths: the absorption spectrum. Each element has its own set of lines, a fingerprint used to identify it.\n\nThe visible lines of hydrogen — red at 656 nm, blue-green at 486 nm, and violet lines at 434 nm and 410 nm — form a series that crowds together towards a limit near 365 nm. All the wavelengths fit one formula:\n\n  1/λ = R(1/n_f² − 1/n_i²),\n\nwith R = 1.097 × 10⁷ m⁻¹ (the Rydberg constant), n_f = 2 for this Balmer series, and n_i = 3, 4, 5, …. Other series of hydrogen fit the same formula with other values of n_f:\n\nSeries · n_f · n_i · Region\nLyman · 1 · 2, 3, … · ultraviolet\nBalmer · 2 · 3, 4, … · visible (and near UV)\nPaschen · 3 · 4, 5, … · infrared\nBrackett · 4 · 5, 6, … · infrared\nPfund · 5 · 6, 7, … · infrared\n\nIn each series the longest wavelength comes from n_i = n_f + 1 and the shortest (the series limit) from n_i → ∞. For hydrogen-like ions with nuclear charge Ze, 1/λ is multiplied by Z².",
      "points": [
        "Emission and absorption lines at the same λ.",
        "1/λ = RZ²(1/n_f² − 1/n_i²); R = 1.097 × 10⁷ m⁻¹.",
        "Lyman UV; Balmer visible; Paschen, Brackett, Pfund IR.",
        "Series limit: n_i → ∞."
      ],
      "figures": [
        {
          "id": "fig-d03-balmer-lines",
          "src": "/content/c12-atoms/D03-balmer-lines.svg",
          "alt": "A spectrum strip from 350 nm to 700 nm showing the Balmer lines of hydrogen: Hα (red) at 656 nm, Hβ (blue-green) at 486 nm, Hγ (blue) at 434 nm and Hδ (violet) at 410 nm, followed by more lines in the near ultraviolet that crowd closer and closer together towards the series limit at 364.6 nm.",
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
        "f-rydberg"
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
      "id": "bohr-postulates",
      "heading": "Bohr's postulates and de Broglie's explanation",
      "body": "In 1913 Niels Bohr kept Rutherford's nucleus but added three new rules for the electron in a hydrogen atom:\n\n1. Stationary orbits. The electron can move only in certain circular orbits without radiating energy, contrary to classical theory. Each such orbit has a definite total energy, so these are stationary states.\n2. Quantised angular momentum. The allowed orbits are those for which the angular momentum is a whole-number multiple of h/2π: mvr = nh/(2π), n = 1, 2, 3, ….\n3. Transitions. An atom emits or absorbs radiation only when the electron jumps from one stationary state to another; the photon energy equals the energy difference, hν = E_i − E_f.\n\nThe second postulate looked arbitrary until de Broglie's hypothesis (1924). If the electron has a wavelength λ = h/(mv), a stable orbit should hold a whole number of wavelengths round its circumference, forming a standing wave; otherwise the wave would interfere destructively with itself. So\n\n  2πr = nλ = nh/(mv), i.e. mvr = nh/(2π),\n\nwhich is exactly Bohr's condition. The integer n is the number of de Broglie wavelengths in the orbit.\n\nDerivation — Bohr's condition from a standing de Broglie wave\n1. An electron of speed v in an orbit of radius r has de Broglie wavelength λ = h/(mv).\n2. For a stable standing wave round the orbit, the circumference must contain a whole number of wavelengths: 2πr = nλ.\n3. Substituting λ: 2πr = nh/(mv).\n4. Rearranging: mvr = nh/(2π), Bohr's quantisation of angular momentum.\nResult: L = mvr = nh/(2π) ⇔ 2πr = nλ.",
      "points": [
        "Stationary orbits do not radiate.",
        "L = mvr = nh/2π.",
        "hν = E_i − E_f.",
        "de Broglie: 2πr = nλ (n wavelengths per orbit)."
      ],
      "figures": [
        {
          "id": "fig-d05-de-broglie-orbit",
          "src": "/content/c12-atoms/D05-de-broglie-orbit.svg",
          "alt": "A circular Bohr orbit, drawn dashed, round a central nucleus. A wavy line oscillates about the orbit and closes on itself smoothly after exactly four complete wavelengths, forming a standing wave; this illustrates the condition 2πr = nλ with n = 4.",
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
        "f-bohr-quantisation"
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
      "id": "bohr-radius-energy",
      "heading": "Radius, speed and energy of Bohr orbits",
      "body": "Consider an electron (mass m, charge −e) in a circular orbit of radius r round a nucleus of charge Ze, a hydrogen-like system (H, He⁺, Li²⁺, …). The Coulomb attraction supplies the centripetal force, and Bohr's condition fixes the angular momentum. Solving the two equations together (derivation below) gives, for the nth orbit:\n\n- Radius: r_n = (ε₀h²/πme²)(n²/Z) = 0.529 n²/Z Å. The first Bohr radius of hydrogen is a₀ = 0.529 Å = 5.29 × 10⁻¹¹ m.\n- Speed: v_n = (e²/2ε₀h)(Z/n) = 2.18 × 10⁶ Z/n m s⁻¹. In the ground state of hydrogen v ≈ c/137.\n- Energy: E_n = −(me⁴/8ε₀²h²)(Z²/n²) = −13.6 Z²/n² eV.\n\nThe energy is negative because the electron is bound: energy must be supplied to free it. Kinetic and potential energies are related by\n\n  K = −E = +13.6 Z²/n² eV, U = 2E = −2K.\n\nUseful proportionalities: r ∝ n²/Z, v ∝ Z/n, E ∝ −Z²/n², orbital period T ∝ n³/Z², orbital frequency ∝ Z²/n³.\n\nDerivation — Radius and energy of the nth Bohr orbit\n1. Centripetal force from Coulomb attraction: mv²/r = Ze²/(4πε₀r²), so mv²r = Ze²/(4πε₀).\n2. Bohr's condition: mvr = nh/(2π), so v = nh/(2πmr).\n3. Substituting v: m r n²h²/(4π²m²r²) = Ze²/(4πε₀), giving r_n = ε₀n²h²/(πmZe²).\n4. Then v_n = nh/(2πmr_n) = Ze²/(2ε₀nh).\n5. Kinetic energy K = ½mv² = Ze²/(8πε₀r); potential energy U = −Ze²/(4πε₀r) = −2K.\n6. Total E = K + U = −Ze²/(8πε₀r_n) = −mZ²e⁴/(8ε₀²n²h²) = −13.6 Z²/n² eV.\nResult: r_n = 0.529 n²/Z Å; v_n = 2.18 × 10⁶ Z/n m s⁻¹; E_n = −13.6 Z²/n² eV.",
      "points": [
        "r_n = 0.529 n²/Z Å.",
        "v_n = 2.18 × 10⁶ Z/n m s⁻¹.",
        "E_n = −13.6 Z²/n² eV.",
        "K = −E; U = 2E."
      ],
      "formulaRefs": [
        "f-bohr-radius",
        "f-bohr-speed",
        "f-bohr-energy",
        "f-energy-relations"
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
      "id": "energy-levels",
      "heading": "Energy levels and spectral lines",
      "body": "The allowed energies of hydrogen, E_n = −13.6/n² eV, are shown as horizontal lines on an energy-level diagram: −13.6 eV (n = 1, the ground state), −3.4 eV (n = 2), −1.51 eV (n = 3), −0.85 eV (n = 4), …, crowding together towards 0 eV at n = ∞, where the electron is just free.\n\n- Ionisation energy — the energy needed to remove the electron from the ground state: 13.6 eV for hydrogen (13.6Z² eV for a hydrogen-like ion). The ionisation potential is 13.6 V.\n- Excitation energy — the energy needed to raise the electron from the ground state to a higher level: 10.2 eV to n = 2, 12.09 eV to n = 3.\n- Emission. When an electron drops from n_i to n_f, a photon of energy hν = E_i − E_f is emitted. Substituting E_n gives 1/λ = RZ²(1/n_f² − 1/n_i²) with R = me⁴/(8ε₀²h³c), whose calculated value matches the measured Rydberg constant — Bohr's great success.\n- Absorption. An atom in its ground state absorbs only photons whose energies match a jump up from n = 1, which is why cool hydrogen absorbs the Lyman lines.\n\nElectrons in a sample excited to level n can return by many routes, so the gas can emit up to n(n − 1)/2 different lines. (A single atom gives at most n − 1 lines in one cascade.)\n\nLimitations of Bohr's model. It works for hydrogen-like (one-electron) systems only; it cannot explain the relative intensities of lines, the fine structure of lines, or the spectra of atoms with two or more electrons. Its fixed orbits were replaced by quantum mechanics, but its energy levels for hydrogen remain correct.",
      "points": [
        "E₁ = −13.6 eV, E₂ = −3.4 eV, E₃ = −1.51 eV, E₄ = −0.85 eV.",
        "Ionisation energy 13.6Z² eV.",
        "hν = E_i − E_f; lines from level n: n(n − 1)/2.",
        "Bohr's model: one-electron systems only."
      ],
      "figures": [
        {
          "id": "fig-d04-energy-levels",
          "src": "/content/c12-atoms/D04-energy-levels.svg",
          "alt": "Energy-level diagram of hydrogen (vertical spacing not to scale): horizontal lines at −13.6 eV (n = 1), −3.40 eV (n = 2), −1.51 eV (n = 3), −0.85 eV (n = 4), and further lines crowding up to 0 eV at n = ∞. Downward arrows show transitions: the Lyman series ends on n = 1, the Balmer series on n = 2 and the Paschen series on n = 3.",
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
        "f-transition"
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
      "id": "xray-spectrum",
      "heading": "Continuous and characteristic X-rays",
      "body": "In an X-ray tube, electrons accelerated through a potential difference V (tens of kilovolts) strike a metal target. The X-ray spectrum has two parts.\n\nContinuous spectrum (bremsstrahlung). Electrons decelerating in the fields of the target nuclei emit photons with a continuous range of energies. The most energetic photon possible takes the whole kinetic energy eV of an electron, so the spectrum has a sharp cut-off wavelength\n\n  λ_min = hc/(eV) ≈ 1240/V nm (V in volts),\n\nwhich depends only on the accelerating voltage, not on the target. Raising V shifts λ_min to shorter wavelengths and increases the intensity at every wavelength.\n\nCharacteristic spectrum. Superimposed on the continuous background are sharp peaks whose wavelengths depend only on the target element. An incoming electron knocks an electron out of an inner shell (say the K shell, n = 1). An electron from a higher shell then drops into the vacancy, emitting an X-ray photon: Kα for L → K (n = 2 → 1), Kβ for M → K (3 → 1); L-series lines for drops into the L shell. Since E_M − E_K > E_L − E_K, the Kβ line has the shorter wavelength.\n\nCharacteristic lines appear only when eV exceeds the energy needed to remove the inner electron; raising V further increases their intensity but does not move them.",
      "points": [
        "λ_min = hc/(eV) ≈ 1240/V nm; depends only on V.",
        "Characteristic lines depend only on the target.",
        "Kα: L → K; Kβ: M → K; λ_Kβ < λ_Kα.",
        "Raising V: λ_min decreases; lines stay put."
      ],
      "figures": [
        {
          "id": "fig-d06-xray-spectrum",
          "src": "/content/c12-atoms/D06-xray-spectrum.svg",
          "alt": "Graph of X-ray intensity against wavelength for the same target at two tube voltages V₁ > V₂. Each curve is a smooth continuous hump that starts at a sharp cut-off wavelength; the higher voltage V₁ has the shorter cut-off and higher intensity. Both curves carry two sharp peaks at the same wavelengths, labelled Kβ (shorter wavelength) and Kα.",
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
        "f-cutoff-wavelength"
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
      "id": "moseley",
      "heading": "Moseley's law",
      "body": "In 1913–14 Henry Moseley measured the Kα frequency for a series of elements and found that the square root of the frequency is a linear function of the atomic number Z:\n\n  √ν = a(Z − b),\n\nwhere a and b are constants for a given line (b ≈ 1 for Kα). This showed that atomic number — the nuclear charge — and not atomic mass is the fundamental ordering of the elements. It corrected anomalies in the periodic table (cobalt before nickel, argon before potassium) and predicted the existence of then-missing elements at Z = 43, 61 and 75.\n\nThe Bohr model explains the law. For the Kα transition, the electron dropping from n = 2 to n = 1 sees the nuclear charge Ze screened by the one remaining K electron, an effective charge of about (Z − 1)e. Treating the system as hydrogen-like with this charge,\n\n  ν_Kα = Rc(Z − 1)²(1/1² − 1/2²) = (3/4)Rc(Z − 1)².\n\nDerivation — Kα frequency from the Bohr model\n1. With one K-shell electron removed, an L electron sees the nucleus (charge Ze) screened by the remaining K electron: effective charge (Z − 1)e.\n2. Bohr's formula for a hydrogen-like system with charge (Z − 1)e: 1/λ = R(Z − 1)²(1/n_f² − 1/n_i²).\n3. For Kα, n_i = 2 and n_f = 1: 1/λ = (3/4)R(Z − 1)².\n4. ν = c/λ = (3/4)Rc(Z − 1)², so √ν = √(3Rc/4)(Z − 1): a = √(3Rc/4), b = 1.\nResult: ν_Kα = (3/4)Rc(Z − 1)²; √ν ∝ (Z − 1).",
      "points": [
        "√ν = a(Z − b); b ≈ 1 for Kα.",
        "ν_Kα = (3/4)Rc(Z − 1)².",
        "Atomic number, not mass, orders the elements."
      ],
      "figures": [
        {
          "id": "fig-d07-moseley",
          "src": "/content/c12-atoms/D07-moseley.svg",
          "alt": "Graph of the square root of Kα frequency against atomic number Z. Points for aluminium (13), calcium (20), iron (26), copper (29) and molybdenum (42) lie on a straight line that, extended backwards, meets the Z axis near Z = 1.",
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
        "f-moseley"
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
      "text": "Most α particles pass undeflected; a few turn back ⇒ tiny massive nucleus.",
      "ref": "alpha-scattering",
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
      "text": "Closest approach r₀ = 2kZe²/K.",
      "ref": "alpha-scattering",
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
      "text": "b = (r₀/2) cot(θ/2); b = 0 ⇒ θ = 180°.",
      "ref": "impact-parameter",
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
      "text": "Classical orbiting electron radiates, spirals in, gives a continuous spectrum.",
      "ref": "rutherford-limits",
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
      "text": "1/λ = RZ²(1/n_f² − 1/n_i²); R = 1.097 × 10⁷ m⁻¹.",
      "ref": "atomic-spectra",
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
      "text": "Lyman (1) UV; Balmer (2) visible; Paschen (3), Brackett (4), Pfund (5) IR.",
      "ref": "atomic-spectra",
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
      "text": "mvr = nh/2π ⇔ 2πr = nλ.",
      "ref": "bohr-postulates",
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
      "text": "Stationary orbits do not radiate; hν = E_i − E_f.",
      "ref": "bohr-postulates",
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
      "text": "r_n = 0.529 n²/Z Å; v_n = 2.18 × 10⁶ Z/n m s⁻¹.",
      "ref": "bohr-radius-energy",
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
      "text": "E_n = −13.6 Z²/n² eV; K = −E, U = 2E.",
      "ref": "bohr-radius-energy",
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
      "text": "Ionisation energy of H 13.6 eV; first excitation 10.2 eV.",
      "ref": "energy-levels",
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
      "text": "Lines from level n (many atoms): n(n − 1)/2.",
      "ref": "energy-levels",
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
      "text": "λ_min = hc/eV ≈ 1240/V nm, independent of target.",
      "ref": "xray-spectrum",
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
      "text": "Kα (L → K) longer λ than Kβ (M → K).",
      "ref": "xray-spectrum",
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
      "text": "Moseley: √ν = a(Z − b); ν_Kα = (3/4)Rc(Z − 1)².",
      "ref": "moseley",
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
      "id": "f-closest-approach",
      "label": "Distance of closest approach",
      "expression": "r₀ = (1/4πε₀)(2Ze²)/K",
      "variables": [
        {
          "symbol": "r₀",
          "name": "closest distance in a head-on approach",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "Z",
          "name": "atomic number of the target nucleus",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "K",
          "name": "initial kinetic energy of the α particle",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "head-on; nucleus stays at rest"
      ],
      "derivedFrom": "K = U at the turning point",
      "commonMistakes": [
        "using charge e instead of 2e for the α particle"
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
      "id": "f-impact-parameter",
      "label": "Impact parameter",
      "expression": "b = (1/4πε₀)(Ze²/K) cot(θ/2) = (r₀/2) cot(θ/2)",
      "variables": [
        {
          "symbol": "b",
          "name": "impact parameter",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "scattering angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "Coulomb scattering of an α particle by a fixed nucleus"
      ],
      "derivedFrom": "Newton's laws for the hyperbolic Coulomb orbit",
      "commonMistakes": [
        "using tan instead of cot"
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
      "id": "f-rydberg",
      "label": "Rydberg formula",
      "expression": "1/λ = RZ²(1/n_f² − 1/n_i²); R = 1.097 × 10⁷ m⁻¹",
      "variables": [
        {
          "symbol": "R",
          "name": "Rydberg constant",
          "unit": "m⁻¹",
          "dimension": "[L-1]"
        },
        {
          "symbol": "n_f, n_i",
          "name": "lower and upper quantum numbers",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "hydrogen-like (one-electron) systems"
      ],
      "derivedFrom": "hν = E_i − E_f with Bohr energies",
      "commonMistakes": [
        "swapping n_f and n_i (negative λ)"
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
      "id": "f-bohr-quantisation",
      "label": "Quantisation of angular momentum",
      "expression": "mvr = nh/(2π); equivalently 2πr = nλ",
      "variables": [
        {
          "symbol": "n",
          "name": "principal quantum number",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "h",
          "name": "Planck constant",
          "unit": "J s",
          "dimension": "[M L2 T-1]"
        }
      ],
      "conditions": [
        "Bohr orbits"
      ],
      "derivedFrom": "Bohr's postulate; de Broglie standing wave",
      "commonMistakes": [
        "writing nh instead of nh/2π"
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
      "id": "f-bohr-radius",
      "label": "Radius of the nth orbit",
      "expression": "r_n = ε₀n²h²/(πmZe²) = 0.529 n²/Z Å",
      "variables": [
        {
          "symbol": "r_n",
          "name": "orbit radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "Z",
          "name": "nuclear charge number",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "hydrogen-like atom"
      ],
      "derivedFrom": "Coulomb force = centripetal force + Bohr's condition",
      "commonMistakes": [
        "using r ∝ n instead of n²"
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
      "id": "f-bohr-speed",
      "label": "Speed in the nth orbit",
      "expression": "v_n = e²Z/(2ε₀nh) = 2.18 × 10⁶ Z/n m s⁻¹",
      "variables": [
        {
          "symbol": "v_n",
          "name": "orbital speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "hydrogen-like atom"
      ],
      "derivedFrom": "v = nh/(2πmr_n)",
      "commonMistakes": [
        "v ∝ n (it decreases with n)"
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
      "id": "f-bohr-energy",
      "label": "Energy of the nth level",
      "expression": "E_n = −me⁴Z²/(8ε₀²n²h²) = −13.6 Z²/n² eV",
      "variables": [
        {
          "symbol": "E_n",
          "name": "total energy",
          "unit": "J or eV",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "hydrogen-like atom"
      ],
      "derivedFrom": "E = K + U = −Ze²/(8πε₀r)",
      "commonMistakes": [
        "dropping the minus sign"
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
      "id": "f-energy-relations",
      "label": "Kinetic, potential and total energy",
      "expression": "K = −E; U = 2E = −2K",
      "variables": [
        {
          "symbol": "K",
          "name": "kinetic energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "U",
          "name": "potential energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "inverse-square attraction, circular orbit"
      ],
      "derivedFrom": "mv² = Ze²/(4πε₀r)",
      "commonMistakes": [
        "taking U = −K"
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
      "id": "f-transition",
      "label": "Photon from a transition",
      "expression": "hν = E_i − E_f; number of lines from level n = n(n − 1)/2",
      "variables": [
        {
          "symbol": "ν",
          "name": "photon frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "E_i, E_f",
          "name": "initial and final energies",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "recoil of the atom neglected"
      ],
      "derivedFrom": "Bohr's third postulate",
      "commonMistakes": [
        "counting n − 1 lines for a gas of many atoms"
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
      "id": "f-cutoff-wavelength",
      "label": "X-ray cut-off wavelength",
      "expression": "λ_min = hc/(eV) ≈ 1240/V nm",
      "variables": [
        {
          "symbol": "λ_min",
          "name": "shortest X-ray wavelength",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "V",
          "name": "tube voltage",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "continuous (bremsstrahlung) spectrum"
      ],
      "derivedFrom": "Whole electron energy eV into one photon",
      "commonMistakes": [
        "thinking the target changes λ_min"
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
      "id": "f-moseley",
      "label": "Moseley's law",
      "expression": "√ν = a(Z − b); Kα: ν = (3/4)Rc(Z − 1)²",
      "variables": [
        {
          "symbol": "ν",
          "name": "frequency of the characteristic line",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "Z",
          "name": "atomic number",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "b ≈ 1 for Kα lines"
      ],
      "derivedFrom": "Bohr model with screened charge (Z − 1)e",
      "commonMistakes": [
        "using Z instead of Z − 1"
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
      "id": "g-rutherford",
      "title": "G1 — Rutherford scattering",
      "formulaIds": [
        "f-closest-approach",
        "f-impact-parameter"
      ]
    },
    {
      "id": "g-spectra",
      "title": "G2 — Spectra and transitions",
      "formulaIds": [
        "f-rydberg",
        "f-transition"
      ]
    },
    {
      "id": "g-bohr",
      "title": "G3 — Bohr orbits",
      "formulaIds": [
        "f-bohr-quantisation",
        "f-bohr-radius",
        "f-bohr-speed",
        "f-bohr-energy",
        "f-energy-relations"
      ]
    },
    {
      "id": "g-xray",
      "title": "G4 — X-rays (JEE Advanced)",
      "formulaIds": [
        "f-cutoff-wavelength",
        "f-moseley"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-closest-approach",
    "f-rydberg",
    "f-bohr-quantisation",
    "f-bohr-radius",
    "f-bohr-speed",
    "f-bohr-energy",
    "f-energy-relations",
    "f-transition"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Find the energy of the electron in the n = 2 level of a hydrogen atom.",
      "steps": [
        "Given: E_n = −13.6/n² eV; n = 2",
        "Required: E₂",
        "Principle: E_n = −13.6/n² eV for hydrogen. — The energy depends only on n.",
        "E₂ = −13.6/2² eV.",
        "E₂ = −3.4 eV.",
        "Alternative: So 3.4 eV would ionise a hydrogen atom from n = 2.",
        "Trap: Writing +3.4 eV, forgetting that bound states have negative energy."
      ],
      "answer": "−3.4 eV",
      "answerUnit": "eV",
      "formulaRefs": [
        "f-bohr-energy"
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
      "problem": "Find the radius of the n = 3 orbit of a hydrogen atom.",
      "steps": [
        "Given: a₀ = 0.529 Å; n = 3; Z = 1",
        "Required: r₃",
        "Principle: r_n = 0.529 n²/Z Å. — The radius grows as n².",
        "r₃ = 0.529 × 3² Å.",
        "r₃ = 4.76 Å.",
        "Alternative: For He⁺ (Z = 2) the same orbit would be half as large, 2.38 Å.",
        "Trap: Multiplying by n = 3 instead of n² = 9."
      ],
      "answer": "4.76 Å",
      "answerUnit": "Å",
      "formulaRefs": [
        "f-bohr-radius"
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
      "level": "board",
      "problem": "Find the wavelength of the photon emitted when a hydrogen atom makes a transition from n = 3 to n = 2.",
      "steps": [
        "Given: n_i = 3, n_f = 2; R = 1.097 × 10⁷ m⁻¹",
        "Required: λ",
        "Principle: 1/λ = R(1/n_f² − 1/n_i²). — The photon carries away the energy difference.",
        "1/λ = 1.097 × 10⁷ (1/4 − 1/9) = 1.097 × 10⁷ × 5/36 = 1.524 × 10⁶ m⁻¹.",
        "λ = 6.563 × 10⁻⁷ m = 656.3 nm.",
        "Alternative: In energy terms: 3.40 − 1.51 = 1.89 eV, and 1240/1.89 ≈ 656 nm.",
        "Trap: Writing 1/n_i² − 1/n_f², which gives a negative wavelength."
      ],
      "answer": "656.3 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-rydberg"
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
      "level": "neet",
      "problem": "An alpha particle of kinetic energy 5.0 MeV approaches a gold nucleus (Z = 79) head-on. Find the distance of closest approach.",
      "steps": [
        "Given: K = 5.0 MeV = 8.0 × 10⁻¹³ J; Z = 79; k = 9 × 10⁹ N m² C⁻²",
        "Required: r₀",
        "Principle: At closest approach, K = k(2e)(Ze)/r₀. — All kinetic energy becomes electric potential energy at the turning point.",
        "r₀ = k × 2Ze²/K.",
        "r₀ = 9 × 10⁹ × 2 × 79 × (1.6 × 10⁻¹⁹)²/(5.0 × 10⁶ × 1.6 × 10⁻¹⁹).",
        "r₀ = 4.55 × 10⁻¹⁴ m (about 45 fm).",
        "Alternative: Shortcut: ke² = 1.44 MeV fm, so r₀ = 2 × 79 × 1.44/5.0 fm ≈ 45.5 fm.",
        "Trap: Using charge e instead of 2e for the alpha particle."
      ],
      "answer": "4.55 × 10⁻¹⁴ m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-closest-approach"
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
      "problem": "Find the ionisation energy of a singly ionised helium ion, He⁺, in its ground state.",
      "steps": [
        "Given: Z = 2; n = 1",
        "Required: ionisation energy",
        "Principle: E_n = −13.6 Z²/n² eV; ionisation energy = −E₁. — He⁺ has one electron, so Bohr's model applies.",
        "E₁ = −13.6 × 2²/1² = −54.4 eV.",
        "Ionisation energy = 54.4 eV.",
        "Alternative: For Li²⁺ (Z = 3) it is 13.6 × 9 = 122.4 eV.",
        "Trap: Using Z instead of Z²."
      ],
      "answer": "54.4 eV",
      "answerUnit": "eV",
      "formulaRefs": [
        "f-bohr-energy"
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
      "id": "se-06",
      "level": "neet",
      "problem": "Find the speed of the electron in the n = 2 orbit of Li²⁺ (Z = 3).",
      "steps": [
        "Given: v_n = 2.18 × 10⁶ Z/n m s⁻¹; Z = 3, n = 2",
        "Required: v₂",
        "Principle: v ∝ Z/n. — A larger nuclear charge pulls harder, so the electron moves faster.",
        "v₂ = 2.18 × 10⁶ × 3/2.",
        "v₂ = 3.27 × 10⁶ m s⁻¹.",
        "Alternative: This is about c/92, still small enough for the non-relativistic treatment.",
        "Trap: Using Z/n² (that is the dependence of the radius's inverse, not the speed)."
      ],
      "answer": "3.27 × 10⁶ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-bohr-speed"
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
      "level": "jee-main",
      "problem": "Find the shortest wavelength in the Lyman series of hydrogen.",
      "steps": [
        "Given: n_f = 1, n_i → ∞; R = 1.097 × 10⁷ m⁻¹",
        "Required: λ_min",
        "Principle: Series limit: 1/λ = R/n_f². — The largest energy jump ending on n = 1 starts from n = ∞.",
        "1/λ = R(1 − 0) = 1.097 × 10⁷ m⁻¹.",
        "λ = 9.12 × 10⁻⁸ m = 91.2 nm.",
        "Alternative: The corresponding photon energy, 1240/91.2 ≈ 13.6 eV, is the ionisation energy.",
        "Trap: Using n_i = 2, which gives the longest Lyman wavelength instead."
      ],
      "answer": "91.2 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-rydberg"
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
      "problem": "Find the ratio of the longest wavelength in the Lyman series to the longest wavelength in the Balmer series of hydrogen.",
      "steps": [
        "Given: Lyman: 2 → 1; Balmer: 3 → 2",
        "Required: λ_L/λ_B",
        "Principle: λ ∝ 1/(1/n_f² − 1/n_i²). — The longest wavelength in a series comes from the smallest jump.",
        "Lyman: 1/λ_L = R(1 − 1/4) = 3R/4.",
        "Balmer: 1/λ_B = R(1/4 − 1/9) = 5R/36.",
        "λ_L/λ_B = (5/36)/(3/4) = 5/27 ≈ 0.185.",
        "Alternative: Numerically 121.5 nm/656.3 nm = 0.185.",
        "Trap: Inverting the ratio."
      ],
      "answer": "0.185",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-rydberg"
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
      "id": "se-09",
      "level": "board",
      "problem": "Hydrogen atoms in a gas are excited to the n = 4 level. How many different spectral lines can the gas emit as the atoms return to the ground state?",
      "steps": [
        "Given: n = 4",
        "Required: number of lines",
        "Principle: Number of possible transitions = n(n − 1)/2. — Different atoms can follow different routes down.",
        "Pairs of levels among 1, 2, 3, 4: 4 × 3/2.",
        "= 6 lines (4→3, 4→2, 4→1, 3→2, 3→1, 2→1).",
        "Alternative: A single atom can emit at most 3 photons (4 → 3 → 2 → 1).",
        "Trap: Answering 3, the maximum for one atom."
      ],
      "answer": "6 lines",
      "answerUnit": "lines",
      "formulaRefs": [
        "f-transition"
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
      "id": "se-10",
      "level": "jee-main",
      "problem": "Find the energy and wavelength of the photon emitted when a hydrogen atom goes from n = 3 to n = 1.",
      "steps": [
        "Given: E₃ = −1.51 eV; E₁ = −13.6 eV; hc = 1240 eV nm",
        "Required: E, λ",
        "Principle: hν = E_i − E_f. — Energy is conserved; the photon takes the difference.",
        "E = −1.51 − (−13.6) = 12.09 eV.",
        "λ = 1240/12.09 = 102.6 nm (ultraviolet, Lyman β).",
        "Alternative: Rydberg directly: 1/λ = R(1 − 1/9) = 8R/9 gives 102.6 nm.",
        "Trap: Using the energy of level 3 alone."
      ],
      "answer": "102.6 nm (E = 12.09 eV)",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-transition",
        "f-bohr-energy"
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
      "level": "neet",
      "problem": "For an electron in the n = 2 level of hydrogen, find the kinetic energy and the potential energy.",
      "steps": [
        "Given: E₂ = −3.4 eV",
        "Required: K, U",
        "Principle: K = −E; U = 2E. — For an inverse-square attraction in a circular orbit, U = −2K.",
        "K = −E₂ = +3.4 eV.",
        "U = 2E₂ = −6.8 eV.",
        "Alternative: Check: K + U = 3.4 − 6.8 = −3.4 eV = E₂.",
        "Trap: Taking U = −K."
      ],
      "answer": "−6.8 eV (U); K = +3.4 eV",
      "answerUnit": "eV",
      "formulaRefs": [
        "f-energy-relations"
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
      "id": "se-12",
      "level": "jee-advanced",
      "problem": "For the alpha particles of Example se-04 (5.0 MeV on gold, r₀ = 4.55 × 10⁻¹⁴ m), find the impact parameter that gives a scattering angle of 90°.",
      "steps": [
        "Given: r₀ = 4.55 × 10⁻¹⁴ m; θ = 90°",
        "Required: b",
        "Principle: b = (r₀/2) cot(θ/2). — The Coulomb hyperbola links b and θ.",
        "cot 45° = 1.",
        "b = r₀/2 = 2.28 × 10⁻¹⁴ m.",
        "Alternative: Alpha particles with b smaller than this are scattered through more than 90°.",
        "Trap: Using tan(θ/2)."
      ],
      "answer": "2.28 × 10⁻¹⁴ m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-impact-parameter"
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
      "id": "se-13",
      "level": "jee-main",
      "problem": "A hydrogen-like ion emits a photon of wavelength 30.4 nm in the transition from n = 2 to n = 1. Identify the ion.",
      "steps": [
        "Given: λ = 30.4 nm; 2 → 1",
        "Required: Z",
        "Principle: 1/λ = RZ²(1 − 1/4). — 1/λ scales as Z².",
        "Z² = 1/(λ × 0.75R) = 1/(30.4 × 10⁻⁹ × 0.75 × 1.097 × 10⁷).",
        "Z² = 1/0.250 = 4.0, so Z = 2: the ion is He⁺.",
        "Alternative: Equivalently, 121.5 nm/30.4 nm = 4 = Z².",
        "Trap: Taking Z = 4 instead of Z² = 4."
      ],
      "answer": "2 (He⁺)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-rydberg"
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
      "id": "se-14",
      "level": "jee-advanced",
      "problem": "A hydrogen atom at rest emits a 10.2 eV photon (2 → 1). Find the recoil speed of the atom. (m_H = 1.67 × 10⁻²⁷ kg.)",
      "steps": [
        "Given: E = 10.2 eV; m = 1.67 × 10⁻²⁷ kg",
        "Required: v",
        "Principle: Momentum conservation: Mv = E/c. — The photon carries momentum E/c.",
        "p = 10.2 × 1.6 × 10⁻¹⁹/(3 × 10⁸) = 5.44 × 10⁻²⁷ kg m s⁻¹.",
        "v = p/M = 5.44 × 10⁻²⁷/(1.67 × 10⁻²⁷) = 3.26 m s⁻¹.",
        "Alternative: The recoil energy ½Mv² ≈ 5.5 × 10⁻⁸ eV is negligible, which justifies ignoring recoil.",
        "Trap: Using the electron mass instead of the atom's mass."
      ],
      "answer": "3.26 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-transition"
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
      "id": "se-15",
      "level": "jee-advanced",
      "problem": "An X-ray tube operates at 30 kV. Find the shortest wavelength in its continuous spectrum.",
      "steps": [
        "Given: V = 3.0 × 10⁴ V",
        "Required: λ_min",
        "Principle: λ_min = hc/(eV) ≈ 1240/V nm. — The shortest wavelength corresponds to an electron giving all of eV to one photon.",
        "λ_min = 1240/30 000 nm.",
        "λ_min = 0.0413 nm = 41.3 pm.",
        "Alternative: Doubling the voltage halves λ_min, whatever the target.",
        "Trap: Expecting λ_min to depend on the target material."
      ],
      "answer": "41.3 pm",
      "answerUnit": "pm",
      "formulaRefs": [
        "f-cutoff-wavelength"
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
      "id": "se-16",
      "level": "jee-advanced",
      "problem": "Using Moseley's law in the form ν = (3/4)Rc(Z − 1)², find the wavelength of the Kα line of copper (Z = 29).",
      "steps": [
        "Given: Z = 29; R = 1.097 × 10⁷ m⁻¹",
        "Required: λ_Kα",
        "Principle: 1/λ = (3/4)R(Z − 1)². — The L electron sees the nucleus screened by one K electron.",
        "(Z − 1)² = 28² = 784.",
        "1/λ = 0.75 × 1.097 × 10⁷ × 784 = 6.45 × 10⁹ m⁻¹.",
        "λ = 1.55 × 10⁻¹⁰ m = 0.155 nm.",
        "Alternative: The measured copper Kα wavelength is about 0.154 nm, very close.",
        "Trap: Using Z = 29 instead of Z − 1 = 28."
      ],
      "answer": "0.155 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-moseley"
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
      "problem": "Photons emitted by He⁺ ions in the transition n = 2 → n = 1 fall on a metal of work function 4.8 eV. Find the stopping potential for the photoelectrons.",
      "steps": [
        "Given: Z = 2; 2 → 1; φ₀ = 4.8 eV",
        "Required: V₀",
        "Principle: Photon energy from Bohr: 13.6Z²(1 − 1/4) eV; then eV₀ = hν − φ₀. — The atom supplies the photon; Einstein's equation does the rest.",
        "Photon energy = 13.6 × 4 × 3/4 = 40.8 eV.",
        "K_max = 40.8 − 4.8 = 36.0 eV.",
        "V₀ = 36.0 V.",
        "Alternative: Hydrogen's 2 → 1 photon (10.2 eV) would give only 5.4 V with this metal.",
        "Trap: Forgetting the factor Z² = 4 for He⁺."
      ],
      "answer": "36.0 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-bohr-energy",
        "f-transition"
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
      "question": "In the alpha-scattering experiment, most alpha particles passed through the gold foil almost undeflected. This shows that",
      "options": [
        "the nucleus is negatively charged",
        "electrons are very heavy",
        "the atom is a uniform sphere of positive charge",
        "most of the atom is empty space"
      ],
      "correctIndex": 3,
      "solution": "An alpha particle is strongly deflected only if it passes very close to a nucleus. Since most were not, nearly all of the atom's volume contains nothing able to deflect them.",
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
      "question": "Taking a₀ = 0.53 Å, the radius of the n = 3 orbit of hydrogen is",
      "options": [
        "0.177 Å",
        "2.12 Å",
        "4.77 Å",
        "1.59 Å"
      ],
      "correctIndex": 2,
      "solution": "r_n = a₀n² = 0.53 × 9 = 4.77 Å.",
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
      "question": "The energy of the electron in the n = 3 level of hydrogen is",
      "options": [
        "−0.85 eV",
        "−1.51 eV",
        "−4.53 eV",
        "−3.4 eV"
      ],
      "correctIndex": 1,
      "solution": "For hydrogen E_n = −13.6/n² eV, so E₃ = −13.6/9 = −1.51 eV.",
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
      "question": "Assertion (A): The total energy of the electron in a hydrogen atom is negative.\n\nReason (R): The electron is bound to the nucleus, so energy must be supplied to free it.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Zero energy corresponds to a free electron at rest far away. A bound electron has less energy than that, so E < 0. Both true; the reason explains the assertion.",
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
      "question": "The ionisation energy of a Li²⁺ ion (Z = 3) in its ground state is",
      "options": [
        "40.8 eV",
        "13.6 eV",
        "54.4 eV",
        "122.4 eV"
      ],
      "correctIndex": 3,
      "solution": "Ionisation energy = 13.6Z² eV = 13.6 × 9 = 122.4 eV.",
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
      "question": "The Balmer series of hydrogen lies in",
      "options": [
        "the far ultraviolet only",
        "the X-ray region",
        "the visible region, extending into the near ultraviolet",
        "the infrared region"
      ],
      "correctIndex": 2,
      "solution": "Balmer lines end on n = 2; they run from 656 nm (red) to the series limit near 365 nm, just inside the ultraviolet.",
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
      "question": "Hydrogen atoms in a gas are excited to n = 5. The maximum number of different spectral lines the gas can emit is",
      "options": [
        "15",
        "10",
        "4",
        "5"
      ],
      "correctIndex": 1,
      "solution": "Number of lines = n(n − 1)/2 = 5 × 4/2 = 10.",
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
      "question": "In Bohr's model, the angular momentum of the electron in the third orbit is",
      "options": [
        "3h/2π",
        "h/2π",
        "3h",
        "h/6π"
      ],
      "correctIndex": 0,
      "solution": "L = nh/(2π) with n = 3 gives 3h/(2π).",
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
      "question": "The ratio of the electron's speed in the first orbit of hydrogen to that in the third orbit is",
      "options": [
        "1/9",
        "3",
        "1/3",
        "9"
      ],
      "correctIndex": 1,
      "solution": "In a given atom v_n ∝ 1/n, so v₁/v₃ = 3/1 = 3: the electron moves fastest in the innermost orbit.",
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
      "question": "Rutherford's model of the atom had to be modified because, according to classical physics, an orbiting electron should",
      "options": [
        "escape from the atom",
        "gain energy continuously",
        "radiate energy and spiral into the nucleus",
        "stop moving"
      ],
      "correctIndex": 2,
      "solution": "An electron in circular motion accelerates; an accelerating charge radiates, so it would lose energy and spiral inwards. Real atoms are stable.",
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
      "question": "Statement I: The radius of the nth Bohr orbit is proportional to n².\nStatement II: The speed of the electron in the nth orbit is proportional to n.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "r_n = 0.529 n²/Z Å: I is true. v_n = 2.18 × 10⁶ Z/n m s⁻¹ decreases with n: II is false.",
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
      "question": "The wavelength of the first line of the Lyman series (n = 2 → 1) of hydrogen is about",
      "options": [
        "122 nm",
        "656 nm",
        "91 nm",
        "103 nm"
      ],
      "correctIndex": 0,
      "solution": "1/λ = R(1 − 1/4) = 3R/4 ⇒ λ = 4/(3 × 1.097 × 10⁷) = 1.215 × 10⁻⁷ m ≈ 122 nm.",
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
      "question": "The kinetic energy of the electron in the ground state of hydrogen is",
      "options": [
        "−27.2 eV",
        "13.6 eV",
        "−13.6 eV",
        "27.2 eV"
      ],
      "correctIndex": 1,
      "solution": "K = −E = −(−13.6 eV) = +13.6 eV. Kinetic energy is never negative.",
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
      "question": "Assertion (A): The first orbit of He⁺ is smaller than the first orbit of hydrogen.\n\nReason (R): The radius of a Bohr orbit is proportional to n²/Z.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With Z = 2, r₁ = 0.529/2 Å = 0.265 Å. Both true; the reason explains the assertion.",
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
      "question": "The distance of closest approach of an alpha particle to a nucleus is r when its kinetic energy is K. If the kinetic energy is doubled, the distance of closest approach becomes",
      "options": [
        "2r",
        "r/4",
        "4r",
        "r/2"
      ],
      "correctIndex": 3,
      "solution": "r₀ = 2kZe²/K ∝ 1/K, so doubling K halves r₀.",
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
      "id": "dpp-p41",
      "number": 16,
      "level": "board",
      "label": "Practice question",
      "question": "The positive charge and most of the mass of an atom are concentrated in its",
      "options": [
        "electron cloud",
        "outermost orbit",
        "valence shell",
        "nucleus"
      ],
      "correctIndex": 3,
      "solution": "Alpha-scattering showed that a tiny central nucleus holds all the positive charge and nearly all the mass of the atom.",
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
      "question": "The value of the Rydberg constant is about",
      "options": [
        "6.63 × 10⁻³⁴ m⁻¹",
        "9.1 × 10⁻³¹ m⁻¹",
        "1.097 × 10⁷ m⁻¹",
        "1.097 × 10⁻⁷ m⁻¹"
      ],
      "correctIndex": 2,
      "solution": "R = me⁴/(8ε₀²h³c) = 1.097 × 10⁷ m⁻¹, which matches the measured hydrogen spectrum.",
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
      "question": "The energy of a hydrogen atom in its ground state is",
      "options": [
        "0 eV",
        "−13.6 eV",
        "+13.6 eV",
        "−3.4 eV"
      ],
      "correctIndex": 1,
      "solution": "E₁ = −13.6 eV; 13.6 eV must be supplied to ionise the atom from this state.",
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
      "question": "Bohr's model gives correct energy levels only for",
      "options": [
        "one-electron (hydrogen-like) systems",
        "all neutral atoms",
        "atoms with filled shells",
        "atomic nuclei"
      ],
      "correctIndex": 0,
      "solution": "Bohr's model ignores electron–electron interactions, so it works for H, He⁺, Li²⁺ and other one-electron systems only.",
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
      "question": "The energy needed to excite a hydrogen atom from its ground state to n = 3 is",
      "options": [
        "13.6 eV",
        "12.09 eV",
        "10.2 eV",
        "1.51 eV"
      ],
      "correctIndex": 1,
      "solution": "E₃ − E₁ = −1.51 − (−13.6) = 12.09 eV.",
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
      "question": "Assertion (A): The Lyman series of hydrogen lies in the ultraviolet.\n\nReason (R): Lyman transitions end on n = 1, so they involve the largest energy gaps from any given upper level.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Lyman photons have energies from 10.2 eV to 13.6 eV, i.e. 91–122 nm, in the ultraviolet. Both true; the reason explains the assertion.",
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
      "question": "For a hydrogen atom, the ratio T₂/T₁ of the orbital periods of the electron in the second and first orbits is",
      "options": [
        "2",
        "16",
        "8",
        "4"
      ],
      "correctIndex": 2,
      "solution": "T = 2πr/v ∝ n²/(1/n) = n³, so T₂/T₁ = 2³ = 8.",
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
      "question": "The total energy of the electron in a Bohr orbit is −E (E > 0). Its potential energy is",
      "options": [
        "+2E",
        "−2E",
        "−E",
        "+E"
      ],
      "correctIndex": 1,
      "solution": "U = 2 × (total energy) = 2(−E) = −2E; the kinetic energy is +E.",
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
      "question": "Bohr's quantisation of angular momentum is equivalent to the requirement that",
      "options": [
        "the electron radiates continuously",
        "the orbit radius is proportional to n",
        "a whole number of de Broglie wavelengths fits round the orbit",
        "the electron moves at the speed of light"
      ],
      "correctIndex": 2,
      "solution": "2πr = nλ with λ = h/(mv) gives mvr = nh/(2π): a standing de Broglie wave on the orbit.",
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
      "question": "Statement I: The Paschen series of hydrogen lies in the infrared.\nStatement II: The series limit of the Balmer series is at about 365 nm.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "Paschen lines end on n = 3, the shortest at 9/R ≈ 820 nm: infrared. The Balmer limit is 4/R ≈ 364.6 nm. Both true.",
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
      "question": "The speed of the electron in the first Bohr orbit of hydrogen is about",
      "options": [
        "2.2 × 10⁸ m s⁻¹",
        "3.0 × 10⁸ m s⁻¹",
        "2.2 × 10⁴ m s⁻¹",
        "2.2 × 10⁶ m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v₁ = e²/(2ε₀h) ≈ 2.18 × 10⁶ m s⁻¹, about c/137.",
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
      "question": "When the electron in a hydrogen atom moves to a higher orbit,",
      "options": [
        "its total energy increases and its kinetic energy decreases",
        "its total energy decreases and its kinetic energy increases",
        "both its total and kinetic energies increase",
        "both its total and kinetic energies decrease"
      ],
      "correctIndex": 0,
      "solution": "E = −13.6/n² becomes less negative (increases) while K = 13.6/n² decreases. The potential energy U = 2E increases.",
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
      "text": "α-scattering observations and conclusions; closest approach (derivation).",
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
      "text": "Impact parameter and scattering angle.",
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
      "text": "Failure of the classical nuclear atom.",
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
      "text": "Hydrogen series and the Rydberg formula.",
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
      "text": "Bohr's postulates; de Broglie explanation (derivation).",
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
      "text": "Radius, speed and energy of orbits (derivation); energy-level diagram.",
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
      "text": "X-ray spectra and Moseley's law (JEE Advanced).",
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12DualNatureOfRadiationAndMatter: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-dual-nature-of-radiation-and-matter",
  "cls": "12",
  "slug": "dual-nature-of-radiation-and-matter",
  "title": "Dual Nature of Radiation and Matter",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 11 Dual Nature of Radiation and Matter (rationalised)",
    "neetUnit": "Unit 17 Dual Nature of Matter and Radiation",
    "jeeMainUnit": "Unit 17 Dual Nature of Matter and Radiation",
    "jeeAdvancedArea": "Modern Physics — photoelectric effect, de Broglie wavelength",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "By the end of the nineteenth century light was firmly established as an electromagnetic wave, yet a handful of experiments refused to fit that picture. The most direct of them was the photoelectric effect: light falling on a metal ejects electrons, but only if its frequency is high enough, and the energy of each electron depends on the frequency, not on how bright the light is. This chapter follows that puzzle from the ways electrons can escape a metal, through the experimental laws of photoemission and the failure of the wave explanation, to Einstein's photon picture and his photoelectric equation. It then turns the argument around: if waves can behave like particles, particles can behave like waves, with the de Broglie wavelength λ = h/p — confirmed when electrons were found to diffract from crystals.",
    "learningOutcomes": [
      "Define work function and describe the ways electrons are emitted from a metal surface.",
      "State the experimental laws of the photoelectric effect and interpret current–voltage graphs.",
      "Explain why the classical wave theory cannot account for photoemission.",
      "Use the photon model: energy hν, momentum h/λ and photon flux.",
      "Derive and apply Einstein's photoelectric equation, the threshold frequency and the stopping-potential graph.",
      "Calculate de Broglie wavelengths of particles, including electrons accelerated through a potential difference.",
      "Describe the evidence for matter waves and the idea of wave–particle duality."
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
      "id": "part-photoelectric",
      "title": "The Photoelectric Effect",
      "sectionIds": [
        "electron-emission",
        "photoelectric-experiment",
        "wave-theory-failure"
      ]
    },
    {
      "id": "part-photon",
      "title": "Einstein's Photon Picture",
      "sectionIds": [
        "photon",
        "einstein-equation",
        "pe-graphs"
      ]
    },
    {
      "id": "part-matter-waves",
      "title": "Matter Waves",
      "sectionIds": [
        "de-broglie",
        "matter-wave-evidence"
      ]
    }
  ],
  "notes": [
    {
      "id": "electron-emission",
      "heading": "Electron emission and work function",
      "body": "A metal contains free electrons that move about inside it but do not leave it at room temperature: near the surface, the positive ions pull back any electron that tries to escape. The least energy an electron must be given to escape from the surface is the metal's work function, φ₀. It depends on the metal and on the state of its surface; for common metals it lies between about 2 eV (caesium) and 5–6 eV (platinum).\n\nThe electron volt is the natural energy unit here: it is the energy an electron gains when accelerated through a potential difference of 1 V,\n\n  1 eV = (1.602 × 10⁻¹⁹ C)(1 V) = 1.602 × 10⁻¹⁹ J.\n\nThe energy needed to free electrons can be supplied in several ways:\n\n- Thermionic emission — heating the metal gives some electrons enough thermal energy (the filament of an old cathode-ray tube).\n- Field emission — a very strong electric field (about 10⁸ V m⁻¹) pulls electrons out, as in a spark.\n- Photoelectric emission — light of a high enough frequency gives electrons the energy. The emitted electrons are called photoelectrons.",
      "points": [
        "Work function φ₀: least energy needed to remove an electron from the surface.",
        "1 eV = 1.602 × 10⁻¹⁹ J.",
        "Thermionic, field and photoelectric emission.",
        "Alkali metals have the smallest work functions."
      ],
      "formulaRefs": [
        "f-electron-volt"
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
      "id": "photoelectric-experiment",
      "heading": "The photoelectric experiment",
      "body": "In the experiment, light falls on a metal plate (the emitter, C) inside an evacuated tube. A second electrode (the collector, A) is held at a potential V relative to C, which can be made positive or negative, and a microammeter measures the photocurrent.\n\nEffect of the collector potential. With A positive, more and more of the emitted electrons are collected as V rises, until all of them are collected and the current levels off at the saturation current. With A negative, the field opposes the electrons; only those with enough kinetic energy reach A. At a particular negative potential −V₀, called the stopping potential (cut-off potential), even the fastest electrons are just turned back and the current falls to zero. Hence\n\n  K_max = ½mv²_max = eV₀.\n\nEffect of intensity (fixed frequency). The saturation current is proportional to the intensity, but the stopping potential is the same: brighter light ejects more electrons, not faster ones.\n\nEffect of frequency (fixed intensity). The stopping potential grows linearly with frequency. Below a threshold frequency ν₀, characteristic of the metal, there is no emission at all, however intense the light.\n\nTime lag. Emission starts within about 10⁻⁹ s of switching the light on, even for very dim light.",
      "points": [
        "Saturation current ∝ intensity.",
        "Stopping potential: eV₀ = K_max, independent of intensity.",
        "V₀ increases linearly with ν; no emission below ν₀.",
        "Emission is practically instantaneous."
      ],
      "figures": [
        {
          "id": "fig-d01-photocell",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D01-photocell.svg",
          "alt": "An evacuated glass tube contains two metal electrodes: the emitter C on the left and the collector A on the right. Light of frequency ν and intensity I falls on C through the top of the tube, and electrons (marked e⁻) travel from C to A. Outside, C and A are joined through a variable, reversible voltage supply and a microammeter; a voltmeter connected between C and A reads the collector potential V.",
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
          "id": "fig-d02-current-voltage",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D02-current-voltage.svg",
          "alt": "Two graphs of photocurrent i against collector potential V. Left, same frequency and two intensities: both curves start from zero at the same negative potential −V₀, rise and level off; the higher-intensity curve saturates at a larger current. Right, same intensity and two frequencies: both curves saturate at the same current, but the higher frequency ν₂ has the larger stopping potential, cutting off at −V₀₂, further left than −V₀₁ for ν₁.",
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
        "f-stopping-potential"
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
      "id": "wave-theory-failure",
      "heading": "Why the wave theory fails",
      "body": "In the wave picture, light energy is spread continuously over the wavefront, and an electron absorbs energy steadily from the oscillating electric field. This predicts:\n\n1. K_max should grow with intensity, since a stronger field shakes the electron harder. Experiment: K_max does not depend on intensity at all.\n2. Any frequency should work, given enough intensity or enough time, because energy keeps accumulating. Experiment: below ν₀ nothing is emitted, whatever the intensity.\n3. There should be a time lag with dim light while an electron gathers enough energy. Estimates for faint light give lags of minutes or even hours. Experiment: emission is immediate.\n\nNor does the wave theory explain why K_max should depend on frequency at all. Each of the three observations contradicts a definite prediction, so the wave model — so successful for interference and diffraction — cannot describe how light gives up its energy to electrons.",
      "points": [
        "Wave theory: K_max should rise with intensity — it does not.",
        "Wave theory: no threshold expected — there is one.",
        "Wave theory: time lag expected — none observed."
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
      "id": "photon",
      "heading": "Photons",
      "body": "In 1905 Einstein proposed that light energy is not spread continuously but carried in discrete packets, later called photons. In interacting with matter, light behaves as a stream of photons:\n\n- Each photon of light of frequency ν has energy E = hν = hc/λ, where h = 6.626 × 10⁻³⁴ J s is the Planck constant. A convenient form is E (in eV) ≈ 1240/λ (in nm).\n- Photons travel at c in vacuum and have zero rest mass. Their momentum is p = E/c = h/λ.\n- Increasing the intensity of light of a given frequency increases the number of photons crossing unit area per second, not the energy of each photon.\n- A source of power P emits N = P/(hν) = Pλ/(hc) photons per second.\n- In a collision with an electron, a photon is absorbed completely (photoelectric effect) or scattered; energy and momentum are conserved.\n\nRed light (λ ≈ 700 nm) photons carry about 1.8 eV; violet (400 nm) about 3.1 eV; X-ray photons thousands of eV.\n\nDerivation — Photon momentum from its energy\n1. For any particle, relativity gives E² = p²c² + m₀²c⁴, where m₀ is the rest mass.\n2. A photon has zero rest mass, so E = pc.\n3. With E = hν, the momentum is p = hν/c.\n4. Since c = νλ, p = h/λ.\nResult: p = E/c = h/λ.",
      "points": [
        "E = hν = hc/λ; E(eV) ≈ 1240/λ(nm).",
        "p = h/λ = E/c; rest mass zero.",
        "Intensity ∝ photon flux at fixed ν.",
        "Photons per second N = P/(hν)."
      ],
      "formulaRefs": [
        "f-photon-energy",
        "f-photon-momentum",
        "f-photon-flux"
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
      "id": "einstein-equation",
      "heading": "Einstein's photoelectric equation",
      "body": "When a photon is absorbed by an electron in the metal, it gives the electron all of its energy hν in a single event. Part of this, at least φ₀, is used up in escaping; the rest appears as kinetic energy. Electrons from just below the surface lose the least, so\n\n  K_max = hν − φ₀ = eV₀.\n\nThis one equation explains every observation:\n\n- K_max depends on ν, not on intensity — each electron receives one photon's energy.\n- Emission needs hν ≥ φ₀; the threshold frequency is ν₀ = φ₀/h, and the threshold wavelength λ₀ = hc/φ₀. Longer wavelengths do nothing.\n- More intense light means more photons, hence more photoelectrons and a larger saturation current.\n- Absorption is a single photon–electron event, so there is no time lag.\n\nWriting the equation as V₀ = (h/e)ν − φ₀/e shows that a graph of V₀ against ν is a straight line of slope h/e — the same for every metal — cutting the frequency axis at ν₀. Millikan's careful measurements of this slope confirmed the equation and gave a value of h agreeing with Planck's.\n\nDerivation — Stopping potential as a linear function of frequency\n1. Energy conservation for the most energetic electron: hν = φ₀ + K_max.\n2. The stopping potential just stops this electron: eV₀ = K_max.\n3. So eV₀ = hν − φ₀, i.e. V₀ = (h/e)ν − φ₀/e.\n4. This is a straight line of slope h/e; V₀ = 0 when ν = φ₀/h = ν₀.\nResult: V₀ = (h/e)(ν − ν₀); slope h/e for every metal.",
      "points": [
        "K_max = hν − φ₀ = eV₀.",
        "ν₀ = φ₀/h; λ₀ = hc/φ₀.",
        "V₀–ν graph: slope h/e, intercept ν₀.",
        "Parallel lines for different metals."
      ],
      "figures": [
        {
          "id": "fig-d03-stopping-frequency",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D03-stopping-frequency.svg",
          "alt": "Graph of stopping potential V₀ against frequency ν for two metals. Each gives a straight line starting at its threshold frequency on the ν axis (ν₀₁ for metal 1, ν₀₂ for metal 2, with ν₀₂ > ν₀₁). The two lines are parallel, with slope h/e. Extended backwards as dashed lines, they cut the V₀ axis at −φ₁/e and −φ₂/e.",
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
        "f-einstein",
        "f-threshold"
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
      "id": "pe-graphs",
      "heading": "Reading photoelectric graphs",
      "body": "Most exam questions on the photoelectric effect ask you to read or sketch one of a few graphs. With frequency ν (above ν₀) and intensity I as the two controls:\n\nGraph · Shape · Reason\nPhotocurrent vs intensity (fixed ν) · straight line through the origin · number of photons ∝ I\nK_max (or V₀) vs intensity · horizontal line · one photon per electron\nV₀ vs ν · straight line, slope h/e, starting at ν₀ · eV₀ = hν − φ₀\nK_max vs ν · straight line, slope h, intercept −φ₀ on the K axis · K_max = hν − φ₀\nCurrent vs collector potential · rises to saturation; cut-off at −V₀ · D02\n\nChanging the frequency at constant intensity (power per unit area) changes the number of photons too: each photon carries more energy, so fewer arrive per second. So, strictly, the saturation current at fixed intensity need not be the same at different frequencies; the standard textbook graphs (Figure D02, right) and most problems treat it as unchanged unless the photon number is specified.\n\nWhen the light is changed from frequency ν₁ to ν₂, the change in stopping potential is ΔV₀ = hΔν/e, independent of the metal.",
      "points": [
        "Current ∝ intensity; V₀ independent of intensity.",
        "V₀–ν slope h/e; K_max–ν slope h.",
        "ΔV₀ = hΔν/e, independent of the metal."
      ],
      "figures": [
        {
          "id": "fig-d04-current-intensity",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D04-current-intensity.svg",
          "alt": "Left graph: saturation photocurrent against intensity is a straight line through the origin. Right graph: stopping potential against intensity is a horizontal line, showing that the maximum kinetic energy of photoelectrons does not depend on intensity.",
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
      "id": "de-broglie",
      "heading": "de Broglie's hypothesis",
      "body": "In 1924 Louis de Broglie argued that nature should be symmetric: if light, a wave, can behave as particles carrying momentum h/λ, then particles of matter should have waves associated with them, of wavelength\n\n  λ = h/p = h/(mv).\n\nThis is the de Broglie wavelength. For everyday objects it is absurdly small: a 0.1 kg ball at 10 m s⁻¹ has λ ≈ 6.6 × 10⁻³⁴ m, far below any measurable scale, which is why we never notice wave behaviour of large bodies. For an electron moving at 10⁶ m s⁻¹, λ ≈ 0.73 nm — comparable to the spacing of atoms in a crystal, so diffraction should be observable.\n\nIn terms of kinetic energy, K = p²/(2m), so p = √(2mK) and\n\n  λ = h/√(2mK).\n\nAt the same kinetic energy, a heavier particle has the shorter wavelength (λ ∝ 1/√m); at the same speed λ ∝ 1/m; at the same momentum all particles have the same λ.\n\nFor a particle of charge q accelerated from rest through a potential difference V, K = qV and λ = h/√(2mqV).\n\nDerivation — de Broglie wavelength in terms of kinetic energy and accelerating potential\n1. For a non-relativistic particle, K = ½mv² = p²/(2m).\n2. Hence p = √(2mK) and λ = h/p = h/√(2mK).\n3. A charge q accelerated from rest through V gains K = qV.\n4. So λ = h/√(2mqV).\nResult: λ = h/p = h/√(2mK) = h/√(2mqV).",
      "points": [
        "λ = h/p = h/(mv) = h/√(2mK).",
        "Same p ⇒ same λ.",
        "Same K: λ ∝ 1/√m.",
        "Accelerated charge: λ = h/√(2mqV)."
      ],
      "figures": [
        {
          "id": "fig-d05-wavelength-momentum",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D05-wavelength-momentum.svg",
          "alt": "Graph of de Broglie wavelength λ against momentum p: a rectangular hyperbola λ = h/p. Two marked points show that at momentum p₀ the wavelength is λ₀ and at momentum 2p₀ the wavelength is λ₀/2.",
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
        "f-de-broglie"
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
      "id": "matter-wave-evidence",
      "heading": "Evidence for matter waves",
      "body": "For an electron accelerated through V volts, putting h, m and e into λ = h/√(2meV) gives\n\n  λ ≈ 1.227/√V nm.\n\nAn electron accelerated through about 50–60 V therefore has λ ≈ 0.17 nm, close to the interatomic spacing in a metal crystal. A crystal acts as a natural diffraction grating for such electrons.\n\nIn 1927 Davisson and Germer directed a beam of slow electrons at a nickel crystal and measured the number scattered at different angles. At a particular accelerating voltage the scattered intensity showed a sharp peak at one angle — a diffraction maximum, impossible for particles bouncing off randomly. The wavelength worked out from the crystal spacing and the angle agreed with h/p to within the experimental error. G. P. Thomson independently obtained diffraction rings by passing electrons through thin metal foils. Diffraction of neutrons, atoms and even large molecules has since been observed.\n\nWave–particle duality. Light and matter both show wave properties (interference, diffraction) in how they travel and particle properties (discrete energy and momentum) in how they interact. Which aspect appears depends on the experiment; no single experiment shows both at once. The electron microscope uses electrons whose λ is thousands of times shorter than that of visible light, so it can resolve far finer detail.\n\nDerivation — Numerical form of the electron's de Broglie wavelength\n1. λ = h/√(2meV) with h = 6.63 × 10⁻³⁴ J s, m = 9.11 × 10⁻³¹ kg, e = 1.60 × 10⁻¹⁹ C.\n2. 2me = 2 × 9.11 × 10⁻³¹ × 1.60 × 10⁻¹⁹ = 2.92 × 10⁻⁴⁹ in SI units; √(2me) = 5.40 × 10⁻²⁵.\n3. λ = 6.63 × 10⁻³⁴/(5.40 × 10⁻²⁵ √V) = 1.227 × 10⁻⁹/√V m.\nResult: λ ≈ 1.227/√V nm (electron, non-relativistic).",
      "points": [
        "Electron: λ ≈ 1.227/√V nm.",
        "Electron diffraction from crystals confirms λ = h/p.",
        "Duality: wave in propagation, particle in interaction.",
        "Electron microscope: short λ, high resolution."
      ],
      "figures": [
        {
          "id": "fig-d06-electron-diffraction",
          "src": "/content/c12-dual-nature-of-radiation-and-matter/D06-electron-diffraction.svg",
          "alt": "Schematic of an electron-diffraction experiment. An electron gun, with an accelerating voltage V, fires a narrow beam of electrons at the face of a nickel crystal drawn as a block of regularly spaced atoms. Electrons scattered back from the crystal at a scattering angle φ, measured from the incident beam line, enter a detector that can be moved along a circular arc around the crystal.",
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
        "f-electron-wavelength"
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
      "text": "Work function φ₀: least energy to free an electron from the surface.",
      "ref": "electron-emission",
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
      "text": "1 eV = 1.602 × 10⁻¹⁹ J.",
      "ref": "electron-emission",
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
      "text": "Saturation current ∝ intensity; eV₀ = K_max.",
      "ref": "photoelectric-experiment",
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
      "text": "V₀ independent of intensity; increases with ν; no emission below ν₀.",
      "ref": "photoelectric-experiment",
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
      "text": "Wave theory fails: intensity dependence, threshold, time lag.",
      "ref": "wave-theory-failure",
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
      "text": "E = hν = hc/λ; E(eV) ≈ 1240/λ(nm).",
      "ref": "photon",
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
      "text": "p = h/λ = E/c; N = P/(hν).",
      "ref": "photon",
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
      "text": "K_max = hν − φ₀ = eV₀.",
      "ref": "einstein-equation",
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
      "text": "ν₀ = φ₀/h; λ₀ = hc/φ₀; emission only for λ ≤ λ₀.",
      "ref": "einstein-equation",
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
      "text": "V₀–ν: slope h/e (all metals), intercept ν₀.",
      "ref": "einstein-equation",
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
      "text": "K_max–ν slope h; current–intensity straight through origin.",
      "ref": "pe-graphs",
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
      "text": "λ = h/p = h/√(2mK) = h/√(2mqV).",
      "ref": "de-broglie",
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
      "text": "Same K: λ ∝ 1/√m; same p: same λ.",
      "ref": "de-broglie",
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
      "text": "Electron: λ ≈ 1.227/√V nm.",
      "ref": "matter-wave-evidence",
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
      "text": "Electron diffraction by crystals confirms matter waves.",
      "ref": "matter-wave-evidence",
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
      "id": "f-electron-volt",
      "label": "Electron volt",
      "expression": "1 eV = 1.602 × 10⁻¹⁹ J; work done on a charge W = qV",
      "variables": [
        {
          "symbol": "eV",
          "name": "electron volt",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "q",
          "name": "charge",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "V",
          "name": "potential difference",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "energy gained by one electron through 1 V"
      ],
      "derivedFrom": "W = qV with q = e, V = 1 V",
      "commonMistakes": [
        "treating eV as a unit of potential"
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
      "id": "f-stopping-potential",
      "label": "Stopping potential",
      "expression": "K_max = ½mv²_max = eV₀",
      "variables": [
        {
          "symbol": "K_max",
          "name": "maximum kinetic energy of photoelectrons",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "V₀",
          "name": "stopping (cut-off) potential",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "collector made negative until the current is just zero"
      ],
      "derivedFrom": "Work–energy theorem for the fastest electron",
      "commonMistakes": [
        "using the saturation voltage instead of the cut-off"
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
      "id": "f-photon-energy",
      "label": "Photon energy",
      "expression": "E = hν = hc/λ; E (eV) ≈ 1240/λ (nm)",
      "variables": [
        {
          "symbol": "E",
          "name": "photon energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "h",
          "name": "Planck constant",
          "unit": "J s",
          "dimension": "[M L2 T-1]"
        },
        {
          "symbol": "ν",
          "name": "frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "λ",
          "name": "wavelength",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "any electromagnetic radiation"
      ],
      "derivedFrom": "Planck–Einstein quantum hypothesis",
      "commonMistakes": [
        "using E = hλ",
        "forgetting to convert nm to m"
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
      "id": "f-photon-momentum",
      "label": "Photon momentum",
      "expression": "p = E/c = h/λ; rest mass zero",
      "variables": [
        {
          "symbol": "p",
          "name": "photon momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        }
      ],
      "conditions": [
        "photon in vacuum"
      ],
      "derivedFrom": "E = pc for zero rest mass",
      "commonMistakes": [
        "using p = mc with a 'photon mass'"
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
      "id": "f-photon-flux",
      "label": "Photons emitted per second",
      "expression": "N = P/(hν) = Pλ/(hc); photocurrent i = ηNe",
      "variables": [
        {
          "symbol": "N",
          "name": "photons per second",
          "unit": "s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "P",
          "name": "power of the beam",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        },
        {
          "symbol": "η",
          "name": "fraction of photons that eject an electron",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "monochromatic light"
      ],
      "derivedFrom": "Power = (photons per second) × (energy per photon)",
      "commonMistakes": [
        "dividing power by the eV value without converting to joules"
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
      "id": "f-einstein",
      "label": "Einstein's photoelectric equation",
      "expression": "K_max = hν − φ₀ = eV₀",
      "variables": [
        {
          "symbol": "φ₀",
          "name": "work function",
          "unit": "J or eV",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "ν",
          "name": "frequency of incident light",
          "unit": "Hz",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "ν ≥ ν₀; one photon absorbed per electron"
      ],
      "derivedFrom": "Energy conservation for one photon–electron event",
      "commonMistakes": [
        "adding φ₀ instead of subtracting it",
        "using intensity to change K_max"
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
      "id": "f-threshold",
      "label": "Threshold frequency and wavelength",
      "expression": "ν₀ = φ₀/h; λ₀ = hc/φ₀; V₀ = (h/e)(ν − ν₀)",
      "variables": [
        {
          "symbol": "ν₀",
          "name": "threshold frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "λ₀",
          "name": "threshold wavelength",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "emission only for ν ≥ ν₀ (λ ≤ λ₀)"
      ],
      "derivedFrom": "K_max = 0 at threshold",
      "commonMistakes": [
        "thinking emission needs λ ≥ λ₀"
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
      "id": "f-de-broglie",
      "label": "de Broglie wavelength",
      "expression": "λ = h/p = h/(mv) = h/√(2mK) = h/√(2mqV)",
      "variables": [
        {
          "symbol": "λ",
          "name": "de Broglie wavelength",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "p",
          "name": "momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        },
        {
          "symbol": "K",
          "name": "kinetic energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "non-relativistic for the √(2mK) form"
      ],
      "derivedFrom": "de Broglie's hypothesis p = h/λ applied to matter",
      "commonMistakes": [
        "using λ = h/(mv²) or h/K"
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
      "id": "f-electron-wavelength",
      "label": "Electron accelerated through V",
      "expression": "λ ≈ 1.227/√V nm",
      "variables": [
        {
          "symbol": "V",
          "name": "accelerating potential difference in volts",
          "unit": "V",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "electron starting from rest; V up to a few kV"
      ],
      "derivedFrom": "λ = h/√(2meV) with numerical constants",
      "commonMistakes": [
        "using this numerical form for protons or alpha particles"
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
      "id": "g-emission",
      "title": "G1 — Electron emission and stopping potential",
      "formulaIds": [
        "f-electron-volt",
        "f-stopping-potential"
      ]
    },
    {
      "id": "g-photon",
      "title": "G2 — Photons",
      "formulaIds": [
        "f-photon-energy",
        "f-photon-momentum",
        "f-photon-flux"
      ]
    },
    {
      "id": "g-photoelectric",
      "title": "G3 — Einstein's photoelectric equation",
      "formulaIds": [
        "f-einstein",
        "f-threshold"
      ]
    },
    {
      "id": "g-matter",
      "title": "G4 — Matter waves",
      "formulaIds": [
        "f-de-broglie",
        "f-electron-wavelength"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-electron-volt",
    "f-stopping-potential",
    "f-photon-energy",
    "f-photon-momentum",
    "f-photon-flux",
    "f-einstein",
    "f-threshold",
    "f-de-broglie"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Find the energy, in eV, of a photon of wavelength 620 nm.",
      "steps": [
        "Given: λ = 620 nm; hc ≈ 1240 eV nm",
        "Required: E",
        "Principle: E = hc/λ; E(eV) ≈ 1240/λ(nm). — With hc in eV nm the units cancel directly.",
        "E = 1240/620 eV.",
        "E = 2.0 eV.",
        "Alternative: In joules: 2.0 × 1.6 × 10⁻¹⁹ = 3.2 × 10⁻¹⁹ J.",
        "Trap: Multiplying by λ instead of dividing."
      ],
      "answer": "2.0 eV",
      "answerUnit": "eV",
      "formulaRefs": [
        "f-photon-energy"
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
      "problem": "Find the energy of a photon of green light of wavelength 500 nm, in joules and in eV.",
      "steps": [
        "Given: λ = 5.00 × 10⁻⁷ m; h = 6.63 × 10⁻³⁴ J s; c = 3 × 10⁸ m s⁻¹",
        "Required: E",
        "Principle: E = hc/λ. — Each photon carries energy hν = hc/λ.",
        "E = 6.63 × 10⁻³⁴ × 3 × 10⁸/(5 × 10⁻⁷).",
        "E = 3.98 × 10⁻¹⁹ J.",
        "In eV: 3.98 × 10⁻¹⁹/(1.6 × 10⁻¹⁹) ≈ 2.49 eV.",
        "Alternative: Check: 1240/500 = 2.48 eV, the small difference coming from rounded constants.",
        "Trap: Leaving λ in nanometres in an SI calculation."
      ],
      "answer": "3.98 × 10⁻¹⁹ J (≈ 2.49 eV)",
      "answerUnit": "J",
      "formulaRefs": [
        "f-photon-energy",
        "f-electron-volt"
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
      "problem": "The work function of a metal is 2.5 eV. Find its threshold wavelength.",
      "steps": [
        "Given: φ₀ = 2.5 eV",
        "Required: λ₀",
        "Principle: λ₀ = hc/φ₀. — At threshold the photon energy just equals the work function.",
        "λ₀ = 1240/2.5 nm.",
        "λ₀ = 496 nm.",
        "Alternative: Any wavelength shorter than 496 nm (blue, violet, UV) ejects electrons; longer wavelengths cannot.",
        "Trap: Thinking that wavelengths longer than λ₀ eject electrons."
      ],
      "answer": "496 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-threshold"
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
      "problem": "Ultraviolet light of wavelength 310 nm falls on a metal of work function 2.0 eV. Find the maximum kinetic energy of the photoelectrons and the stopping potential.",
      "steps": [
        "Given: λ = 310 nm; φ₀ = 2.0 eV",
        "Required: K_max, V₀",
        "Principle: K_max = hc/λ − φ₀ = eV₀. — Each electron absorbs one photon; the fastest lose only φ₀ in escaping.",
        "Photon energy = 1240/310 = 4.0 eV.",
        "K_max = 4.0 − 2.0 = 2.0 eV.",
        "eV₀ = 2.0 eV ⇒ V₀ = 2.0 V.",
        "Alternative: K_max in eV is numerically equal to V₀ in volts.",
        "Trap: Adding the work function to the photon energy."
      ],
      "answer": "2.0 V (K_max = 2.0 eV)",
      "answerUnit": "V",
      "formulaRefs": [
        "f-einstein",
        "f-stopping-potential"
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
      "problem": "Find the threshold frequency for a metal whose work function is 3.3 eV.",
      "steps": [
        "Given: φ₀ = 3.3 eV = 3.3 × 1.6 × 10⁻¹⁹ J; h = 6.63 × 10⁻³⁴ J s",
        "Required: ν₀",
        "Principle: ν₀ = φ₀/h. — hν₀ = φ₀ at threshold.",
        "φ₀ = 5.28 × 10⁻¹⁹ J.",
        "ν₀ = 5.28 × 10⁻¹⁹/(6.63 × 10⁻³⁴) = 7.96 × 10¹⁴ Hz.",
        "Alternative: The corresponding threshold wavelength is c/ν₀ ≈ 377 nm, in the near ultraviolet.",
        "Trap: Dividing eV by h without converting to joules."
      ],
      "answer": "7.96 × 10¹⁴ Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-threshold"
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
      "problem": "A laser pointer emits 2.0 mW of light of wavelength 632.8 nm. How many photons does it emit per second?",
      "steps": [
        "Given: P = 2.0 × 10⁻³ W; λ = 632.8 nm",
        "Required: N",
        "Principle: N = P/(hν) = Pλ/(hc). — Power is energy per second; each photon carries hc/λ.",
        "Energy per photon = 6.63 × 10⁻³⁴ × 3 × 10⁸/(6.328 × 10⁻⁷) = 3.14 × 10⁻¹⁹ J.",
        "N = 2.0 × 10⁻³/(3.14 × 10⁻¹⁹) = 6.36 × 10¹⁵ s⁻¹.",
        "Alternative: Even a weak beam carries an enormous number of photons, which is why light usually looks continuous.",
        "Trap: Using the photon energy in eV in a formula with power in watts."
      ],
      "answer": "6.36 × 10¹⁵ s⁻¹",
      "answerUnit": "s⁻¹",
      "formulaRefs": [
        "f-photon-flux"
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
      "level": "board",
      "problem": "Light of a fixed frequency gives a saturation photocurrent of 4.0 μA and a stopping potential of 1.5 V. The intensity is doubled without changing the frequency. Find the new saturation current and stopping potential.",
      "steps": [
        "Given: i_sat = 4.0 μA; V₀ = 1.5 V; intensity × 2",
        "Required: new i_sat, new V₀",
        "Principle: i_sat ∝ number of photons ∝ intensity; V₀ depends only on ν. — Each electron still receives the energy of one photon.",
        "Twice as many photons per second ⇒ twice as many electrons: i_sat = 8.0 μA.",
        "Photon energy unchanged ⇒ K_max and V₀ unchanged: V₀ = 1.5 V.",
        "Alternative: Doubling the frequency instead would raise V₀ but would not double the current.",
        "Trap: Doubling the stopping potential as well."
      ],
      "answer": "8.0 μA (V₀ stays 1.5 V)",
      "answerUnit": "μA",
      "formulaRefs": [
        "f-stopping-potential",
        "f-photon-flux"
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
      "id": "se-08",
      "level": "jee-main",
      "problem": "Light of wavelength 248 nm gives a stopping potential of 2.0 V for a metal; light of 310 nm gives 1.0 V. Using e = 1.6 × 10⁻¹⁹ C and c = 3 × 10⁸ m s⁻¹, find Planck's constant and the work function.",
      "steps": [
        "Given: λ₁ = 248 nm, V₁ = 2.0 V; λ₂ = 310 nm, V₂ = 1.0 V",
        "Required: h, φ₀",
        "Principle: eV₀ = hc/λ − φ₀ for each; subtract to remove φ₀. — φ₀ is the same for both wavelengths.",
        "e(V₁ − V₂) = hc(1/λ₁ − 1/λ₂).",
        "1/λ₁ − 1/λ₂ = 4.032 × 10⁶ − 3.226 × 10⁶ = 8.06 × 10⁵ m⁻¹.",
        "h = 1.6 × 10⁻¹⁹ × 1.0/(3 × 10⁸ × 8.06 × 10⁵) = 6.61 × 10⁻³⁴ J s.",
        "hc/λ₁ = 8.0 × 10⁻¹⁹ J = 5.0 eV, so φ₀ = 5.0 − 2.0 = 3.0 eV.",
        "Alternative: Plotting V₀ against ν for many wavelengths and taking the slope h/e is the graphical version of the same method.",
        "Trap: Subtracting the wavelengths instead of their reciprocals."
      ],
      "answer": "6.61 × 10⁻³⁴ J s (φ₀ ≈ 3.0 eV)",
      "answerUnit": "J s",
      "formulaRefs": [
        "f-einstein",
        "f-threshold"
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
      "level": "neet",
      "problem": "Find the de Broglie wavelength of an electron moving at 2.0 × 10⁶ m s⁻¹.",
      "steps": [
        "Given: v = 2.0 × 10⁶ m s⁻¹; m = 9.1 × 10⁻³¹ kg",
        "Required: λ",
        "Principle: λ = h/(mv). — The speed is far below c, so non-relativistic momentum applies.",
        "p = 9.1 × 10⁻³¹ × 2.0 × 10⁶ = 1.82 × 10⁻²⁴ kg m s⁻¹.",
        "λ = 6.63 × 10⁻³⁴/(1.82 × 10⁻²⁴) = 3.64 × 10⁻¹⁰ m = 0.364 nm.",
        "Alternative: This is comparable to atomic spacings, so such electrons diffract from crystals.",
        "Trap: Using mv² in the denominator."
      ],
      "answer": "0.364 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-de-broglie"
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
      "level": "board",
      "problem": "An electron starts from rest and is accelerated through a potential difference of 100 V. Find its de Broglie wavelength.",
      "steps": [
        "Given: V = 100 V",
        "Required: λ",
        "Principle: λ ≈ 1.227/√V nm for an electron. — K = eV, and λ = h/√(2meV).",
        "√100 = 10.",
        "λ = 1.227/10 = 0.123 nm.",
        "Alternative: Accelerating through 400 V would halve the wavelength to about 0.061 nm.",
        "Trap: Using 1.227/V instead of 1.227/√V."
      ],
      "answer": "0.123 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-electron-wavelength"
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
      "id": "se-11",
      "level": "neet",
      "problem": "An electron and a proton have the same kinetic energy. Find the ratio of the electron's de Broglie wavelength to the proton's. (m_p = 1.67 × 10⁻²⁷ kg, m_e = 9.1 × 10⁻³¹ kg.)",
      "steps": [
        "Given: K equal; m_p/m_e = 1835",
        "Required: λ_e/λ_p",
        "Principle: λ = h/√(2mK) ⇒ λ ∝ 1/√m at equal K. — The lighter particle has the smaller momentum, so the longer wavelength.",
        "λ_e/λ_p = √(m_p/m_e).",
        "= √(1.67 × 10⁻²⁷/9.1 × 10⁻³¹) = √1835 ≈ 42.8.",
        "Alternative: At equal momenta the ratio would be exactly 1.",
        "Trap: Writing the ratio as m_p/m_e without the square root."
      ],
      "answer": "42.8",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-de-broglie"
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
      "level": "jee-main",
      "problem": "A proton and an alpha particle are each accelerated from rest through the same potential difference. Find λ_p/λ_α. (Take m_α = 4m_p and q_α = 2e.)",
      "steps": [
        "Given: m_α = 4m_p; q_α = 2q_p; V equal",
        "Required: λ_p/λ_α",
        "Principle: λ = h/√(2mqV). — Both the mass and the charge (hence K) differ.",
        "λ_p/λ_α = √(m_α q_α/(m_p q_p)).",
        "= √(4 × 2) = √8 ≈ 2.83.",
        "Alternative: The alpha particle gains twice the kinetic energy and has four times the mass, so its momentum is √8 times larger.",
        "Trap: Forgetting that the alpha particle gains twice the energy (charge 2e)."
      ],
      "answer": "2.83",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-de-broglie"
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
      "problem": "Light of wavelength 400 nm and power 1.0 mW falls on a photocathode. On average one photon in a hundred ejects an electron. Find the saturation photocurrent.",
      "steps": [
        "Given: P = 1.0 × 10⁻³ W; λ = 4.0 × 10⁻⁷ m; η = 0.01",
        "Required: i_sat",
        "Principle: N = Pλ/(hc); i = ηNe. — At saturation every emitted electron is collected.",
        "N = 10⁻³ × 4 × 10⁻⁷/(6.63 × 10⁻³⁴ × 3 × 10⁸) = 2.01 × 10¹⁵ s⁻¹.",
        "Electrons per second = 0.01 × 2.01 × 10¹⁵ = 2.01 × 10¹³ s⁻¹.",
        "i = 2.01 × 10¹³ × 1.6 × 10⁻¹⁹ = 3.22 × 10⁻⁶ A.",
        "Alternative: Doubling the power doubles the current; halving λ at the same power halves the photon number and the current.",
        "Trap: Forgetting the efficiency, giving 322 μA."
      ],
      "answer": "3.22 μA",
      "answerUnit": "μA",
      "formulaRefs": [
        "f-photon-flux"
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
      "problem": "A 6.0 W laser beam falls normally on a perfect mirror and is reflected straight back. Find the force on the mirror.",
      "steps": [
        "Given: P = 6.0 W; normal incidence, perfect reflection",
        "Required: F",
        "Principle: Each photon has momentum h/λ = E/c; on reflection its momentum reverses. — Force = rate of change of momentum.",
        "Momentum delivered per second if absorbed = P/c.",
        "Reflection reverses it, doubling the change: F = 2P/c.",
        "F = 2 × 6.0/(3 × 10⁸) = 4.0 × 10⁻⁸ N.",
        "Alternative: A black (absorbing) surface would feel half this force, 2.0 × 10⁻⁸ N.",
        "Trap: Using P/c for a reflecting surface."
      ],
      "answer": "4.0 × 10⁻⁸ N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-photon-momentum"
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
      "problem": "Light of wavelength 200 nm falls on a metal of work function 4.2 eV. Find the de Broglie wavelength of the fastest photoelectrons.",
      "steps": [
        "Given: λ = 200 nm; φ₀ = 4.2 eV",
        "Required: λ_e",
        "Principle: K_max = hc/λ − φ₀; then λ_e = h/√(2mK) ≈ 1.227/√(K in eV) nm. — An electron with K eV has the same wavelength as one accelerated through K volts.",
        "Photon energy = 1240/200 = 6.2 eV.",
        "K_max = 6.2 − 4.2 = 2.0 eV.",
        "λ_e = 1.227/√2.0 = 0.868 nm.",
        "Alternative: Slower photoelectrons have longer wavelengths; the 0.868 nm value is the shortest in the beam.",
        "Trap: Using the photon wavelength 200 nm as the electron's wavelength."
      ],
      "answer": "0.868 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-einstein",
        "f-electron-wavelength"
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
      "level": "jee-main",
      "problem": "The wavelength of the light falling on a photocathode is changed from 400 nm to 300 nm. By how much does the stopping potential change?",
      "steps": [
        "Given: λ₁ = 400 nm; λ₂ = 300 nm",
        "Required: ΔV₀",
        "Principle: eΔV₀ = hc(1/λ₂ − 1/λ₁); the work function cancels. — Only the photon energy changes.",
        "ΔE = 1240/300 − 1240/400 = 4.133 − 3.100 = 1.033 eV.",
        "ΔV₀ = 1.03 V (an increase).",
        "Alternative: The answer is the same for every metal, provided both wavelengths are below its threshold.",
        "Trap: Needing the work function — it cancels."
      ],
      "answer": "1.03 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-einstein"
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
      "problem": "When light of wavelength 600 nm falls on a metal, photoelectrons are emitted with maximum speed v. When light of 300 nm is used, the maximum speed becomes 2v. Find the work function of the metal.",
      "steps": [
        "Given: λ₁ = 600 nm, speed v; λ₂ = 300 nm, speed 2v",
        "Required: φ₀",
        "Principle: K_max = hc/λ − φ₀ and K ∝ v². — Doubling the speed quadruples the kinetic energy.",
        "E₁ = 1240/600 = 2.067 eV; E₂ = 4.133 eV = 2E₁.",
        "K₂ = 4K₁ ⇒ 2E₁ − φ₀ = 4(E₁ − φ₀).",
        "3φ₀ = 2E₁ ⇒ φ₀ = 2 × 2.067/3 = 1.38 eV.",
        "Alternative: Check: K₁ = 0.689 eV and K₂ = 2.756 eV, exactly four times as large.",
        "Trap: Setting K₂ = 2K₁ because the speed doubles."
      ],
      "answer": "1.38 eV",
      "answerUnit": "eV",
      "formulaRefs": [
        "f-einstein"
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
      "question": "The minimum energy needed to remove an electron from the surface of a metal is called its",
      "options": [
        "ionisation energy",
        "work function",
        "threshold frequency",
        "stopping potential"
      ],
      "correctIndex": 1,
      "solution": "The work function φ₀ is the least energy that frees an electron from the metal surface; it depends on the metal and the state of its surface.",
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
      "question": "The energy of a photon of wavelength 400 nm is about",
      "options": [
        "3.1 eV",
        "1.55 eV",
        "6.2 eV",
        "4.96 eV"
      ],
      "correctIndex": 0,
      "solution": "E = hc/λ ≈ 1240 eV nm/400 nm = 3.1 eV.",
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
      "question": "A metal has a work function of 3.1 eV. Its threshold wavelength is",
      "options": [
        "200 nm",
        "800 nm",
        "310 nm",
        "400 nm"
      ],
      "correctIndex": 3,
      "solution": "λ₀ = hc/φ₀ = 1240/3.1 nm = 400 nm. Only shorter wavelengths eject electrons.",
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
      "question": "Assertion (A): For a given metal and frequency, the stopping potential does not depend on the intensity of the light.\n\nReason (R): The maximum kinetic energy of the photoelectrons depends only on the frequency of the light and the work function.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "eV₀ = K_max = hν − φ₀ contains no intensity. Both statements are true and the reason explains the assertion.",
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
      "question": "Light of wavelength 248 nm falls on a metal of work function 2.5 eV. The maximum kinetic energy of the photoelectrons is",
      "options": [
        "1.25 eV",
        "2.5 eV",
        "5.0 eV",
        "7.5 eV"
      ],
      "correctIndex": 1,
      "solution": "Photon energy = 1240/248 = 5.0 eV; K_max = 5.0 − 2.5 = 2.5 eV.",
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
      "question": "The intensity of light falling on a photocathode is increased, keeping the frequency fixed above threshold. As a result",
      "options": [
        "the photocurrent increases",
        "the stopping potential increases",
        "the maximum kinetic energy increases",
        "the threshold frequency decreases"
      ],
      "correctIndex": 0,
      "solution": "More intense light delivers more photons per second, so more electrons are emitted and the current rises. Each photon's energy, and hence K_max and V₀, is unchanged.",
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
      "question": "An electron is accelerated from rest through 144 V. Its de Broglie wavelength is about",
      "options": [
        "1.02 nm",
        "0.0085 nm",
        "0.204 nm",
        "0.102 nm"
      ],
      "correctIndex": 3,
      "solution": "λ ≈ 1.227/√V nm = 1.227/12 nm ≈ 0.102 nm.",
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
      "question": "The slope of the graph of stopping potential against frequency of the incident light is",
      "options": [
        "e/h",
        "φ₀/e",
        "h/e",
        "h"
      ],
      "correctIndex": 2,
      "solution": "From eV₀ = hν − φ₀, V₀ = (h/e)ν − φ₀/e, a straight line of slope h/e, the same for every metal.",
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
      "question": "A 10 W lamp converts all its power into light of wavelength 663 nm. The number of photons it emits per second is about",
      "options": [
        "3.3 × 10¹⁸",
        "3.0 × 10¹⁹",
        "6.6 × 10¹⁹",
        "3.3 × 10¹⁹"
      ],
      "correctIndex": 3,
      "solution": "Each photon carries hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/(6.63 × 10⁻⁷) = 3.0 × 10⁻¹⁹ J. N = 10/(3.0 × 10⁻¹⁹) ≈ 3.3 × 10¹⁹ s⁻¹.",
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
      "question": "The de Broglie wavelength of a particle of momentum p is",
      "options": [
        "h/p",
        "hp",
        "p/h",
        "h/p²"
      ],
      "correctIndex": 0,
      "solution": "de Broglie's relation is λ = h/p, where h is the Planck constant.",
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
      "question": "Statement I: Photoelectric emission occurs only if the frequency of the light is at least a threshold value.\nStatement II: Very intense light below the threshold frequency ejects electrons if it shines long enough.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 1,
      "solution": "Each electron absorbs one photon, so a photon with hν < φ₀ can never free an electron, however many arrive or however long: I is true, II is false.",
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
      "question": "An electron and a proton move with the same speed. The ratio λ_e/λ_p of their de Broglie wavelengths is about",
      "options": [
        "1",
        "1/1835",
        "1835",
        "42.8"
      ],
      "correctIndex": 2,
      "solution": "λ = h/(mv); at equal speed λ ∝ 1/m, so λ_e/λ_p = m_p/m_e ≈ 1835.",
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
      "question": "The momentum of a photon of wavelength 663 nm is",
      "options": [
        "3.0 × 10⁻¹⁹ kg m s⁻¹",
        "1.0 × 10⁻⁴¹ kg m s⁻¹",
        "4.4 × 10⁻³⁶ kg m s⁻¹",
        "1.0 × 10⁻²⁷ kg m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "p = h/λ = 6.63 × 10⁻³⁴/(6.63 × 10⁻⁷) = 1.0 × 10⁻²⁷ kg m s⁻¹.",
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
      "question": "Assertion (A): An electron and a proton accelerated from rest through the same potential difference have the same de Broglie wavelength.\n\nReason (R): An electron and a proton accelerated from rest through the same potential difference gain the same kinetic energy.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Equal charges give equal K = eV: the reason is true. But λ = h/√(2mK) depends on mass, so the electron's wavelength is about 43 times longer: the assertion is false.",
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
      "question": "Photons of energy 5.0 eV fall on a metal of work function 3.2 eV. The stopping potential is",
      "options": [
        "5.0 V",
        "1.8 V",
        "8.2 V",
        "3.2 V"
      ],
      "correctIndex": 1,
      "solution": "K_max = 5.0 − 3.2 = 1.8 eV, so the stopping potential is 1.8 V.",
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
      "question": "A quantum (packet) of light energy is called a",
      "options": [
        "positron",
        "photon",
        "phonon",
        "proton"
      ],
      "correctIndex": 1,
      "solution": "Einstein's packets of light energy, each of energy hν, are called photons.",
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
      "question": "Einstein's photoelectric equation is",
      "options": [
        "K_max = hν − φ₀",
        "K_max = hν + φ₀",
        "K_max = φ₀ − hν",
        "K_max = hν/φ₀"
      ],
      "correctIndex": 0,
      "solution": "A photon of energy hν gives it all to one electron; at least φ₀ is spent escaping, so K_max = hν − φ₀.",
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
      "question": "The SI unit of the Planck constant is",
      "options": [
        "J s⁻¹",
        "J Hz",
        "W s⁻¹",
        "J s"
      ],
      "correctIndex": 3,
      "solution": "From E = hν, h = E/ν has units of joule per hertz, i.e. J s (joule second).",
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
      "question": "The wave nature of electrons was demonstrated by",
      "options": [
        "their emission from a hot filament",
        "their deflection in a magnetic field",
        "their diffraction by a crystal",
        "the photoelectric effect"
      ],
      "correctIndex": 2,
      "solution": "A diffraction maximum in the electrons scattered by a crystal can only be explained if electrons behave as waves of wavelength h/p.",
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
      "question": "A metal has a work function of 4.0 eV. Which of these wavelengths can eject photoelectrons from it?",
      "options": [
        "350 nm",
        "450 nm",
        "550 nm",
        "250 nm"
      ],
      "correctIndex": 3,
      "solution": "λ₀ = 1240/4.0 = 310 nm. Only wavelengths shorter than 310 nm work, so only 250 nm (photon energy ≈ 5.0 eV).",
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
      "question": "Assertion (A): The graph of stopping potential against frequency meets the frequency axis at the threshold frequency.\n\nReason (R): At the threshold frequency the maximum kinetic energy of the photoelectrons is zero.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "At ν = ν₀, hν₀ = φ₀ and K_max = 0, so V₀ = 0. Both true; the reason explains the assertion.",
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
      "question": "An alpha particle and a proton have the same kinetic energy. The ratio λ_p/λ_α of their de Broglie wavelengths is (take m_α = 4m_p)",
      "options": [
        "2",
        "4",
        "1/2",
        "√2"
      ],
      "correctIndex": 0,
      "solution": "λ = h/√(2mK) ⇒ λ ∝ 1/√m at equal K. λ_p/λ_α = √(m_α/m_p) = √4 = 2.",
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
      "question": "If the kinetic energy of a free electron is doubled, its de Broglie wavelength becomes",
      "options": [
        "2 times its value",
        "1/2 times its value",
        "√2 times its value",
        "1/√2 times its value"
      ],
      "correctIndex": 3,
      "solution": "λ = h/√(2mK) ∝ 1/√K, so doubling K multiplies λ by 1/√2.",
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
      "question": "Which of these observations cannot be explained by the wave theory of light?",
      "options": [
        "the existence of a threshold frequency for photoemission",
        "the fringes in Young's double-slit experiment",
        "the spreading of light through a narrow slit",
        "the polarisation of light by a polaroid"
      ],
      "correctIndex": 0,
      "solution": "Interference, diffraction and polarisation are wave phenomena. A threshold frequency needs light energy to arrive in packets of hν.",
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
      "question": "Statement I: The de Broglie wavelength of a moving cricket ball is far too small to observe.\nStatement II: Electrons accelerated through about 100 V have de Broglie wavelengths comparable to the spacing of atoms in a crystal.",
      "options": [
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true"
      ],
      "correctIndex": 3,
      "solution": "A ball of 0.16 kg at 20 m s⁻¹ has λ ≈ 2 × 10⁻³⁴ m. A 100 V electron has λ ≈ 0.12 nm, similar to atomic spacings. Both true.",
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
      "question": "Photons of energy 2.5 eV produce photoelectrons from a metal with a stopping potential of 0.5 V. The work function of the metal is",
      "options": [
        "1.25 eV",
        "2.0 eV",
        "3.0 eV",
        "0.5 eV"
      ],
      "correctIndex": 1,
      "solution": "φ₀ = hν − eV₀ = 2.5 − 0.5 = 2.0 eV.",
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
      "question": "Light of frequency ν (above threshold) ejects photoelectrons with maximum kinetic energy K. If the frequency is doubled, the maximum kinetic energy becomes",
      "options": [
        "less than 2K",
        "equal to K",
        "more than 2K",
        "exactly 2K"
      ],
      "correctIndex": 2,
      "solution": "K = hν − φ₀; with 2ν, K' = 2hν − φ₀ = 2K + φ₀, which is more than 2K.",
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
      "text": "Work function and the three kinds of electron emission.",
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
      "text": "Photoelectric laws and the current–voltage graph.",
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
      "text": "Failure of the wave theory.",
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
      "text": "Photon energy, momentum (derivation) and flux.",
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
      "text": "Einstein's equation; V₀–ν graph (derivation).",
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
      "text": "de Broglie wavelength in terms of K and V (derivation).",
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
      "text": "Electron diffraction evidence; wave–particle duality.",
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11KineticTheoryOfGases: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-kinetic-theory-of-gases",
  "cls": "11",
  "slug": "kinetic-theory-of-gases",
  "title": "Kinetic Theory",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 12 Kinetic Theory (rationalised)",
    "neetUnit": "Unit 9 Behaviour of Perfect Gases and Kinetic Theory of Gases",
    "jeeMainUnit": "Unit 9 Kinetic Theory of Gases",
    "jeeAdvancedArea": "Thermal Physics — ideal gas laws, kinetic theory of gases, degrees of freedom and equipartition, specific heats",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Kinetic theory explains the bulk behaviour of a gas — its pressure, temperature and heat capacity — from the motion of its molecules. Starting from the ideal-gas law, this chapter models a gas as a huge number of tiny, rapidly moving molecules, derives the pressure they exert on the walls, shows that temperature measures their average kinetic energy, and introduces molecular speeds, the law of equipartition of energy, the specific heats of gases and solids, and the mean free path.",
    "learningOutcomes": [
      "Use the ideal-gas equation in its molar and molecular forms.",
      "State the gas laws and Dalton's law of partial pressures; describe how real gases deviate from ideal behaviour.",
      "List the assumptions of the kinetic theory of an ideal gas.",
      "Derive p = ⅓ρv_rms² and interpret temperature as average molecular kinetic energy.",
      "Calculate the rms, mean and most probable speeds and compare them.",
      "Count degrees of freedom and apply the law of equipartition of energy.",
      "Predict C_v, C_p and γ for monatomic, diatomic and polyatomic gases, and the molar heat capacity of solids.",
      "Derive and use the expression for the mean free path."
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
      "id": "part-ideal-gas",
      "title": "Molecules and the Ideal Gas",
      "sectionIds": [
        "molecular-nature",
        "gas-laws",
        "real-gases-dalton"
      ]
    },
    {
      "id": "part-kinetic",
      "title": "Kinetic Theory of an Ideal Gas",
      "sectionIds": [
        "kinetic-assumptions",
        "kinetic-pressure",
        "kinetic-temperature",
        "molecular-speeds"
      ]
    },
    {
      "id": "part-equipartition",
      "title": "Equipartition, Specific Heats and Mean Free Path",
      "sectionIds": [
        "degrees-of-freedom",
        "equipartition",
        "specific-heats-gases",
        "specific-heats-solids",
        "mean-free-path"
      ]
    }
  ],
  "notes": [
    {
      "id": "molecular-nature",
      "heading": "Molecular nature of matter",
      "body": "All matter is made of molecules (or atoms) in constant random motion. In a solid they vibrate about fixed positions; in a liquid they stay close together but move past one another; in a gas they are far apart — at room conditions the average spacing is about ten times the molecular diameter — and they fly freely between collisions.\n\nA mole is the amount of substance that contains Avogadro's number of particles, N_A = 6.022 × 10²³ mol⁻¹. The mass of one mole is the molar mass M (for O₂, M = 32 g mol⁻¹ = 0.032 kg mol⁻¹). For a sample of mass m containing N molecules:\n\n  n = N/N_A = m/M (number of moles).\n\nBecause the molecules of a gas are far apart, their interactions are weak except during brief collisions. This is why all dilute gases obey nearly the same simple laws, whatever their chemical nature — and why a gas is the natural place to start building a molecular theory.",
      "points": [
        "N_A = 6.022 × 10²³ mol⁻¹; n = N/N_A = m/M.",
        "Molar mass in kg mol⁻¹ for SI calculations.",
        "Gas molecules are far apart: interactions are weak."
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
      "id": "gas-laws",
      "heading": "Gas laws and the ideal-gas equation",
      "body": "Experiments on dilute gases give three simple laws:\n\n- Boyle's law: at constant temperature, pV = constant. On a p–V diagram each temperature gives a rectangular hyperbola (an isotherm); hotter isotherms lie further from the axes.\n- Charles's law: at constant pressure, V ∝ T.\n- Gay-Lussac's (pressure) law: at constant volume, p ∝ T. Plotted against Celsius temperature, the p–t lines for different gas samples all extrapolate to zero pressure at about −273.15 °C — this is the absolute zero of the kelvin scale.\n\nTogether with Avogadro's law (equal volumes of gases at the same p and T contain equal numbers of molecules) they combine into the ideal-gas equation:\n\n  pV = nRT = NkT,\n\nwhere R = 8.314 J mol⁻¹ K⁻¹ is the gas constant and k = R/N_A = 1.38 × 10⁻²³ J K⁻¹ is the Boltzmann constant. Dividing by V gives p = n_V kT, where n_V = N/V is the number density.\n\nFor a fixed amount of gas, p₁V₁/T₁ = p₂V₂/T₂. One mole of any ideal gas at 273.15 K and 1 atm occupies 22.4 L. The density of a gas follows from pV = (m/M)RT: ρ = pM/(RT).",
      "points": [
        "pV = nRT = NkT; k = R/N_A = 1.38 × 10⁻²³ J K⁻¹.",
        "p = n_V kT with n_V = N/V.",
        "ρ = pM/RT; molar volume at STP = 22.4 L."
      ],
      "figures": [
        {
          "id": "fig-d01-isotherms",
          "src": "/content/c11-kinetic-theory-of-gases/D01-isotherms.svg",
          "alt": "A p–V diagram showing three rectangular hyperbolas, the isotherms of a fixed amount of ideal gas at temperatures T₁ < T₂ < T₃. The hotter isotherms lie further from the axes, because pV = nRT is larger.",
          "provenance": {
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
          "id": "fig-d08-absolute-zero",
          "src": "/content/c11-kinetic-theory-of-gases/D08-absolute-zero.svg",
          "alt": "Graph of pressure against Celsius temperature for three gas samples held at constant volume. Each set of measurements is a straight line; extended to lower temperatures (dashed), all three lines meet the temperature axis at the same point, −273.15 °C, which defines absolute zero.",
          "provenance": {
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
        "f-ideal-gas"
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
      "id": "real-gases-dalton",
      "heading": "Real gases and Dalton's law",
      "body": "No real gas is exactly ideal. The ratio Z = pV/(nRT) (the compressibility factor) is 1 for an ideal gas. Real gases deviate from Z = 1 at high pressures (the molecules are crowded, their own volume is no longer negligible, and attractions matter) and at low temperatures (the molecules move slowly, so attractions have more effect). At low pressures and high temperatures every gas behaves almost ideally.\n\nDalton's law of partial pressures: in a mixture of ideal gases that do not react, each gas behaves as if it were alone in the container. Its partial pressure is p_i = n_iRT/V, and the total pressure is the sum:\n\n  p = p₁ + p₂ + p₃ + … = (n₁ + n₂ + …)RT/V.\n\nThe fraction of the total pressure due to one gas equals its mole fraction: p_i/p = n_i/n.",
      "points": [
        "Z = pV/nRT; real gases deviate at high p and low T.",
        "Dalton: p = Σp_i; p_i = n_iRT/V.",
        "p_i/p = mole fraction."
      ],
      "figures": [
        {
          "id": "fig-d02-real-gas",
          "src": "/content/c11-kinetic-theory-of-gases/D02-real-gas.svg",
          "alt": "A schematic graph of the compressibility factor Z = pV/nRT against pressure. The ideal gas is a horizontal dashed line at Z = 1. A real gas at high temperature rises steadily above 1; at low temperature it first dips below 1, then rises above 1 at high pressure. Near zero pressure every curve approaches Z = 1.",
          "provenance": {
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
        "f-dalton"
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
      "id": "kinetic-assumptions",
      "heading": "Assumptions of kinetic theory",
      "body": "The kinetic theory of an ideal gas rests on a simple model:\n\n1. The gas is made of an enormous number of identical molecules, moving randomly in all directions.\n2. The molecules are so small that their total volume is negligible compared with the volume of the container.\n3. Molecules exert no forces on one another or on the walls except during collisions.\n4. Collisions with one another and with the walls are perfectly elastic and take negligible time.\n5. Between collisions molecules move in straight lines at constant speed (gravity is neglected).\n6. In the steady state, the distribution of molecular velocities does not change with time, and no direction is preferred (isotropy).\n\nThe model replaces the detailed motion of 10²³ molecules by averages. Assumptions 2 and 3 fail at high pressures and low temperatures, which is exactly where real gases stop being ideal.",
      "points": [
        "Point molecules, random motion, elastic collisions.",
        "No forces except during collisions.",
        "Isotropy: ⟨v_x²⟩ = ⟨v_y²⟩ = ⟨v_z²⟩ = ⟨v²⟩/3."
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
      "id": "kinetic-pressure",
      "heading": "Pressure of an ideal gas",
      "body": "Gas pressure is the average force per unit area produced by countless molecular impacts on the walls. Consider N molecules, each of mass m, in a cube of side l. A molecule with velocity components (v_x, v_y, v_z) striking the wall perpendicular to x rebounds elastically: v_x reverses, the other components are unchanged.\n\nThe result is\n\n  p = ⅓(N/V) m⟨v²⟩ = ⅓ρ v_rms²,\n\nwhere ρ = Nm/V is the gas density and v_rms = √⟨v²⟩ is the root-mean-square speed. The result does not depend on the shape of the container or on collisions between molecules (these only exchange momentum among molecules, keeping the averages the same).\n\nWriting E = ½Nm⟨v²⟩ for the total translational kinetic energy, p = ⅔(E/V): the pressure equals two-thirds of the translational kinetic energy per unit volume.\n\nDerivation — Pressure from molecular impacts\n1. One molecule hits the wall x = l with velocity component v_x and rebounds with −v_x: its momentum changes by −2mv_x, so the wall receives 2mv_x.\n2. It returns to the same wall after travelling 2l in the x-direction, i.e. after time 2l/v_x, so it hits that wall v_x/2l times per second.\n3. Average force from this molecule = 2mv_x × v_x/2l = mv_x²/l.\n4. Total force from N molecules: F = (m/l)Σv_x² = (m/l)N⟨v_x²⟩.\n5. Isotropy: ⟨v_x²⟩ = ⅓⟨v²⟩, so F = Nm⟨v²⟩/(3l).\n6. Pressure p = F/l² = Nm⟨v²⟩/(3l³) = ⅓(N/V)m⟨v²⟩ = ⅓ρv_rms².\nResult: p = ⅓ρv_rms² = ⅔ × (translational KE per unit volume).",
      "points": [
        "p = ⅓(N/V)m⟨v²⟩ = ⅓ρv_rms².",
        "p = ⅔(E/V).",
        "Independent of container shape and inter-molecular collisions."
      ],
      "figures": [
        {
          "id": "fig-d03-molecule-box",
          "src": "/content/c11-kinetic-theory-of-gases/D03-molecule-box.svg",
          "alt": "A cube of side l drawn in perspective, with its right-hand wall (x = l) shaded. A molecule moving towards the wall with velocity component v_x rebounds elastically with component −v_x, so it delivers momentum 2mv_x to the wall. It returns to the same wall after a time 2l/v_x.",
          "provenance": {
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
        "f-kinetic-pressure"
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
      "id": "kinetic-temperature",
      "heading": "Kinetic interpretation of temperature",
      "body": "Comparing the kinetic-theory result pV = ⅓Nm⟨v²⟩ with the ideal-gas equation pV = NkT gives the central result of kinetic theory:\n\n  ½m⟨v²⟩ = (3/2)kT.\n\nThe average translational kinetic energy of a gas molecule is proportional to the absolute temperature, and it is the same for every gas at a given temperature, whatever the mass of its molecules. Temperature is a measure of the average random kinetic energy of the molecules.\n\nFor a whole sample: total translational KE = (3/2)NkT = (3/2)nRT. At 300 K the average translational KE per molecule is (3/2)(1.38 × 10⁻²³)(300) ≈ 6.2 × 10⁻²¹ J ≈ 0.039 eV.\n\nIn a mixture at a common temperature, molecules of each gas have the same average translational KE; lighter molecules therefore move faster. Dalton's law follows directly: each gas contributes p_i = ⅔E_i/V independently.\n\nDerivation — Average kinetic energy and temperature\n1. Kinetic theory: pV = ⅓Nm⟨v²⟩ = ⅔N(½m⟨v²⟩).\n2. Ideal-gas law: pV = NkT.\n3. Equate: ⅔N(½m⟨v²⟩) = NkT.\n4. So ½m⟨v²⟩ = (3/2)kT.\nResult: Average translational KE per molecule = (3/2)kT; per mole = (3/2)RT.",
      "points": [
        "½m⟨v²⟩ = (3/2)kT — same for all gases at a given T.",
        "Total translational KE = (3/2)nRT.",
        "≈ 6.2 × 10⁻²¹ J per molecule at 300 K."
      ],
      "formulaRefs": [
        "f-mean-ke"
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
      "id": "molecular-speeds",
      "heading": "Molecular speeds",
      "body": "From ½m⟨v²⟩ = (3/2)kT, the rms speed is\n\n  v_rms = √(3kT/m) = √(3RT/M) = √(3p/ρ).\n\nIt grows as √T and falls as 1/√M. For nitrogen (M = 0.028 kg mol⁻¹) at 300 K, v_rms = √(3 × 8.314 × 300/0.028) ≈ 517 m s⁻¹; for hydrogen it is about 1.93 km s⁻¹.\n\nThe molecules do not all move at the same speed. The distribution of speeds — derived by Maxwell — rises from zero, reaches a peak, and has a long tail at high speeds (Fig. D04). Three characteristic speeds describe it:\n\n- most probable speed v_mp = √(2kT/m) (the peak);\n- mean speed v̄ = √(8kT/πm);\n- rms speed v_rms = √(3kT/m).\n\nSo v_mp : v̄ : v_rms = √2 : √(8/π) : √3 ≈ 1 : 1.13 : 1.22, and v_mp < v̄ < v_rms. At a higher temperature the curve flattens and its peak moves to a higher speed; the area under it (the total number of molecules) stays the same.\n\nEscape of light gases. Even when v_rms is well below a planet's escape speed, the high-speed tail contains some molecules fast enough to escape. Over geological time this tail removes light gases: the Moon has no atmosphere, and Earth has kept very little free hydrogen or helium.\n\nEffusion (Graham's law). Gas escaping through a tiny hole leaks at a rate proportional to the mean speed, so at equal temperature and pressure the rate ∝ 1/√M. This is the principle of isotope separation by diffusion.",
      "points": [
        "v_rms = √(3RT/M); v̄ = √(8RT/πM); v_mp = √(2RT/M).",
        "v_mp < v̄ < v_rms (≈ 1 : 1.13 : 1.22).",
        "v ∝ √(T/M); effusion rate ∝ 1/√M.",
        "Maxwell curve: area fixed; peak shifts right and lowers as T rises."
      ],
      "figures": [
        {
          "id": "fig-d04-maxwell",
          "src": "/content/c11-kinetic-theory-of-gases/D04-maxwell.svg",
          "alt": "Graph of the fraction of molecules per unit speed interval against speed v. At temperature T the curve rises from zero, peaks at the most probable speed v_mp and has a long tail; the mean speed and rms speed lie slightly to the right of the peak, in that order. At 4T the curve is lower, broader and peaks at twice the speed, enclosing the same area.",
          "provenance": {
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
        "f-vrms",
        "f-speeds"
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
      "id": "degrees-of-freedom",
      "heading": "Degrees of freedom",
      "body": "The degrees of freedom of a molecule are the independent ways in which it can store energy — more precisely, the number of independent squared terms (in a velocity, angular velocity or displacement) in its energy.\n\n- Translation: every molecule can move along x, y and z: 3 translational degrees of freedom, with energies ½mv_x², ½mv_y², ½mv_z².\n- Rotation: a monatomic molecule (He, Ar) has no rotational energy worth counting. A diatomic or other linear molecule can rotate about the two axes perpendicular to its bond: 2 rotational degrees of freedom (rotation about the bond axis has a negligible moment of inertia). A non-linear polyatomic molecule (H₂O, CH₄) can rotate about all three axes: 3 rotational degrees of freedom.\n- Vibration: atoms in a molecule can vibrate along the bond. Each vibrational mode stores both kinetic and potential energy, so it contributes two squared terms. Vibrations are usually \"frozen\" at room temperature and become active only when the gas is hot.\n\nSo, ignoring vibration: monatomic f = 3; diatomic or linear f = 5; non-linear polyatomic f = 6. A diatomic molecule with its vibration active has f = 7.",
      "points": [
        "Monatomic 3; diatomic (rigid) 5; non-linear 6.",
        "Each vibrational mode counts twice (KE + PE).",
        "Vibration is frozen at ordinary temperatures."
      ],
      "figures": [
        {
          "id": "fig-d05-dof",
          "src": "/content/c11-kinetic-theory-of-gases/D05-dof.svg",
          "alt": "A diatomic molecule drawn as two atoms joined by a spring-like bond along the horizontal x-axis. It can translate along x, y and z (3 degrees of freedom) and rotate about the vertical y-axis and about the z-axis out of the page (2 degrees of freedom). Rotation about the bond axis is negligible, and the bond vibration is frozen at room temperature.",
          "provenance": {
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
      "id": "equipartition",
      "heading": "Law of equipartition of energy",
      "body": "In thermal equilibrium at absolute temperature T, the energy is shared equally among all active degrees of freedom: each squared term in the energy of a molecule has an average value ½kT. This is the law of equipartition of energy, a result of classical statistical mechanics.\n\nIt is consistent with what we already found: translational KE = 3 × ½kT = (3/2)kT.\n\nFor a molecule with f active degrees of freedom, the average energy is (f/2)kT, and the internal energy of n moles of an ideal gas is\n\n  U = (f/2)nRT.\n\nHence C_v = (1/n)(dU/dT) = (f/2)R, and with Mayer's relation C_p = C_v + R = (f/2 + 1)R:\n\n  γ = C_p/C_v = 1 + 2/f.\n\nThe more ways a molecule can store energy, the larger its heat capacity and the closer γ is to 1.",
      "points": [
        "½kT per squared term (per degree of freedom).",
        "U = (f/2)nRT; C_v = (f/2)R; C_p = (f/2 + 1)R.",
        "γ = 1 + 2/f."
      ],
      "formulaRefs": [
        "f-equipartition"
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
      "id": "specific-heats-gases",
      "heading": "Specific heats of gases",
      "body": "Equipartition predicts the molar heat capacities of ideal gases:\n\n- Monatomic (f = 3): C_v = (3/2)R ≈ 12.5 J mol⁻¹ K⁻¹, C_p = (5/2)R, γ = 5/3 ≈ 1.67. Measured values for He, Ne and Ar agree closely.\n- Diatomic, rigid (f = 5): C_v = (5/2)R ≈ 20.8 J mol⁻¹ K⁻¹, C_p = (7/2)R, γ = 7/5 = 1.40. This matches N₂, O₂ and air at room temperature.\n- Diatomic with vibration (f = 7): C_v = (7/2)R, C_p = (9/2)R, γ = 9/7 ≈ 1.29 — approached only at high temperatures.\n- Non-linear polyatomic, rigid (f = 6): C_v = 3R, C_p = 4R, γ = 4/3 ≈ 1.33.\n\nMixtures. The internal energies of the components add: C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁ + n₂), and C_p,mix = C_v,mix + R. γ for the mixture is C_p,mix/C_v,mix — not the average of the separate γ values.\n\nWhere classical theory fails. Equipartition says C_v should not depend on temperature. Hydrogen shows otherwise (Fig. D06, schematic): at very low temperatures C_v ≈ (3/2)R (rotation frozen), near room temperature (5/2)R, and it rises towards (7/2)R only at high temperatures as vibration becomes active. Explaining this \"freezing\" of degrees of freedom needs quantum theory: energy in rotation and vibration comes in steps, and a mode is active only when kT is comparable with its step size.",
      "points": [
        "Monatomic C_v = 3R/2, γ = 5/3; diatomic C_v = 5R/2, γ = 7/5; non-linear C_v = 3R, γ = 4/3.",
        "Mixture: average C_v weighted by moles, then γ = (C_v + R)/C_v.",
        "C_v of H₂ rises in steps with T — quantum freezing of modes."
      ],
      "figures": [
        {
          "id": "fig-d06-cv-hydrogen",
          "src": "/content/c11-kinetic-theory-of-gases/D06-cv-hydrogen.svg",
          "alt": "A schematic graph of the molar heat capacity C_v of hydrogen gas against temperature on a logarithmic scale. At low temperatures C_v is 3R/2 (translation only); it rises to 5R/2 around room temperature as rotation becomes active, and towards 7R/2 at high temperatures as vibration becomes active.",
          "provenance": {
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
        "f-gamma-dof"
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
      "id": "specific-heats-solids",
      "heading": "Specific heat of solids",
      "body": "In a solid, each atom vibrates about its equilibrium position in three independent directions. Each direction is a one-dimensional oscillator with a kinetic and a potential energy term, so it has average energy 2 × ½kT = kT. Each atom therefore has 3kT, and one mole has\n\n  U = 3N_AkT = 3RT, so C = dU/dT = 3R ≈ 24.9 J mol⁻¹ K⁻¹.\n\nThis is the Dulong–Petit law: the molar heat capacity of most solids at ordinary temperatures is about 25 J mol⁻¹ K⁻¹. Because a solid hardly expands, C_p ≈ C_v.\n\nThe law fails at low temperatures, where C falls towards zero (again a quantum effect), and for light, stiff solids such as diamond, whose vibrations are frozen even at room temperature.\n\nWater is a special case. Its molar heat capacity, 18 g mol⁻¹ × 4.18 J g⁻¹ K⁻¹ ≈ 75 J mol⁻¹ K⁻¹ ≈ 9R, is large because each molecule's three atoms all vibrate and the molecules also interact strongly.\n\nDerivation — Dulong–Petit law C = 3R\n1. Each atom of a solid is a three-dimensional oscillator: 3 independent directions.\n2. Each direction has a KE term ½mv² and a PE term ½kx² — two squared terms, average energy 2 × ½kT = kT.\n3. Energy per atom = 3kT; per mole U = 3N_AkT = 3RT.\n4. C = dU/dT = 3R ≈ 24.9 J mol⁻¹ K⁻¹.\nResult: Molar heat capacity of a solid ≈ 3R (at ordinary temperatures).",
      "points": [
        "Solid: U = 3RT per mole; C = 3R ≈ 25 J mol⁻¹ K⁻¹.",
        "Fails at low T and for diamond.",
        "Water: ≈ 9R per mole."
      ],
      "formulaRefs": [
        "f-dulong-petit"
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
      "id": "mean-free-path",
      "heading": "Mean free path",
      "body": "Molecules move at hundreds of metres per second, yet the smell of a perfume takes seconds or minutes to cross a room. The reason is collisions: each molecule follows a zig-zag path, changing direction at every collision.\n\nThe mean free path λ is the average distance a molecule travels between successive collisions. Treat molecules as spheres of diameter d. Two molecules collide if their centres come within d of each other, so a moving molecule sweeps out a collision cylinder of cross-section πd².\n\n  λ = 1/(√2 πd²n_V),\n\nwhere n_V = N/V = p/(kT). The factor √2 corrects for the fact that the other molecules are also moving (the mean relative speed is √2 times the mean speed).\n\nλ is smaller for larger molecules and denser gases; at fixed T, λ ∝ 1/p. For air at 1 atm and 273 K (n_V ≈ 2.7 × 10²⁵ m⁻³, d ≈ 3 × 10⁻¹⁰ m), λ ≈ 0.1 μm — a few hundred molecular diameters. The collision frequency is v̄/λ, of order 10⁹ to 10¹⁰ collisions per second.\n\nDerivation — Mean free path\n1. A molecule of diameter d moving at mean speed v̄ for time t sweeps a cylinder of cross-section πd² and length v̄t.\n2. It collides with every molecule whose centre lies in that cylinder: number = n_V πd² v̄t.\n3. Ignoring the motion of the others, λ = distance/collisions = v̄t/(n_V πd² v̄t) = 1/(n_V πd²).\n4. Allowing for the motion of the other molecules, the collision rate uses the mean relative speed √2 v̄, which gives λ = 1/(√2 πd² n_V).\nResult: λ = 1/(√2 πd²n_V) = kT/(√2 πd²p).",
      "points": [
        "λ = 1/(√2 πd²n_V) = kT/(√2 πd²p).",
        "λ ∝ 1/p at fixed T; λ ∝ 1/d².",
        "Air at STP: λ ≈ 0.1 μm."
      ],
      "figures": [
        {
          "id": "fig-d07-mean-free-path",
          "src": "/content/c11-kinetic-theory-of-gases/D07-mean-free-path.svg",
          "alt": "Left: the zig-zag path of one gas molecule, changing direction each time it collides with another molecule; each straight segment is a free path and their average length is the mean free path λ. Right: a molecule of diameter d moving to the right sweeps a cylinder of radius d; it collides with any molecule whose centre lies inside this cylinder, while one whose centre lies outside is missed.",
          "provenance": {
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
        "f-mfp"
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
      "text": "n = N/N_A = m/M; N_A = 6.022 × 10²³ mol⁻¹.",
      "ref": "molecular-nature",
      "provenance": {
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
      "text": "pV = nRT = NkT; k = R/N_A; ρ = pM/RT.",
      "ref": "gas-laws",
      "provenance": {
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
      "text": "Real gases deviate at high p, low T; Z = pV/nRT.",
      "ref": "real-gases-dalton",
      "provenance": {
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
      "text": "Dalton: p = Σp_i, p_i/p = mole fraction.",
      "ref": "real-gases-dalton",
      "provenance": {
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
      "text": "Assumptions: point molecules, elastic collisions, no forces between collisions.",
      "ref": "kinetic-assumptions",
      "provenance": {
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
      "text": "p = ⅓ρv_rms² = ⅔(E/V).",
      "ref": "kinetic-pressure",
      "provenance": {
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
      "text": "½m⟨v²⟩ = (3/2)kT, the same for all gases at one T.",
      "ref": "kinetic-temperature",
      "provenance": {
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
      "text": "v_rms = √(3RT/M); v̄ = √(8RT/πM); v_mp = √(2RT/M).",
      "ref": "molecular-speeds",
      "provenance": {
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
      "text": "v_mp < v̄ < v_rms; effusion ∝ 1/√M.",
      "ref": "molecular-speeds",
      "provenance": {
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
      "text": "f: monatomic 3, diatomic 5, non-linear 6; vibration counts 2.",
      "ref": "degrees-of-freedom",
      "provenance": {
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
      "text": "½kT per degree of freedom; U = (f/2)nRT.",
      "ref": "equipartition",
      "provenance": {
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
      "text": "C_v = fR/2; γ = 1 + 2/f.",
      "ref": "specific-heats-gases",
      "provenance": {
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
      "text": "Mixture: weight C_v by moles, then γ.",
      "ref": "specific-heats-gases",
      "provenance": {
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
      "text": "Solids: C ≈ 3R ≈ 25 J mol⁻¹ K⁻¹ (Dulong–Petit).",
      "ref": "specific-heats-solids",
      "provenance": {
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
      "text": "λ = 1/(√2 πd²n_V) = kT/(√2 πd²p).",
      "ref": "mean-free-path",
      "provenance": {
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
      "id": "f-ideal-gas",
      "label": "Ideal-gas equation",
      "expression": "pV = nRT = NkT; p = n_V kT",
      "variables": [
        {
          "symbol": "p",
          "name": "pressure",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "V",
          "name": "volume",
          "unit": "m³",
          "dimension": "[L3]"
        },
        {
          "symbol": "n",
          "name": "amount of gas",
          "unit": "mol",
          "dimension": "[mol]"
        },
        {
          "symbol": "R",
          "name": "gas constant 8.314",
          "unit": "J mol⁻¹ K⁻¹",
          "dimension": "[M L2 T-2 K-1 mol-1]"
        },
        {
          "symbol": "k",
          "name": "Boltzmann constant 1.38 × 10⁻²³",
          "unit": "J K⁻¹",
          "dimension": "[M L2 T-2 K-1]"
        },
        {
          "symbol": "n_V",
          "name": "number density N/V",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        }
      ],
      "conditions": [
        "ideal (dilute) gas",
        "T in kelvin"
      ],
      "derivedFrom": "Boyle, Charles and Avogadro laws",
      "commonMistakes": [
        "using °C",
        "using molar mass in g mol⁻¹ with SI units"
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
      "id": "f-dalton",
      "label": "Dalton's law of partial pressures",
      "expression": "p = p₁ + p₂ + …; p_i = n_iRT/V",
      "variables": [
        {
          "symbol": "p_i",
          "name": "partial pressure of gas i",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "non-reacting ideal gases at a common T"
      ],
      "derivedFrom": "Ideal-gas equation for each component",
      "commonMistakes": [
        "adding pressures of gases measured in different volumes"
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
      "id": "f-kinetic-pressure",
      "label": "Pressure from kinetic theory",
      "expression": "p = ⅓(N/V)m⟨v²⟩ = ⅓ρv_rms² = ⅔(E/V)",
      "variables": [
        {
          "symbol": "ρ",
          "name": "gas density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "v_rms",
          "name": "root-mean-square speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "E/V",
          "name": "translational KE per unit volume",
          "unit": "J m⁻³",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "ideal gas; elastic collisions; isotropic velocities"
      ],
      "derivedFrom": "Momentum transfer at the walls",
      "commonMistakes": [
        "using the mean speed instead of v_rms"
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
      "id": "f-mean-ke",
      "label": "Kinetic energy and temperature",
      "expression": "½m⟨v²⟩ = (3/2)kT; total translational KE = (3/2)nRT",
      "variables": [
        {
          "symbol": "m",
          "name": "mass of one molecule",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "T",
          "name": "absolute temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "ideal gas in equilibrium"
      ],
      "derivedFrom": "Compare pV = ⅓Nm⟨v²⟩ with pV = NkT",
      "commonMistakes": [
        "using (f/2)kT for the translational part"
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
      "id": "f-vrms",
      "label": "rms speed",
      "expression": "v_rms = √(3kT/m) = √(3RT/M) = √(3p/ρ)",
      "variables": [
        {
          "symbol": "M",
          "name": "molar mass",
          "unit": "kg mol⁻¹",
          "dimension": "[M mol-1]"
        }
      ],
      "conditions": [
        "ideal gas"
      ],
      "derivedFrom": "½m⟨v²⟩ = (3/2)kT",
      "commonMistakes": [
        "M in g mol⁻¹",
        "T in °C"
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
      "id": "f-speeds",
      "label": "Mean and most probable speeds",
      "expression": "v̄ = √(8RT/πM); v_mp = √(2RT/M); v_mp : v̄ : v_rms ≈ 1 : 1.13 : 1.22",
      "variables": [
        {
          "symbol": "v̄",
          "name": "mean speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "v_mp",
          "name": "most probable speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "Maxwell distribution"
      ],
      "derivedFrom": "Maxwell speed distribution",
      "commonMistakes": [
        "ordering the three speeds wrongly"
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
      "id": "f-equipartition",
      "label": "Equipartition of energy",
      "expression": "½kT per degree of freedom; U = (f/2)nRT",
      "variables": [
        {
          "symbol": "f",
          "name": "active degrees of freedom",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "U",
          "name": "internal energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "classical equilibrium; active modes only"
      ],
      "derivedFrom": "Classical statistical mechanics",
      "commonMistakes": [
        "counting rotation about the bond axis",
        "counting a vibration only once"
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
      "id": "f-gamma-dof",
      "label": "C_v, C_p and γ from f",
      "expression": "C_v = (f/2)R; C_p = (f/2 + 1)R; γ = 1 + 2/f",
      "variables": [
        {
          "symbol": "γ",
          "name": "C_p/C_v",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "ideal gas"
      ],
      "derivedFrom": "U = (f/2)nRT and Mayer's relation",
      "commonMistakes": [
        "averaging γ for a mixture"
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
      "id": "f-mixture",
      "label": "Specific heat of a gas mixture",
      "expression": "C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁ + n₂); γ_mix = (C_v,mix + R)/C_v,mix",
      "variables": [
        {
          "symbol": "n₁, n₂",
          "name": "moles of each gas",
          "unit": "mol",
          "dimension": "[mol]"
        }
      ],
      "conditions": [
        "non-reacting ideal gases"
      ],
      "derivedFrom": "Internal energies add",
      "commonMistakes": [
        "taking the simple average of γ₁ and γ₂"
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
      "id": "f-dulong-petit",
      "label": "Dulong–Petit law",
      "expression": "U = 3RT per mole; C ≈ 3R ≈ 25 J mol⁻¹ K⁻¹",
      "variables": [
        {
          "symbol": "C",
          "name": "molar heat capacity of a solid",
          "unit": "J mol⁻¹ K⁻¹",
          "dimension": "[M L2 T-2 K-1 mol-1]"
        }
      ],
      "conditions": [
        "solids at ordinary temperatures"
      ],
      "derivedFrom": "Three oscillators per atom, kT each",
      "commonMistakes": [
        "applying it to gases"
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
      "id": "f-mfp",
      "label": "Mean free path",
      "expression": "λ = 1/(√2 πd²n_V) = kT/(√2 πd²p)",
      "variables": [
        {
          "symbol": "λ",
          "name": "mean free path",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "d",
          "name": "molecular diameter",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "n_V",
          "name": "number density",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        }
      ],
      "conditions": [
        "hard-sphere molecules"
      ],
      "derivedFrom": "Collision cylinder of cross-section πd²",
      "commonMistakes": [
        "using the radius instead of the diameter",
        "dropping √2"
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
      "id": "g-gas-laws",
      "title": "G1 — Gas laws",
      "formulaIds": [
        "f-ideal-gas",
        "f-dalton"
      ]
    },
    {
      "id": "g-kinetic",
      "title": "G2 — Kinetic theory: pressure, temperature, speeds",
      "formulaIds": [
        "f-kinetic-pressure",
        "f-mean-ke",
        "f-vrms",
        "f-speeds"
      ]
    },
    {
      "id": "g-equipartition",
      "title": "G3 — Equipartition, specific heats, mean free path",
      "formulaIds": [
        "f-equipartition",
        "f-gamma-dof",
        "f-mixture",
        "f-dulong-petit",
        "f-mfp"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-ideal-gas",
    "f-kinetic-pressure",
    "f-mean-ke",
    "f-vrms",
    "f-equipartition",
    "f-gamma-dof",
    "f-mfp"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "How many molecules are there in 8.0 g of oxygen gas (M = 32 g mol⁻¹)?",
      "steps": [
        "Given: m = 8.0 g; M = 32 g mol⁻¹",
        "Required: N",
        "Principle: n = m/M; N = nN_A. — A mole always contains N_A particles.",
        "n = 8.0/32 = 0.25 mol.",
        "N = 0.25 × 6.022 × 10²³ ≈ 1.51 × 10²³ molecules.",
        "Alternative: 8 g is a quarter of a mole, so a quarter of N_A.",
        "Trap: Using M = 16 g mol⁻¹ (atomic oxygen) for O₂."
      ],
      "answer": "1.51 × 10²³ molecules",
      "answerUnit": "—",
      "formulaRefs": [
        "f-ideal-gas"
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
      "problem": "A 10 L cylinder holds gas at 27 °C and 2.0 × 10⁵ Pa. How many moles does it contain? (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: V = 1.0 × 10⁻² m³; T = 300 K; p = 2.0 × 10⁵ Pa",
        "Required: n",
        "Principle: pV = nRT. — Ideal gas at moderate pressure.",
        "n = pV/RT = (2.0 × 10⁵ × 1.0 × 10⁻²)/(8.314 × 300).",
        "n = 2000/2494 ≈ 0.80 mol.",
        "Alternative: At STP 1 mol occupies 22.4 L; here p ≈ 2 atm and T ≈ 1.1 × 273 K, so n ≈ (10/22.4) × 2/1.1 ≈ 0.81 mol.",
        "Trap: Using 10 L as 10 m³, or T in °C."
      ],
      "answer": "0.80 mol",
      "answerUnit": "mol",
      "formulaRefs": [
        "f-ideal-gas"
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
      "problem": "Find the number of molecules per cubic metre in a gas at 1.0 × 10⁵ Pa and 300 K. (k = 1.38 × 10⁻²³ J K⁻¹)",
      "steps": [
        "Given: p = 1.0 × 10⁵ Pa; T = 300 K",
        "Required: n_V",
        "Principle: p = n_V kT. — Molecular form of the ideal-gas law.",
        "n_V = p/kT = 1.0 × 10⁵/(1.38 × 10⁻²³ × 300).",
        "n_V ≈ 2.42 × 10²⁵ m⁻³.",
        "Alternative: Same for every ideal gas: Avogadro's law.",
        "Trap: Using R instead of k."
      ],
      "answer": "2.42 × 10²⁵ m⁻³",
      "answerUnit": "m⁻³",
      "formulaRefs": [
        "f-ideal-gas"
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
      "problem": "A 5.0 L vessel at 300 K contains 0.10 mol of nitrogen and 0.05 mol of oxygen. Find the total pressure and the partial pressure of oxygen. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: V = 5.0 × 10⁻³ m³; n_N₂ = 0.10 mol; n_O₂ = 0.05 mol",
        "Required: p and p_O₂",
        "Principle: p = (Σn_i)RT/V; p_i = (n_i/n)p. — Non-reacting ideal gases.",
        "p = 0.15 × 8.314 × 300/(5.0 × 10⁻³) ≈ 7.48 × 10⁴ Pa.",
        "p_O₂ = (0.05/0.15)p ≈ 2.49 × 10⁴ Pa.",
        "Alternative: Find each partial pressure separately and add.",
        "Trap: Using the mass fraction instead of the mole fraction."
      ],
      "answer": "7.48 × 10⁴ Pa; p_O₂ ≈ 2.49 × 10⁴ Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-dalton"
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
      "problem": "Find the average translational kinetic energy of a gas molecule at 27 °C, in joules and in electronvolts. (k = 1.38 × 10⁻²³ J K⁻¹; 1 eV = 1.6 × 10⁻¹⁹ J)",
      "steps": [
        "Given: T = 300 K",
        "Required: ε̄",
        "Principle: ε̄ = (3/2)kT. — Kinetic interpretation of temperature.",
        "ε̄ = 1.5 × 1.38 × 10⁻²³ × 300 ≈ 6.21 × 10⁻²¹ J.",
        "In eV: 6.21 × 10⁻²¹/1.6 × 10⁻¹⁹ ≈ 0.039 eV.",
        "Alternative: kT at 300 K ≈ 1/40 eV, so (3/2)kT ≈ 0.0375–0.039 eV.",
        "Trap: Thinking heavier molecules have more average KE at the same T."
      ],
      "answer": "6.21 × 10⁻²¹ J ≈ 0.039 eV",
      "answerUnit": "J",
      "formulaRefs": [
        "f-mean-ke"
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
      "problem": "Find the rms speed of oxygen molecules (M = 32 g mol⁻¹) at 27 °C. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: M = 0.032 kg mol⁻¹; T = 300 K",
        "Required: v_rms",
        "Principle: v_rms = √(3RT/M). — Follows from ½m⟨v²⟩ = (3/2)kT.",
        "v_rms = √(3 × 8.314 × 300/0.032) = √(2.338 × 10⁵).",
        "v_rms ≈ 484 m s⁻¹.",
        "Alternative: Compare with the speed of sound in air, about 350 m s⁻¹: the same order of magnitude.",
        "Trap: Using M = 32 instead of 0.032 kg mol⁻¹ (gives 15 m s⁻¹)."
      ],
      "answer": "484 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-vrms"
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
      "id": "se-07",
      "level": "neet",
      "problem": "At what temperature will hydrogen molecules (M = 2 g mol⁻¹) have the same rms speed as oxygen molecules (M = 32 g mol⁻¹) at 47 °C?",
      "steps": [
        "Given: T_O = 320 K; M_H/M_O = 1/16",
        "Required: T_H",
        "Principle: v_rms ∝ √(T/M). — Equal rms speeds need equal T/M.",
        "T_H/M_H = T_O/M_O ⇒ T_H = 320 × 2/32.",
        "T_H = 20 K.",
        "Alternative: Hydrogen is 16 times lighter, so it needs a 16 times lower absolute temperature.",
        "Trap: Using 47 °C directly."
      ],
      "answer": "20 K",
      "answerUnit": "K",
      "formulaRefs": [
        "f-vrms"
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
      "problem": "For nitrogen (M = 28 g mol⁻¹) at 300 K, find v_mp, v̄ and v_rms. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: M = 0.028 kg mol⁻¹; T = 300 K",
        "Required: v_mp, v̄, v_rms",
        "Principle: v_mp = √(2RT/M); v̄ = √(8RT/πM); v_rms = √(3RT/M). — Three averages of the Maxwell distribution.",
        "RT/M = 8.314 × 300/0.028 = 8.908 × 10⁴ m² s⁻².",
        "v_mp = √(2 × 8.908 × 10⁴) ≈ 422 m s⁻¹.",
        "v̄ = √(8 × 8.908 × 10⁴/π) ≈ 476 m s⁻¹; v_rms = √(3 × 8.908 × 10⁴) ≈ 517 m s⁻¹.",
        "Alternative: Find v_rms first and scale by √(2/3) and √(8/3π).",
        "Trap: Assuming v̄ = v_rms."
      ],
      "answer": "422 m s⁻¹ (v_mp); 476 m s⁻¹ (v̄); 517 m s⁻¹ (v_rms)",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-speeds"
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
      "level": "jee-main",
      "problem": "A gas of density 1.2 kg m⁻³ exerts a pressure of 1.0 × 10⁵ Pa. Find the rms speed of its molecules.",
      "steps": [
        "Given: ρ = 1.2 kg m⁻³; p = 1.0 × 10⁵ Pa",
        "Required: v_rms",
        "Principle: p = ⅓ρv_rms². — Pressure is produced by molecular impacts.",
        "v_rms = √(3p/ρ) = √(3 × 10⁵/1.2) = √(2.5 × 10⁵).",
        "v_rms = 500 m s⁻¹.",
        "Alternative: No temperature or molar mass is needed: p/ρ = RT/M.",
        "Trap: Forgetting the factor 3."
      ],
      "answer": "500 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-kinetic-pressure"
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
      "problem": "Find the total translational kinetic energy of the molecules in 2.0 L of a gas at 1.5 × 10⁵ Pa.",
      "steps": [
        "Given: p = 1.5 × 10⁵ Pa; V = 2.0 × 10⁻³ m³",
        "Required: E",
        "Principle: p = ⅔(E/V) ⇒ E = (3/2)pV. — Pressure equals two-thirds of the KE density.",
        "E = 1.5 × 1.5 × 10⁵ × 2.0 × 10⁻³.",
        "E = 450 J.",
        "Alternative: E = (3/2)nRT = (3/2)pV — the same result.",
        "Trap: Using (f/2)pV with f = 5; only the translational part is (3/2)pV."
      ],
      "answer": "450 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-kinetic-pressure",
        "f-mean-ke"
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
      "id": "se-11",
      "level": "neet",
      "problem": "A gas has molecules with 6 active degrees of freedom. Find C_v, C_p and γ.",
      "steps": [
        "Given: f = 6",
        "Required: C_v, C_p, γ",
        "Principle: C_v = (f/2)R; C_p = C_v + R; γ = 1 + 2/f. — Equipartition.",
        "C_v = 3R ≈ 24.9 J mol⁻¹ K⁻¹; C_p = 4R ≈ 33.3 J mol⁻¹ K⁻¹.",
        "γ = 1 + 2/6 = 4/3 ≈ 1.33.",
        "Alternative: γ = C_p/C_v = 4R/3R.",
        "Trap: Using f = 6 for a linear molecule."
      ],
      "answer": "1.33 (γ); C_v = 3R, C_p = 4R",
      "answerUnit": "—",
      "formulaRefs": [
        "f-gamma-dof"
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
      "id": "se-12",
      "level": "jee-main",
      "problem": "Find the internal energy of 2 mol of oxygen at 300 K, treating the molecules as rigid. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: n = 2; f = 5; T = 300 K",
        "Required: U",
        "Principle: U = (f/2)nRT. — ½kT per degree of freedom.",
        "U = 2.5 × 2 × 8.314 × 300.",
        "U ≈ 1.25 × 10⁴ J (of which 3/5 is translational).",
        "Alternative: Translational (3/2)nRT ≈ 7.48 kJ + rotational nRT ≈ 4.99 kJ.",
        "Trap: Using f = 3 or f = 7."
      ],
      "answer": "1.25 × 10⁴ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-equipartition"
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
      "level": "jee-main",
      "problem": "2 mol of argon (monatomic) are mixed with 1 mol of nitrogen (diatomic, rigid). Find γ for the mixture.",
      "steps": [
        "Given: n₁ = 2, C_v1 = 3R/2; n₂ = 1, C_v2 = 5R/2",
        "Required: γ_mix",
        "Principle: C_v,mix = Σn_iC_vi/Σn_i. — Internal energies add.",
        "C_v,mix = (2 × 1.5R + 1 × 2.5R)/3 = 5.5R/3 ≈ 1.833R.",
        "C_p,mix = 2.833R ⇒ γ = 2.833/1.833 = 17/11 ≈ 1.55.",
        "Alternative: Check: 3/(γ − 1) = 2/(2/3) + 1/(2/5) = 3 + 2.5 = 5.5 ⇒ γ = 1 + 3/5.5 = 1.545.",
        "Trap: Weighting γ directly: (2 × 1.667 + 1.4)/3 = 1.58 — wrong."
      ],
      "answer": "1.55",
      "answerUnit": "—",
      "formulaRefs": [
        "f-mixture"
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
      "id": "se-14",
      "level": "board",
      "problem": "Estimate the specific heat capacity of copper (M = 63.5 g mol⁻¹) from the Dulong–Petit law. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: C ≈ 3R; M = 0.0635 kg mol⁻¹",
        "Required: c",
        "Principle: C = 3R per mole. — Each atom is a 3-D oscillator with kT per direction.",
        "C = 3 × 8.314 = 24.9 J mol⁻¹ K⁻¹.",
        "c = C/M = 24.9/0.0635 ≈ 393 J kg⁻¹ K⁻¹ (measured ≈ 385).",
        "Alternative: Heavier atoms ⇒ smaller specific heat per kg, since C per mole is fixed.",
        "Trap: Forgetting to convert per mole to per kg."
      ],
      "answer": "393 J kg⁻¹ K⁻¹",
      "answerUnit": "J kg⁻¹ K⁻¹",
      "formulaRefs": [
        "f-dulong-petit"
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
      "level": "jee-main",
      "problem": "Estimate the mean free path of nitrogen molecules (d = 3.0 × 10⁻¹⁰ m) at 1.0 × 10⁵ Pa and 300 K. (k = 1.38 × 10⁻²³ J K⁻¹)",
      "steps": [
        "Given: d = 3.0 × 10⁻¹⁰ m; p = 1.0 × 10⁵ Pa; T = 300 K",
        "Required: λ",
        "Principle: λ = kT/(√2 πd²p). — Collision-cylinder argument.",
        "λ = 1.38 × 10⁻²³ × 300/(1.414 × π × 9.0 × 10⁻²⁰ × 1.0 × 10⁵).",
        "λ = 4.14 × 10⁻²¹/(4.0 × 10⁻¹⁴) ≈ 1.04 × 10⁻⁷ m ≈ 0.1 μm — about 350 molecular diameters.",
        "Alternative: Collision frequency ≈ v̄/λ ≈ 476/1.04 × 10⁻⁷ ≈ 4.6 × 10⁹ s⁻¹.",
        "Trap: Using the radius instead of the diameter (λ four times too large)."
      ],
      "answer": "1.04 × 10⁻⁷ m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-mfp"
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
      "problem": "A sealed rigid container of an ideal gas is heated from 300 K to 1200 K. By what factor do (a) the pressure, (b) the rms speed, (c) the mean free path change?",
      "steps": [
        "Given: V and N fixed; T₂/T₁ = 4",
        "Required: factors",
        "Principle: p ∝ T at fixed V; v_rms ∝ √T; λ ∝ 1/n_V. — Separate what depends on T from what depends on density.",
        "(a) p ∝ T: factor 4.",
        "(b) v_rms ∝ √T: factor 2.",
        "(c) n_V = N/V is unchanged, so λ is unchanged: factor 1. (The molecules move faster but meet the same number of others per metre.)",
        "Alternative: Using λ = kT/(√2πd²p): T and p both increase 4 times, so λ is unchanged.",
        "Trap: Saying λ ∝ T without noticing p also changes."
      ],
      "answer": "4 (pressure); 2 (v_rms); 1 (λ)",
      "answerUnit": "—",
      "formulaRefs": [
        "f-ideal-gas",
        "f-vrms",
        "f-mfp"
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
      "problem": "A rigid vessel holds 1 mol of a diatomic gas X₂ at temperature T. On heating to 2T, half of the molecules dissociate into atoms. Find the ratio of the final internal energy to the initial internal energy (treat X₂ as rigid; ignore dissociation energy).",
      "steps": [
        "Given: initial: 1 mol X₂ at T; final: 0.5 mol X₂ + 1 mol X at 2T",
        "Required: U₂/U₁",
        "Principle: U = Σ(f_i/2)n_iRT. — Each species shares energy by equipartition.",
        "U₁ = (5/2)(1)RT = 2.5RT.",
        "Final: 0.5 mol X₂ and 2 × 0.5 = 1 mol X atoms.",
        "U₂ = [(5/2)(0.5) + (3/2)(1)]R(2T) = (1.25 + 1.5) × 2RT = 5.5RT.",
        "U₂/U₁ = 5.5/2.5 = 2.2.",
        "Alternative: Pressure ratio for the same change: p ∝ nT ⇒ (1.5 × 2)/1 = 3.",
        "Trap: Forgetting that each dissociated molecule makes two atoms."
      ],
      "answer": "2.2",
      "answerUnit": "—",
      "formulaRefs": [
        "f-equipartition",
        "f-mixture"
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
      "question": "The average translational kinetic energy of a gas molecule depends on",
      "options": [
        "the mass of the molecule only",
        "the pressure only",
        "the volume of the container",
        "the absolute temperature only"
      ],
      "correctIndex": 3,
      "solution": "½m⟨v²⟩ = (3/2)kT: it depends only on T and is the same for every gas at that temperature.",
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
      "question": "If the absolute temperature of a gas is made four times as large, its rms speed becomes",
      "options": [
        "16 times",
        "√2 times",
        "2 times",
        "4 times"
      ],
      "correctIndex": 2,
      "solution": "v_rms ∝ √T, so multiplying T by 4 multiplies v_rms by √4 = 2.",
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
      "question": "The ratio of the rms speed of hydrogen molecules (M = 2) to that of oxygen molecules (M = 32) at the same temperature is",
      "options": [
        "2 : 1",
        "4 : 1",
        "1 : 4",
        "16 : 1"
      ],
      "correctIndex": 1,
      "solution": "v_rms ∝ 1/√M: √(32/2) = √16 = 4.",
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
      "question": "How many degrees of freedom does a rigid diatomic molecule have?",
      "options": [
        "5",
        "3",
        "6",
        "7"
      ],
      "correctIndex": 0,
      "solution": "3 translational + 2 rotational (about the two axes perpendicular to the bond) = 5. Rotation about the bond axis is negligible and vibration is frozen.",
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
      "question": "For a monatomic ideal gas, γ = C_p/C_v is",
      "options": [
        "1.40",
        "1.33",
        "1.29",
        "1.67"
      ],
      "correctIndex": 3,
      "solution": "f = 3: C_v = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67.",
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
      "question": "According to kinetic theory, the pressure of an ideal gas of density ρ and rms speed v_rms is",
      "options": [
        "2ρv_rms²/3",
        "ρv_rms/3",
        "ρv_rms²/3",
        "ρv_rms²"
      ],
      "correctIndex": 2,
      "solution": "p = ⅓ρv_rms², derived from the momentum delivered to the walls by molecular impacts.",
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
      "question": "Assertion (A): At the same temperature, hydrogen molecules move faster on average than oxygen molecules.\n\nReason (R): At a given temperature, molecules of all gases have the same average translational kinetic energy.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Equal ½m⟨v²⟩ with smaller m means larger ⟨v²⟩. Both true; the reason explains the assertion.",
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
      "id": "dpp-p08",
      "number": 8,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A gas at 27 °C is heated at constant pressure until its volume doubles. Its final temperature is",
      "options": [
        "327 °C",
        "54 °C",
        "600 °C",
        "300 °C"
      ],
      "correctIndex": 0,
      "solution": "V ∝ T at constant p, with T in kelvin: 300 K → 600 K = 327 °C.",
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
      "id": "dpp-p09",
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The internal energy of 1 mol of a monatomic ideal gas at temperature T is",
      "options": [
        "5RT/2",
        "RT",
        "3RT",
        "3RT/2"
      ],
      "correctIndex": 3,
      "solution": "U = (f/2)nRT with f = 3, n = 1: U = 3RT/2.",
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
      "question": "For the molecules of a gas, the correct order of the characteristic speeds is",
      "options": [
        "v̄ < v_mp < v_rms",
        "v_mp = v̄ = v_rms",
        "v_mp < v̄ < v_rms",
        "v_rms < v̄ < v_mp"
      ],
      "correctIndex": 2,
      "solution": "v_mp = √(2kT/m), v̄ = √(8kT/πm), v_rms = √(3kT/m); since 2 < 8/π ≈ 2.55 < 3, v_mp < v̄ < v_rms.",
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
      "id": "dpp-p12",
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Statement I: Real gases behave most like an ideal gas at low pressure and high temperature.\nStatement II: In kinetic theory, the volume of the molecules themselves is neglected.",
      "options": [
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true"
      ],
      "correctIndex": 3,
      "solution": "At low p the molecules are far apart (their volume and attractions are negligible) and at high T their KE dwarfs the attractions: I is true. Neglecting molecular volume is one of the kinetic-theory assumptions: II is true.",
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
      "question": "If the pressure of a gas is doubled at constant temperature, its mean free path",
      "options": [
        "halves",
        "doubles",
        "is unchanged",
        "becomes four times"
      ],
      "correctIndex": 0,
      "solution": "λ = kT/(√2πd²p) ∝ 1/p at constant T: doubling p halves λ.",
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
      "question": "Equal masses of hydrogen (M = 2) and helium (M = 4) are placed in a container. The ratio of the partial pressure of hydrogen to that of helium is",
      "options": [
        "4 : 1",
        "2 : 1",
        "1 : 2",
        "1 : 1"
      ],
      "correctIndex": 1,
      "solution": "Partial pressure ∝ moles = m/M. Equal m: n_H/n_He = 4/2 = 2.",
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
      "id": "dpp-p15",
      "number": 14,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Assertion (A): The value of γ for a diatomic gas is smaller than for a monatomic gas.\n\nReason (R): A diatomic molecule has more degrees of freedom, so it absorbs more heat per kelvin.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "γ = 1 + 2/f: larger f (5 vs 3) gives smaller γ (1.40 vs 1.67), because C_v = fR/2 is larger while C_p − C_v = R is fixed. Both true; the reason explains the assertion.",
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
      "id": "dpp-p16",
      "number": 15,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The rms speed of a gas at 300 K is 500 m s⁻¹. At 1200 K its rms speed will be",
      "options": [
        "2000 m s⁻¹",
        "707 m s⁻¹",
        "250 m s⁻¹",
        "1000 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v_rms ∝ √T: √(1200/300) = 2, so 500 × 2 = 1000 m s⁻¹.",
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
      "question": "The Boltzmann constant k is related to the gas constant R and Avogadro's number N_A by",
      "options": [
        "k = RN_A",
        "k = N_A/R",
        "k = R + N_A",
        "k = R/N_A"
      ],
      "correctIndex": 3,
      "solution": "pV = nRT = NkT with N = nN_A gives k = R/N_A = 8.314/6.022 × 10²³ ≈ 1.38 × 10⁻²³ J K⁻¹.",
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
      "number": 17,
      "level": "board",
      "label": "Practice question",
      "question": "Which of these is NOT an assumption of the kinetic theory of an ideal gas?",
      "options": [
        "Molecules move randomly in all directions",
        "Molecules attract each other strongly between collisions",
        "Collisions are perfectly elastic",
        "The volume of the molecules is negligible"
      ],
      "correctIndex": 1,
      "solution": "Kinetic theory assumes no intermolecular forces except during collisions. The other three are standard assumptions.",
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
      "id": "xp-p18",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The total translational kinetic energy of the molecules of an ideal gas in a 3 L vessel at 2 × 10⁵ Pa is",
      "options": [
        "1500 J",
        "900 J",
        "600 J",
        "400 J"
      ],
      "correctIndex": 1,
      "solution": "E = (3/2)pV = 1.5 × 2 × 10⁵ × 3 × 10⁻³ = 900 J.",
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
      "id": "xp-p20",
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A diatomic gas at high temperature has its vibrational mode active. Its molar heat capacity at constant volume is",
      "options": [
        "3R",
        "9R/2",
        "7R/2",
        "5R/2"
      ],
      "correctIndex": 2,
      "solution": "f = 3 (translation) + 2 (rotation) + 2 (one vibrational mode: KE + PE) = 7, so C_v = 7R/2.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): Heating a gas in a sealed rigid container does not change the mean free path of its molecules.\n\nReason (R): The mean free path depends on the number of molecules per unit volume, not on their speed.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "λ = 1/(√2πd²n_V). In a sealed rigid vessel n_V is fixed, so λ is unchanged although the speeds increase. Both true; the reason explains the assertion.",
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
      "question": "If the mass of each molecule of a gas were doubled while the number density and the rms speed stayed the same, the pressure would",
      "options": [
        "become four times",
        "double",
        "halve",
        "stay the same"
      ],
      "correctIndex": 1,
      "solution": "p = ⅓n_V m v_rms² ∝ m when n_V and v_rms are fixed.",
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
      "id": "xp-p26",
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: Each vibrational mode of a molecule contributes kT to its average energy.\nStatement II: Rotation of a diatomic molecule about its bond axis contributes ½kT at room temperature.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "A vibration has a KE term and a PE term, each ½kT: total kT, so I is true. The moment of inertia about the bond axis is negligible, so that rotation is not active: II is false.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "According to the Dulong–Petit law, the molar heat capacity of a solid is about",
      "options": [
        "5R/2",
        "R",
        "3R",
        "3R/2"
      ],
      "correctIndex": 2,
      "solution": "Each atom is a 3-D oscillator with energy kT per direction: U = 3RT per mole, so C = 3R ≈ 25 J mol⁻¹ K⁻¹.",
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
      "id": "xp-p30",
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Two vessels of equal volume hold the same gas at temperatures T and 2T and pressures 2p and p respectively. The ratio of the numbers of molecules in them is",
      "options": [
        "1 : 4",
        "1 : 1",
        "2 : 1",
        "4 : 1"
      ],
      "correctIndex": 3,
      "solution": "N = pV/kT. N₁/N₂ = (2p/T)/(p/2T) = 4.",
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
      "id": "xp-p36",
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): Earth's atmosphere contains very little free hydrogen even though hydrogen's rms speed at atmospheric temperatures is well below Earth's escape speed.\n\nReason (R): The rms speed of hydrogen at a given temperature is lower than that of heavier gases.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Molecules in the high-speed tail of the Maxwell distribution exceed the escape speed and are lost over geological time; the light gas is affected most — the assertion is true. The reason is false: lighter molecules have the higher rms speed.",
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
      "text": "Mole, molar mass, Avogadro number.",
      "provenance": {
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
      "text": "Gas laws; ideal-gas equation in molar and molecular form.",
      "provenance": {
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
      "text": "Real-gas deviations; Dalton's law.",
      "provenance": {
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
      "text": "Assumptions of kinetic theory.",
      "provenance": {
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
      "text": "Derivation of p = ⅓ρv_rms².",
      "provenance": {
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
      "text": "Kinetic interpretation of temperature (derivation).",
      "provenance": {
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
      "text": "v_rms, v̄, v_mp; Maxwell distribution (qualitative).",
      "provenance": {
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
      "id": "rev-08",
      "text": "Degrees of freedom; equipartition.",
      "provenance": {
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
      "id": "rev-09",
      "text": "C_v, C_p, γ of gases and mixtures.",
      "provenance": {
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
      "id": "rev-10",
      "text": "Dulong–Petit law (derivation).",
      "provenance": {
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
      "id": "rev-11",
      "text": "Mean free path (derivation).",
      "provenance": {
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

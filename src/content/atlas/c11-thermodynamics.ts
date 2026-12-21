// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11Thermodynamics: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-thermodynamics",
  "cls": "11",
  "slug": "thermodynamics",
  "title": "Thermodynamics",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 11 Thermodynamics (rationalised)",
    "neetUnit": "Unit 8 Thermodynamics",
    "jeeMainUnit": "Unit 8 Thermodynamics",
    "jeeAdvancedArea": "Thermal Physics — first law, work done on/by a gas, specific heats, isothermal and adiabatic processes, heat engines and efficiency (Carnot), second law (qualitative)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Thermodynamics studies energy transfers as heat and work, and the limits on converting one into the other, using only bulk quantities — pressure, volume, temperature, internal energy. This chapter states the zeroth and first laws, calculates the work done by a gas from its p–V diagram, analyses isothermal, adiabatic, isobaric, isochoric and cyclic processes, and introduces the second law through heat engines, refrigerators and the Carnot cycle, which sets the highest possible efficiency.",
    "learningOutcomes": [
      "State the zeroth law and define thermal equilibrium.",
      "Distinguish heat, work and internal energy; state the first law with a sign convention.",
      "Calculate work from p–V graphs and for standard processes.",
      "Derive Mayer's relation C_p − C_v = R.",
      "Analyse isothermal, adiabatic, isobaric, isochoric, cyclic and polytropic processes.",
      "State the second law in the Kelvin–Planck and Clausius forms.",
      "Calculate the efficiency of heat engines and the coefficient of performance of refrigerators.",
      "Describe the Carnot cycle and derive its efficiency."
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
      "id": "part-first-law",
      "title": "The First Law",
      "sectionIds": [
        "zeroth-law",
        "heat-work-energy",
        "work-by-gas",
        "first-law",
        "specific-heats"
      ]
    },
    {
      "id": "part-processes",
      "title": "Thermodynamic Processes",
      "sectionIds": [
        "isothermal-isobaric",
        "adiabatic",
        "cyclic-polytropic"
      ]
    },
    {
      "id": "part-second-law",
      "title": "The Second Law and Heat Engines",
      "sectionIds": [
        "second-law",
        "heat-engines",
        "carnot"
      ]
    }
  ],
  "notes": [
    {
      "id": "zeroth-law",
      "heading": "Thermal equilibrium and the zeroth law",
      "body": "A thermodynamic system is a chosen collection of matter (for example, a gas in a cylinder); everything else is the surroundings. Its macroscopic state is described by state variables such as pressure p, volume V, temperature T and internal energy U. A system is in equilibrium when these do not change with time.\n\nTwo systems in thermal contact through a conducting (diathermic) wall exchange energy until they reach thermal equilibrium. An insulating (adiabatic) wall prevents this exchange.\n\nZeroth law: if two systems are each in thermal equilibrium with a third, they are in thermal equilibrium with each other. This makes temperature meaningful: systems in thermal equilibrium have the same temperature, and a thermometer (the third system) can compare them.\n\nExtensive variables (U, V, mass) scale with the size of the system; intensive ones (p, T, density) do not.",
      "points": [
        "Equilibrium: state variables constant in time.",
        "Zeroth law ⇒ temperature is well defined.",
        "Extensive (U, V) vs intensive (p, T)."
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
      "id": "heat-work-energy",
      "heading": "Heat, work and internal energy",
      "body": "Internal energy U is the total of the kinetic and potential energies of the molecules, measured in the frame of the system's centre of mass. It is a state function: it depends only on the state (p, V, T), not on how the state was reached. For an ideal gas the molecules do not interact, so U depends on T alone:\n\n  ΔU = nC_vΔT for any process of an ideal gas.\n\nHeat Q is energy transferred because of a temperature difference; work W is energy transferred by other means — for a gas, by moving a piston. Neither is a property of the state: a system does not \"contain\" heat or work, and the amount transferred depends on the path between two states.\n\nSign convention used here: Q > 0 when heat is supplied to the system; W > 0 when work is done by the system.",
      "points": [
        "U is a state function; ideal gas: U depends only on T.",
        "ΔU = nC_vΔT for any ideal-gas process.",
        "Q and W are path-dependent transfers.",
        "Q > 0 into the system; W > 0 by the system."
      ],
      "figures": [
        {
          "id": "fig-d08-piston",
          "src": "/content/c11-thermodynamics/D08-piston.svg",
          "alt": "Gas in a cylinder closed by a movable piston. Heat Q flows into the gas from below; the gas expands, pushing the piston up and doing work W on the surroundings; the remainder raises the gas's internal energy by ΔU = Q − W.",
          "provenance": {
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
        "f-internal-energy"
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
      "id": "work-by-gas",
      "heading": "Work done by a gas; p–V diagrams",
      "body": "A gas at pressure p pushes a piston of area A through a small distance dx; the work it does is pA dx = p dV. For a finite change,\n\n  W = ∫ p dV  (from V₁ to V₂).\n\nOn a p–V diagram, W is the area under the curve between V₁ and V₂: positive for expansion, negative for compression. Different paths between the same two states give different areas, so W depends on the path.\n\nFor a cyclic process (one that returns to its starting state), the net work equals the area enclosed by the loop: positive if the loop is traversed clockwise on a p–V diagram, negative if anticlockwise.\n\nQuasi-static processes proceed so slowly that the system passes through a sequence of equilibrium states; only these can be drawn as a curve on a p–V diagram.",
      "points": [
        "W = ∫p dV = area under the p–V curve.",
        "Expansion: W > 0; compression: W < 0.",
        "Cycle: W = enclosed area (clockwise positive)."
      ],
      "figures": [
        {
          "id": "fig-d01-pv-work",
          "src": "/content/c11-thermodynamics/D01-pv-work.svg",
          "alt": "A p–V diagram with a curve falling from state 1 at volume V₁ to state 2 at volume V₂. The region under the curve between V₁ and V₂ is shaded; its area equals the work done by the gas in expanding from V₁ to V₂.",
          "provenance": {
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
        "f-work-gas"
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
      "id": "first-law",
      "heading": "The first law of thermodynamics",
      "body": "Energy is conserved. Heat supplied to a system goes partly into raising its internal energy and partly into work done by the system:\n\n  Q = ΔU + W.\n\nIn differential form, dQ = dU + p dV. Although Q and W separately depend on the path, their difference Q − W = ΔU does not.\n\nSpecial cases.\n- Isolated system (Q = 0, W = 0): ΔU = 0.\n- Cyclic process (ΔU = 0): Q_net = W_net — the net heat absorbed equals the net work done.\n- Free expansion of an ideal gas into a vacuum (Q = 0, W = 0): ΔU = 0, so T is unchanged.\n\nThe first law rules out a \"perpetual motion machine of the first kind\" — one that produces work without consuming energy.",
      "points": [
        "Q = ΔU + W (Q in, W by).",
        "Cycle: Q_net = W_net.",
        "Free expansion of ideal gas: ΔU = 0, T constant."
      ],
      "formulaRefs": [
        "f-first-law"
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
      "id": "specific-heats",
      "heading": "Specific heats of gases; Mayer's relation",
      "body": "The heat needed to warm a gas depends on the conditions. Per mole:\n- C_v, molar heat capacity at constant volume: no work is done, so all heat raises U: C_v = (1/n) dU/dT.\n- C_p, molar heat capacity at constant pressure: the gas also expands and does work, so more heat is needed: C_p > C_v.\n\nMayer's relation (ideal gas): C_p − C_v = R.\n\nThe ratio γ = C_p/C_v depends on the molecular structure (Chapter 13): monatomic γ = 5/3 (C_v = 3R/2); diatomic at ordinary temperatures γ = 7/5 (C_v = 5R/2); polyatomic (non-linear) γ ≈ 4/3 (C_v = 3R).\n\nFor solids and liquids the volume change is tiny, so C_p ≈ C_v.\n\nDerivation — Mayer's relation C_p − C_v = R\n1. Heat n moles of ideal gas at constant pressure by dT: dQ = nC_p dT.\n2. First law: dQ = dU + p dV, with dU = nC_v dT (U depends only on T).\n3. From pV = nRT at constant p: p dV = nR dT.\n4. So nC_p dT = nC_v dT + nR dT ⇒ C_p − C_v = R.\nResult: C_p − C_v = R; the extra heat at constant pressure pays for the work of expansion.",
      "points": [
        "C_p − C_v = R (ideal gas).",
        "γ: monatomic 5/3, diatomic 7/5, polyatomic ≈ 4/3.",
        "ΔU = nC_vΔT always (ideal gas); Q = nC_pΔT only at constant p."
      ],
      "formulaRefs": [
        "f-mayer"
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
      "id": "isothermal-isobaric",
      "heading": "Isothermal, isobaric and isochoric processes",
      "body": "Isothermal (T constant). The gas is in contact with a large reservoir and changes slowly. For an ideal gas pV = constant (a rectangular hyperbola on the p–V diagram), ΔU = 0 and so Q = W:\n\n  W = nRT ln(V₂/V₁) = nRT ln(p₁/p₂).\n\nAll the heat absorbed is converted into work during an isothermal expansion.\n\nIsobaric (p constant). W = pΔV = nRΔT; Q = nC_pΔT; ΔU = nC_vΔT. The fraction of heat converted into work is W/Q = R/C_p = 1 − 1/γ (2/5 for a monatomic gas).\n\nIsochoric (V constant). W = 0; Q = ΔU = nC_vΔT. All heat raises the internal energy (and pressure).\n\nOn a p–V diagram, isobaric processes are horizontal lines and isochoric processes vertical lines.\n\nDerivation — Work in an isothermal process\n1. For an ideal gas at constant T: p = nRT/V.\n2. W = ∫ p dV = nRT ∫ (from V₁ to V₂) dV/V.\n3. W = nRT ln(V₂/V₁); since p₁V₁ = p₂V₂, also W = nRT ln(p₁/p₂).\nResult: W = nRT ln(V₂/V₁); Q = W because ΔU = 0.",
      "points": [
        "Isothermal: ΔU = 0, Q = W = nRT ln(V₂/V₁).",
        "Isobaric: W = nRΔT, Q = nC_pΔT.",
        "Isochoric: W = 0, Q = nC_vΔT."
      ],
      "figures": [
        {
          "id": "fig-d02-processes",
          "src": "/content/c11-thermodynamics/D02-processes.svg",
          "alt": "A p–V diagram showing four processes starting from the same state A: an isobaric expansion (horizontal line), an isochoric pressure rise (vertical line), an isothermal expansion (hyperbola pV = constant) and an adiabatic expansion (a steeper curve pV^γ = constant).",
          "provenance": {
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
        "f-isothermal-work",
        "f-isobaric"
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
      "id": "adiabatic",
      "heading": "Adiabatic processes",
      "body": "In an adiabatic process no heat enters or leaves: Q = 0. It happens when the system is insulated, or when the change is too fast for significant heat flow (sound waves, bursting tyres, diesel-engine compression). The first law gives W = −ΔU: the gas cools when it expands and heats when compressed.\n\nFor a quasi-static adiabatic process of an ideal gas:\n\n  pV^γ = constant,  TV^(γ−1) = constant,  p^(1−γ)T^γ = constant.\n\nThe work done by the gas is\n\n  W = (p₁V₁ − p₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1).\n\nSlopes on a p–V diagram. Isothermal: dp/dV = −p/V. Adiabatic: dp/dV = −γp/V. Since γ > 1, an adiabat through a point is steeper than the isotherm through it. Consequently, for the same expansion from the same initial state, the gas does less work adiabatically than isothermally; for the same compression, more work is needed adiabatically.\n\nBulk modulus. Isothermal B = p; adiabatic B = γp (Chapter 9) — relevant to the speed of sound (Chapter 15).\n\nDerivation — pV^γ = constant for a reversible adiabatic process\n1. Q = 0 ⇒ dU + p dV = 0 ⇒ nC_v dT = −p dV.\n2. Differentiate pV = nRT: p dV + V dp = nR dT = (C_p − C_v) n dT.\n3. Substitute n dT = −p dV/C_v: p dV + V dp = −(C_p − C_v) p dV/C_v = −(γ − 1)p dV.\n4. So V dp = −γ p dV ⇒ dp/p = −γ dV/V.\n5. Integrate: ln p = −γ ln V + const ⇒ pV^γ = constant.\nResult: pV^γ = constant; W = (p₁V₁ − p₂V₂)/(γ − 1).",
      "points": [
        "Q = 0 ⇒ W = −ΔU.",
        "pV^γ, TV^(γ−1), p^(1−γ)T^γ constant.",
        "W = nR(T₁ − T₂)/(γ − 1).",
        "Adiabat steeper than isotherm by factor γ."
      ],
      "figures": [
        {
          "id": "fig-d04-isothermal-adiabatic",
          "src": "/content/c11-thermodynamics/D04-isothermal-adiabatic.svg",
          "alt": "From the same initial state, a gas expands from V₁ to V₂ either isothermally or adiabatically. The adiabatic curve lies below the isothermal one, so the area under it — the work done — is smaller. The region between the two curves is shaded.",
          "provenance": {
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
        "f-adiabatic",
        "f-adiabatic-work"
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
      "id": "cyclic-polytropic",
      "heading": "Cyclic and polytropic processes",
      "body": "Cyclic process. The system returns to its initial state, so ΔU = 0 over the cycle and Q_net = W_net = area enclosed by the loop on the p–V diagram. To analyse a cycle, tabulate Q, W and ΔU for each step; the ΔU column must sum to zero.\n\nOn a p–V diagram, clockwise loops are engine cycles (net work out); anticlockwise loops are refrigerator cycles (net work in). On other diagrams (V–T, p–T), the sense must be worked out step by step — do not apply the clockwise rule blindly.\n\nPolytropic process. pVˣ = constant, with x any constant. Special cases: x = 0 isobaric, x = 1 isothermal, x = γ adiabatic, x → ∞ isochoric. The work done is W = nR(T₁ − T₂)/(x − 1), and the molar heat capacity is\n\n  C = C_v + R/(1 − x),\n\nwhich is negative for 1 < x < γ: the gas cools even though heat is supplied, because it does more work than the heat it receives.\n\nGeneral method. For any process, C = (1/n)(dQ/dT) = C_v + (p/n)(dV/dT).",
      "points": [
        "Cycle: ΔU = 0, Q_net = W_net = enclosed area.",
        "Clockwise on p–V: engine; anticlockwise: refrigerator.",
        "pVˣ = const: C = C_v + R/(1 − x); W = nRΔT/(1 − x) with ΔT = T₂ − T₁."
      ],
      "figures": [
        {
          "id": "fig-d03-cyclic",
          "src": "/content/c11-thermodynamics/D03-cyclic.svg",
          "alt": "A rectangular cycle A → B → C → D → A on a p–V diagram: isobaric expansion at high pressure from A to B, isochoric pressure drop from B to C, isobaric compression at low pressure from C to D and isochoric pressure rise from D to A. The loop is traversed clockwise and its shaded interior equals the net work done by the gas.",
          "provenance": {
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
        "f-polytropic"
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
      "id": "second-law",
      "heading": "The second law; reversible and irreversible processes",
      "body": "The first law allows many processes that never happen: heat flowing by itself from cold to hot, or a stone at rest cooling and jumping upward. The second law expresses the direction in which natural processes go.\n\nKelvin–Planck statement: no process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work. (No heat engine can have 100% efficiency.)\n\nClausius statement: no process is possible whose sole result is the transfer of heat from a colder body to a hotter body. (A refrigerator needs work input.)\n\nThe two statements are equivalent: violating one would allow violating the other.\n\nReversible processes can be run backward so that both system and surroundings return exactly to their initial states. They must be quasi-static and free of dissipative effects (friction, viscosity, heat flow across a finite temperature difference). All real processes are irreversible: free expansion, mixing of gases, combustion, heat conduction from hot to cold, friction. Reversible processes are ideal limits — but they set the best performance any device can achieve.",
      "points": [
        "Kelvin–Planck: no engine converts heat completely into work.",
        "Clausius: heat does not flow cold → hot by itself.",
        "Reversible: quasi-static, no dissipation; all real processes irreversible."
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
      "id": "heat-engines",
      "heading": "Heat engines and refrigerators",
      "body": "A heat engine takes heat Q₁ from a hot reservoir at T₁, converts part of it into work W, and rejects heat Q₂ to a cold reservoir at T₂, returning its working substance to its initial state each cycle. Energy conservation: W = Q₁ − Q₂. Its efficiency is\n\n  η = W/Q₁ = 1 − Q₂/Q₁.\n\nPetrol and diesel engines are internal-combustion engines; steam turbines are external-combustion engines. Both reject a large fraction of their heat.\n\nA refrigerator (or heat pump) runs a cycle backward: work W is supplied to extract heat Q₂ from the cold reservoir and deliver Q₁ = Q₂ + W to the hot one. Its coefficient of performance is\n\n  β = Q₂/W = Q₂/(Q₁ − Q₂).\n\nβ can exceed 1. A heat pump used for heating is rated by Q₁/W = β + 1.\n\nIn a household refrigerator, a refrigerant evaporates at low pressure inside the cold compartment (absorbing heat), is compressed, and condenses in the coils at the back (rejecting heat to the room).",
      "points": [
        "Engine: η = W/Q₁ = 1 − Q₂/Q₁ < 1.",
        "Refrigerator: β = Q₂/W, can exceed 1.",
        "Heat pump: Q₁/W = β + 1.",
        "For an engine run in reverse between the same reservoirs: β = (1 − η)/η."
      ],
      "figures": [
        {
          "id": "fig-d05-heat-engine",
          "src": "/content/c11-thermodynamics/D05-heat-engine.svg",
          "alt": "Block diagram of a heat engine: heat Q₁ flows from a hot reservoir at T₁ into the engine; the engine delivers work W = Q₁ − Q₂ and rejects heat Q₂ to a cold reservoir at T₂.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d06-refrigerator",
          "src": "/content/c11-thermodynamics/D06-refrigerator.svg",
          "alt": "Block diagram of a refrigerator: work W is supplied to the device, which extracts heat Q₂ from a cold reservoir at T₂ and delivers heat Q₁ = Q₂ + W to a hot reservoir at T₁.",
          "provenance": {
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
        "f-efficiency",
        "f-cop"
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
      "id": "carnot",
      "heading": "The Carnot engine and Carnot's theorem",
      "body": "The Carnot cycle is a reversible cycle between two reservoirs at T₁ (hot) and T₂ (cold), with an ideal gas as working substance:\n\n1. Isothermal expansion at T₁: absorbs Q₁.\n2. Adiabatic expansion: temperature falls from T₁ to T₂.\n3. Isothermal compression at T₂: rejects Q₂.\n4. Adiabatic compression: temperature rises back to T₁.\n\nIts efficiency is\n\n  η_Carnot = 1 − T₂/T₁,\n\ndepending only on the reservoir temperatures (in kelvin), not on the working substance.\n\nCarnot's theorem. (a) No engine operating between two reservoirs can be more efficient than a reversible (Carnot) engine operating between the same reservoirs. (b) All reversible engines between the same two reservoirs have the same efficiency.\n\nConsequences: 100% efficiency would require T₂ = 0 K, which is unattainable; to raise efficiency, raise T₁ or lower T₂. A Carnot refrigerator has β = T₂/(T₁ − T₂), which falls as the temperature difference grows.\n\nDerivation — Efficiency of the Carnot engine\n1. Isothermal expansion A → B at T₁: Q₁ = nRT₁ ln(V_B/V_A).\n2. Isothermal compression C → D at T₂: heat rejected Q₂ = nRT₂ ln(V_C/V_D).\n3. Adiabatics B → C and D → A: T₁V_B^(γ−1) = T₂V_C^(γ−1) and T₁V_A^(γ−1) = T₂V_D^(γ−1).\n4. Dividing: (V_B/V_A)^(γ−1) = (V_C/V_D)^(γ−1) ⇒ V_B/V_A = V_C/V_D.\n5. So Q₂/Q₁ = T₂/T₁ and η = 1 − Q₂/Q₁ = 1 − T₂/T₁.\nResult: η = 1 − T₂/T₁; Q₂/Q₁ = T₂/T₁ for reversible engines.",
      "points": [
        "Carnot cycle: two isotherms + two adiabats.",
        "η = 1 − T₂/T₁ (kelvin); Q₂/Q₁ = T₂/T₁.",
        "No engine between the same reservoirs beats Carnot.",
        "Carnot refrigerator β = T₂/(T₁ − T₂)."
      ],
      "figures": [
        {
          "id": "fig-d07-carnot-cycle",
          "src": "/content/c11-thermodynamics/D07-carnot-cycle.svg",
          "alt": "A p–V diagram of the Carnot cycle A → B → C → D → A: isothermal expansion at T₁ from A to B (absorbing Q₁), adiabatic expansion from B to C, isothermal compression at T₂ from C to D (rejecting Q₂) and adiabatic compression from D back to A.",
          "provenance": {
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
        "f-carnot"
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
      "text": "Zeroth law ⇒ temperature; equilibrium = state variables constant.",
      "ref": "zeroth-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U is a state function; ideal gas: ΔU = nC_vΔT for any process.",
      "ref": "heat-work-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Q and W depend on the path.",
      "ref": "heat-work-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "W = ∫p dV = area under p–V curve; cycle: enclosed area.",
      "ref": "work-by-gas",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "First law: Q = ΔU + W (Q in, W by).",
      "ref": "first-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Free expansion of ideal gas: Q = W = ΔU = 0.",
      "ref": "first-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "C_p − C_v = R; γ = 5/3, 7/5, 4/3.",
      "ref": "specific-heats",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Isothermal: Q = W = nRT ln(V₂/V₁).",
      "ref": "isothermal-isobaric",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Isobaric: W = nRΔT, Q = nC_pΔT; isochoric: W = 0.",
      "ref": "isothermal-isobaric",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Adiabatic: pV^γ const; W = nR(T₁ − T₂)/(γ − 1).",
      "ref": "adiabatic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Adiabat steeper than isotherm by factor γ.",
      "ref": "adiabatic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cycle: Q_net = W_net; clockwise on p–V ⇒ engine.",
      "ref": "cyclic-polytropic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Polytropic pVˣ: C = C_v + R/(1 − x).",
      "ref": "cyclic-polytropic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Kelvin–Planck and Clausius statements are equivalent.",
      "ref": "second-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "η = 1 − Q₂/Q₁; β = Q₂/W; heat pump Q₁/W = β + 1.",
      "ref": "heat-engines",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-016",
      "text": "Carnot: η = 1 − T₂/T₁; β = T₂/(T₁ − T₂).",
      "ref": "carnot",
      "provenance": {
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
      "id": "f-first-law",
      "label": "First law",
      "expression": "Q = ΔU + W (Q into, W by the system)",
      "variables": [
        {
          "symbol": "Q",
          "name": "heat supplied to the system",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "ΔU",
          "name": "change in internal energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "W",
          "name": "work done by the system",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "any process"
      ],
      "derivedFrom": "Energy conservation",
      "commonMistakes": [
        "mixing sign conventions (some books use W on the system)"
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
      "id": "f-work-gas",
      "label": "Work done by a gas",
      "expression": "W = ∫p dV (area under p–V curve)",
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
        }
      ],
      "conditions": [
        "quasi-static process"
      ],
      "derivedFrom": "Work by pressure on a piston",
      "commonMistakes": [
        "using the area to the p-axis"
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
      "id": "f-internal-energy",
      "label": "Internal energy of an ideal gas",
      "expression": "ΔU = nC_vΔT",
      "variables": [
        {
          "symbol": "n",
          "name": "moles",
          "unit": "mol",
          "dimension": "[mol]"
        },
        {
          "symbol": "C_v",
          "name": "molar heat at constant volume",
          "unit": "J mol⁻¹ K⁻¹",
          "dimension": "[M L2 T-2 K-1 mol-1]"
        }
      ],
      "conditions": [
        "ideal gas, any process"
      ],
      "derivedFrom": "U depends only on T",
      "commonMistakes": [
        "using C_p for ΔU in an isobaric process"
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
      "id": "f-mayer",
      "label": "Mayer's relation",
      "expression": "C_p − C_v = R; γ = C_p/C_v",
      "variables": [
        {
          "symbol": "R",
          "name": "gas constant 8.314",
          "unit": "J mol⁻¹ K⁻¹",
          "dimension": "[M L2 T-2 K-1 mol-1]"
        }
      ],
      "conditions": [
        "ideal gas"
      ],
      "derivedFrom": "First law at constant p",
      "commonMistakes": [
        "applying it to specific heats per kilogram without dividing R by M"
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
      "id": "f-isothermal-work",
      "label": "Isothermal work",
      "expression": "W = nRT ln(V₂/V₁) = nRT ln(p₁/p₂); Q = W",
      "variables": [
        {
          "symbol": "T",
          "name": "constant temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "quasi-static, ideal gas"
      ],
      "derivedFrom": "∫(nRT/V)dV",
      "commonMistakes": [
        "using log₁₀ without the factor 2.303"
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
      "id": "f-isobaric",
      "label": "Isobaric and isochoric",
      "expression": "isobaric: W = pΔV = nRΔT, Q = nC_pΔT; isochoric: W = 0, Q = nC_vΔT",
      "variables": [
        {
          "symbol": "ΔV",
          "name": "volume change",
          "unit": "m³",
          "dimension": "[L3]"
        }
      ],
      "conditions": [
        "ideal gas"
      ],
      "derivedFrom": "W = ∫p dV with p or V constant",
      "commonMistakes": [
        "putting W = 0 for an isobaric process"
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
      "id": "f-adiabatic",
      "label": "Adiabatic relations",
      "expression": "pV^γ = const; TV^(γ−1) = const; p^(1−γ)T^γ = const",
      "variables": [
        {
          "symbol": "γ",
          "name": "ratio C_p/C_v",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "quasi-static adiabatic, ideal gas"
      ],
      "derivedFrom": "dU = −p dV with pV = nRT",
      "commonMistakes": [
        "using pV = const for a fast process"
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
      "id": "f-adiabatic-work",
      "label": "Adiabatic work",
      "expression": "W = (p₁V₁ − p₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1)",
      "variables": [
        {
          "symbol": "T₁, T₂",
          "name": "initial and final temperatures",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "adiabatic, ideal gas"
      ],
      "derivedFrom": "W = −ΔU = −nC_vΔT",
      "commonMistakes": [
        "reversing the order and getting the sign wrong"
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
      "id": "f-polytropic",
      "label": "Polytropic process",
      "expression": "pVˣ = const; C = C_v + R/(1 − x); W = nR(T₁ − T₂)/(x − 1)",
      "variables": [
        {
          "symbol": "x",
          "name": "polytropic index",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "ideal gas, x ≠ 1"
      ],
      "derivedFrom": "First law with W from pVˣ = const",
      "commonMistakes": [
        "using γ in place of x"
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
      "id": "f-efficiency",
      "label": "Heat-engine efficiency",
      "expression": "η = W/Q₁ = 1 − Q₂/Q₁",
      "variables": [
        {
          "symbol": "Q₁",
          "name": "heat absorbed from the hot reservoir",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "Q₂",
          "name": "heat rejected",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "cyclic engine"
      ],
      "derivedFrom": "Energy conservation over a cycle",
      "commonMistakes": [
        "dividing by Q₂"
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
      "id": "f-cop",
      "label": "Coefficient of performance",
      "expression": "β = Q₂/W = Q₂/(Q₁ − Q₂); heat pump Q₁/W = β + 1",
      "variables": [
        {
          "symbol": "β",
          "name": "coefficient of performance",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "refrigerator cycle"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "thinking β must be less than 1"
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
      "id": "f-carnot",
      "label": "Carnot efficiency",
      "expression": "η = 1 − T₂/T₁; Carnot refrigerator β = T₂/(T₁ − T₂)",
      "variables": [
        {
          "symbol": "T₁, T₂",
          "name": "reservoir temperatures",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "reversible engine; kelvin temperatures"
      ],
      "derivedFrom": "Two isotherms + two adiabats",
      "commonMistakes": [
        "using °C"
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
      "id": "g-first-law",
      "title": "G1 — First law, work and internal energy",
      "formulaIds": [
        "f-first-law",
        "f-work-gas",
        "f-internal-energy",
        "f-mayer"
      ]
    },
    {
      "id": "g-processes",
      "title": "G2 — Processes",
      "formulaIds": [
        "f-isothermal-work",
        "f-isobaric",
        "f-adiabatic",
        "f-adiabatic-work",
        "f-polytropic"
      ]
    },
    {
      "id": "g-engines",
      "title": "G3 — Engines, refrigerators, Carnot",
      "formulaIds": [
        "f-efficiency",
        "f-cop",
        "f-carnot"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-first-law",
    "f-work-gas",
    "f-internal-energy",
    "f-mayer",
    "f-isothermal-work",
    "f-isobaric",
    "f-adiabatic",
    "f-adiabatic-work"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A gas absorbs 500 J of heat and does 200 J of work on its surroundings. Find the change in its internal energy.",
      "steps": [
        "Given: Q = +500 J; W = +200 J (by the gas)",
        "Required: ΔU",
        "Principle: Q = ΔU + W. — Energy conservation for the gas.",
        "ΔU = Q − W.",
        "ΔU = 500 − 200 = 300 J (internal energy rises).",
        "Alternative: Think of it as an energy budget: 500 J in, 200 J out as work, 300 J kept.",
        "Trap: Adding W instead of subtracting it."
      ],
      "answer": "300 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-first-law"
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
      "problem": "A gas at a constant pressure of 1.0 × 10⁵ Pa expands from 2 L to 5 L. Find the work done by the gas.",
      "steps": [
        "Given: p = 1.0 × 10⁵ Pa; ΔV = 3 × 10⁻³ m³",
        "Required: W",
        "Principle: W = pΔV. — At constant pressure the area under the p–V line is a rectangle.",
        "ΔV = 3 L = 3 × 10⁻³ m³.",
        "W = 10⁵ × 3 × 10⁻³ = 300 J.",
        "Alternative: 1 L atm ≈ 101 J, so 3 L at ~1 atm ≈ 300 J.",
        "Trap: Treating 1 L as 1 m³ or 10⁻² m³."
      ],
      "answer": "300 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-isobaric",
        "f-work-gas"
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
      "problem": "2 mol of an ideal gas at 300 K expand isothermally and reversibly to twice their volume. Find the work done and the heat absorbed. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: n = 2; T = 300 K; V₂/V₁ = 2",
        "Required: W and Q",
        "Principle: W = nRT ln(V₂/V₁); ΔU = 0. — Isothermal ⇒ U of an ideal gas is unchanged.",
        "W = 2 × 8.314 × 300 × ln 2 = 4988 × 0.693 ≈ 3.46 × 10³ J.",
        "ΔU = 0 ⇒ Q = W ≈ 3.46 × 10³ J.",
        "Alternative: In terms of pressure: W = nRT ln(p₁/p₂), and the pressure halves.",
        "Trap: Using log₁₀ 2 = 0.301 without multiplying by 2.303."
      ],
      "answer": "3.46 × 10³ J (= Q)",
      "answerUnit": "J",
      "formulaRefs": [
        "f-isothermal-work"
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
      "problem": "1 mol of a monatomic ideal gas is heated at constant pressure through 100 K. Find Q, ΔU and W. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: n = 1; C_v = 3R/2; C_p = 5R/2; ΔT = 100 K",
        "Required: Q, ΔU, W",
        "Principle: Q = nC_pΔT; ΔU = nC_vΔT; W = nRΔT. — The gas expands as it is heated.",
        "Q = 2.5 × 8.314 × 100 ≈ 2.08 × 10³ J.",
        "ΔU = 1.5 × 8.314 × 100 ≈ 1.25 × 10³ J.",
        "W = 8.314 × 100 ≈ 831 J (check: Q − ΔU = 831 J).",
        "Alternative: Fraction of heat converted to work = R/C_p = 2/5 = 40%.",
        "Trap: Using C_p for ΔU."
      ],
      "answer": "2.08 × 10³ J; ΔU ≈ 1.25 × 10³ J; W ≈ 831 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-isobaric",
        "f-internal-energy",
        "f-mayer"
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
      "problem": "Air (γ = 1.4) at 300 K is compressed adiabatically to one-eighth of its volume, as in a diesel engine. Find its final temperature.",
      "steps": [
        "Given: T₁ = 300 K; V₁/V₂ = 8; γ = 1.4",
        "Required: T₂",
        "Principle: TV^(γ−1) = constant. — No heat escapes during the rapid compression.",
        "T₂ = T₁(V₁/V₂)^(γ−1) = 300 × 8^(0.4).",
        "8^(0.4) = 2^(1.2) ≈ 2.297 ⇒ T₂ ≈ 689 K (about 416 °C) — hot enough to ignite diesel fuel.",
        "Alternative: Pressure: p₂ = p₁ × 8^(1.4) ≈ 18.4p₁.",
        "Trap: Using pV = constant (isothermal), which gives no temperature change."
      ],
      "answer": "689 K",
      "answerUnit": "K",
      "formulaRefs": [
        "f-adiabatic"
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
      "level": "jee-main",
      "problem": "1 mol of a diatomic ideal gas (γ = 1.4) expands adiabatically and its temperature falls from 300 K to 250 K. Find the work done by the gas. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: n = 1; T₁ = 300 K; T₂ = 250 K; γ = 1.4",
        "Required: W",
        "Principle: W = nR(T₁ − T₂)/(γ − 1) = −ΔU. — Q = 0: the work comes from internal energy.",
        "W = 8.314 × 50/0.4.",
        "W ≈ 1.04 × 10³ J (the gas cools by doing this work).",
        "Alternative: ΔU = nC_vΔT = 2.5 × 8.314 × (−50) = −1039 J, so W = 1039 J.",
        "Trap: Using C_p in ΔU."
      ],
      "answer": "1.04 × 10³ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-adiabatic-work"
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
      "problem": "A gas is taken round the clockwise rectangular cycle on a p–V diagram with pressures 2 × 10⁵ Pa and 1 × 10⁵ Pa and volumes 1 L and 4 L. Find the net work done by the gas and the net heat absorbed per cycle.",
      "steps": [
        "Given: Δp = 1 × 10⁵ Pa; ΔV = 3 × 10⁻³ m³",
        "Required: W_net and Q_net",
        "Principle: W_net = enclosed area; ΔU = 0 over a cycle. — The gas returns to its initial state.",
        "Area = Δp × ΔV = 10⁵ × 3 × 10⁻³ = 300 J (positive, clockwise).",
        "ΔU = 0 ⇒ Q_net = W_net = 300 J.",
        "Alternative: Work at high pressure 600 J minus work on gas at low pressure 300 J = 300 J.",
        "Trap: Using the area under the top line only (600 J)."
      ],
      "answer": "300 J; Q_net = 300 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-work-gas",
        "f-first-law"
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
      "problem": "A gas goes round the cycle A(1 L, 1 × 10⁵ Pa) → B(3 L, 1 × 10⁵ Pa) → C(3 L, 3 × 10⁵ Pa) → A, with straight-line steps on the p–V diagram. Find the net work done by the gas.",
      "steps": [
        "Given: A, B, C as stated",
        "Required: W_net",
        "Principle: W_net = ± enclosed area. — The sense of traversal fixes the sign.",
        "Area = ½ × (2 × 10⁻³ m³) × (2 × 10⁵ Pa) = 200 J.",
        "A → B (right along the bottom), B → C (up), C → A (down-left): the loop is anticlockwise.",
        "W_net = −200 J: net work is done on the gas, and it rejects 200 J of heat per cycle.",
        "Alternative: Step by step: W_AB = +200 J, W_BC = 0, W_CA = −(area under CA) = −400 J ⇒ −200 J.",
        "Trap: Taking the area as positive without checking the direction."
      ],
      "answer": "−200 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-work-gas"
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
      "level": "neet",
      "problem": "A gas has C_p = 29.1 J mol⁻¹ K⁻¹. Find C_v and γ, and say what kind of molecule it is likely to have. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: C_p = 29.1 J mol⁻¹ K⁻¹",
        "Required: C_v, γ",
        "Principle: C_p − C_v = R. — Mayer's relation for ideal gases.",
        "C_v = 29.1 − 8.3 = 20.8 J mol⁻¹ K⁻¹ (= 5R/2).",
        "γ = 29.1/20.8 ≈ 1.40 — a diatomic gas such as N₂ or O₂.",
        "Alternative: C_p = 3.5R ⇒ C_v = 2.5R: five degrees of freedom.",
        "Trap: Adding R instead of subtracting."
      ],
      "answer": "20.8 J mol⁻¹ K⁻¹; γ ≈ 1.40",
      "answerUnit": "J mol⁻¹ K⁻¹",
      "formulaRefs": [
        "f-mayer"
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
      "level": "neet",
      "problem": "A Carnot engine works between 500 K and 300 K. It absorbs 1000 J per cycle. Find its efficiency, the work done and the heat rejected per cycle.",
      "steps": [
        "Given: T₁ = 500 K; T₂ = 300 K; Q₁ = 1000 J",
        "Required: η, W, Q₂",
        "Principle: η = 1 − T₂/T₁. — Reversible engine between two reservoirs.",
        "η = 1 − 300/500 = 0.4 (40%).",
        "W = 0.4 × 1000 = 400 J; Q₂ = 600 J (= Q₁T₂/T₁).",
        "Alternative: Q₂/Q₁ = T₂/T₁ = 0.6 directly.",
        "Trap: Using Celsius temperatures."
      ],
      "answer": "0.4; W = 400 J; Q₂ = 600 J",
      "answerUnit": "—",
      "formulaRefs": [
        "f-carnot",
        "f-efficiency"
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
      "problem": "A freezer compartment is kept at −13 °C in a room at 27 °C. Find the coefficient of performance of an ideal (Carnot) refrigerator, and the work needed to remove 650 J of heat.",
      "steps": [
        "Given: T₂ = 260 K; T₁ = 300 K; Q₂ = 650 J",
        "Required: β and W",
        "Principle: β = T₂/(T₁ − T₂). — A Carnot refrigerator gives the highest possible β.",
        "β = 260/40 = 6.5.",
        "W = Q₂/β = 650/6.5 = 100 J.",
        "Alternative: Heat delivered to the room = 650 + 100 = 750 J.",
        "Trap: Using T₁/(T₁ − T₂) (the heat-pump figure, 7.5)."
      ],
      "answer": "6.5; W = 100 J",
      "answerUnit": "—",
      "formulaRefs": [
        "f-carnot",
        "f-cop"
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
      "problem": "An engine absorbs 2000 J and rejects 1500 J per cycle, working between reservoirs at 600 K and 400 K. Find its efficiency and compare it with the Carnot limit.",
      "steps": [
        "Given: Q₁ = 2000 J; Q₂ = 1500 J",
        "Required: η and η_Carnot",
        "Principle: η = 1 − Q₂/Q₁; η_C = 1 − T₂/T₁. — No engine can beat Carnot between the same reservoirs.",
        "η = 1 − 1500/2000 = 0.25 = 25%.",
        "η_C = 1 − 400/600 ≈ 33.3%: the engine achieves 75% of the Carnot limit — possible.",
        "Alternative: A claim of 40% between these reservoirs would violate the second law.",
        "Trap: Computing the Carnot limit with Celsius temperatures (327 °C and 127 °C)."
      ],
      "answer": "25%; Carnot limit 33.3%",
      "answerUnit": "%",
      "formulaRefs": [
        "f-efficiency",
        "f-carnot"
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
      "problem": "1 mol of a monatomic gas is mixed with 1 mol of a diatomic gas. Find γ for the mixture.",
      "steps": [
        "Given: n₁ = n₂ = 1; C_v1 = 3R/2; C_v2 = 5R/2",
        "Required: γ_mix",
        "Principle: Internal energies add: C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁ + n₂). — U of a mixture is the sum of the components'.",
        "C_v,mix = (1.5R + 2.5R)/2 = 2R; C_p,mix = 3R.",
        "γ = 3R/2R = 1.5.",
        "Alternative: Note γ_mix is not the average of 5/3 and 7/5 (1.53).",
        "Trap: Averaging the γ values directly."
      ],
      "answer": "1.5",
      "answerUnit": "—",
      "formulaRefs": [
        "f-mayer",
        "f-internal-energy"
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
      "level": "jee-main",
      "problem": "A monatomic ideal gas expands according to pV² = constant. Find its molar heat capacity for this process and say whether it heats or cools as it expands. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: x = 2; C_v = 3R/2",
        "Required: C",
        "Principle: C = C_v + R/(1 − x). — Polytropic process.",
        "C = 1.5R + R/(1 − 2) = 0.5R ≈ 4.16 J mol⁻¹ K⁻¹.",
        "T ∝ pV ∝ 1/V: the gas cools as it expands, and since C > 0 it gives out heat while cooling.",
        "Alternative: From first principles: C = C_v + (p/n)(dV/dT) with pV² = k ⇒ T = k/(nRV).",
        "Trap: Using x = γ."
      ],
      "answer": "4.16 J mol⁻¹ K⁻¹ (cools on expansion)",
      "answerUnit": "J mol⁻¹ K⁻¹",
      "formulaRefs": [
        "f-polytropic"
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
      "problem": "1 mol of a diatomic ideal gas (γ = 1.4) at 300 K is compressed to half its volume (a) isothermally, (b) adiabatically. Find the work done on the gas in each case. (R = 8.314 J mol⁻¹ K⁻¹)",
      "steps": [
        "Given: n = 1; T₁ = 300 K; V₂ = V₁/2",
        "Required: W_on in each case",
        "Principle: Isothermal: RT ln 2; adiabatic: R(T₂ − T₁)/(γ − 1). — Different paths, different work.",
        "(a) W_on = RT ln 2 = 8.314 × 300 × 0.693 ≈ 1.73 × 10³ J.",
        "(b) T₂ = 300 × 2^(0.4) ≈ 395.9 K; W_on = 8.314 × 95.9/0.4 ≈ 1.99 × 10³ J.",
        "More work is needed adiabatically, since the gas heats up and its pressure rises faster.",
        "Alternative: Graphically, the adiabat lies above the isotherm during compression, enclosing more area.",
        "Trap: Assuming adiabatic work is always smaller (true only for expansion)."
      ],
      "answer": "1.73 × 10³ J (isothermal); 1.99 × 10³ J (adiabatic)",
      "answerUnit": "J",
      "formulaRefs": [
        "f-isothermal-work",
        "f-adiabatic-work"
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
      "problem": "An insulated container is divided into two equal halves. One half holds an ideal gas at 2 atm and 300 K; the other is evacuated. The partition is removed. Find the final pressure and temperature.",
      "steps": [
        "Given: V → 2V; Q = 0; W = 0",
        "Required: p₂, T₂",
        "Principle: First law: ΔU = Q − W = 0. — No heat (insulated); no work (expands into vacuum).",
        "ΔU = 0 ⇒ T unchanged (ideal gas): T₂ = 300 K.",
        "pV = nRT ⇒ p₂ = p₁V/2V = 1 atm.",
        "Alternative: The process is irreversible, so it cannot be drawn on a p–V diagram, and pV^γ = constant does not apply.",
        "Trap: Applying the adiabatic relation (giving cooling)."
      ],
      "answer": "1 atm; T = 300 K",
      "answerUnit": "atm",
      "formulaRefs": [
        "f-first-law"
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
      "problem": "1 mol of a monatomic ideal gas is taken round A(V₀, 2p₀) → B(2V₀, 2p₀) → C(2V₀, p₀) → D(V₀, p₀) → A (the clockwise rectangle of the figure). Find the efficiency of the cycle and compare it with a Carnot engine working between its highest and lowest temperatures.",
      "steps": [
        "Given: C_v = 3R/2; C_p = 5R/2",
        "Required: η and η_Carnot",
        "Principle: η = W_net/Q_absorbed. — Heat is absorbed only on the steps where T rises.",
        "W_net = area = p₀V₀.",
        "D → A (isochoric, T rises): Q = C_vΔT = 1.5(2p₀V₀ − p₀V₀) = 1.5p₀V₀.",
        "A → B (isobaric, T rises): Q = C_pΔT = 2.5(4p₀V₀ − 2p₀V₀) = 5p₀V₀.",
        "Q_absorbed = 6.5p₀V₀ ⇒ η = 1/6.5 ≈ 15.4%.",
        "T_max at B (4p₀V₀/R), T_min at D (p₀V₀/R): η_Carnot = 1 − 1/4 = 75%.",
        "Alternative: Heat rejected on B → C and C → D: 3p₀V₀ + 2.5p₀V₀ = 5.5p₀V₀ = Q_abs − W ✓.",
        "Trap: Dividing by the net heat (which equals W) to get 100%."
      ],
      "answer": "15.4%; Carnot 75%",
      "answerUnit": "%",
      "formulaRefs": [
        "f-efficiency",
        "f-carnot",
        "f-isobaric"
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
      "question": "A system absorbs 800 J of heat and 300 J of work is done on it. The change in its internal energy is",
      "options": [
        "500 J",
        "−500 J",
        "−1100 J",
        "1100 J"
      ],
      "correctIndex": 3,
      "solution": "Work done on the system means W (by the system) = −300 J. ΔU = Q − W = 800 − (−300) = 1100 J.",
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
      "question": "The zeroth law of thermodynamics leads to the concept of",
      "options": [
        "temperature",
        "internal energy",
        "entropy",
        "heat capacity"
      ],
      "correctIndex": 0,
      "solution": "If A and B are each in thermal equilibrium with C, they are in equilibrium with each other; the property they share is temperature.",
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
      "question": "In an isothermal process on an ideal gas,",
      "options": [
        "ΔU = Q + W",
        "ΔU = 0 and Q = W",
        "Q = 0 and ΔU = −W",
        "W = 0 and Q = ΔU"
      ],
      "correctIndex": 1,
      "solution": "The internal energy of an ideal gas depends only on T. With T constant, ΔU = 0, so all the heat absorbed is converted into work: Q = W.",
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
      "question": "In an isochoric process,",
      "options": [
        "no work is done, and all the heat goes into internal energy",
        "no heat is exchanged",
        "the temperature stays constant",
        "the pressure stays constant"
      ],
      "correctIndex": 0,
      "solution": "Constant volume ⇒ W = ∫p dV = 0. The first law then gives Q = ΔU = nC_vΔT.",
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
      "question": "A gas expands from 1 L to 3 L against a constant pressure of 2 × 10⁵ Pa. The work done by the gas is",
      "options": [
        "200 J",
        "600 J",
        "4000 J",
        "400 J"
      ],
      "correctIndex": 3,
      "solution": "W = pΔV = 2 × 10⁵ Pa × 2 × 10⁻³ m³ = 400 J.",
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
      "question": "For a diatomic ideal gas (no vibration), the ratio γ = C_p/C_v is",
      "options": [
        "1.33",
        "1.50",
        "1.40",
        "1.67"
      ],
      "correctIndex": 2,
      "solution": "Five degrees of freedom: C_v = 5R/2, C_p = C_v + R = 7R/2, so γ = 7/5 = 1.40.",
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
      "question": "Assertion (A): The molar heat capacity of a gas at constant pressure is greater than at constant volume.\n\nReason (R): At constant pressure, part of the heat supplied is used to do work as the gas expands.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "For the same ΔT, ΔU is the same, but at constant pressure the gas also does work pΔV = nRΔT, so more heat is needed: C_p = C_v + R. Both true; the reason explains the assertion.",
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
      "question": "A Carnot engine works between 400 K and 300 K. Its efficiency is",
      "options": [
        "25%",
        "75%",
        "33%",
        "100%"
      ],
      "correctIndex": 0,
      "solution": "η = 1 − T₂/T₁ = 1 − 300/400 = 0.25 = 25%.",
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
      "id": "dpp-p09",
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A monatomic ideal gas (γ = 5/3) is compressed adiabatically to 1/8 of its volume. Its absolute temperature becomes",
      "options": [
        "8 times",
        "2 times",
        "32 times",
        "4 times"
      ],
      "correctIndex": 3,
      "solution": "TV^(γ−1) = constant ⇒ T₂/T₁ = 8^(2/3) = (2³)^(2/3) = 2² = 4.",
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
      "question": "A refrigerator removes 600 J from the cold space for every 150 J of electrical work. Its coefficient of performance is",
      "options": [
        "0.25",
        "3",
        "4",
        "5"
      ],
      "correctIndex": 2,
      "solution": "β = Q₂/W = 600/150 = 4. It delivers 600 + 150 = 750 J to the room.",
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
      "question": "Statement I: No heat engine working in a cycle can convert all the heat it absorbs into work.\nStatement II: Heat can flow by itself from a colder body to a hotter body.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "Statement I is the Kelvin–Planck form of the second law: true. Statement II contradicts the Clausius form — heat flows spontaneously only from hot to cold — so it is false.",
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
      "question": "In a cyclic process, which quantity is necessarily zero?",
      "options": [
        "the change in internal energy",
        "the net work done",
        "the net heat absorbed",
        "the heat rejected"
      ],
      "correctIndex": 0,
      "solution": "Internal energy is a state function; returning to the starting state means ΔU = 0. Net work and net heat are equal to each other (the enclosed area) but not zero in general.",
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
      "question": "When an ideal diatomic gas is heated at constant pressure, the fraction of the heat supplied that increases its internal energy is",
      "options": [
        "2/5",
        "5/7",
        "2/7",
        "3/5"
      ],
      "correctIndex": 1,
      "solution": "ΔU/Q = nC_vΔT/(nC_pΔT) = C_v/C_p = 1/γ = 5/7; the remaining 2/7 is done as work.",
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
      "question": "Assertion (A): A gas cools when it expands adiabatically.\n\nReason (R): In an adiabatic process the temperature of a gas always stays constant.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "With Q = 0, ΔU = −W; expansion means W > 0, so U and T fall — the assertion is true. The reason is false: constant temperature describes an isothermal process.",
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
      "question": "A Carnot engine of efficiency 40% rejects heat to a sink at 300 K. The temperature of its source is",
      "options": [
        "750 K",
        "420 K",
        "180 K",
        "500 K"
      ],
      "correctIndex": 3,
      "solution": "1 − T₂/T₁ = 0.4 ⇒ T₂/T₁ = 0.6 ⇒ T₁ = 300/0.6 = 500 K.",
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
      "question": "The first law of thermodynamics is a statement of",
      "options": [
        "conservation of mass",
        "conservation of momentum",
        "increase of entropy",
        "conservation of energy"
      ],
      "correctIndex": 3,
      "solution": "ΔU = Q − W says the heat supplied to a system goes into its internal energy and the work it does: energy is conserved.",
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
      "question": "An engine does 300 J of work and rejects 700 J of heat per cycle. Its efficiency is",
      "options": [
        "57%",
        "30%",
        "43%",
        "70%"
      ],
      "correctIndex": 1,
      "solution": "Q₁ = W + Q₂ = 300 + 700 = 1000 J; η = W/Q₁ = 300/1000 = 30%.",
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
      "question": "2 mol of a monatomic ideal gas are compressed adiabatically, and the temperature rises by 60 K. The work done on the gas is (R = 8.314 J mol⁻¹ K⁻¹)",
      "options": [
        "0.60 kJ",
        "1.50 kJ",
        "2.49 kJ",
        "1.00 kJ"
      ],
      "correctIndex": 1,
      "solution": "Q = 0 ⇒ W_on = ΔU = nC_vΔT = 2 × 1.5 × 8.314 × 60 ≈ 1497 J ≈ 1.50 kJ.",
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
      "question": "An ideal gas undergoes the process pV³ = constant. If its volume doubles, its absolute temperature",
      "options": [
        "doubles",
        "becomes one eighth",
        "becomes one quarter",
        "halves"
      ],
      "correctIndex": 2,
      "solution": "T ∝ pV ∝ V⁻³ · V = V⁻². Doubling V multiplies T by 1/4.",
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
      "question": "Assertion (A): On a p–V diagram, an adiabat through a point is steeper than the isotherm through the same point.\n\nReason (R): The slope of an adiabat is γ times the slope of the isotherm at the same point, and γ > 1.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Isotherm: dp/dV = −p/V. Adiabat: dp/dV = −γp/V. Since γ > 1 the adiabat is steeper. Both true; the reason explains the assertion.",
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
      "question": "An ideal refrigerator keeps its interior at 250 K in a room at 300 K. Its coefficient of performance is",
      "options": [
        "1.2",
        "5",
        "6",
        "0.2"
      ],
      "correctIndex": 1,
      "solution": "β = T₂/(T₁ − T₂) = 250/(300 − 250) = 5.",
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
      "question": "Statement I: In the free expansion of an ideal gas into a vacuum, the temperature of the gas does not change.\nStatement II: Free expansion is a reversible adiabatic process obeying pV^γ = constant.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "Q = 0 (insulated) and W = 0 (no opposing pressure), so ΔU = 0 and T is unchanged for an ideal gas: I is true. Free expansion is irreversible, so pV^γ = constant does not apply: II is false.",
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
      "question": "The molar heat capacity of an ideal gas in an isothermal process is",
      "options": [
        "infinite",
        "zero",
        "C_v",
        "C_p"
      ],
      "correctIndex": 0,
      "solution": "C = Q/(nΔT). In an isothermal process heat is exchanged (Q ≠ 0) while ΔT = 0, so C is infinite. (In an adiabatic process, C = 0.)",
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
      "question": "For an adiabatic process of an ideal gas, which relation holds?",
      "options": [
        "TV^γ = constant",
        "pT^γ = constant",
        "T p^(γ−1) = constant",
        "T^γ p^(1−γ) = constant"
      ],
      "correctIndex": 3,
      "solution": "Eliminate V from pV^γ = const using V = nRT/p: p(T/p)^γ = const ⇒ p^(1−γ)T^γ = constant.",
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
      "question": "Assertion (A): The heat absorbed by a gas between two given states depends on the path followed.\n\nReason (R): The change in internal energy between two states depends on the path followed.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Q = ΔU + W, and the work (area under the path) depends on the path, so Q does too: the assertion is true. ΔU depends only on the end states — U is a state function — so the reason is false.",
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
      "text": "Zeroth law; state variables.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Heat, work and internal energy; sign convention.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Work from p–V graphs.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "First law and special cases.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Mayer's relation (derivation); γ values.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Isothermal work (derivation); isobaric, isochoric.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Adiabatic relation and work (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cyclic and polytropic processes.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Second law statements; reversibility.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Heat engine efficiency; refrigerator COP.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Carnot cycle and efficiency (derivation); Carnot's theorem.",
      "provenance": {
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

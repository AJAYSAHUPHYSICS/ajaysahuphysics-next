// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12AlternatingCurrent: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-alternating-current",
  "cls": "12",
  "slug": "alternating-current",
  "title": "Alternating Current",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 7 Alternating Current (rationalised)",
    "neetUnit": "Unit 14 Electromagnetic Induction and Alternating Currents",
    "jeeMainUnit": "Unit 14 Electromagnetic Induction and Alternating Currents",
    "jeeAdvancedArea": "Electricity and magnetism — AC circuits, LCR series, resonance, LC oscillations",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Mains electricity alternates: its voltage swings sinusoidally between positive and negative values fifty times a second. This chapter develops the tools for such circuits. It defines peak and rms values, introduces phasors, and works out how a resistor, an inductor and a capacitor each respond to an alternating voltage — the inductor and capacitor through their reactances and phase shifts. It then combines them in the series LCR circuit, with its impedance, phase angle, resonance and quality factor; finds the average power and the power factor; describes free LC oscillations; and ends with the transformer and power transmission.",
    "learningOutcomes": [
      "Relate the peak, rms and average values of a sinusoidal current or voltage.",
      "Represent alternating quantities by phasors.",
      "Find the current and phase in purely resistive, inductive and capacitive circuits.",
      "Calculate the impedance and phase angle of a series LCR circuit.",
      "Find the resonant frequency and explain resonance curves and the quality factor.",
      "Calculate average power and power factor; explain wattless current.",
      "Analyse free LC oscillations and their energy exchange.",
      "Apply the transformer relations and explain why power is transmitted at high voltage."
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
      "id": "part-elements",
      "title": "AC and Circuit Elements",
      "sectionIds": [
        "ac-basics",
        "phasors",
        "resistor-ac",
        "inductor-ac",
        "capacitor-ac"
      ]
    },
    {
      "id": "part-lcr",
      "title": "LCR Circuits, Power and Transformers",
      "sectionIds": [
        "series-lcr",
        "resonance",
        "quality-factor",
        "ac-power",
        "lc-oscillations",
        "transformer"
      ]
    }
  ],
  "notes": [
    {
      "id": "ac-basics",
      "heading": "Alternating voltage and rms values",
      "body": "An alternating voltage varies sinusoidally with time:\n\n  v = v_m sin ωt,\n\nwhere v_m is the peak value (amplitude) and ω = 2πν. In India the mains frequency is ν = 50 Hz.\n\nOver a full cycle the average of a sinusoidal current is zero, so the average is not a useful measure of its size. Instead we use the root-mean-square (rms) value: the steady (DC) value that would produce the same heating in a resistor.\n\nThe heating rate is i²R, and the average of sin²ωt over a cycle is ½, so the mean of i² is i_m²/2 and\n\n  I_rms = i_m/√2 ≈ 0.707 i_m, V_rms = v_m/√2.\n\nThe quoted mains voltage, 230 V, is an rms value; its peak is 230√2 ≈ 325 V. AC ammeters and voltmeters read rms values.\n\nThe average over a half cycle (sometimes used) is 2i_m/π ≈ 0.637 i_m.\n\nQuantity · Value\nPeak · i_m\nrms · i_m/√2 ≈ 0.707 i_m\nHalf-cycle average · 2i_m/π ≈ 0.637 i_m\nFull-cycle average · 0\n\nDerivation — rms value of a sinusoidal current\n1. i = i_m sin ωt, so i² = i_m² sin²ωt = (i_m²/2)(1 − cos 2ωt).\n2. Averaged over a whole cycle, cos 2ωt averages to zero, so the mean of i² is i_m²/2.\n3. I_rms = √(mean of i²) = i_m/√2.\n4. Average power in R: mean of i²R = I_rms²R, the same as a DC current I_rms.\nResult: I_rms = i_m/√2; V_rms = v_m/√2.",
      "points": [
        "v = v_m sin ωt; ω = 2πν; India 50 Hz.",
        "rms = peak/√2; meters read rms.",
        "230 V rms ⇒ peak ≈ 325 V.",
        "Half-cycle average 2i_m/π; full-cycle average 0."
      ],
      "figures": [
        {
          "id": "fig-d01-rms",
          "src": "/content/c12-alternating-current/D01-rms.svg",
          "alt": "Graph over one cycle of a sinusoidal current i = i_m sin ωt and, dashed, of i², which stays positive and averages to half of i_m squared. A horizontal line marks the rms value, 0.707 i_m.",
          "provenance": {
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
        "f-rms"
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
      "id": "phasors",
      "heading": "Phasors",
      "body": "A phasor is a vector that rotates anticlockwise about the origin with angular speed ω. Its length is the peak value of the quantity, and its projection on the vertical axis gives the instantaneous value: a phasor of length v_m at angle ωt has projection v_m sin ωt.\n\nPhasors make phase relationships visible. Two quantities of the same frequency are drawn as two phasors rotating together; the angle between them is their phase difference, which stays constant.\n\nAdding two sinusoidal voltages of the same frequency is done by adding their phasors as vectors: the resultant phasor gives both the amplitude and the phase of the sum. This is how the voltages across R, L and C in series are combined (Section 6).\n\nConventions in this chapter:\n\n- Angles are measured anticlockwise; a phasor ahead in the anticlockwise sense leads.\n- In series circuits the current is common to all elements, so the current phasor is the natural reference.",
      "points": [
        "Phasor: rotating vector; length = peak value; vertical projection = instantaneous value.",
        "Angle between phasors = phase difference.",
        "Same-frequency sinusoids add as phasor vectors.",
        "Ahead (anticlockwise) = leads."
      ],
      "figures": [
        {
          "id": "fig-d02-phasors",
          "src": "/content/c12-alternating-current/D02-phasors.svg",
          "alt": "Three phasor diagrams with the current phasor I drawn horizontally in each. Resistor: the voltage phasor V lies along I (in phase). Inductor: V points straight up, 90° ahead of I (current lags). Capacitor: V points straight down, 90° behind I (current leads).",
          "provenance": {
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
      "id": "resistor-ac",
      "heading": "AC through a resistor",
      "body": "Apply v = v_m sin ωt across a resistor R. Ohm's law holds at every instant, so\n\n  i = (v_m/R) sin ωt = i_m sin ωt, i_m = v_m/R.\n\nThe current and voltage are in phase: they reach their peaks and zeros together, and their phasors point the same way.\n\nThe instantaneous power i²R is always positive, and its average is\n\n  P = I_rms²R = V_rms I_rms = V_rms²/R.\n\nAll the energy supplied is dissipated as heat. The rms relations look exactly like DC formulas, which is why rms values are used.",
      "points": [
        "i = (v_m/R) sin ωt — in phase with v.",
        "P = I_rms²R = V_rms I_rms.",
        "Ohm's law holds for both peak and rms values."
      ],
      "formulaRefs": [
        "f-ac-resistor"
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
      "id": "inductor-ac",
      "heading": "AC through an inductor",
      "body": "Apply v = v_m sin ωt across a pure inductor L (no resistance). The applied voltage must balance the back emf: v = L di/dt. Integrating,\n\n  i = −(v_m/ωL) cos ωt = i_m sin(ωt − π/2), i_m = v_m/ωL.\n\n- The current lags the voltage by π/2 (a quarter cycle).\n- The opposition to current, playing the role of resistance, is the inductive reactance\n\n  X_L = ωL = 2πνL (unit ohm).\n\nX_L grows with frequency: an inductor passes DC (ν = 0) freely and blocks high frequencies.\n\nPower. The instantaneous power vi = −(v_m i_m/2) sin 2ωt is positive during one quarter cycle and negative during the next, alternately: energy is stored in the magnetic field and then returned to the source. The average power over a cycle is zero.\n\nDerivation — Current through a pure inductor\n1. Kirchhoff's loop rule: v_m sin ωt − L di/dt = 0, so di/dt = (v_m/L) sin ωt.\n2. Integrating: i = −(v_m/ωL) cos ωt (the constant is zero for a purely alternating current).\n3. Since −cos ωt = sin(ωt − π/2): i = i_m sin(ωt − π/2) with i_m = v_m/ωL.\n4. Comparing with Ohm's law, the reactance is X_L = ωL, and the current lags the voltage by π/2.\nResult: i_m = v_m/X_L, X_L = ωL; current lags voltage by 90°; average power 0.",
      "points": [
        "X_L = ωL = 2πνL; grows with frequency.",
        "Current lags voltage by π/2.",
        "Average power in a pure inductor = 0."
      ],
      "formulaRefs": [
        "f-inductive-reactance"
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
      "id": "capacitor-ac",
      "heading": "AC through a capacitor",
      "body": "Apply v = v_m sin ωt across a capacitor C. The charge is q = Cv, and the current is\n\n  i = dq/dt = ωCv_m cos ωt = i_m sin(ωt + π/2), i_m = v_m/(1/ωC).\n\n- The current leads the voltage by π/2.\n- The capacitive reactance is\n\n  X_C = 1/ωC = 1/(2πνC) (unit ohm).\n\nX_C falls as frequency rises: a capacitor blocks DC (X_C → ∞ as ν → 0) but passes high frequencies easily — the opposite of an inductor.\n\nAs with an inductor, the average power over a cycle is zero: energy is stored in the electric field and returned each half cycle.\n\nElement · Opposition · Depends on ν · Phase of current · Average power\nR · R · no · in phase · V_rms I_rms\nL · X_L = ωL · ∝ ν · lags by 90° · 0\nC · X_C = 1/ωC · ∝ 1/ν · leads by 90° · 0\n\nA memory aid: in \"CIVIL\", for a C the current I comes before V; for an L the voltage V comes before I.",
      "points": [
        "X_C = 1/ωC; falls with frequency; blocks DC.",
        "Current leads voltage by π/2.",
        "Average power in a pure capacitor = 0.",
        "CIVIL: C — I leads V; L — V leads I."
      ],
      "figures": [
        {
          "id": "fig-d08-reactance-frequency",
          "src": "/content/c12-alternating-current/D08-reactance-frequency.svg",
          "alt": "Graph of reactance against frequency. The inductive reactance X_L is a straight line through the origin. The capacitive reactance X_C is a falling curve, very large at low frequency. The two cross at the resonant frequency ν₀.",
          "provenance": {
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
        "f-capacitive-reactance"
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
      "id": "series-lcr",
      "heading": "Series LCR circuit",
      "body": "Connect R, L and C in series across v = v_m sin ωt. The same current i = i_m sin(ωt + φ) flows through all three, but their voltages have different phases relative to it:\n\n- V_R = i_m R, in phase with i;\n- V_L = i_m X_L, leading i by 90°;\n- V_C = i_m X_C, lagging i by 90°.\n\nV_L and V_C point in opposite directions, so they partly cancel. Adding the phasors,\n\n  v_m = i_m √(R² + (X_L − X_C)²) = i_m Z,\n\nwhere\n\n  Z = √(R² + (X_L − X_C)²)\n\nis the impedance (unit ohm). The phase angle between voltage and current is\n\n  tan φ = (X_L − X_C)/R.\n\n- X_L > X_C: the circuit is inductive, and the voltage leads the current.\n- X_L < X_C: the circuit is capacitive, and the current leads the voltage.\n- X_L = X_C: the circuit is resistive, φ = 0 — resonance.\n\nNote that the individual voltages V_L or V_C can be much larger than the supply voltage, because they partly cancel each other. Only the phasor sum equals the supply. Simply adding the rms voltages of R, L and C does not give the supply voltage.\n\nDerivation — Impedance of a series LCR circuit\n1. Draw the common current phasor along the reference direction; V_R is along it, V_L 90° ahead, V_C 90° behind.\n2. V_L and V_C are opposite, so their resultant is (V_L − V_C) at 90° to V_R.\n3. Pythagoras: v_m² = V_R² + (V_L − V_C)² = i_m²[R² + (X_L − X_C)²].\n4. So v_m = i_m Z with Z = √(R² + (X_L − X_C)²), and tan φ = (V_L − V_C)/V_R = (X_L − X_C)/R.\nResult: Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R.",
      "points": [
        "Z = √(R² + (X_L − X_C)²); i_m = v_m/Z.",
        "tan φ = (X_L − X_C)/R.",
        "X_L > X_C: inductive (V leads); X_L < X_C: capacitive (I leads).",
        "rms voltages add as phasors, not arithmetically."
      ],
      "figures": [
        {
          "id": "fig-d03-lcr-phasor",
          "src": "/content/c12-alternating-current/D03-lcr-phasor.svg",
          "alt": "Phasor diagram with the common current I along the horizontal. V_R lies along I. V_L points up and V_C points down, shorter than V_L. Their difference V_L − V_C is added to V_R, and the resultant supply voltage V makes angle φ with the current.",
          "provenance": {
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
        "f-impedance"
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
      "id": "resonance",
      "heading": "Resonance",
      "body": "In a series LCR circuit, X_L rises and X_C falls as frequency increases. At one frequency they are equal: X_L = X_C, i.e. ω₀L = 1/ω₀C, so\n\n  ω₀ = 1/√(LC), ν₀ = 1/(2π√(LC)).\n\nThis is the resonant frequency. At resonance:\n\n- Z = R, its smallest possible value;\n- the current is a maximum, i_m = v_m/R;\n- the current is in phase with the voltage (φ = 0), and the power factor is 1;\n- V_L and V_C are equal and opposite, and each may be much larger than the supply voltage.\n\nA graph of current amplitude against ω has a peak at ω₀. The smaller the resistance, the taller and narrower the peak.\n\nTuning. A radio receiver's input is an LCR circuit. Many stations' signals reach the aerial, but only the one whose frequency matches ν₀ produces a large current. Varying C retunes the circuit to another station.\n\nResonance requires both L and C: a circuit with only R and L (or only R and C) has no resonance.",
      "points": [
        "Resonance: X_L = X_C; ω₀ = 1/√(LC).",
        "At resonance Z = R (minimum), current maximum, φ = 0.",
        "Smaller R → sharper, taller peak.",
        "Basis of radio tuning."
      ],
      "figures": [
        {
          "id": "fig-d04-resonance-curves",
          "src": "/content/c12-alternating-current/D04-resonance-curves.svg",
          "alt": "Graph of current amplitude against angular frequency for two series LCR circuits with the same L and C. Both peak at the resonant frequency ω₀. The circuit with smaller resistance has a taller, narrower peak; the one with larger resistance has a lower, broader peak.",
          "provenance": {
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
        "f-resonance"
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
      "id": "quality-factor",
      "heading": "Sharpness of resonance: the Q factor",
      "body": "The current amplitude falls to 1/√2 of its peak at two frequencies ω₁ and ω₂ on either side of ω₀. At these half-power points the average power is half its maximum. The width between them is the bandwidth,\n\n  2Δω = ω₂ − ω₁ = R/L.\n\nThe quality factor compares the resonant frequency with the bandwidth:\n\n  Q = ω₀/(2Δω) = ω₀L/R = 1/(ω₀CR) = (1/R)√(L/C).\n\n- A large Q means a sharp, selective resonance. Good tuning circuits have high Q.\n- Q is also the ratio of the voltage across L (or C) at resonance to the supply voltage: V_L = V_C = Q × V.\n\nReducing R increases Q. A large L/C ratio also gives a high Q.",
      "points": [
        "Bandwidth 2Δω = R/L (between half-power points).",
        "Q = ω₀L/R = (1/R)√(L/C) = ω₀/bandwidth.",
        "At resonance V_L = V_C = Q × supply voltage.",
        "High Q ⇒ sharp, selective tuning."
      ],
      "formulaRefs": [
        "f-q-factor"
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
      "id": "ac-power",
      "heading": "Power in AC circuits",
      "body": "For v = v_m sin ωt and i = i_m sin(ωt + φ), the instantaneous power is p = vi. Averaging over a cycle,\n\n  P = V_rms I_rms cos φ.\n\nThe factor cos φ is the power factor. In a series LCR circuit, cos φ = R/Z.\n\nCircuit · φ · cos φ · Average power\nPure R · 0 · 1 · V_rms I_rms\nPure L or pure C · ±90° · 0 · 0\nLCR at resonance · 0 · 1 · V_rms²/R\nGeneral LCR · tan φ = (X_L − X_C)/R · R/Z · I_rms²R\n\nAll the average power is dissipated in the resistance: P = I_rms²R.\n\nWattless current. The current can be resolved into a component I cos φ in phase with the voltage and a component I sin φ at 90° to it. Only the in-phase part carries power; the quadrature component I sin φ is called the wattless current.\n\nWhy power factor matters. For a given power, a low power factor needs a larger current, causing larger I²R losses in the supply lines. Industries add capacitors to raise their power factor towards 1.\n\nChoke coil. An inductor with small resistance can limit the current in an AC circuit while wasting almost no power, because its power factor is nearly zero. A resistor would do the same job but would waste energy as heat.\n\nDerivation — Average power in an AC circuit\n1. p = vi = v_m i_m sin ωt sin(ωt + φ).\n2. Using 2 sin A sin B = cos(A − B) − cos(A + B): p = (v_m i_m/2)[cos φ − cos(2ωt + φ)].\n3. Averaged over a cycle, cos(2ωt + φ) gives zero.\n4. P = (v_m i_m/2) cos φ = V_rms I_rms cos φ.\nResult: P = V_rms I_rms cos φ; power factor cos φ = R/Z.",
      "points": [
        "P = V_rms I_rms cos φ; cos φ = R/Z.",
        "Pure L or C: P = 0; at resonance cos φ = 1.",
        "Wattless current = I sin φ.",
        "Choke coil limits current with little power loss."
      ],
      "figures": [
        {
          "id": "fig-d05-power-graph",
          "src": "/content/c12-alternating-current/D05-power-graph.svg",
          "alt": "Graph over one cycle of voltage v, current i lagging by 60°, and their product, the instantaneous power p. The power is negative for parts of the cycle, when energy returns to the source. Its average, shown by a horizontal dashed line, is V_rms I_rms cos φ.",
          "provenance": {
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
        "f-ac-power"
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
      "id": "lc-oscillations",
      "heading": "LC oscillations",
      "body": "Charge a capacitor C to q₀ and connect it across an inductor L (with negligible resistance). The capacitor discharges through the inductor. When it is empty, the current is at its peak and the inductor keeps it flowing, charging the capacitor the other way. The charge then sloshes back and forth: LC oscillations.\n\nThe loop rule gives L d²q/dt² + q/C = 0, the equation of simple harmonic motion, so\n\n  q = q₀ cos ω₀t, i = −q₀ω₀ sin ω₀t, ω₀ = 1/√(LC).\n\nEnergy. The total energy is constant:\n\n  q²/2C + ½Li² = q₀²/2C.\n\nIt shifts between the electric field of the capacitor and the magnetic field of the inductor, twice per cycle each way. The peak current is i₀ = q₀ω₀ = q₀/√(LC).\n\nThe mechanical analogue is a block on a spring:\n\nLC circuit · Spring–mass\ncharge q · displacement x\ncurrent i · velocity v\nL · mass m\n1/C · spring constant k\nq²/2C · ½kx²\n½Li² · ½mv²\n\nIn a real circuit resistance converts energy into heat, so the oscillations die away (damped oscillations). Energy must be supplied to keep them going, as in an electronic oscillator.\n\nDerivation — Frequency of LC oscillations\n1. With charge q on C and current i = dq/dt, the loop rule gives q/C + L di/dt = 0.\n2. So d²q/dt² = −q/(LC): simple harmonic motion with ω₀² = 1/(LC).\n3. With q = q₀ at t = 0 and i = 0: q = q₀ cos ω₀t, i = −q₀ω₀ sin ω₀t.\n4. Energy q²/2C + ½Li² = (q₀²/2C)(cos² + sin²) = q₀²/2C, constant.\nResult: ω₀ = 1/√(LC); q = q₀ cos ω₀t; energy q₀²/2C conserved.",
      "points": [
        "ω₀ = 1/√(LC); q = q₀ cos ω₀t.",
        "Peak current i₀ = q₀ω₀.",
        "Energy shifts between C and L; total q₀²/2C.",
        "Analogy: L ↔ m, 1/C ↔ k."
      ],
      "figures": [
        {
          "id": "fig-d06-lc-energy",
          "src": "/content/c12-alternating-current/D06-lc-energy.svg",
          "alt": "Graph over one period of the energy stored in the capacitor, which starts at its maximum and varies as cos², and the energy stored in the inductor, which starts at zero and varies as sin². Their sum, a horizontal line, stays constant.",
          "provenance": {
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
        "f-lc"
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
      "id": "transformer",
      "heading": "Transformers and power transmission",
      "body": "A transformer changes an alternating voltage using mutual induction. Two coils, the primary (N_p turns) and the secondary (N_s turns), are wound on a common laminated soft-iron core, which guides almost all the flux of one coil through the other.\n\nAn AC voltage V_p across the primary drives an alternating flux in the core. The same flux change per turn induces the same emf in every turn of both coils, so for an ideal transformer\n\n  V_s/V_p = N_s/N_p.\n\nIf there are no losses, the power in equals the power out, V_pI_p = V_sI_s, so\n\n  I_s/I_p = N_p/N_s.\n\n- Step-up transformer: N_s > N_p, which raises the voltage and lowers the current.\n- Step-down transformer: N_s < N_p.\n\nEfficiency is η = (output power)/(input power). Large transformers reach 95–99%. The remaining losses are:\n\n- copper (I²R) losses in the windings;\n- eddy currents in the core, reduced by lamination;\n- hysteresis in the core, reduced by soft iron;\n- flux leakage between the coils.\n\nA transformer does not work on DC: a steady current gives no changing flux.\n\nTransmission. A power station sends power P along lines of resistance R. At voltage V the current is I = P/V, and the power lost is\n\n  P_loss = I²R = P²R/V².\n\nRaising V by a factor of 10 cuts the loss by a factor of 100. Power is therefore generated at a few kV, stepped up to hundreds of kV for transmission, and stepped down in stages to 230 V for homes.",
      "points": [
        "V_s/V_p = N_s/N_p; ideal: I_s/I_p = N_p/N_s.",
        "Step-up raises V, lowers I.",
        "Losses: copper, eddy, hysteresis, leakage.",
        "No action on DC.",
        "Line loss P²R/V² — transmit at high voltage."
      ],
      "figures": [
        {
          "id": "fig-d07-transformer",
          "src": "/content/c12-alternating-current/D07-transformer.svg",
          "alt": "A rectangular laminated iron core. The primary coil, with N_p turns, is wound on the left limb and connected to the AC input V_p. The secondary coil, with more turns N_s, is wound on the right limb and connected to the output V_s. Arrows show the alternating flux circulating round the core and linking both coils.",
          "provenance": {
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
        "f-transformer",
        "f-transmission-loss"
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
      "text": "I_rms = i_m/√2; 230 V rms ⇒ 325 V peak.",
      "ref": "ac-basics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Phasor: length = peak; projection = instantaneous value.",
      "ref": "phasors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Resistor: V and I in phase; P = I_rms²R.",
      "ref": "resistor-ac",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "X_L = ωL; current lags by 90°; no average power.",
      "ref": "inductor-ac",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "X_C = 1/ωC; current leads by 90°; no average power.",
      "ref": "capacitor-ac",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "CIVIL: capacitor — I leads V; inductor — V leads I.",
      "ref": "capacitor-ac",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R.",
      "ref": "series-lcr",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "rms voltages across R, L, C add as phasors.",
      "ref": "series-lcr",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Resonance: ω₀ = 1/√(LC); Z = R; current maximum.",
      "ref": "resonance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Q = ω₀L/R = (1/R)√(L/C); bandwidth R/L.",
      "ref": "quality-factor",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "P = V_rms I_rms cos φ; cos φ = R/Z.",
      "ref": "ac-power",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Wattless current I sin φ; choke coil wastes little power.",
      "ref": "ac-power",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "LC: ω₀ = 1/√(LC); energy q₀²/2C shared by C and L.",
      "ref": "lc-oscillations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal).",
      "ref": "transformer",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Line loss P²R/V²: transmit at high voltage.",
      "ref": "transformer",
      "provenance": {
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
      "id": "f-rms",
      "label": "rms and average values",
      "expression": "I_rms = i_m/√2; V_rms = v_m/√2; half-cycle average 2i_m/π",
      "variables": [
        {
          "symbol": "i_m",
          "name": "peak current",
          "unit": "A",
          "dimension": "[A]"
        },
        {
          "symbol": "v_m",
          "name": "peak voltage",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "sinusoidal waveform"
      ],
      "derivedFrom": "Mean of sin² over a cycle = ½",
      "commonMistakes": [
        "using the peak value in power formulas"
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
      "id": "f-ac-resistor",
      "label": "Resistor in an AC circuit",
      "expression": "i = (v_m/R) sin ωt (in phase); P = I_rms²R = V_rms I_rms",
      "variables": [
        {
          "symbol": "R",
          "name": "resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        },
        {
          "symbol": "P",
          "name": "average power",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "pure resistance"
      ],
      "derivedFrom": "Ohm's law at every instant",
      "commonMistakes": [
        "using I_m²R for the average power"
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
      "id": "f-inductive-reactance",
      "label": "Inductive reactance",
      "expression": "X_L = ωL = 2πνL; current lags voltage by π/2",
      "variables": [
        {
          "symbol": "X_L",
          "name": "inductive reactance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        },
        {
          "symbol": "L",
          "name": "inductance",
          "unit": "H",
          "dimension": "[M L2 T-2 A-2]"
        },
        {
          "symbol": "ω",
          "name": "angular frequency",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "pure inductor"
      ],
      "derivedFrom": "v = L di/dt",
      "commonMistakes": [
        "saying the current leads in an inductor"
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
      "id": "f-capacitive-reactance",
      "label": "Capacitive reactance",
      "expression": "X_C = 1/ωC = 1/(2πνC); current leads voltage by π/2",
      "variables": [
        {
          "symbol": "X_C",
          "name": "capacitive reactance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        },
        {
          "symbol": "C",
          "name": "capacitance",
          "unit": "F",
          "dimension": "[M-1 L-2 T4 A2]"
        }
      ],
      "conditions": [
        "pure capacitor"
      ],
      "derivedFrom": "i = C dv/dt",
      "commonMistakes": [
        "writing X_C = ωC"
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
      "id": "f-impedance",
      "label": "Impedance of series LCR",
      "expression": "Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R; i_m = v_m/Z",
      "variables": [
        {
          "symbol": "Z",
          "name": "impedance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        },
        {
          "symbol": "φ",
          "name": "phase of voltage relative to current",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "series R, L, C"
      ],
      "derivedFrom": "Phasor addition",
      "commonMistakes": [
        "adding rms voltages arithmetically"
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
      "id": "f-resonance",
      "label": "Resonance",
      "expression": "ω₀ = 1/√(LC); ν₀ = 1/(2π√(LC)); at resonance Z = R",
      "variables": [
        {
          "symbol": "ω₀",
          "name": "resonant angular frequency",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "series LCR"
      ],
      "derivedFrom": "X_L = X_C",
      "commonMistakes": [
        "forgetting the 2π when finding ν₀"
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
      "id": "f-q-factor",
      "label": "Quality factor and bandwidth",
      "expression": "Q = ω₀L/R = (1/R)√(L/C); bandwidth 2Δω = R/L = ω₀/Q",
      "variables": [
        {
          "symbol": "Q",
          "name": "quality factor",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "series LCR"
      ],
      "derivedFrom": "Half-power points",
      "commonMistakes": [
        "thinking a larger R gives a sharper peak"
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
      "id": "f-ac-power",
      "label": "Average power and power factor",
      "expression": "P = V_rms I_rms cos φ = I_rms²R; cos φ = R/Z; wattless current I sin φ",
      "variables": [
        {
          "symbol": "cos φ",
          "name": "power factor",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "sinusoidal steady state"
      ],
      "derivedFrom": "Mean of vi over a cycle",
      "commonMistakes": [
        "writing P = V_rms I_rms for every circuit"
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
      "id": "f-lc",
      "label": "LC oscillations",
      "expression": "ω₀ = 1/√(LC); q = q₀ cos ω₀t; i₀ = q₀ω₀; q²/2C + ½Li² = q₀²/2C",
      "variables": [
        {
          "symbol": "q₀",
          "name": "initial charge",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "U",
          "name": "total energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "no resistance"
      ],
      "derivedFrom": "L d²q/dt² + q/C = 0",
      "commonMistakes": [
        "using ω₀ = √(LC)"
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
      "id": "f-transformer",
      "label": "Ideal transformer",
      "expression": "V_s/V_p = N_s/N_p = I_p/I_s; η = P_out/P_in",
      "variables": [
        {
          "symbol": "N_p, N_s",
          "name": "turns in primary and secondary",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "ideal (no losses) for the current ratio"
      ],
      "derivedFrom": "Same flux change per turn",
      "commonMistakes": [
        "inverting the current ratio"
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
      "id": "f-transmission-loss",
      "label": "Transmission loss",
      "expression": "P_loss = I²R = P²R/V²",
      "variables": [
        {
          "symbol": "P",
          "name": "power transmitted",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        },
        {
          "symbol": "R",
          "name": "line resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "fixed power delivered"
      ],
      "derivedFrom": "I = P/V",
      "commonMistakes": [
        "using V²/R with the transmission voltage V (V is not the voltage across the line)"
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
      "id": "g-basics",
      "title": "G1 — rms values and single elements",
      "formulaIds": [
        "f-rms",
        "f-ac-resistor",
        "f-inductive-reactance",
        "f-capacitive-reactance"
      ]
    },
    {
      "id": "g-lcr",
      "title": "G2 — Series LCR and resonance",
      "formulaIds": [
        "f-impedance",
        "f-resonance",
        "f-q-factor"
      ]
    },
    {
      "id": "g-power",
      "title": "G3 — Power, LC oscillations, transformers",
      "formulaIds": [
        "f-ac-power",
        "f-lc",
        "f-transformer",
        "f-transmission-loss"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-rms",
    "f-inductive-reactance",
    "f-capacitive-reactance",
    "f-impedance",
    "f-resonance",
    "f-q-factor",
    "f-ac-power",
    "f-lc"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A domestic supply is rated 230 V (rms), 50 Hz. Find the peak value of the voltage.",
      "steps": [
        "Given: V_rms = 230 V",
        "Required: V₀",
        "Principle: V₀ = √2 V_rms for a sinusoid. — Ratings of AC supplies are rms values.",
        "V₀ = √2 × 230.",
        "V₀ ≈ 325 V.",
        "Alternative: The voltage swings between +325 V and −325 V, 50 times a second.",
        "Trap: Taking 230 V as the peak value."
      ],
      "answer": "325 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-rms"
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
      "level": "board",
      "problem": "An alternating current has peak value 10 A. Find its average value over a positive half cycle and its rms value.",
      "steps": [
        "Given: I₀ = 10 A",
        "Required: I_avg (half cycle), I_rms",
        "Principle: I_avg = 2I₀/π over a half cycle; I_rms = I₀/√2. — The average over a full cycle is zero, so the half-cycle average is the useful one.",
        "I_avg = 2 × 10/π ≈ 6.37 A.",
        "I_rms = 10/√2 ≈ 7.07 A.",
        "Alternative: The rms value exceeds the half-cycle average because squaring weights the peaks more.",
        "Trap: Quoting zero (the full-cycle average) or I₀/√2 as the average."
      ],
      "answer": "6.37 A (half-cycle average); 7.07 A rms",
      "answerUnit": "A",
      "formulaRefs": [
        "f-rms"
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
      "problem": "Find the reactance of a 0.1 H inductor at 50 Hz.",
      "steps": [
        "Given: L = 0.1 H; ν = 50 Hz",
        "Required: X_L",
        "Principle: X_L = ωL = 2πνL. — An ideal inductor opposes AC through its back emf.",
        "ω = 2π × 50 = 100π rad s⁻¹.",
        "X_L = 100π × 0.1 ≈ 31.4 Ω.",
        "Alternative: At 100 Hz the reactance doubles to 62.8 Ω.",
        "Trap: Using ν instead of ω = 2πν."
      ],
      "answer": "31.4 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-inductive-reactance"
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
      "problem": "Find the reactance of a 100 μF capacitor at 50 Hz.",
      "steps": [
        "Given: C = 100 μF; ν = 50 Hz",
        "Required: X_C",
        "Principle: X_C = 1/ωC. — A capacitor passes AC by repeatedly charging and discharging.",
        "ωC = 100π × 10⁻⁴ ≈ 0.0314 S.",
        "X_C = 1/0.0314 ≈ 31.8 Ω.",
        "Alternative: At 100 Hz the reactance halves to 15.9 Ω; in DC (ν = 0) it is infinite.",
        "Trap: Forgetting to convert microfarads to farads."
      ],
      "answer": "31.8 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-capacitive-reactance"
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
      "problem": "A resistor of 30 Ω and an inductor of reactance 40 Ω are in series across a 200 V (rms) AC supply. Find the rms current and the phase angle.",
      "steps": [
        "Given: R = 30 Ω; X_L = 40 Ω; V = 200 V",
        "Required: I, φ",
        "Principle: Z = √(R² + X_L²); tan φ = X_L/R. — The voltages across R and L are a quarter cycle apart, so they add as phasors.",
        "Z = √(900 + 1600) = 50 Ω.",
        "I = 200/50 = 4 A.",
        "tan φ = 40/30, so φ ≈ 53°; the current lags the voltage.",
        "Alternative: Check: V_R = 120 V and V_L = 160 V, and √(120² + 160²) = 200 V.",
        "Trap: Adding 30 + 40 = 70 Ω arithmetically."
      ],
      "answer": "4 A, lagging by about 53°",
      "answerUnit": "A",
      "formulaRefs": [
        "f-impedance"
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
      "level": "neet",
      "problem": "A series circuit has R = 40 Ω, X_L = 80 Ω and X_C = 50 Ω across a 100 V (rms) supply. Find the impedance, current, power factor and average power.",
      "steps": [
        "Given: R = 40 Ω; X_L = 80 Ω; X_C = 50 Ω; V = 100 V",
        "Required: Z, I, cos φ, P",
        "Principle: Z = √(R² + (X_L − X_C)²); P = I²R. — V_L and V_C are opposite in phase, so only their difference adds to V_R.",
        "X_L − X_C = 30 Ω, so Z = √(1600 + 900) = 50 Ω.",
        "I = 100/50 = 2 A; cos φ = R/Z = 0.8.",
        "P = I²R = 4 × 40 = 160 W.",
        "Alternative: Check: VI cos φ = 100 × 2 × 0.8 = 160 W, the same.",
        "Trap: Adding X_L and X_C instead of subtracting."
      ],
      "answer": "50 Ω; I = 2 A, cos φ = 0.8, P = 160 W",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-impedance",
        "f-ac-power"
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
      "problem": "A series LCR circuit has L = 0.5 H and C = 20 μF. Find its resonant angular frequency and frequency.",
      "steps": [
        "Given: L = 0.5 H; C = 20 μF",
        "Required: ω₀, ν₀",
        "Principle: ω₀ = 1/√(LC). — At resonance X_L = X_C.",
        "LC = 0.5 × 2 × 10⁻⁵ = 10⁻⁵ s².",
        "ω₀ = 1/√(10⁻⁵) ≈ 316 rad s⁻¹.",
        "ν₀ = ω₀/2π ≈ 50.3 Hz.",
        "Alternative: The resistance does not affect the resonant frequency of a series circuit.",
        "Trap: Stopping at ω₀ when the frequency ν₀ is asked for."
      ],
      "answer": "50.3 Hz (ω₀ ≈ 316 rad s⁻¹)",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-resonance"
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
      "problem": "For the circuit of the previous example with R = 10 Ω, find the quality factor and the bandwidth.",
      "steps": [
        "Given: L = 0.5 H; C = 20 μF; R = 10 Ω",
        "Required: Q, bandwidth ω₂ − ω₁",
        "Principle: Q = ω₀L/R; bandwidth ω₂ − ω₁ (= 2Δω) = R/L = ω₀/Q. — Q measures how sharp the resonance peak is.",
        "ω₀ ≈ 316.2 rad s⁻¹.",
        "Q = 316.2 × 0.5/10 ≈ 15.8.",
        "Bandwidth ω₂ − ω₁ = R/L = 20 rad s⁻¹.",
        "Alternative: Doubling R halves Q and doubles the bandwidth.",
        "Trap: Writing Q = R/ω₀L (upside down)."
      ],
      "answer": "15.8 (bandwidth ω₂ − ω₁ = 20 rad s⁻¹)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-q-factor"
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
      "problem": "In an AC circuit the rms voltage is 220 V, the rms current is 5 A and the current lags the voltage by 60°. Find the average power.",
      "steps": [
        "Given: V = 220 V; I = 5 A; φ = 60°",
        "Required: P",
        "Principle: P = V_rms I_rms cos φ. — Only the component of current in phase with the voltage transfers energy on average.",
        "cos 60° = 0.5.",
        "P = 220 × 5 × 0.5 = 550 W.",
        "Alternative: The apparent power VI = 1100 V A is twice the real power.",
        "Trap: Using VI without the power factor."
      ],
      "answer": "550 W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-ac-power"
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
      "problem": "A lamp of resistance 20 Ω must carry 5 A (rms). It is to be run from a 200 V, 50 Hz supply with a pure inductor in series. Find the inductance needed.",
      "steps": [
        "Given: R = 20 Ω; I = 5 A; V = 200 V; ν = 50 Hz",
        "Required: L",
        "Principle: Z = V/I = √(R² + X_L²). — An inductor limits the current without wasting power, unlike a series resistor.",
        "Z = 200/5 = 40 Ω.",
        "X_L = √(40² − 20²) ≈ 34.6 Ω.",
        "L = X_L/2πν = 34.6/314.2 ≈ 0.110 H.",
        "Alternative: A series resistor of 20 Ω would also work but would waste 500 W as heat.",
        "Trap: Taking X_L = Z − R = 20 Ω."
      ],
      "answer": "0.110 H",
      "answerUnit": "H",
      "formulaRefs": [
        "f-impedance",
        "f-inductive-reactance"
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
      "problem": "A 50 μF capacitor is discharged through a 20 mH inductor of negligible resistance. Find the frequency of the oscillations.",
      "steps": [
        "Given: L = 20 mH; C = 50 μF",
        "Required: ν",
        "Principle: ν = 1/(2π√(LC)). — Energy passes back and forth between the electric and magnetic fields.",
        "LC = 0.02 × 5 × 10⁻⁵ = 10⁻⁶ s², so √(LC) = 10⁻³ s.",
        "ν = 1/(2π × 10⁻³) ≈ 159 Hz.",
        "Alternative: The stored energy oscillates at twice this frequency, 318 Hz.",
        "Trap: Giving ω = 1000 rad s⁻¹ as the frequency."
      ],
      "answer": "159 Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-lc"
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
      "level": "board",
      "problem": "In the circuit of the previous example the capacitor is first charged to 10 V. Find the maximum current.",
      "steps": [
        "Given: L = 20 mH; C = 50 μF; V₀ = 10 V",
        "Required: I₀",
        "Principle: ½CV₀² = ½LI₀², or I₀ = ω q₀. — With no resistance the total energy is conserved.",
        "q₀ = CV₀ = 5 × 10⁻⁴ C.",
        "ω = 1/√(LC) = 1000 rad s⁻¹.",
        "I₀ = ωq₀ = 0.5 A.",
        "Alternative: Energy check: ½ × 5 × 10⁻⁵ × 100 = 2.5 mJ = ½ × 0.02 × 0.25.",
        "Trap: Using I₀ = q₀/ω."
      ],
      "answer": "0.5 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-lc"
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
      "level": "board",
      "problem": "An ideal transformer has 500 turns in its primary and 2500 in its secondary. The primary is connected to 220 V AC and the secondary supplies 2 A. Find the secondary voltage and the primary current.",
      "steps": [
        "Given: N_p = 500; N_s = 2500; V_p = 220 V; I_s = 2 A",
        "Required: V_s, I_p",
        "Principle: V_s/V_p = N_s/N_p = I_p/I_s. — In an ideal transformer the power in equals the power out.",
        "V_s = 220 × 2500/500 = 1100 V.",
        "I_p = I_s × N_s/N_p = 2 × 5 = 10 A.",
        "Alternative: Power check: 220 × 10 = 1100 × 2 = 2200 W.",
        "Trap: Scaling the current up along with the voltage."
      ],
      "answer": "1100 V; I_p = 10 A",
      "answerUnit": "V",
      "formulaRefs": [
        "f-transformer"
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
      "level": "neet",
      "problem": "A step-down transformer of efficiency 90% delivers 1.8 kW to a load. Its primary is at 200 V. Find the primary current.",
      "steps": [
        "Given: η = 0.9; P_out = 1800 W; V_p = 200 V",
        "Required: I_p",
        "Principle: η = P_out/P_in. — Real transformers lose energy in the windings and the core.",
        "P_in = 1800/0.9 = 2000 W.",
        "I_p = 2000/200 = 10 A.",
        "Alternative: The 200 W lost goes into copper, eddy-current and hysteresis losses.",
        "Trap: Multiplying by η instead of dividing."
      ],
      "answer": "10 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-transformer"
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
      "problem": "A power station sends 100 kW along lines of total resistance 2 Ω. Find the power lost in the lines if it is sent at 10 kV, and if it is sent at 1 kV.",
      "steps": [
        "Given: P = 100 kW; R = 2 Ω; V = 10 kV or 1 kV",
        "Required: P_loss",
        "Principle: I = P/V; P_loss = I²R. — For a fixed power, raising V lowers I and the loss falls as 1/V².",
        "At 10 kV: I = 10 A, P_loss = 100 × 2 = 200 W.",
        "At 1 kV: I = 100 A, P_loss = 10⁴ × 2 = 20 kW.",
        "Alternative: Ten times the voltage cuts the loss a hundredfold.",
        "Trap: Using P_loss = V²/R with the station voltage (that is not the voltage across the line)."
      ],
      "answer": "200 W (20 kW at 1 kV)",
      "answerUnit": "W",
      "formulaRefs": [
        "f-transmission-loss"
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
      "problem": "A series LCR circuit with R = 10 Ω, L = 0.5 H and C = 20 μF is driven at resonance by a 10 V (rms) source. Find the rms voltage across the inductor.",
      "steps": [
        "Given: R = 10 Ω; L = 0.5 H; C = 20 μF; V = 10 V",
        "Required: V_L",
        "Principle: At resonance Z = R and V_L = I ω₀L = QV. — The large voltages across L and C cancel each other.",
        "I = V/R = 1 A.",
        "ω₀ = 316.2 rad s⁻¹, so X_L = 158.1 Ω.",
        "V_L = 1 × 158.1 ≈ 158 V (= QV with Q ≈ 15.8).",
        "Alternative: The capacitor also has 158 V across it, opposite in phase, so the two cancel.",
        "Trap: Assuming no element can have more than the supply voltage across it."
      ],
      "answer": "158 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-resonance",
        "f-q-factor"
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
      "problem": "A series circuit has R = 100 Ω, L = 0.5 H and C = 10 μF. Find the angular frequencies at which the average power is half its resonant value.",
      "steps": [
        "Given: R = 100 Ω; L = 0.5 H; C = 10 μF",
        "Required: ω₁, ω₂",
        "Principle: Half power when |X_L − X_C| = R, i.e. |ωL − 1/ωC| = R. — Then Z = √2 R, so I² and the power are halved.",
        "ω₀² = 1/LC = 2 × 10⁵ s⁻², and R/L = 200 s⁻¹.",
        "ωL − 1/ωC = ±R gives ω² ∓ (R/L)ω − ω₀² = 0.",
        "Positive roots: ω = [√((R/L)² + 4ω₀²) ∓ R/L]/2 = (916.5 ∓ 200)/2.",
        "ω₁ ≈ 358.3 rad s⁻¹ and ω₂ ≈ 558.3 rad s⁻¹.",
        "Alternative: Check: ω₂ − ω₁ = 200 = R/L and ω₁ω₂ = 2 × 10⁵ = ω₀².",
        "Trap: Assuming the two frequencies lie symmetrically about ω₀ (only their product equals ω₀²)."
      ],
      "answer": "358.3 rad s⁻¹ and 558.3 rad s⁻¹",
      "answerUnit": "rad s⁻¹",
      "formulaRefs": [
        "f-q-factor",
        "f-resonance"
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
      "question": "The SI unit of reactance is the",
      "options": [
        "ohm",
        "henry",
        "farad",
        "siemens"
      ],
      "correctIndex": 0,
      "solution": "Reactance is the ratio of voltage amplitude to current amplitude, X = V₀/I₀, so it is measured in ohms, like resistance.",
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
      "question": "An alternating voltage has a peak value of 200 V. Its rms value is",
      "options": [
        "282.8 V",
        "141.4 V",
        "200 V",
        "100 V"
      ],
      "correctIndex": 1,
      "solution": "For a sinusoid V_rms = V₀/√2 = 200/1.414 ≈ 141.4 V.",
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
      "question": "The reactance of a 0.2 H inductor at 50 Hz is",
      "options": [
        "10 Ω",
        "125.6 Ω",
        "62.8 Ω",
        "31.4 Ω"
      ],
      "correctIndex": 2,
      "solution": "X_L = 2πνL = 2π × 50 × 0.2 = 20π ≈ 62.8 Ω.",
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
      "question": "Assertion (A): A capacitor blocks a steady direct current.\n\nReason (R): The reactance of a capacitor does not depend on the frequency.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "X_C = 1/2πνC depends on frequency: it is infinite for ν = 0, which is why steady DC is blocked. The assertion is true but the reason is false.",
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
      "question": "The reactance of a 10 μF capacitor at 50 Hz is",
      "options": [
        "318.3 Ω",
        "31.8 Ω",
        "3183 Ω",
        "159.2 Ω"
      ],
      "correctIndex": 0,
      "solution": "X_C = 1/2πνC = 1/(2π × 50 × 10⁻⁵) = 1/(3.14 × 10⁻³) ≈ 318 Ω.",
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
      "question": "When an alternating voltage is applied across an ideal inductor, the current",
      "options": [
        "lags the voltage by π",
        "lags the voltage by π/2",
        "leads the voltage by π/2",
        "is in phase with the voltage"
      ],
      "correctIndex": 1,
      "solution": "v = L di/dt. If i = I₀ sin ωt, then v = ωLI₀ cos ωt = ωLI₀ sin(ωt + π/2): the voltage leads, so the current lags by π/2.",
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
      "question": "A series LCR circuit has L = 0.1 H and C = 10 μF. Its resonant frequency is about",
      "options": [
        "50 Hz",
        "318.3 Hz",
        "159.2 Hz",
        "1000 Hz"
      ],
      "correctIndex": 2,
      "solution": "LC = 10⁻⁶ s², so ω₀ = 1/√(LC) = 1000 rad s⁻¹ and ν₀ = 1000/2π ≈ 159 Hz.",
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
      "question": "At resonance the impedance of a series LCR circuit is",
      "options": [
        "zero",
        "infinite",
        "equal to X_L + X_C",
        "equal to R, its minimum value"
      ],
      "correctIndex": 3,
      "solution": "At resonance X_L = X_C, so Z = √(R² + 0) = R. This is the smallest the impedance can be, so the current is greatest.",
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
      "question": "A series circuit has R = 60 Ω and a net reactance of 80 Ω. Its power factor is",
      "options": [
        "0.75",
        "1",
        "0.6",
        "0.8"
      ],
      "correctIndex": 2,
      "solution": "Z = √(60² + 80²) = 100 Ω, so cos φ = R/Z = 60/100 = 0.6.",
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
      "question": "The average power taken by an ideal inductor connected to an AC source, over a whole cycle, is",
      "options": [
        "I_rms²X_L",
        "zero",
        "V_rms I_rms",
        "V₀I₀"
      ],
      "correctIndex": 1,
      "solution": "The current is π/2 out of phase with the voltage, so cos φ = 0. Energy stored in one quarter cycle is returned in the next; the average power is zero.",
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
      "question": "Statement I: A step-up transformer increases the current as well as the voltage.\nStatement II: A transformer does not work with a steady direct current.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 0,
      "solution": "In an ideal transformer V_pI_p = V_sI_s, so stepping up the voltage steps the current down: I is false. A steady current gives no changing flux and no induced emf: II is true.",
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
      "question": "An ideal transformer has 100 turns in its primary and 2000 in its secondary. With 12 V AC on the primary, the secondary voltage is",
      "options": [
        "0.6 V",
        "120 V",
        "2400 V",
        "240 V"
      ],
      "correctIndex": 3,
      "solution": "V_s = V_p N_s/N_p = 12 × 20 = 240 V.",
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
      "id": "dpp-p14",
      "number": 13,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In an ideal LC circuit with no resistance, the total energy",
      "options": [
        "is always stored in the capacitor",
        "oscillates between zero and a maximum",
        "stays constant while it passes between the capacitor and the inductor",
        "decays exponentially"
      ],
      "correctIndex": 2,
      "solution": "With no resistance nothing dissipates energy. The energy q²/2C in the capacitor and ½Li² in the inductor change continually, but their sum is constant.",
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
      "question": "Assertion (A): In a series LCR circuit at resonance, the current is in phase with the applied voltage.\n\nReason (R): At resonance the inductive and capacitive reactances are equal.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With X_L = X_C, tan φ = (X_L − X_C)/R = 0, so φ = 0 and the circuit behaves as a pure resistance. Both true; the reason explains the assertion.",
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
      "question": "A 30 Ω resistor and a capacitor of reactance 40 Ω are in series across a 100 V (rms) supply. The rms current is",
      "options": [
        "2 A",
        "1.43 A",
        "3.33 A",
        "2.5 A"
      ],
      "correctIndex": 0,
      "solution": "Z = √(30² + 40²) = 50 Ω; I = V/Z = 100/50 = 2 amperes.",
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
      "question": "The device used to raise or lower an alternating voltage is a",
      "options": [
        "transformer",
        "rectifier",
        "galvanometer",
        "capacitor"
      ],
      "correctIndex": 0,
      "solution": "A transformer changes an alternating voltage in the ratio of its turns, V_s/V_p = N_s/N_p, using mutual induction.",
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
      "question": "The rms value of an alternating current equals the steady current that",
      "options": [
        "produces the same magnetic field at the peak",
        "produces the same heat in a resistor in the same time",
        "has the same peak value",
        "has the same average over a cycle"
      ],
      "correctIndex": 1,
      "solution": "Heating depends on i², so the rms (root-mean-square) value is the steady current with the same average heating effect. This is why it is also called the effective value.",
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
      "question": "In a purely capacitive AC circuit, the current",
      "options": [
        "is in phase with the voltage",
        "leads the voltage by π",
        "leads the voltage by π/2",
        "lags the voltage by π/2"
      ],
      "correctIndex": 2,
      "solution": "i = C dv/dt. If v = V₀ sin ωt, then i = ωCV₀ cos ωt = ωCV₀ sin(ωt + π/2): the current leads by π/2.",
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
      "question": "A resistor of 6 Ω and an inductor of reactance 8 Ω are in series. The impedance of the combination is",
      "options": [
        "14 Ω",
        "2 Ω",
        "48 Ω",
        "10 Ω"
      ],
      "correctIndex": 3,
      "solution": "The voltages across R and L are a quarter cycle apart, so Z = √(R² + X_L²) = √(36 + 64) = 10 Ω, not 6 + 8.",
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
      "id": "xp-p23",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): A resistor is preferred to a choke coil for limiting the current through a lamp in an AC circuit.\n\nReason (R): An ideal inductor takes no average power from the source.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Because an ideal inductor dissipates no average power, a choke limits the current without wasting energy, so it is preferred to a resistor. The assertion is false; the reason is true.",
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
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "In a series LCR circuit with X_L greater than X_C, the circuit is",
      "options": [
        "resistive, with the current in phase",
        "inductive, with the current leading the voltage",
        "inductive, with the current lagging the voltage",
        "capacitive, with the current leading the voltage"
      ],
      "correctIndex": 2,
      "solution": "tan φ = (X_L − X_C)/R > 0, so the voltage leads the current: the circuit behaves inductively and the current lags.",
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
      "id": "xp-p29",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: Below its resonant frequency, a series LCR circuit behaves capacitively.\nStatement II: The resonant frequency of a series LCR circuit increases when R is increased.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 2,
      "solution": "Below ω₀, 1/ωC > ωL, so X_C > X_L and the current leads: I is true. ω₀ = 1/√(LC) does not involve R: II is false.",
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
      "id": "xp-p30",
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A voltage alternates between +V₀ and −V₀, spending equal times at each (a square wave). Its rms value is",
      "options": [
        "V₀",
        "V₀/√2",
        "V₀/2",
        "zero"
      ],
      "correctIndex": 0,
      "solution": "v² = V₀² at every instant, so its mean is V₀² and V_rms = V₀. The factor 1/√2 applies only to sinusoids.",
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
      "number": 5,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "In a series LCR circuit the rms voltages across R, L and C are 30 V, 80 V and 40 V respectively. The rms supply voltage is",
      "options": [
        "150 V",
        "70 V",
        "110 V",
        "50 V"
      ],
      "correctIndex": 3,
      "solution": "V_L and V_C are opposite in phase and both perpendicular to V_R, so V = √(V_R² + (V_L − V_C)²) = √(900 + 1600) = 50 V.",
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
      "text": "rms value (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Phasors.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "AC through R, L (derivation) and C.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series LCR impedance and phase (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Resonance and Q factor.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Average power and power factor (derivation); wattless current; choke.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "LC oscillations (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Transformer and transmission.",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12SemiconductorElectronics: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-semiconductor-electronics",
  "cls": "12",
  "slug": "semiconductor-electronics",
  "title": "Semiconductor Electronics",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 14 Semiconductor Electronics: Materials, Devices and Simple Circuits (rationalised)",
    "neetUnit": "Unit 19 Electronic Devices",
    "jeeMainUnit": "Unit 19 Electronic Devices",
    "jeeAdvancedArea": "Outside the JEE Advanced syllabus (reading of the 2026 syllabus; pending official confirmation when the JEE Advanced 2027 syllabus is published). The advanced practice and test here are Supplementary Advanced Practice only.",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Every phone, computer and solar panel is built on a handful of semiconductor ideas. This chapter starts with why some solids conduct and others do not, using energy bands. It then explains how pure (intrinsic) silicon conducts through electrons and holes, and how adding a tiny amount of impurity (doping) makes n-type and p-type material. Joining the two gives a p–n junction, the basis of the semiconductor diode: we study its depletion layer, its behaviour in forward and reverse bias, and its use as a rectifier that turns alternating current into direct current. The final part, for NEET and JEE Main, covers special-purpose diodes — the Zener regulator, photodiode, LED and solar cell — and the basic logic gates.",
    "learningOutcomes": [
      "Classify solids as conductors, semiconductors and insulators using energy bands.",
      "Describe conduction by electrons and holes in intrinsic semiconductors.",
      "Explain n-type and p-type doping and use n_e n_h = n_i².",
      "Describe the formation of a p–n junction, its depletion region and barrier potential.",
      "Interpret the I–V characteristic of a diode in forward and reverse bias and solve simple diode circuits.",
      "Explain half-wave and full-wave rectification.",
      "Analyse a Zener voltage regulator and describe photodiodes, LEDs and solar cells (NEET/JEE Main).",
      "Write truth tables for OR, AND, NOT, NAND and NOR gates (NEET/JEE Main)."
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
      "id": "part-semiconductors",
      "title": "Semiconductors",
      "sectionIds": [
        "energy-bands",
        "intrinsic",
        "extrinsic"
      ]
    },
    {
      "id": "part-diode",
      "title": "The p–n Junction Diode",
      "sectionIds": [
        "pn-junction",
        "diode-bias",
        "rectifier"
      ]
    },
    {
      "id": "part-devices",
      "title": "Special Diodes and Logic Gates",
      "sectionIds": [
        "zener",
        "optoelectronic",
        "logic-gates"
      ]
    }
  ],
  "notes": [
    {
      "id": "energy-bands",
      "heading": "Energy bands: conductors, semiconductors and insulators",
      "body": "In an isolated atom, electrons occupy sharp energy levels. In a crystal, about 10²³ atoms per cubic centimetre sit close together and their outer levels overlap and spread into energy bands, each made of an enormous number of closely spaced levels. Two bands matter:\n\n- the valence band, holding the electrons involved in bonding; at absolute zero it is completely filled in semiconductors and insulators;\n- the conduction band, just above it, whose electrons are free to move through the crystal and carry current.\n\nThe energy gap E_g between the top of the valence band and the bottom of the conduction band decides the type of solid:\n\nType · Band picture · E_g · Resistivity (Ω m)\nConductor (metal) · bands overlap, or conduction band partly filled · none · 10⁻⁸–10⁻⁶\nSemiconductor · small gap · about 0.2–3 eV (Si 1.1 eV, Ge 0.7 eV) · 10⁻⁵–10⁶\nInsulator · large gap · more than about 3 eV (diamond ≈ 5.5 eV) · 10¹¹–10¹⁹\n\nAt room temperature thermal energy (kT ≈ 0.025 eV) lifts a few electrons across a small gap, so semiconductors conduct a little; across a large gap almost none are lifted. Unlike a metal, a semiconductor's resistance decreases as temperature rises, because more electrons cross the gap.",
      "points": [
        "Valence band (bonding) and conduction band (free electrons).",
        "Metal: bands overlap; semiconductor: E_g ≈ 1 eV; insulator: E_g > 3 eV.",
        "Si 1.1 eV, Ge 0.7 eV, diamond ≈ 5.5 eV.",
        "Semiconductor resistance falls as temperature rises."
      ],
      "figures": [
        {
          "id": "fig-d01-energy-bands",
          "src": "/content/c12-semiconductor-electronics/D01-energy-bands.svg",
          "alt": "Three energy-band diagrams side by side. Conductor: the conduction band and valence band overlap. Semiconductor: a small energy gap of about 1 eV separates the filled valence band from the conduction band, with a few electrons in the conduction band and holes in the valence band. Insulator: a large gap of more than 3 eV separates the bands.",
          "provenance": {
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
      "id": "intrinsic",
      "heading": "Intrinsic semiconductors",
      "body": "Silicon and germanium have four valence electrons. In the crystal each atom forms four covalent bonds with its neighbours, sharing one electron pair per bond. In a perfectly pure (intrinsic) crystal at absolute zero all electrons are locked in bonds and the material is an insulator.\n\nAt room temperature, thermal energy breaks a few bonds. Each broken bond frees an electron (into the conduction band) and leaves behind a vacancy with an effective charge +e: a hole. A neighbouring bonded electron can jump into the hole, so the hole effectively moves the other way; holes behave like positive carriers.\n\nSince electrons and holes are created in pairs,\n\n  n_e = n_h = n_i,\n\nwhere n_i is the intrinsic carrier concentration (about 1.5 × 10¹⁶ m⁻³ for silicon at 300 K, tiny compared with about 5 × 10²⁸ atoms m⁻³). Electrons and holes also recombine; in equilibrium the rates of generation and recombination are equal.\n\nIn an electric field, electrons drift against the field and holes along it, so both contribute to the current in the same direction: I = I_e + I_h.",
      "points": [
        "Broken bond ⇒ free electron + hole.",
        "Intrinsic: n_e = n_h = n_i.",
        "Holes behave as positive carriers.",
        "Total current I = I_e + I_h."
      ],
      "formulaRefs": [
        "f-intrinsic"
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
      "id": "extrinsic",
      "heading": "Extrinsic semiconductors",
      "body": "Adding a very small, controlled amount of a suitable impurity (doping, typically one impurity atom per million) changes the conductivity enormously.\n\nn-type. A pentavalent atom (P, As, Sb) uses four electrons in bonds; the fifth is so weakly held (about 0.05 eV in Si) that at room temperature it is free. The impurity is a donor. Electrons become the majority carriers and holes the minority carriers: n_e ≫ n_h.\n\np-type. A trivalent atom (B, Al, Ga, In) can complete only three bonds; the missing electron is a hole, which a neighbouring electron easily fills. The impurity is an acceptor. Holes are the majority carriers: n_h ≫ n_e.\n\nA doped crystal is still electrically neutral: every extra free electron in n-type material is balanced by a fixed positive donor ion, and so on.\n\nIn thermal equilibrium the electron and hole concentrations obey the mass-action law\n\n  n_e n_h = n_i².\n\nSo adding donors not only increases n_e but also reduces n_h, because more electrons recombine with holes.\n\nThe conductivity of a semiconductor is σ = e(n_e μ_e + n_h μ_h), where μ_e and μ_h are the mobilities (drift speed per unit field) of electrons and holes; μ_e is larger than μ_h.\n\nDerivation — Conductivity of a semiconductor\n1. Current density from both carriers: j = e n_e v_e + e n_h v_h, where v_e and v_h are drift speeds (both carriers contribute current in the direction of E).\n2. Mobility is drift speed per unit field: v_e = μ_e E, v_h = μ_h E.\n3. So j = e(n_e μ_e + n_h μ_h)E.\n4. Comparing with Ohm's law j = σE gives σ = e(n_e μ_e + n_h μ_h) and ρ = 1/σ.\nResult: σ = e(n_e μ_e + n_h μ_h).",
      "points": [
        "n-type: pentavalent donors; electrons majority.",
        "p-type: trivalent acceptors; holes majority.",
        "Doped crystal remains neutral.",
        "n_e n_h = n_i²; σ = e(n_e μ_e + n_h μ_h)."
      ],
      "figures": [
        {
          "id": "fig-d02-doping",
          "src": "/content/c12-semiconductor-electronics/D02-doping.svg",
          "alt": "Two square lattices of silicon atoms joined by covalent bonds. Left (n-type): the central atom is a pentavalent phosphorus donor; its fifth electron, not needed for bonding, is shown as a free electron next to it. Right (p-type): the central atom is a trivalent boron acceptor; one of its four bonds is incomplete, and the missing electron is shown as a hole.",
          "provenance": {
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
        "f-mass-action",
        "f-conductivity"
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
      "id": "pn-junction",
      "heading": "The p–n junction",
      "body": "A p–n junction is made by doping one side of a single crystal p-type and the other n-type (not by pressing two pieces together). Two processes start at once:\n\n- Diffusion. Holes diffuse from the p side, where they are plentiful, into the n side, and electrons diffuse from n into p. This gives a diffusion current from p to n.\n- Space charge. Each electron leaving the n side leaves behind an uncovered positive donor ion; each hole leaving the p side leaves a negative acceptor ion. A thin layer on either side of the junction is therefore emptied of mobile carriers and contains only fixed ions: the depletion region, typically 0.1–1 μm wide.\n\nThe fixed charges set up an electric field from the n side to the p side. This field sweeps minority carriers across the junction (a drift current, from n to p) and opposes further diffusion. Equilibrium is reached when the drift and diffusion currents are equal and opposite, so the net current is zero.\n\nThe potential difference across the depletion region is the barrier potential V₀ — about 0.7 V for silicon and 0.3 V for germanium. It cannot be measured by connecting a voltmeter across an unbiased diode, because contact potentials at the metal leads cancel it.",
      "points": [
        "Diffusion of majority carriers ⇒ depletion region of fixed ions.",
        "Field from n to p; drift current balances diffusion current.",
        "Barrier potential ≈ 0.7 V (Si), 0.3 V (Ge)."
      ],
      "figures": [
        {
          "id": "fig-d03-depletion",
          "src": "/content/c12-semiconductor-electronics/D03-depletion.svg",
          "alt": "A bar of semiconductor, p-type on the left with mobile holes (open circles) and n-type on the right with mobile electrons (dots). In the middle is the depletion region, which has no mobile carriers: fixed negative acceptor ions on the p side and fixed positive donor ions on the n side. An arrow shows the electric field pointing from the n side to the p side. Below, a graph of potential against position is flat on the p side, rises across the depletion region by the barrier potential V₀, and is flat again on the n side.",
          "provenance": {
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
      "id": "diode-bias",
      "heading": "The junction diode: bias and characteristics",
      "body": "A p–n junction with metal contacts is a semiconductor diode, drawn as an arrow (pointing from p to n, the direction of easy current) against a bar.\n\nForward bias — p side connected to the positive terminal. The applied voltage opposes the barrier, so the effective barrier falls to V₀ − V and the depletion region narrows. Majority carriers cross in large numbers: above the threshold (knee) voltage, about 0.7 V for Si, the current rises steeply — typically to milliamperes.\n\nReverse bias — p side connected to the negative terminal. The barrier rises to V₀ + V and the depletion region widens. Only the small drift of minority carriers continues: a reverse saturation current of microamperes (Si: nanoamperes), almost independent of voltage. At a large reverse voltage, the breakdown voltage, the reverse current suddenly increases.\n\nThe characteristic is non-linear, so the diode does not obey Ohm's law. Its dynamic resistance at a point on the curve is r_d = ΔV/ΔI — small in forward bias (a few ohms) and very large in reverse bias.\n\nSimple diode circuits. For a quick analysis, treat a forward-biased silicon diode as a fixed drop V_D ≈ 0.7 V (or 0 V for an ideal diode) and a reverse-biased one as an open switch. With a supply V and series resistance R, the forward current is I = (V − V_D)/R.\n\nDerivation — Current in a diode–resistor circuit\n1. Kirchhoff's loop rule round the series circuit: V = IR + V_diode.\n2. In forward bias above the knee, V_diode ≈ V_D (≈ 0.7 V for Si, 0 for an ideal diode).\n3. Hence I = (V − V_D)/R.\n4. In reverse bias the diode passes (almost) no current, so I ≈ 0 and the full supply voltage appears across the diode.\nResult: Forward: I = (V − V_D)/R; reverse: I ≈ 0.",
      "points": [
        "Forward bias: barrier lowered; current rises steeply after ≈ 0.7 V (Si).",
        "Reverse bias: tiny saturation current; breakdown at large reverse voltage.",
        "r_d = ΔV/ΔI; non-ohmic.",
        "Circuit model: I = (V − V_D)/R."
      ],
      "figures": [
        {
          "id": "fig-d04-iv-curve",
          "src": "/content/c12-semiconductor-electronics/D04-iv-curve.svg",
          "alt": "Graph of diode current I against applied voltage V. In forward bias (V > 0) the current is almost zero until about 0.7 V, then rises very steeply. In reverse bias (V < 0) a tiny, nearly constant reverse saturation current flows (drawn magnified). At a large reverse voltage, the breakdown voltage −V_br, the reverse current suddenly increases steeply.",
          "provenance": {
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
        "f-dynamic-resistance",
        "f-diode-circuit"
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
      "id": "rectifier",
      "heading": "Rectifiers",
      "body": "Because a diode conducts in one direction only, it can convert alternating voltage into a one-way (unidirectional) voltage: rectification.\n\nHalf-wave rectifier. One diode in series with the load. In the half-cycle in which the diode is forward-biased it conducts, and the load voltage follows the input; in the other half-cycle it is reverse-biased, no current flows and the output is zero. The output pulses at the input frequency (50 Hz from 50 Hz mains). The reverse voltage across the diode reaches the peak input voltage, so the diode's breakdown voltage must exceed it.\n\nFull-wave rectifier. A transformer with a centre-tapped secondary feeds two diodes. On each half-cycle one diode conducts, and both drive current through the load in the same direction, so both halves of the input are used. The output frequency is twice the input frequency (100 Hz from 50 Hz mains). A bridge rectifier of four diodes does the same without a centre tap.\n\nThe pulsating output contains a steady (dc) part plus a ripple. A capacitor filter connected across the load charges to the peak voltage and discharges slowly between peaks, smoothing the output; a larger RC gives less ripple.\n\nThe average (dc) value of the rectified output, for a sinusoidal input of peak V_m, is V_m/π for half-wave and 2V_m/π for full-wave rectification.\n\nDerivation — Average output of a half-wave rectifier\n1. Output v = V_m sin ωt for 0 < ωt < π and 0 for π < ωt < 2π.\n2. Average over one period T = 2π/ω: V_dc = (1/T)∫ (from 0 to T/2) V_m sin ωt dt.\n3. ∫ (from 0 to T/2) sin ωt dt = (1/ω)[−cos ωt]₀^π = 2/ω.\n4. V_dc = (ω/2π)(V_m)(2/ω) = V_m/π. Full-wave uses both halves, so V_dc = 2V_m/π.\nResult: Half-wave V_dc = V_m/π; full-wave V_dc = 2V_m/π.",
      "points": [
        "Half-wave: output frequency = input frequency.",
        "Full-wave: output frequency = 2 × input frequency.",
        "V_dc = V_m/π (HW), 2V_m/π (FW).",
        "Capacitor filter reduces ripple."
      ],
      "figures": [
        {
          "id": "fig-d05-rectifier-waveforms",
          "src": "/content/c12-semiconductor-electronics/D05-rectifier-waveforms.svg",
          "alt": "Three graphs against the same time axis. Top: the sinusoidal input voltage, positive and negative half-cycles. Middle: the half-wave rectifier output, which follows the positive half-cycles and is zero during the negative ones. Bottom: the full-wave rectifier output, in which every half-cycle appears as a positive hump, so the output pulses twice as often as the input.",
          "provenance": {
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
        "f-rectifier"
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
      "id": "zener",
      "heading": "The Zener diode as a voltage regulator",
      "body": "A Zener diode is a heavily doped diode designed to operate in reverse breakdown. Its breakdown voltage V_Z is sharp and well defined (from about 2 V to 200 V), and over a wide range of reverse current the voltage across it stays almost exactly V_Z.\n\nVoltage regulator. The Zener is connected in reverse bias, in parallel with the load R_L, and in series with a resistor R_s across an unregulated supply V_in > V_Z. Then:\n\n- The output voltage is fixed: V_out = V_Z.\n- The current through R_s is I_s = (V_in − V_Z)/R_s.\n- The load current is I_L = V_Z/R_L.\n- The Zener carries the rest: I_Z = I_s − I_L.\n\nIf V_in rises, I_s rises but the extra current flows through the Zener, and the voltage across R_s absorbs the change; V_out stays at V_Z. The design must keep I_Z positive (above a small minimum) for the lowest input and the largest load current, and below the Zener's maximum rated current for the highest input.\n\nBreakdown happens by tunnelling of electrons across the very thin depletion layer in the strong field (Zener breakdown) or by avalanche multiplication at higher voltages.",
      "points": [
        "Operated in reverse breakdown; V_out = V_Z.",
        "I_s = (V_in − V_Z)/R_s; I_L = V_Z/R_L; I_Z = I_s − I_L.",
        "Changes in V_in are absorbed by R_s."
      ],
      "figures": [
        {
          "id": "fig-d06-zener-regulator",
          "src": "/content/c12-semiconductor-electronics/D06-zener-regulator.svg",
          "alt": "Circuit diagram. An unregulated input voltage V_in is connected through a series resistor R_s to a Zener diode, which is connected in reverse bias (cathode towards the positive line) between the positive line and the common return line. A load resistor R_L is connected in parallel with the Zener diode, and the output voltage V_out, equal to V_Z, is taken across the load. Arrows mark the current I_s in R_s, the Zener current I_Z and the load current I_L.",
          "provenance": {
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
        "f-zener"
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
      "id": "optoelectronic",
      "heading": "Photodiode, LED and solar cell",
      "body": "Three devices link light and p–n junctions. In each, a photon of energy hν interacts with electrons across the band gap, so the relevant photon energy is hν ≈ E_g, i.e. λ ≈ hc/E_g ≈ 1240/E_g(eV) nm.\n\nPhotodiode (reverse biased). Light with hν > E_g creates electron–hole pairs in or near the depletion region; the field sweeps them apart, adding to the reverse current. The reverse current increases in proportion to the light intensity, while in the dark only the tiny saturation current flows. Used in light sensors and optical communication.\n\nLight-emitting diode, LED (forward biased). Electrons and holes injected across the junction recombine, and in suitable materials (such as GaAs, GaAsP, GaN) the energy is emitted as light of photon energy ≈ E_g. The colour is set by the band gap: about 1.8 eV for red, 3 eV for blue. LEDs need E_g between about 1.8 eV and 3 eV for visible light; silicon (1.1 eV, indirect gap) does not emit efficiently. Advantages: low voltage, long life, fast switching, high efficiency.\n\nSolar cell (no external bias). Light generates electron–hole pairs near the junction; the junction field separates them, so the cell itself produces an emf (photovoltage). Its I–V curve lies in the fourth quadrant: the open-circuit voltage V_oc at zero current and the short-circuit current I_sc at zero voltage. Silicon and GaAs, with E_g around 1.1–1.5 eV, match the solar spectrum well.",
      "points": [
        "λ ≈ hc/E_g ≈ 1240/E_g nm.",
        "Photodiode: reverse bias; current ∝ intensity.",
        "LED: forward bias; colour set by E_g.",
        "Solar cell: no bias; V_oc and I_sc; I–V in fourth quadrant."
      ],
      "formulaRefs": [
        "f-band-gap-light"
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
      "id": "logic-gates",
      "heading": "Logic gates",
      "body": "Digital circuits work with two voltage levels, written 1 (high) and 0 (low). A logic gate produces an output that is a fixed logical function of its inputs, described by a truth table.\n\nA · B · OR (A + B) · AND (A·B) · NAND · NOR\n0 · 0 · 0 · 0 · 1 · 1\n0 · 1 · 1 · 0 · 1 · 0\n1 · 0 · 1 · 0 · 1 · 0\n1 · 1 · 1 · 1 · 0 · 0\n\n- OR: Y = A + B — output 1 if at least one input is 1.\n- AND: Y = A·B — output 1 only if both inputs are 1.\n- NOT: Y = Ā — one input; inverts it.\n- NAND: Y = (A·B)‾ — AND followed by NOT.\n- NOR: Y = (A + B)‾ — OR followed by NOT.\n\nNAND and NOR are universal gates: any logic function can be built from NAND gates alone (or NOR gates alone). For example, a NAND gate with its inputs joined is a NOT gate, and a NAND followed by a NOT (another NAND) gives AND.\n\nTo find the output of a combination of gates, write the Boolean expression stage by stage or build the truth table column by column. De Morgan's theorems, (A + B)‾ = Ā·B̄ and (A·B)‾ = Ā + B̄, are often useful.",
      "points": [
        "OR: A + B; AND: A·B; NOT: Ā.",
        "NAND = NOT(AND); NOR = NOT(OR).",
        "NAND and NOR are universal.",
        "De Morgan: (A + B)‾ = Ā·B̄; (A·B)‾ = Ā + B̄."
      ],
      "figures": [
        {
          "id": "fig-d07-logic-gates",
          "src": "/content/c12-semiconductor-electronics/D07-logic-gates.svg",
          "alt": "Standard symbols for five logic gates with their Boolean expressions: OR (curved shield shape, Y = A + B), AND (D shape, Y = A·B), NOT (triangle with a small circle at the output, Y = Ā), NAND (AND shape with an output circle, Y = NOT(A·B)) and NOR (OR shape with an output circle, Y = NOT(A + B)).",
          "provenance": {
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
        "f-boolean"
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
      "text": "Conductor: bands overlap; semiconductor E_g ≈ 1 eV; insulator E_g > 3 eV.",
      "ref": "energy-bands",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Semiconductor resistance falls with temperature.",
      "ref": "energy-bands",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Intrinsic: n_e = n_h = n_i; holes act as positive carriers.",
      "ref": "intrinsic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "n-type: P, As, Sb donors; p-type: B, Al, Ga, In acceptors.",
      "ref": "extrinsic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "n_e n_h = n_i²; doped crystal is neutral.",
      "ref": "extrinsic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "σ = e(n_e μ_e + n_h μ_h).",
      "ref": "extrinsic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Depletion region of fixed ions; field n → p; barrier ≈ 0.7 V (Si).",
      "ref": "pn-junction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Forward bias narrows the depletion layer; reverse bias widens it.",
      "ref": "diode-bias",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Diode circuit: I = (V − 0.7)/R in forward bias; I ≈ 0 in reverse.",
      "ref": "diode-bias",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "r_d = ΔV/ΔI.",
      "ref": "diode-bias",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Reverse current is tiny, carried by minority carriers; breakdown at large reverse voltage.",
      "ref": "diode-bias",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Half-wave: f_out = f, V_dc = V_m/π; full-wave: 2f, 2V_m/π.",
      "ref": "rectifier",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Zener: V_out = V_Z; I_Z = I_s − I_L.",
      "ref": "zener",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "λ ≈ 1240/E_g nm; LED forward, photodiode reverse, solar cell unbiased.",
      "ref": "optoelectronic",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "OR A + B, AND A·B, NOT Ā; NAND, NOR universal.",
      "ref": "logic-gates",
      "provenance": {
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
      "id": "f-intrinsic",
      "label": "Intrinsic carrier concentration",
      "expression": "n_e = n_h = n_i",
      "variables": [
        {
          "symbol": "n_e, n_h",
          "name": "electron and hole concentrations",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        },
        {
          "symbol": "n_i",
          "name": "intrinsic concentration",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        }
      ],
      "conditions": [
        "pure semiconductor in equilibrium"
      ],
      "derivedFrom": "Pair generation",
      "commonMistakes": [
        "thinking holes are positive ions"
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
      "id": "f-mass-action",
      "label": "Mass-action law",
      "expression": "n_e n_h = n_i²",
      "variables": [
        {
          "symbol": "n_e",
          "name": "electron concentration",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        },
        {
          "symbol": "n_h",
          "name": "hole concentration",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        }
      ],
      "conditions": [
        "thermal equilibrium, doped or pure"
      ],
      "derivedFrom": "Balance of generation and recombination",
      "commonMistakes": [
        "adding the dopant concentration to both carriers"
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
      "id": "f-conductivity",
      "label": "Conductivity of a semiconductor",
      "expression": "σ = e(n_e μ_e + n_h μ_h); ρ = 1/σ",
      "variables": [
        {
          "symbol": "σ",
          "name": "conductivity",
          "unit": "S m⁻¹",
          "dimension": "[M-1 L-3 T3 A2]"
        },
        {
          "symbol": "μ",
          "name": "mobility (drift speed per unit field)",
          "unit": "m² V⁻¹ s⁻¹",
          "dimension": "[M-1 T2 A]"
        }
      ],
      "conditions": [
        "both carriers drift"
      ],
      "derivedFrom": "j = e(n_e v_e + n_h v_h), v = μE",
      "commonMistakes": [
        "subtracting the hole contribution"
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
      "id": "f-dynamic-resistance",
      "label": "Dynamic resistance",
      "expression": "r_d = ΔV/ΔI",
      "variables": [
        {
          "symbol": "r_d",
          "name": "dynamic (a.c.) resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "small change about an operating point"
      ],
      "derivedFrom": "Slope of the I–V curve",
      "commonMistakes": [
        "using V/I instead of ΔV/ΔI"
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
      "id": "f-diode-circuit",
      "label": "Diode in a series circuit",
      "expression": "forward: I = (V − V_D)/R, V_D ≈ 0.7 V (Si), 0 (ideal); reverse: I ≈ 0",
      "variables": [
        {
          "symbol": "V_D",
          "name": "forward voltage drop",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "R",
          "name": "series resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "diode above the knee in forward bias"
      ],
      "derivedFrom": "Kirchhoff's loop rule",
      "commonMistakes": [
        "forgetting the diode drop",
        "letting current flow through a reverse-biased diode"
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
      "id": "f-rectifier",
      "label": "Rectifier output",
      "expression": "half-wave: f_out = f, V_dc = V_m/π; full-wave: f_out = 2f, V_dc = 2V_m/π",
      "variables": [
        {
          "symbol": "V_m",
          "name": "peak input voltage",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "V_dc",
          "name": "average output voltage",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "ideal diodes, sinusoidal input"
      ],
      "derivedFrom": "Averaging the rectified sine",
      "commonMistakes": [
        "doubling frequency for half-wave"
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
      "id": "f-zener",
      "label": "Zener regulator",
      "expression": "V_out = V_Z; I_s = (V_in − V_Z)/R_s; I_L = V_Z/R_L; I_Z = I_s − I_L",
      "variables": [
        {
          "symbol": "I_Z",
          "name": "Zener current",
          "unit": "A",
          "dimension": "[A]"
        },
        {
          "symbol": "R_s",
          "name": "series resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "V_in > V_Z and I_Z > 0"
      ],
      "derivedFrom": "Kirchhoff's rules with V_Z fixed",
      "commonMistakes": [
        "using V_in across the load"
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
      "id": "f-band-gap-light",
      "label": "Band gap and wavelength",
      "expression": "λ = hc/E_g ≈ 1240/E_g(eV) nm",
      "variables": [
        {
          "symbol": "E_g",
          "name": "band gap",
          "unit": "eV",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "λ",
          "name": "wavelength emitted (LED) or threshold (photodiode)",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "photon energy ≈ band gap"
      ],
      "derivedFrom": "E = hc/λ",
      "commonMistakes": [
        "using E_g in joules with 1240"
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
      "id": "f-boolean",
      "label": "Basic gates",
      "expression": "OR: Y = A + B; AND: Y = A·B; NOT: Y = Ā; NAND = NOT(A·B); NOR = NOT(A + B)",
      "variables": [
        {
          "symbol": "A, B",
          "name": "inputs (0 or 1)",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "Y",
          "name": "output",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "binary logic"
      ],
      "derivedFrom": "Truth tables",
      "commonMistakes": [
        "treating + as arithmetic addition (1 + 1 = 1 in OR)"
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
      "id": "g-materials",
      "title": "G1 — Semiconductor materials",
      "formulaIds": [
        "f-intrinsic",
        "f-mass-action",
        "f-conductivity"
      ]
    },
    {
      "id": "g-diode",
      "title": "G2 — p–n junction diode and rectifiers",
      "formulaIds": [
        "f-dynamic-resistance",
        "f-diode-circuit",
        "f-rectifier"
      ]
    },
    {
      "id": "g-devices",
      "title": "G3 — Special diodes and logic gates",
      "formulaIds": [
        "f-zener",
        "f-band-gap-light",
        "f-boolean"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-intrinsic",
    "f-mass-action",
    "f-dynamic-resistance",
    "f-diode-circuit",
    "f-rectifier",
    "f-zener",
    "f-band-gap-light",
    "f-boolean"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-16",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "In a sample of pure silicon at room temperature the free-electron concentration is 1.5 × 10¹⁶ m⁻³. What is the hole concentration?",
      "steps": [
        "Given: n_e = 1.5 × 10¹⁶ m⁻³; pure (intrinsic) sample",
        "Required: n_h",
        "Principle: In an intrinsic semiconductor n_e = n_h = n_i. — Every electron freed from a bond leaves exactly one hole behind.",
        "Electrons and holes are created in pairs.",
        "n_h = n_e = 1.5 × 10¹⁶ m⁻³.",
        "Alternative: This is about one free electron for every 3 × 10¹² silicon atoms.",
        "Trap: Thinking holes are positive ions, so they cannot be counted like electrons."
      ],
      "answer": "1.5 × 10¹⁶ m⁻³",
      "answerUnit": "m⁻³",
      "formulaRefs": [
        "f-intrinsic"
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
      "problem": "Silicon with n_i = 1.5 × 10¹⁶ m⁻³ is doped with donors so that n_e = 5 × 10²² m⁻³. Find the hole concentration.",
      "steps": [
        "Given: n_i = 1.5 × 10¹⁶ m⁻³; n_e = 5 × 10²² m⁻³",
        "Required: n_h",
        "Principle: Mass-action law: n_e n_h = n_i². — Extra electrons recombine with holes, lowering n_h below n_i.",
        "n_i² = 2.25 × 10³² m⁻⁶.",
        "n_h = 2.25 × 10³²/(5 × 10²²) = 4.5 × 10⁹ m⁻³.",
        "Alternative: Holes are now outnumbered by electrons by a factor of about 10¹³.",
        "Trap: Taking n_h = n_i = 1.5 × 10¹⁶ m⁻³ after doping."
      ],
      "answer": "4.5 × 10⁹ m⁻³",
      "answerUnit": "m⁻³",
      "formulaRefs": [
        "f-mass-action"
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
      "problem": "A silicon diode (forward drop 0.7 V) is connected in forward bias in series with a 1.0 kΩ resistor and a 5.0 V battery. Find the current.",
      "steps": [
        "Given: V = 5.0 V; V_D = 0.7 V; R = 1.0 kΩ",
        "Required: I",
        "Principle: I = (V − V_D)/R. — Above the knee the diode voltage stays close to 0.7 V.",
        "Voltage across R = 5.0 − 0.7 = 4.3 V.",
        "I = 4.3/1000 = 4.3 × 10⁻³ A = 4.3 mA.",
        "Alternative: With an ideal diode the current would be 5.0 mA.",
        "Trap: Ignoring the diode drop and getting 5 mA."
      ],
      "answer": "4.3 mA",
      "answerUnit": "mA",
      "formulaRefs": [
        "f-diode-circuit"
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
      "problem": "A full-wave rectifier is fed from 50 Hz mains. What is the fundamental frequency of its output?",
      "steps": [
        "Given: f = 50 Hz; full-wave",
        "Required: f_out",
        "Principle: A full-wave rectifier gives one output pulse for every half-cycle. — Both halves of each input cycle become positive humps.",
        "There are two half-cycles per input cycle.",
        "f_out = 2 × 50 = 100 Hz.",
        "Alternative: A half-wave rectifier on the same mains gives 50 Hz.",
        "Trap: Answering 50 Hz, the half-wave value."
      ],
      "answer": "100 Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-rectifier"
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
      "problem": "An LED is made from a semiconductor with a band gap of 1.9 eV. Find the wavelength of the light it emits.",
      "steps": [
        "Given: E_g = 1.9 eV; hc = 1240 eV nm",
        "Required: λ",
        "Principle: λ = hc/E_g. — Each photon is emitted when an electron falls across the gap.",
        "λ = 1240/1.9 nm.",
        "λ = 653 nm (red).",
        "Alternative: A gap of about 2.8 eV would give blue light (≈ 440 nm).",
        "Trap: Dividing by the gap in joules while using hc = 1240 eV nm."
      ],
      "answer": "653 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-band-gap-light"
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
      "problem": "When the forward voltage across a diode rises from 0.70 V to 0.80 V, the current rises from 10 mA to 30 mA. Find the dynamic resistance in this range.",
      "steps": [
        "Given: ΔV = 0.10 V; ΔI = 20 mA",
        "Required: r_d",
        "Principle: r_d = ΔV/ΔI. — The I–V curve is not straight, so the slope, not V/I, describes the response to small changes.",
        "ΔI = 30 − 10 = 20 mA = 0.020 A.",
        "r_d = 0.10/0.020 = 5.0 Ω.",
        "Alternative: The static value V/I at 0.80 V is 0.80/0.030 ≈ 27 Ω, quite different.",
        "Trap: Using V/I at one point instead of ΔV/ΔI."
      ],
      "answer": "5.0 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-dynamic-resistance"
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
      "level": "jee-main",
      "problem": "Silicon is doped so that n_e = 1.0 × 10²² m⁻³. Taking μ_e = 0.135 m² V⁻¹ s⁻¹ and neglecting holes, find its conductivity.",
      "steps": [
        "Given: n_e = 1.0 × 10²² m⁻³; μ_e = 0.135 m² V⁻¹ s⁻¹",
        "Required: σ",
        "Principle: σ = e(n_e μ_e + n_h μ_h) ≈ e n_e μ_e. — In n-type material the hole term is negligible.",
        "σ = 1.6 × 10⁻¹⁹ × 1.0 × 10²² × 0.135.",
        "σ = 216 S m⁻¹; ρ = 1/σ = 4.6 × 10⁻³ Ω m.",
        "Alternative: The resistivity is 4.6 × 10⁻³ Ω m.",
        "Trap: Leaving out the factor e."
      ],
      "answer": "216 S m⁻¹",
      "answerUnit": "S m⁻¹",
      "formulaRefs": [
        "f-conductivity"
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
      "problem": "Pure germanium has n_i = 2.4 × 10¹⁹ m⁻³, μ_e = 0.39 m² V⁻¹ s⁻¹ and μ_h = 0.19 m² V⁻¹ s⁻¹. Find its conductivity.",
      "steps": [
        "Given: n_i = 2.4 × 10¹⁹ m⁻³; μ_e = 0.39, μ_h = 0.19 m² V⁻¹ s⁻¹",
        "Required: σ",
        "Principle: σ = e n_i(μ_e + μ_h). — In a pure sample both carriers are present in equal numbers.",
        "μ_e + μ_h = 0.58 m² V⁻¹ s⁻¹.",
        "σ = 1.6 × 10⁻¹⁹ × 2.4 × 10¹⁹ × 0.58 = 2.23 S m⁻¹.",
        "Alternative: Its resistivity is about 0.45 Ω m.",
        "Trap: Subtracting the hole term because holes are 'positive'."
      ],
      "answer": "2.23 S m⁻¹",
      "answerUnit": "S m⁻¹",
      "formulaRefs": [
        "f-intrinsic",
        "f-conductivity"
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
      "problem": "A half-wave rectifier with an ideal diode receives a sinusoidal input of peak value 15 V. Find the average (dc) output voltage.",
      "steps": [
        "Given: V_m = 15 V; half-wave, ideal diode",
        "Required: V_dc",
        "Principle: V_dc = V_m/π for half-wave rectification. — The output is one positive hump per cycle and zero for the other half.",
        "Average of one hump over a full period = V_m/π.",
        "V_dc = 15/π = 4.77 V.",
        "Alternative: A full-wave rectifier would give 2V_m/π = 9.55 V.",
        "Trap: Using V_m/√2, the rms value of the input."
      ],
      "answer": "4.77 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-rectifier"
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
      "level": "neet",
      "problem": "A Zener regulator has V_in = 15 V, V_Z = 6.0 V, series resistance R_s = 300 Ω and load R_L = 1.0 kΩ. Find the current through the Zener diode.",
      "steps": [
        "Given: V_in = 15 V, V_Z = 6.0 V; R_s = 300 Ω, R_L = 1.0 kΩ",
        "Required: I_Z",
        "Principle: I_s = (V_in − V_Z)/R_s, I_L = V_Z/R_L, I_Z = I_s − I_L. — The Zener holds the load voltage at V_Z and takes whatever current is left over.",
        "I_s = (15 − 6)/300 = 30 mA.",
        "I_L = 6/1000 = 6 mA.",
        "I_Z = 30 − 6 = 24 mA.",
        "Alternative: If the load is removed, I_Z rises to 30 mA.",
        "Trap: Putting 15 V across the load resistor."
      ],
      "answer": "24 mA",
      "answerUnit": "mA",
      "formulaRefs": [
        "f-zener"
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
      "level": "jee-main",
      "problem": "Two silicon diodes (0.7 V each) are connected in series, both forward biased, with a 2.0 kΩ resistor across a 9.0 V supply. Find the current.",
      "steps": [
        "Given: V = 9.0 V; two drops of 0.7 V; R = 2.0 kΩ",
        "Required: I",
        "Principle: I = (V − ΣV_D)/R. — Each conducting diode takes about 0.7 V.",
        "Voltage across R = 9.0 − 1.4 = 7.6 V.",
        "I = 7.6/2000 = 3.8 mA.",
        "Alternative: If one diode were reversed, the current would be essentially zero.",
        "Trap: Subtracting only one 0.7 V drop."
      ],
      "answer": "3.8 mA",
      "answerUnit": "mA",
      "formulaRefs": [
        "f-diode-circuit"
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
      "problem": "A 12 V battery is connected through a 2 Ω resistor to two parallel branches, each with a 4 Ω resistor and an ideal diode. In one branch the diode is forward biased; in the other it is reverse biased. Find the battery current.",
      "steps": [
        "Given: V = 12 V, series 2 Ω; two 4 Ω branches, one diode reversed",
        "Required: I",
        "Principle: An ideal diode is a short circuit in forward bias and an open circuit in reverse bias. — The reverse-biased branch carries no current, so only one 4 Ω branch is in the circuit.",
        "Effective resistance = 2 + 4 = 6 Ω.",
        "I = 12/6 = 2.0 A.",
        "Alternative: With both diodes forward biased, R = 2 + 2 = 4 Ω and I = 3 A.",
        "Trap: Treating both branches as conducting."
      ],
      "answer": "2.0 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-diode-circuit"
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
      "level": "jee-advanced",
      "problem": "A Zener regulator has V_in = 12 V, V_Z = 5.0 V and R_s = 100 Ω. Find the smallest load resistance for which the output stays regulated.",
      "steps": [
        "Given: V_in = 12 V, V_Z = 5.0 V; R_s = 100 Ω",
        "Required: R_L(min)",
        "Principle: Regulation needs I_Z ≥ 0, so I_L ≤ I_s. — A smaller load draws more current; once it takes all of I_s the Zener stops conducting.",
        "I_s = (12 − 5)/100 = 70 mA.",
        "I_L(max) = 70 mA ⇒ R_L(min) = 5.0/0.070 = 71.4 Ω.",
        "Alternative: A practical design keeps a few milliamperes in the Zener, so R_L must be somewhat larger.",
        "Trap: Using V_in/I_s instead of V_Z/I_s."
      ],
      "answer": "71.4 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-zener"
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
      "problem": "Pure silicon has n_i = 1.5 × 10¹⁶ m⁻³, μ_e = 0.135 and μ_h = 0.048 m² V⁻¹ s⁻¹. It is doped with 1.0 × 10²¹ donors per m³. By what factor does its conductivity increase? (Neglect holes in the doped sample.)",
      "steps": [
        "Given: n_i = 1.5 × 10¹⁶ m⁻³; N_D = 1.0 × 10²¹ m⁻³; μ_e = 0.135, μ_h = 0.048 m² V⁻¹ s⁻¹",
        "Required: σ_doped/σ_i",
        "Principle: σ = e(n_e μ_e + n_h μ_h). — Doping multiplies the number of electrons enormously; mobilities change little.",
        "σ_i = 1.6 × 10⁻¹⁹ × 1.5 × 10¹⁶ × 0.183 = 4.39 × 10⁻⁴ S m⁻¹.",
        "σ_doped = 1.6 × 10⁻¹⁹ × 10²¹ × 0.135 = 21.6 S m⁻¹.",
        "Ratio = 21.6/4.39 × 10⁻⁴ = 4.92 × 10⁴.",
        "Alternative: One donor per 5 × 10⁷ silicon atoms is enough for this change.",
        "Trap: Taking the ratio of carrier numbers alone, 10²¹/(1.5 × 10¹⁶) = 6.7 × 10⁴."
      ],
      "answer": "4.92 × 10⁴",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-conductivity",
        "f-mass-action"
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
      "problem": "An LED emits light of wavelength 620 nm; take its forward voltage as E_g/e. It is to carry 15 mA from a 5.0 V supply. Find the series resistance needed.",
      "steps": [
        "Given: λ = 620 nm; I = 15 mA; V = 5.0 V",
        "Required: R",
        "Principle: E_g = hc/λ; then R = (V − V_LED)/I. — The forward voltage of an LED is roughly its band gap in volts.",
        "E_g = 1240/620 = 2.0 eV, so V_LED ≈ 2.0 V.",
        "R = (5.0 − 2.0)/0.015 = 200 Ω.",
        "Alternative: Without the resistor the LED current would be limited only by its tiny dynamic resistance and it would burn out.",
        "Trap: Using 0.7 V, the silicon diode drop, for an LED."
      ],
      "answer": "200 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-band-gap-light",
        "f-diode-circuit"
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
      "problem": "A Zener regulator has V_Z = 6.0 V, R_s = 200 Ω and R_L = 1.2 kΩ. The input varies between 10 V and 16 V. Find the maximum power dissipated in the Zener.",
      "steps": [
        "Given: V_Z = 6.0 V, R_s = 200 Ω, R_L = 1.2 kΩ; V_in = 10–16 V",
        "Required: P_Z(max)",
        "Principle: P_Z = V_Z I_Z; I_Z is largest when V_in is largest. — The load current is fixed at V_Z/R_L; extra input current goes into the Zener.",
        "I_s(max) = (16 − 6)/200 = 50 mA; I_L = 6/1200 = 5 mA.",
        "I_Z(max) = 45 mA.",
        "P = 6.0 × 0.045 = 0.27 W.",
        "Alternative: At V_in = 10 V, I_Z = 15 mA and P = 0.09 W.",
        "Trap: Using V_in × I_s, the power drawn from the supply."
      ],
      "answer": "0.27 W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-zener"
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
      "level": "board",
      "problem": "An ideal full-wave rectifier receives a sinusoidal input of peak value 10 V. Find the average output voltage.",
      "steps": [
        "Given: V_m = 10 V; full-wave",
        "Required: V_dc",
        "Principle: V_dc = 2V_m/π. — Each half-cycle contributes a hump of average V_m · 2/π.",
        "V_dc = 2 × 10/π.",
        "V_dc = 6.37 V.",
        "Alternative: This is twice the half-wave value of 3.18 V.",
        "Trap: Quoting the rms value, 7.07 V."
      ],
      "answer": "6.37 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-rectifier"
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
    }
  ],
  "dpp": [
    {
      "id": "dpp-p01",
      "number": 1,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In a pure (intrinsic) semiconductor at room temperature, the concentrations of free electrons and holes",
      "options": [
        "are equal",
        "are such that electrons outnumber holes",
        "are such that holes outnumber electrons",
        "are both zero"
      ],
      "correctIndex": 0,
      "solution": "Each electron that breaks free of a covalent bond leaves one hole behind, so in a pure crystal n_e = n_h = n_i.",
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
      "question": "Which of these materials has the largest energy gap between its valence and conduction bands?",
      "options": [
        "copper",
        "diamond",
        "silicon",
        "germanium"
      ],
      "correctIndex": 1,
      "solution": "Diamond is an insulator with E_g ≈ 5.5 eV; Si (1.1 eV) and Ge (0.7 eV) are semiconductors; in copper the bands overlap.",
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
      "question": "Silicon with n_i = 1.5 × 10¹⁶ m⁻³ is doped so that n_e = 3 × 10²² m⁻³. The hole concentration is",
      "options": [
        "2 × 10⁶ m⁻³",
        "4.5 × 10³⁸ m⁻³",
        "7.5 × 10⁹ m⁻³",
        "1.5 × 10¹⁶ m⁻³"
      ],
      "correctIndex": 2,
      "solution": "n_h = n_i²/n_e = 2.25 × 10³²/3 × 10²² = 7.5 × 10⁹ m⁻³.",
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
      "question": "Assertion (A): The resistance of a semiconductor decreases as its temperature rises.\n\nReason (R): At higher temperatures more electrons gain enough energy to cross the band gap.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Thermal energy creates more electron–hole pairs, so the number of carriers rises sharply and resistance falls. Both true; the reason explains the assertion.",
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
      "question": "To make n-type silicon, the pure crystal is doped with",
      "options": [
        "phosphorus",
        "boron",
        "aluminium",
        "indium"
      ],
      "correctIndex": 0,
      "solution": "Phosphorus is pentavalent: four electrons form bonds and the fifth is easily freed, so P is a donor. B, Al and In are trivalent acceptors.",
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
      "question": "A silicon diode (drop 0.7 V) is forward biased in series with a 150 Ω resistor across a 3.7 V battery. The current is",
      "options": [
        "0 mA",
        "20 mA",
        "24.7 mA",
        "4.7 mA"
      ],
      "correctIndex": 1,
      "solution": "I = (3.7 − 0.7)/150 = 3.0/150 = 0.020 A = 20 mA.",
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
      "question": "The depletion region of a p–n junction contains",
      "options": [
        "holes only",
        "large numbers of both free electrons and holes",
        "immobile ions but almost no free carriers",
        "free electrons only"
      ],
      "correctIndex": 2,
      "solution": "Carriers near the junction diffuse across and recombine, leaving fixed donor and acceptor ions uncovered. The layer is depleted of mobile carriers.",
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
      "question": "Statement I: Forward bias reduces the width of the depletion layer.\nStatement II: The current in a reverse-biased diode (below breakdown) is carried by majority carriers.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "Forward bias opposes the barrier and narrows the depletion layer: I is true. The small reverse current is carried by minority carriers: II is false.",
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
      "question": "A full-wave rectifier is fed from a 60 Hz supply. The fundamental frequency of its output is",
      "options": [
        "120 Hz",
        "60 Hz",
        "30 Hz",
        "240 Hz"
      ],
      "correctIndex": 0,
      "solution": "Both half-cycles become positive pulses, so there are two pulses per input cycle: 2 × 60 = 120 Hz.",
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
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A Zener diode is mainly used as a",
      "options": [
        "light source",
        "light detector",
        "voltage regulator",
        "rectifier"
      ],
      "correctIndex": 2,
      "solution": "In reverse breakdown the voltage across a Zener stays almost constant over a wide range of current, so it regulates the voltage across a load.",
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
      "id": "dpp-p11",
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A photodiode is normally operated",
      "options": [
        "with its p and n sides shorted",
        "in reverse bias",
        "in forward bias",
        "above its breakdown voltage"
      ],
      "correctIndex": 1,
      "solution": "In reverse bias the dark current is tiny, so the extra current from light-generated carriers is a large fractional change and easy to measure.",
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
      "number": 12,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "An LED is made from a material with a band gap of 2.48 eV. The wavelength of the light emitted is about",
      "options": [
        "500 nm",
        "250 nm",
        "1000 nm",
        "620 nm"
      ],
      "correctIndex": 0,
      "solution": "λ = 1240/E_g(eV) nm = 1240/2.48 = 500 nm, green light.",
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
      "number": 13,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The output of a two-input AND gate is 1 when",
      "options": [
        "either input is 1",
        "both inputs are 0",
        "the inputs differ",
        "both inputs are 1"
      ],
      "correctIndex": 3,
      "solution": "Y = A·B is 1 only for A = B = 1; every other combination gives 0.",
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
      "number": 14,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A NAND gate with its two inputs joined together behaves as",
      "options": [
        "an OR gate",
        "a NOR gate",
        "a NOT gate",
        "an AND gate"
      ],
      "correctIndex": 2,
      "solution": "With A = B, Y = NOT(A·A) = NOT A, so the gate inverts its input.",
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
      "number": 15,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Assertion (A): A solar cell produces an emf without any external bias.\n\nReason (R): The built-in field of the junction separates the electron–hole pairs created by light.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Photons create pairs near the junction; the field sweeps electrons to the n side and holes to the p side, building up a voltage. Both true; the reason explains the assertion.",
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
      "number": 16,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In silicon, compared with free electrons, holes have",
      "options": [
        "a smaller mobility",
        "a larger mobility",
        "the same mobility",
        "no mobility at all"
      ],
      "correctIndex": 0,
      "solution": "Hole motion is a sequence of bound electrons jumping between bonds, which is slower; μ_h ≈ 0.05 against μ_e ≈ 0.14 m² V⁻¹ s⁻¹ in Si.",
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
      "number": 17,
      "level": "board",
      "label": "Practice question",
      "question": "Pentavalent impurity atoms added to silicon are called",
      "options": [
        "donors",
        "acceptors",
        "holes",
        "insulators"
      ],
      "correctIndex": 0,
      "solution": "A pentavalent atom donates its fifth valence electron to the conduction band, so it is called a donor.",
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
      "number": 18,
      "level": "board",
      "label": "Practice question",
      "question": "In a p-type semiconductor the majority charge carriers are",
      "options": [
        "negative ions",
        "holes",
        "electrons",
        "positive ions"
      ],
      "correctIndex": 1,
      "solution": "Trivalent acceptors create holes, which greatly outnumber the thermally generated electrons; the ions are fixed and do not carry current.",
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
      "question": "The output frequency of a half-wave rectifier fed from a 50 Hz supply is",
      "options": [
        "100 Hz",
        "25 Hz",
        "200 Hz",
        "50 Hz"
      ],
      "correctIndex": 3,
      "solution": "Only one half-cycle per input cycle passes, so there is one output pulse per cycle: 50 Hz.",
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
      "question": "A 10 V battery, a 5 Ω resistor and an ideal diode are in series, with the diode reverse biased. The current in the circuit is",
      "options": [
        "0.5 A",
        "infinite",
        "zero",
        "2 A"
      ],
      "correctIndex": 2,
      "solution": "An ideal diode in reverse bias acts as an open switch, so no current flows whatever the resistance.",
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
      "question": "The output of a two-input NOR gate is 1 only when",
      "options": [
        "both inputs are 0",
        "both inputs are 1",
        "exactly one input is 1",
        "at least one input is 1"
      ],
      "correctIndex": 0,
      "solution": "Y = NOT(A + B). A + B is 0 only for A = B = 0, so Y = 1 only then.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Inputs A and B are each passed through a NOT gate, and the two results are fed to a NOR gate. The combination behaves as",
      "options": [
        "an OR gate",
        "a NAND gate",
        "a NOT gate",
        "an AND gate"
      ],
      "correctIndex": 3,
      "solution": "Y = NOT(Ā + B̄) = A·B by De Morgan's theorem, which is the AND function.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): An n-type semiconductor is electrically neutral.\n\nReason (R): Donor atoms such as phosphorus have five valence electrons.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "The crystal is neutral because each freed electron is balanced by a fixed positive donor ion. The reason is true but does not explain this: having five valence electrons only says why the donor gives up an electron. Both true; the reason does not explain the assertion.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: The barrier potential of a silicon p–n junction is about 0.7 V.\nStatement II: Reverse bias makes the depletion region narrower.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 2,
      "solution": "Statement I is the standard value for silicon (0.3 V for Ge). Reverse bias adds to the barrier and widens the depletion region, so II is false.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A 9 V battery is connected through a 1 Ω resistor to two parallel branches, each containing a 4 Ω resistor and a forward-biased ideal diode. The battery current is",
      "options": [
        "3 A",
        "1.8 A",
        "9 A",
        "2.25 A"
      ],
      "correctIndex": 0,
      "solution": "Both ideal diodes conduct like wires, so the branches give 4 ∥ 4 = 2 Ω. Total 3 Ω; I = 9/3 = 3 A.",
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
      "id": "xp-p40",
      "number": 7,
      "level": "jee-advanced",
      "label": "Practice question",
      "question": "A 12 V battery is connected across two parallel branches: one has a forward-biased ideal diode in series with 6 Ω, the other a reverse-biased ideal diode in series with 3 Ω. The battery current is",
      "options": [
        "6 A",
        "4 A",
        "0 A",
        "2 A"
      ],
      "correctIndex": 3,
      "solution": "The reverse-biased branch is open, so only the 6 Ω branch conducts: I = 12/6 = 2 A.",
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
  "experiments": [
    {
      "id": "x1",
      "title": "I–V characteristic of a p–n junction diode",
      "aim": "To draw the I–V characteristic curve of a p–n junction diode in forward and reverse bias.",
      "method": [
        "Connect the diode in series with a milliammeter, a protective resistor and a variable dc supply, with a voltmeter across the diode; connect the p side to the positive terminal for forward bias.",
        "Increase the forward voltage in small steps from zero, recording the voltage and current; take closer readings near the knee.",
        "Reverse the diode connections, replace the milliammeter by a microammeter, and record the reverse current for increasing reverse voltage, staying well below the rated breakdown voltage.",
        "Plot current against voltage for both bias directions on one graph, using different current scales, and find the knee voltage and the dynamic resistance from the slope of the forward curve."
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
      "id": "x2",
      "title": "Characteristic of a Zener diode and its breakdown voltage",
      "aim": "To draw the reverse-bias characteristic of a Zener diode and find its reverse breakdown voltage.",
      "method": [
        "Connect the Zener diode in reverse bias in series with a current-limiting resistor and a variable dc supply, with a voltmeter across the diode and a milliammeter in series.",
        "Increase the supply voltage in small steps, recording the voltage across the diode and the current.",
        "Note the voltage at which the current begins to rise sharply while the diode voltage stays almost constant.",
        "Plot current against reverse voltage and read off the breakdown voltage V_Z."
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
  "revisionChecklist": [
    {
      "id": "rev-01",
      "text": "Energy bands and classification of solids.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Intrinsic and extrinsic semiconductors; mass-action law; conductivity (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "p–n junction formation; depletion region and barrier.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Forward and reverse bias; I–V characteristic; diode circuits (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Half-wave and full-wave rectifiers; average output (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Zener regulator; photodiode, LED, solar cell (NEET/JEE Main).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Logic gates and truth tables (NEET/JEE Main).",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12CurrentElectricity: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-current-electricity",
  "cls": "12",
  "slug": "current-electricity",
  "title": "Current Electricity",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 3 Current Electricity (rationalised)",
    "neetUnit": "Unit 12 Current Electricity",
    "jeeMainUnit": "Unit 12 Current Electricity",
    "jeeAdvancedArea": "Electricity and magnetism — Ohm's law, circuits, Kirchhoff's laws, RC circuits, metre bridge",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "When charges move steadily we have an electric current. This chapter explains current at the level of the electrons in a metal — their drift through a crowded lattice — and from that derives Ohm's law and the meaning of resistivity and its dependence on temperature. It then treats the practical side: combinations of resistors, the emf and internal resistance of cells, electrical power, Kirchhoff's rules for any network, the Wheatstone bridge and the metre bridge, and (for JEE) the charging and discharging of a capacitor through a resistor.",
    "learningOutcomes": [
      "Define current, current density and drift velocity, and relate them.",
      "Derive Ohm's law from the drift model and define resistivity, conductivity and mobility.",
      "Describe how resistivity depends on temperature for metals and semiconductors.",
      "Combine resistors in series and parallel.",
      "Use emf and internal resistance to find terminal voltage, and combine cells.",
      "Calculate electrical power and energy, and the condition for maximum power transfer.",
      "Apply Kirchhoff's junction and loop rules to multi-loop circuits.",
      "Derive the balance condition of the Wheatstone bridge and use the metre bridge.",
      "Analyse charging and discharging of a capacitor through a resistor."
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
      "id": "part-current",
      "title": "Current and Resistance",
      "sectionIds": [
        "electric-current",
        "drift-velocity",
        "ohms-law",
        "temperature-dependence",
        "resistor-combinations"
      ]
    },
    {
      "id": "part-circuits",
      "title": "Cells, Power and Circuits",
      "sectionIds": [
        "emf",
        "cells",
        "power",
        "kirchhoff",
        "wheatstone",
        "rc-circuits"
      ]
    }
  ],
  "notes": [
    {
      "id": "electric-current",
      "heading": "Electric current and current density",
      "body": "Electric current is the rate at which charge flows through a cross-section:\n\n  I = dq/dt (steady current: I = q/t).\n\nThe SI unit is the ampere: 1 A = 1 C s⁻¹. By convention the direction of current is the direction in which positive charge would flow; in a metal the carriers are electrons, which move the opposite way.\n\nCurrent is a scalar: it has a sense along the wire but it does not add like a vector at a junction — the currents into a junction simply add up to the currents out.\n\nThe current density J is the current per unit area perpendicular to the flow, J = I/A (A m⁻²). Unlike current, J⃗ is a vector, pointing along the motion of positive charge.\n\nA steady current needs a closed path (a circuit) and a source of energy, such as a cell, that keeps a potential difference across it. A 1 A current means that about 6.25 × 10¹⁸ electrons pass any cross-section every second.",
      "points": [
        "I = dq/dt; 1 A = 1 C s⁻¹; conventional current is the flow of + charge.",
        "Current is a scalar; current density J⃗ = I/A is a vector.",
        "1 A ≈ 6.25 × 10¹⁸ electrons per second."
      ],
      "formulaRefs": [
        "f-current"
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
      "id": "drift-velocity",
      "heading": "Drift velocity and mobility",
      "body": "The free electrons in a metal move randomly at very high speeds (about 10⁶ m s⁻¹), colliding constantly with the vibrating ions of the lattice. With no field, their average velocity is zero and there is no current.\n\nWhen a field E⃗ is applied, each electron accelerates at a = −eE⃗/m between collisions. A collision randomises its velocity again, so the effect of the field is only a small average velocity superposed on the random motion — the drift velocity:\n\n  v_d = eEτ/m,\n\nwhere τ, the relaxation time, is the average time between collisions (about 10⁻¹⁴ s in a metal). Drift velocities are tiny — a fraction of a millimetre per second — yet a lamp lights at once when switched on, because the field is set up throughout the wire almost instantly and all the electrons start drifting together.\n\nMobility μ is the drift speed per unit field:\n\n  μ = v_d/E = eτ/m (m² V⁻¹ s⁻¹).\n\nDerivation — Current in terms of drift velocity\n1. Let a conductor of cross-section A contain n free electrons per unit volume, each drifting with speed v_d.\n2. In a time Δt the electrons drift a distance v_dΔt, so all those in a length v_dΔt of the wire cross a given section: their number is nAv_dΔt.\n3. Charge crossing: Δq = e × nAv_dΔt.\n4. Current I = Δq/Δt = neAv_d; current density J = I/A = nev_d.\nResult: I = neAv_d; J = nev_d.",
      "points": [
        "v_d = eEτ/m; τ ≈ 10⁻¹⁴ s in metals.",
        "I = neAv_d; J = nev_d.",
        "Mobility μ = v_d/E = eτ/m.",
        "Drift speed ~ 10⁻⁴ m s⁻¹ (a fraction of a mm s⁻¹), but the field (and the current) is set up almost instantly."
      ],
      "figures": [
        {
          "id": "fig-d01-drift",
          "src": "/content/c12-current-electricity/D01-drift.svg",
          "alt": "A section of wire with an electron's zig-zag path made of many short straight segments between collisions with ions. A field E points to the right; superposed on the random motion, the electron slowly drifts to the left, opposite to the field, with drift velocity v_d.",
          "provenance": {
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
        "f-drift",
        "f-mobility"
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
      "id": "ohms-law",
      "heading": "Ohm's law and resistivity",
      "body": "Ohm's law: for a metallic conductor at constant temperature, the current is proportional to the potential difference across it:\n\n  V = IR,\n\nwhere R, the resistance, is constant. Its unit is the ohm (Ω = V A⁻¹).\n\nResistance depends on the size and shape of the conductor and on its material:\n\n  R = ρL/A,\n\nwhere L is the length, A the cross-sectional area, and ρ the resistivity of the material (Ω m). Its reciprocal is the conductivity σ = 1/ρ. Copper has ρ ≈ 1.7 × 10⁻⁸ Ω m; nichrome ≈ 10⁻⁶ Ω m; glass ≈ 10¹² Ω m.\n\nThe microscopic form of Ohm's law is J = σE. Using v_d = eEτ/m in J = nev_d gives\n\n  σ = ne²τ/m, ρ = m/(ne²τ).\n\nStretched wires. If a wire is stretched, its volume stays the same: A = V/L, so R = ρL²/V ∝ L². Doubling the length makes the resistance four times larger.\n\nNon-ohmic devices. Ohm's law is not a law of nature but a property of many materials. A filament lamp's I–V graph curves because the filament heats up; a diode conducts readily in one direction only; some materials (like GaAs) show regions where current falls as voltage rises.\n\nDerivation — Ohm's law from the drift model\n1. A potential difference V across a conductor of length L sets up a field E = V/L.\n2. The drift velocity is v_d = eEτ/m = eVτ/(mL).\n3. I = neAv_d = ne²Aτ V/(mL).\n4. So V = [mL/(ne²τA)] I = IR, with R = (m/ne²τ)(L/A) = ρL/A.\nResult: V = IR with R = ρL/A and ρ = m/(ne²τ), constant if τ and n are constant.",
      "points": [
        "V = IR (ohmic conductors at fixed temperature).",
        "R = ρL/A; σ = 1/ρ = ne²τ/m; J = σE.",
        "Stretched wire (fixed volume): R ∝ L².",
        "Filament lamps and diodes are non-ohmic."
      ],
      "figures": [
        {
          "id": "fig-d02-iv-graphs",
          "src": "/content/c12-current-electricity/D02-iv-graphs.svg",
          "alt": "Current I against voltage V for three devices. A metal resistor at constant temperature gives a straight line through the origin (ohmic). A filament lamp gives a curve that bends towards the voltage axis, because its resistance rises as it heats. A diode passes almost no current until about 0.6 of the range, then the current rises steeply.",
          "provenance": {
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
        "f-ohm",
        "f-resistivity"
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
      "id": "temperature-dependence",
      "heading": "Temperature dependence of resistivity",
      "body": "Metals. As temperature rises, the ions vibrate more, collisions become more frequent and τ falls, while the number of free electrons hardly changes. So the resistivity increases, nearly linearly over a moderate range:\n\n  ρ_T = ρ₀[1 + α(T − T₀)],\n\nwhere α is the temperature coefficient of resistivity (about 4 × 10⁻³ K⁻¹ for copper). The same relation holds for resistance, R_T = R₀[1 + α(T − T₀)], if the dimensional change is ignored. Platinum's steady α makes it good for resistance thermometers.\n\nAlloys such as manganin and constantan have a very small α, so they are used for standard resistors.\n\nSemiconductors. Here n increases rapidly with temperature (more electrons are freed), which far outweighs the fall in τ. Resistivity decreases with temperature: α is negative. Thermistors use this property.\n\nSuperconductors. Some materials lose all resistance below a critical temperature (mercury at 4.2 K).",
      "points": [
        "Metals: ρ_T = ρ₀[1 + α(T − T₀)], α > 0 (τ falls).",
        "Semiconductors: ρ falls with T (n rises), α < 0.",
        "Alloys (manganin, constantan): very small α.",
        "Superconductors: ρ = 0 below a critical temperature."
      ],
      "figures": [
        {
          "id": "fig-d03-rho-temperature",
          "src": "/content/c12-current-electricity/D03-rho-temperature.svg",
          "alt": "Two graphs of resistivity against temperature. Left, a metal: resistivity rises almost linearly with temperature, levelling off to a small residual value near absolute zero. Right, a semiconductor: resistivity is very large at low temperature and falls steeply as temperature rises.",
          "provenance": {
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
        "f-temp-coeff"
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
      "id": "resistor-combinations",
      "heading": "Resistors in series and parallel",
      "body": "Series. The same current flows through each resistor and the potential differences add:\n\n  R = R₁ + R₂ + … .\n\nThe combination is larger than the largest resistor. The voltage divides in proportion to resistance (a potential divider).\n\nParallel. Each resistor has the same potential difference and the currents add:\n\n  1/R = 1/R₁ + 1/R₂ + … .\n\nThe combination is smaller than the smallest resistor. For two resistors, R = R₁R₂/(R₁ + R₂), and the current divides in inverse proportion: I₁ = IR₂/(R₁ + R₂).\n\nReducing networks. Combine series and parallel groups step by step. Points joined by a wire of zero resistance are at the same potential and can be merged. In symmetrical networks, points at equal potential can be joined, or a resistor between two such points removed, without changing anything. n identical resistors R give nR in series and R/n in parallel.",
      "points": [
        "Series: same I; R = ΣR_i; V_i ∝ R_i.",
        "Parallel: same V; 1/R = Σ1/R_i; I_i ∝ 1/R_i.",
        "Two in parallel: R₁R₂/(R₁ + R₂).",
        "Use equal-potential points and symmetry for networks."
      ],
      "figures": [
        {
          "id": "fig-d04-resistor-combinations",
          "src": "/content/c12-current-electricity/D04-resistor-combinations.svg",
          "alt": "Left: three resistors R₁, R₂ and R₃ joined end to end in series; the same current flows through each and the resistances add. Right: three resistors connected in parallel between two junctions; each has the same potential difference and the reciprocals of the resistances add.",
          "provenance": {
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
        "f-series-r",
        "f-parallel-r"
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
      "id": "emf",
      "heading": "Emf and internal resistance",
      "body": "A cell drives charge round a circuit by doing work on it through chemical reactions. The electromotive force (emf) E is the work done by the cell per unit charge in carrying charge from its negative to its positive terminal inside the cell. Despite the name it is not a force; it is measured in volts.\n\nEvery real cell has an internal resistance r, the resistance of its electrolyte and electrodes. When the cell supplies a current I through an external resistance R:\n\n  I = E/(R + r), V = E − Ir,\n\nwhere V is the terminal potential difference, the voltage across the external circuit.\n\n- Open circuit (I = 0): V = E. A high-resistance voltmeter across an isolated cell reads its emf.\n- Short circuit (R = 0): I = E/r, the largest current the cell can give.\n- A graph of V against I is a straight line of intercept E and slope −r.\n\nWhile a cell is being charged (current forced in at its positive terminal), V = E + Ir: the terminal voltage exceeds the emf.",
      "points": [
        "Emf = work per unit charge by the cell (volts).",
        "I = E/(R + r); V = E − Ir (discharging), E + Ir (charging).",
        "Open circuit V = E; short-circuit current E/r.",
        "V–I line: intercept E, slope −r."
      ],
      "figures": [
        {
          "id": "fig-d05-terminal-voltage",
          "src": "/content/c12-current-electricity/D05-terminal-voltage.svg",
          "alt": "Graph of terminal potential difference V against the current I drawn from a cell: a straight line falling from V = E at zero current (open circuit) to V = 0 at the short-circuit current E/r. The slope of the line is −r, the internal resistance.",
          "provenance": {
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
        "f-terminal"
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
      "id": "cells",
      "heading": "Combinations of cells",
      "body": "Series. Cells joined positive to negative add their emfs and their internal resistances:\n\n  E_eq = E₁ + E₂ + …, r_eq = r₁ + r₂ + … .\n\nA cell connected the wrong way round subtracts its emf (but still adds its internal resistance).\n\nParallel. For cells with emfs E₁, E₂ and internal resistances r₁, r₂ connected positive to positive:\n\n  E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), r_eq = r₁r₂/(r₁ + r₂).\n\nFor n identical cells in parallel, E_eq = E and r_eq = r/n: the emf is unchanged but the cells can deliver more current.\n\nMixed grouping. With N identical cells arranged as m rows in parallel, each row containing n cells in series (N = mn), the current through an external R is I = nE/(R + nr/m). It is greatest when the internal resistance of the battery equals the external resistance, nr/m = R.",
      "points": [
        "Series: E and r add (a reversed cell subtracts its E).",
        "Parallel: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂); r_eq = r₁r₂/(r₁ + r₂).",
        "n identical in parallel: E, r/n.",
        "Mixed grouping: current greatest when nr/m = R."
      ],
      "formulaRefs": [
        "f-cells"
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
      "id": "power",
      "heading": "Electrical power and energy",
      "body": "When charge q falls through a potential difference V, the field does work qV on it. In a resistor this energy is passed to the lattice by collisions and appears as heat (Joule heating). The rate of energy conversion — the power — is\n\n  P = VI = I²R = V²/R.\n\nThe energy converted in time t is W = Pt. The commercial unit is the kilowatt hour: 1 kWh = 3.6 × 10⁶ J.\n\nWhich form to use. For resistors in series (same I), P = I²R: the larger resistor dissipates more. In parallel (same V), P = V²/R: the smaller resistor dissipates more. A bulb rated 100 W at 220 V has R = V²/P = 484 Ω; on 110 V it gives a quarter of its rated power (if R stays the same).\n\nMaximum power transfer. A source of emf E and internal resistance r delivers power P = E²R/(R + r)² to an external resistance R. This is greatest when R = r:\n\n  P_max = E²/(4r),\n\nand the efficiency is then only 50%. Power lines and household supplies run far from this condition (R ≫ r) to keep efficiency high.\n\nTransmission. Power P sent at voltage V needs current P/V, so the loss in cables of resistance R_c is (P/V)²R_c. High-voltage transmission cuts losses.",
      "points": [
        "P = VI = I²R = V²/R; 1 kWh = 3.6 MJ.",
        "Series: larger R dissipates more; parallel: smaller R dissipates more.",
        "Maximum power when R = r: P_max = E²/4r (50% efficiency).",
        "Transmission loss = (P/V)²R_c — use high voltage."
      ],
      "formulaRefs": [
        "f-power",
        "f-max-power"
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
      "id": "kirchhoff",
      "heading": "Kirchhoff's rules",
      "body": "Circuits that cannot be reduced to series and parallel groups are solved with Kirchhoff's rules.\n\nJunction rule (conservation of charge): at any junction, the total current flowing in equals the total current flowing out, ΣI = 0 (counting currents in as positive and currents out as negative).\n\nLoop rule (conservation of energy): round any closed loop, the algebraic sum of the changes in potential is zero, ΣΔV = 0.\n\nSign conventions for the loop rule, going round in a chosen direction:\n- Through a resistor in the direction of the assumed current: −IR; against it: +IR.\n- Through a cell from − to +: +E; from + to −: −E.\n\nMethod:\n1. Mark a current (with an assumed direction) in each branch; use the junction rule to reduce the number of unknowns.\n2. Write the loop rule for enough independent loops.\n3. Solve. A negative answer simply means that the current flows opposite to the direction assumed.\n\nEquivalently, one can choose one junction as zero potential and write the junction rule in terms of the unknown potentials of the other junctions (nodal analysis), which often needs fewer equations.",
      "points": [
        "Junction rule: ΣI_in = ΣI_out (charge conservation).",
        "Loop rule: ΣΔV = 0 round any loop (energy conservation).",
        "−IR along the assumed current; +E from − to + through a cell.",
        "A negative answer means the current flows the other way."
      ],
      "figures": [
        {
          "id": "fig-d06-kirchhoff-circuit",
          "src": "/content/c12-current-electricity/D06-kirchhoff-circuit.svg",
          "alt": "A two-loop circuit. The left branch has a 10 V cell and a 2 Ω resistor; the middle branch has a 3 Ω resistor; the right branch has a 4 V cell and a 1 Ω resistor. All three branches join a top junction A and a bottom junction B. Both cells have their positive terminals towards A. Assumed currents I₁ and I₂ flow up the outer branches and I₃ flows down the middle.",
          "provenance": {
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
        "f-kirchhoff"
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
      "id": "wheatstone",
      "heading": "Wheatstone bridge and metre bridge",
      "body": "A Wheatstone bridge is four resistors P, Q, R and S arranged in a loop ABCD, with a cell across one diagonal (A to C) and a galvanometer across the other (B to D). The bridge is balanced when no current flows through the galvanometer, which happens when\n\n  P/Q = R/S.\n\nAt balance the galvanometer branch can be removed (or replaced by any resistance) without changing the other currents — a useful shortcut in network problems.\n\nMetre bridge. This is a practical Wheatstone bridge in which two of the resistors are the two parts of a uniform wire, 1 m long, stretched along a metre scale. An unknown resistance X sits in the left gap and a known resistance R in the right gap. A jockey is slid along the wire until the galvanometer shows no deflection, at a balance length l from the left end. Since the resistance of a uniform wire is proportional to its length,\n\n  X/R = l/(100 − l) (l in cm).\n\nFor best accuracy R is chosen so that the balance point is near the middle of the wire. Interchanging X and R and averaging the two results cancels end errors (extra resistance at the ends of the wire and the connecting strips).\n\nDerivation — Balance condition of the Wheatstone bridge\n1. Let the bridge have P from A to B, Q from B to C, R from A to D and S from D to C, with the galvanometer between B and D.\n2. At balance no current flows through the galvanometer, so B and D are at the same potential, and the same current I₁ flows through P and Q while I₂ flows through R and S.\n3. Equal drops from A: I₁P = I₂R. Equal drops to C: I₁Q = I₂S.\n4. Dividing: P/Q = R/S.\nResult: Balanced bridge: P/Q = R/S; no current in the galvanometer branch.",
      "points": [
        "Balance: P/Q = R/S; galvanometer branch carries no current.",
        "Metre bridge: X/R = l/(100 − l).",
        "Balance point near the middle gives the best accuracy.",
        "Interchange X and R and average to cancel end errors."
      ],
      "figures": [
        {
          "id": "fig-d07-metre-bridge",
          "src": "/content/c12-current-electricity/D07-metre-bridge.svg",
          "alt": "A metre bridge: a uniform wire AB one metre long along a scale, with a thick metal strip above it containing two gaps. The unknown resistance X sits in the left gap and a known resistance R in the right gap. A galvanometer connects the middle of the strip to a jockey touching the wire at D, a distance l from A. A cell connects A to B. At balance, X/R = l/(100 − l).",
          "provenance": {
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
        "f-wheatstone"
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
      "id": "rc-circuits",
      "heading": "RC circuits",
      "body": "When a capacitor is connected to a cell through a resistor, it does not charge instantly; the current is limited by the resistor.\n\nCharging (cell of emf E, resistance R, capacitance C, starting uncharged):\n\n  q = CE(1 − e^(−t/RC)), I = (E/R)e^(−t/RC).\n\nDischarging (initial charge Q₀, through R):\n\n  q = Q₀e^(−t/RC), I = (Q₀/RC)e^(−t/RC).\n\nThe product τ = RC is the time constant (it has the dimensions of time: Ω × F = s). After one time constant a charging capacitor reaches 63% of its final charge, and a discharging one falls to 37%. After about 5τ the process is practically complete. The half-life of discharge is τ ln 2 ≈ 0.69τ.\n\nTwo limits are useful in circuit problems: just after switching, an uncharged capacitor behaves like a plain wire (its voltage cannot change instantly); in the steady state, a capacitor carries no current and behaves like a break in the circuit.\n\nEnergy: in charging, the cell supplies QE = CE², the capacitor stores ½CE², and the resistor dissipates the other ½CE² — whatever the value of R.\n\nDerivation — Charging a capacitor through a resistor\n1. Loop rule at time t, with charge q on the capacitor and current I = dq/dt: E − IR − q/C = 0.\n2. Rearrange: dq/dt = (CE − q)/(RC), so dq/(CE − q) = dt/(RC).\n3. Integrate from q = 0 at t = 0: −ln[(CE − q)/CE] = t/RC.\n4. q = CE(1 − e^(−t/RC)); differentiating, I = (E/R)e^(−t/RC).\nResult: q = CE(1 − e^(−t/RC)), I = (E/R)e^(−t/RC); τ = RC.",
      "points": [
        "Charging: q = CE(1 − e^(−t/RC)); discharging: q = Q₀e^(−t/RC).",
        "τ = RC: 63% charged (or 37% left) after one τ; half-life 0.69τ.",
        "t = 0: uncharged capacitor acts as a wire; steady state: as a break.",
        "Charging dissipates ½CE² in R, whatever R is."
      ],
      "figures": [
        {
          "id": "fig-d08-rc-curves",
          "src": "/content/c12-current-electricity/D08-rc-curves.svg",
          "alt": "Charge against time for a capacitor in an RC circuit. While charging, the charge rises from zero towards its final value CE, reaching 63% after one time constant RC. While discharging, the charge falls exponentially from its initial value, to 37% after one time constant. Both curves are practically complete after five time constants.",
          "provenance": {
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
        "f-rc"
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
      "text": "I = dq/dt; current density J = I/A is a vector.",
      "ref": "electric-current",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I = neAv_d; v_d = eEτ/m — drift is only ~ 10⁻⁴ m s⁻¹.",
      "ref": "drift-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Mobility μ = v_d/E = eτ/m.",
      "ref": "drift-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "V = IR; R = ρL/A; ρ = m/(ne²τ).",
      "ref": "ohms-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stretched wire (same volume): R ∝ L².",
      "ref": "ohms-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Metals: ρ rises with T (α > 0); semiconductors: ρ falls (α < 0).",
      "ref": "temperature-dependence",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series: R adds; parallel: 1/R adds.",
      "ref": "resistor-combinations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "V = E − Ir; open circuit V = E; short circuit I = E/r.",
      "ref": "emf",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Charging a cell: V = E + Ir.",
      "ref": "emf",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cells in parallel: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂).",
      "ref": "cells",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "P = VI = I²R = V²/R; 1 kWh = 3.6 MJ.",
      "ref": "power",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Maximum power E²/4r when R = r (efficiency 50%).",
      "ref": "power",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Junction rule ΣI = 0; loop rule ΣΔV = 0.",
      "ref": "kirchhoff",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Balanced bridge P/Q = R/S; metre bridge X/R = l/(100 − l).",
      "ref": "wheatstone",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "RC: q = CE(1 − e^(−t/RC)); τ = RC; 63% in one τ.",
      "ref": "rc-circuits",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "At t = 0 an uncharged capacitor acts as a wire; in steady state as a break.",
      "ref": "rc-circuits",
      "provenance": {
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
      "id": "f-current",
      "label": "Current and current density",
      "expression": "I = dq/dt; J = I/A",
      "variables": [
        {
          "symbol": "I",
          "name": "current",
          "unit": "A",
          "dimension": "[A]"
        },
        {
          "symbol": "q",
          "name": "charge",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "J",
          "name": "current density",
          "unit": "A m⁻²",
          "dimension": "[A L-2]"
        }
      ],
      "conditions": [
        "conventional current = flow of + charge"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "treating current as a vector"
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
      "id": "f-drift",
      "label": "Drift velocity",
      "expression": "I = neAv_d; v_d = eEτ/m; J = nev_d",
      "variables": [
        {
          "symbol": "n",
          "name": "free electrons per m³",
          "unit": "m⁻³",
          "dimension": "[L-3]"
        },
        {
          "symbol": "v_d",
          "name": "drift speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "τ",
          "name": "relaxation time",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "steady current"
      ],
      "derivedFrom": "Charge crossing a section in time Δt",
      "commonMistakes": [
        "confusing drift speed with the speed of the signal"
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
      "id": "f-mobility",
      "label": "Mobility",
      "expression": "μ = v_d/E = eτ/m",
      "variables": [
        {
          "symbol": "μ",
          "name": "mobility",
          "unit": "m² V⁻¹ s⁻¹",
          "dimension": "[M-1 T2 A]"
        }
      ],
      "conditions": [
        "per unit field"
      ],
      "derivedFrom": "v_d = eEτ/m",
      "commonMistakes": [
        "using v_d/V instead of v_d/E"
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
      "id": "f-ohm",
      "label": "Ohm's law",
      "expression": "V = IR",
      "variables": [
        {
          "symbol": "V",
          "name": "potential difference",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "R",
          "name": "resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "ohmic conductor, fixed temperature"
      ],
      "derivedFrom": "Drift model with constant τ",
      "commonMistakes": [
        "applying it to diodes and filaments"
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
      "id": "f-resistivity",
      "label": "Resistance and resistivity",
      "expression": "R = ρL/A; σ = 1/ρ = ne²τ/m; stretched wire R ∝ L²",
      "variables": [
        {
          "symbol": "ρ",
          "name": "resistivity",
          "unit": "Ω m",
          "dimension": "[M L3 T-3 A-2]"
        },
        {
          "symbol": "L",
          "name": "length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "A",
          "name": "area",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "uniform conductor"
      ],
      "derivedFrom": "R from the drift model",
      "commonMistakes": [
        "forgetting that A changes when a wire is stretched"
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
      "id": "f-temp-coeff",
      "label": "Temperature coefficient",
      "expression": "ρ_T = ρ₀[1 + α(T − T₀)]",
      "variables": [
        {
          "symbol": "α",
          "name": "temperature coefficient",
          "unit": "K⁻¹",
          "dimension": "[K-1]"
        },
        {
          "symbol": "T",
          "name": "temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "moderate temperature range"
      ],
      "derivedFrom": "Experiment (τ falls with T)",
      "commonMistakes": [
        "using α for large temperature ranges"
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
      "id": "f-series-r",
      "label": "Resistors in series",
      "expression": "R = R₁ + R₂ + …; same I",
      "variables": [
        {
          "symbol": "R_i",
          "name": "individual resistances",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "end-to-end"
      ],
      "derivedFrom": "Voltages add",
      "commonMistakes": [
        "using the reciprocal rule"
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
      "id": "f-parallel-r",
      "label": "Resistors in parallel",
      "expression": "1/R = 1/R₁ + 1/R₂ + …; same V",
      "variables": [
        {
          "symbol": "R_i",
          "name": "individual resistances",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "across the same two points"
      ],
      "derivedFrom": "Currents add",
      "commonMistakes": [
        "adding parallel resistances"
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
      "id": "f-terminal",
      "label": "Terminal voltage",
      "expression": "I = E/(R + r); V = E − Ir (charging: E + Ir)",
      "variables": [
        {
          "symbol": "E",
          "name": "emf",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "r",
          "name": "internal resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "steady current"
      ],
      "derivedFrom": "Loop rule with internal resistance",
      "commonMistakes": [
        "taking the terminal voltage equal to the emf under load"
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
      "id": "f-cells",
      "label": "Combinations of cells",
      "expression": "series: ΣE, Σr; parallel: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), r_eq = r₁r₂/(r₁ + r₂)",
      "variables": [
        {
          "symbol": "E_eq",
          "name": "equivalent emf",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "like terminals together for parallel"
      ],
      "derivedFrom": "Kirchhoff's rules",
      "commonMistakes": [
        "adding emfs of cells in parallel"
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
      "id": "f-power",
      "label": "Electrical power",
      "expression": "P = VI = I²R = V²/R; W = Pt",
      "variables": [
        {
          "symbol": "P",
          "name": "power",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "any device (VI); resistors (I²R, V²/R)"
      ],
      "derivedFrom": "Work qV per unit time",
      "commonMistakes": [
        "using V²/R for series resistors with unequal voltages"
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
      "id": "f-max-power",
      "label": "Maximum power transfer",
      "expression": "P = E²R/(R + r)²; maximum E²/4r at R = r",
      "variables": [
        {
          "symbol": "P_max",
          "name": "maximum power",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "fixed E and r"
      ],
      "derivedFrom": "dP/dR = 0",
      "commonMistakes": [
        "assuming maximum power means maximum efficiency"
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
      "id": "f-kirchhoff",
      "label": "Kirchhoff's rules",
      "expression": "ΣI = 0 at a junction; ΣΔV = 0 round a loop",
      "variables": [
        {
          "symbol": "I",
          "name": "branch currents",
          "unit": "A",
          "dimension": "[A]"
        }
      ],
      "conditions": [
        "steady currents"
      ],
      "derivedFrom": "Conservation of charge and energy",
      "commonMistakes": [
        "inconsistent sign conventions within one loop"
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
      "id": "f-wheatstone",
      "label": "Wheatstone and metre bridge",
      "expression": "balance: P/Q = R/S; metre bridge X/R = l/(100 − l)",
      "variables": [
        {
          "symbol": "l",
          "name": "balance length",
          "unit": "cm",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "galvanometer current zero"
      ],
      "derivedFrom": "Equal potentials at B and D",
      "commonMistakes": [
        "measuring l from the wrong end"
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
      "id": "f-rc",
      "label": "RC circuits",
      "expression": "charging q = CE(1 − e^(−t/RC)); discharging q = Q₀e^(−t/RC); τ = RC",
      "variables": [
        {
          "symbol": "τ",
          "name": "time constant",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "C",
          "name": "capacitance",
          "unit": "F",
          "dimension": "[M-1 L-2 T4 A2]"
        }
      ],
      "conditions": [
        "ideal capacitor and resistor"
      ],
      "derivedFrom": "Loop rule E − IR − q/C = 0",
      "commonMistakes": [
        "using RC as the time to charge fully"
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
      "id": "g-current",
      "title": "G1 — Current, drift, resistance",
      "formulaIds": [
        "f-current",
        "f-drift",
        "f-mobility",
        "f-ohm",
        "f-resistivity",
        "f-temp-coeff"
      ]
    },
    {
      "id": "g-networks",
      "title": "G2 — Resistor networks, Kirchhoff, bridges",
      "formulaIds": [
        "f-series-r",
        "f-parallel-r",
        "f-kirchhoff",
        "f-wheatstone"
      ]
    },
    {
      "id": "g-cells",
      "title": "G3 — Cells, power, RC circuits",
      "formulaIds": [
        "f-terminal",
        "f-cells",
        "f-power",
        "f-max-power",
        "f-rc"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-current",
    "f-drift",
    "f-ohm",
    "f-resistivity",
    "f-temp-coeff",
    "f-series-r",
    "f-parallel-r",
    "f-terminal"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A steady current of 2 A flows for 5 minutes. How much charge passes, and how many electrons is that?",
      "steps": [
        "Given: I = 2 A; t = 300 s",
        "Required: q, n",
        "Principle: q = It; n = q/e. — Steady current: charge = current × time.",
        "q = 2 × 300 = 600 C.",
        "n = 600/1.6 × 10⁻¹⁹ = 3.75 × 10²¹ electrons.",
        "Alternative: Ampere-hours: 2 A × (5/60) h = 0.167 A h = 600 C.",
        "Trap: Using t = 5 instead of 300 s."
      ],
      "answer": "600 C (3.75 × 10²¹ electrons)",
      "answerUnit": "C",
      "formulaRefs": [
        "f-current"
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
      "problem": "A copper wire of cross-section 1 mm² carries 1.7 A. Copper has 8.5 × 10²⁸ free electrons per m³. Find the drift speed.",
      "steps": [
        "Given: I = 1.7 A; A = 1 × 10⁻⁶ m²; n = 8.5 × 10²⁸ m⁻³",
        "Required: v_d",
        "Principle: I = neAv_d. — Relates the current to the electrons' average motion.",
        "neA = 8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶ = 1.36 × 10⁴ C m⁻¹.",
        "v_d = 1.7/1.36 × 10⁴ = 1.25 × 10⁻⁴ m s⁻¹.",
        "Alternative: An electron would take over two hours to drift 1 m — yet the lamp lights at once.",
        "Trap: Leaving the area in mm²."
      ],
      "answer": "1.25 × 10⁻⁴ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-drift"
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
      "problem": "Find the resistance of a copper wire 10 m long with cross-section 1 mm². (ρ = 1.7 × 10⁻⁸ Ω m)",
      "steps": [
        "Given: L = 10 m; A = 1 × 10⁻⁶ m²; ρ = 1.7 × 10⁻⁸ Ω m",
        "Required: R",
        "Principle: R = ρL/A. — Uniform conductor.",
        "R = 1.7 × 10⁻⁸ × 10/10⁻⁶.",
        "R = 0.17 Ω.",
        "Alternative: A nichrome wire of the same size (ρ ≈ 10⁻⁶ Ω m) would have about 10 Ω.",
        "Trap: Taking 1 mm² as 10⁻³ m²."
      ],
      "answer": "0.17 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-resistivity"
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
      "problem": "A wire of resistance 5 Ω is stretched uniformly to twice its length. Find its new resistance.",
      "steps": [
        "Given: R₀ = 5 Ω; L → 2L",
        "Required: R",
        "Principle: Volume constant ⇒ R ∝ L². — Stretching halves the area as it doubles the length.",
        "L doubles and A halves, so R = ρ(2L)/(A/2) = 4ρL/A.",
        "R = 4 × 5 = 20 Ω.",
        "Alternative: In terms of radius: R ∝ 1/r⁴ at constant volume; halving the area means r → r/√2.",
        "Trap: Doubling R only (10 Ω)."
      ],
      "answer": "20 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-resistivity"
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
      "id": "se-05",
      "level": "jee-main",
      "problem": "Estimate the relaxation time of conduction electrons in copper. (ρ = 1.7 × 10⁻⁸ Ω m, n = 8.5 × 10²⁸ m⁻³)",
      "steps": [
        "Given: ρ = 1.7 × 10⁻⁸ Ω m; n = 8.5 × 10²⁸ m⁻³; mₑ = 9.1 × 10⁻³¹ kg",
        "Required: τ",
        "Principle: ρ = m/(ne²τ) ⇒ τ = m/(ne²ρ). — Drift model of resistivity.",
        "ne²ρ = 8.5 × 10²⁸ × 2.56 × 10⁻³⁸ × 1.7 × 10⁻⁸ = 3.70 × 10⁻¹⁷.",
        "τ = 9.1 × 10⁻³¹/3.70 × 10⁻¹⁷ ≈ 2.46 × 10⁻¹⁴ s.",
        "Alternative: Mobility μ = eτ/m ≈ 4.3 × 10⁻³ m² V⁻¹ s⁻¹.",
        "Trap: Forgetting to square e."
      ],
      "answer": "2.46 × 10⁻¹⁴ s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-resistivity",
        "f-drift"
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
      "level": "board",
      "problem": "A copper coil has resistance 10 Ω at 20 °C. Find its resistance at 70 °C. (α = 4 × 10⁻³ °C⁻¹)",
      "steps": [
        "Given: R₀ = 10 Ω at 20 °C; α = 4 × 10⁻³ °C⁻¹; ΔT = 50 °C",
        "Required: R",
        "Principle: R = R₀(1 + αΔT). — Metal: resistance rises linearly over moderate ranges.",
        "αΔT = 4 × 10⁻³ × 50 = 0.2.",
        "R = 10 × 1.2 = 12 Ω.",
        "Alternative: The coil can be used as a thermometer: each ohm of increase means 25 °C.",
        "Trap: Using 70 °C instead of the temperature change."
      ],
      "answer": "12 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-temp-coeff"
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
      "problem": "Resistors of 6 Ω and 3 Ω in parallel are connected in series with a 4 Ω resistor across a 12 V supply. Find the current in the 3 Ω resistor.",
      "steps": [
        "Given: 6 Ω ∥ 3 Ω; in series with 4 Ω; V = 12 V",
        "Required: I₃",
        "Principle: Reduce, then divide the current. — Parallel branches share the same voltage.",
        "6 ∥ 3 = 2 Ω; total R = 2 + 4 = 6 Ω; I = 12/6 = 2 A.",
        "Voltage across the parallel pair = 2 × 2 = 4 V.",
        "I₃ = 4/3 ≈ 1.33 A (and 0.67 A through 6 Ω).",
        "Alternative: Current division: I₃ = I × 6/(6 + 3) = 2 × 2/3 = 1.33 A.",
        "Trap: Giving the larger current to the larger resistor."
      ],
      "answer": "1.33 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-series-r",
        "f-parallel-r",
        "f-ohm"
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
      "level": "neet",
      "problem": "A cell of emf 12 V and internal resistance 0.5 Ω is connected to a 5.5 Ω resistor. Find the terminal voltage.",
      "steps": [
        "Given: E = 12 V; r = 0.5 Ω; R = 5.5 Ω",
        "Required: V",
        "Principle: I = E/(R + r); V = E − Ir. — Some emf is used inside the cell.",
        "I = 12/(5.5 + 0.5) = 2 A.",
        "V = 12 − 2 × 0.5 = 11 V (= IR = 2 × 5.5).",
        "Alternative: The 'lost volts' Ir = 1 V.",
        "Trap: Answering 12 V (the emf)."
      ],
      "answer": "11 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-terminal"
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
      "id": "se-09",
      "level": "jee-main",
      "problem": "A cell drives 1.0 A through a 2 Ω resistor and 0.5 A through a 5 Ω resistor. Find its internal resistance and emf.",
      "steps": [
        "Given: 1.0 A through 2 Ω; 0.5 A through 5 Ω",
        "Required: r, E",
        "Principle: E = I(R + r) for both. — Two equations, two unknowns.",
        "1.0(2 + r) = 0.5(5 + r).",
        "2 + r = 2.5 + 0.5r ⇒ 0.5r = 0.5 ⇒ r = 1 Ω.",
        "E = 1.0 × (2 + 1) = 3 V.",
        "Alternative: Terminal voltages 2 V and 2.5 V: the V–I line has slope −(0.5 V/0.5 A) = −1 Ω.",
        "Trap: Ignoring r and taking E as one of the terminal voltages."
      ],
      "answer": "1 Ω; E = 3 V",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-terminal"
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
      "problem": "Four cells, each of emf 1.5 V and internal resistance 0.5 Ω, are connected in series to a 4 Ω resistor. Find the current.",
      "steps": [
        "Given: 4 cells: 1.5 V, 0.5 Ω each; R = 4 Ω",
        "Required: I",
        "Principle: Series cells: emfs and internal resistances add. — All cells aid each other.",
        "E = 4 × 1.5 = 6 V; r = 4 × 0.5 = 2 Ω.",
        "I = 6/(4 + 2) = 1 A.",
        "Alternative: In parallel the four cells would give 1.5/(4 + 0.125) ≈ 0.36 A.",
        "Trap: Forgetting the internal resistances."
      ],
      "answer": "1 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-cells"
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
      "problem": "Cells of emf 2 V (r = 1 Ω) and 4 V (r = 2 Ω) are connected in parallel, positive to positive. Find the emf and internal resistance of the combination.",
      "steps": [
        "Given: E₁ = 2 V, r₁ = 1 Ω; E₂ = 4 V, r₂ = 2 Ω",
        "Required: E_eq, r_eq",
        "Principle: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂); r_eq = r₁r₂/(r₁ + r₂). — Thevenin equivalent of two sources in parallel.",
        "E_eq = (2 × 2 + 4 × 1)/(1 + 2) = 8/3 ≈ 2.67 V.",
        "r_eq = 1 × 2/3 ≈ 0.67 Ω.",
        "Alternative: Open-circuit loop: current (4 − 2)/3 A circulates; terminal V = 4 − (2/3) × 2 = 2.67 V.",
        "Trap: Averaging the emfs to 3 V."
      ],
      "answer": "2.67 V; r_eq ≈ 0.67 Ω",
      "answerUnit": "V",
      "formulaRefs": [
        "f-cells"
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
      "problem": "A bulb is rated 100 W, 220 V. Find its resistance and the current it draws at the rated voltage.",
      "steps": [
        "Given: P = 100 W; V = 220 V",
        "Required: R, I",
        "Principle: P = V²/R; I = P/V. — Rated values apply at rated voltage.",
        "R = V²/P = 48 400/100 = 484 Ω.",
        "I = 100/220 ≈ 0.45 A.",
        "Alternative: Check: I²R = 0.2066 × 484 ≈ 100 W.",
        "Trap: Using P = VI with the wrong V."
      ],
      "answer": "484 Ω; I ≈ 0.45 A",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-power"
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
      "id": "se-13",
      "level": "jee-main",
      "problem": "A battery has emf 10 V and internal resistance 2 Ω. What external resistance draws the most power, and what is that power?",
      "steps": [
        "Given: E = 10 V; r = 2 Ω",
        "Required: R, P_max",
        "Principle: Maximum power transfer: R = r; P_max = E²/4r. — P = E²R/(R + r)² peaks at R = r.",
        "R = r = 2 Ω.",
        "P_max = 100/(4 × 2) = 12.5 W.",
        "Alternative: Check: I = 10/4 = 2.5 A; I²R = 6.25 × 2 = 12.5 W.",
        "Trap: Choosing R = 0 (that gives maximum current but zero power in R)."
      ],
      "answer": "12.5 W at R = 2 Ω",
      "answerUnit": "W",
      "formulaRefs": [
        "f-max-power"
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
      "problem": "In the circuit shown, a 10 V cell with a 2 Ω resistor, a 3 Ω resistor and a 4 V cell with a 1 Ω resistor are connected in parallel between junctions A and B, both cells with their positive terminals towards A. Find the current in the 3 Ω resistor.",
      "steps": [
        "Given: 10 V, 2 Ω; 3 Ω; 4 V, 1 Ω",
        "Required: I₃",
        "Principle: Junction rule at A with potential V_A (V_B = 0). — Nodal analysis needs only one unknown here.",
        "Currents into A: (10 − V)/2 and (4 − V)/1; out of A through 3 Ω: V/3.",
        "(10 − V)/2 + (4 − V) = V/3 ⇒ 9 = V(1/2 + 1 + 1/3) = 11V/6 ⇒ V = 54/11 ≈ 4.91 V.",
        "I₃ = V/3 ≈ 1.64 A (from A to B). I₁ = 2.55 A up the left branch; I₂ = −0.91 A, i.e. 0.91 A flows down through the 4 V cell, charging it.",
        "Alternative: Loop equations give the same result: 10 = 2I₁ + 3(I₁ + I₂) and 4 = I₂ + 3(I₁ + I₂).",
        "Trap: Panicking at the negative I₂ — it simply flows the other way."
      ],
      "answer": "1.64 A from A to B",
      "answerUnit": "A",
      "formulaRefs": [
        "f-kirchhoff"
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
      "level": "neet",
      "problem": "In a metre bridge, an unknown resistance X is in the left gap and 3 Ω in the right gap. The balance point is 40 cm from the left end. Find X.",
      "steps": [
        "Given: R = 3 Ω; l = 40 cm",
        "Required: X",
        "Principle: X/R = l/(100 − l). — Wire resistance ∝ length.",
        "X/3 = 40/60.",
        "X = 2 Ω.",
        "Alternative: If X and R are interchanged, balance moves to 60 cm.",
        "Trap: Writing X/R = (100 − l)/l."
      ],
      "answer": "2 Ω",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-wheatstone"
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
      "problem": "A 2 μF capacitor is charged through a 1 MΩ resistor from a 10 V cell. Find the charge after 2 s.",
      "steps": [
        "Given: C = 2 × 10⁻⁶ F; R = 10⁶ Ω; E = 10 V; t = 2 s",
        "Required: q",
        "Principle: q = CE(1 − e^(−t/RC)). — RC charging.",
        "τ = RC = 2 s, so t = τ.",
        "q = 20 μC × (1 − e⁻¹) = 20 × 0.632 ≈ 12.6 μC.",
        "Alternative: The current at that moment is (E/R)e⁻¹ = 3.7 μA.",
        "Trap: Assuming the capacitor is fully charged after one time constant."
      ],
      "answer": "12.6 μC",
      "answerUnit": "μC",
      "formulaRefs": [
        "f-rc"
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
      "problem": "A 5 μF capacitor charged to 100 V discharges through a 2 MΩ resistor. How long does it take for the stored energy to fall to a quarter of its initial value?",
      "steps": [
        "Given: C = 5 μF; R = 2 MΩ; V₀ = 100 V",
        "Required: t",
        "Principle: U ∝ q², and q = Q₀e^(−t/RC). — A quarter of the energy means half the charge.",
        "τ = RC = 2 × 10⁶ × 5 × 10⁻⁶ = 10 s.",
        "U ∝ e^(−2t/τ); U/U₀ = ¼ ⇒ q/Q₀ = ½ ⇒ t = τ ln 2.",
        "t = 10 × 0.693 ≈ 6.93 s.",
        "Alternative: The energy itself decays with time constant τ/2 = 5 s: t = 5 ln 4 = 6.93 s.",
        "Trap: Setting q/Q₀ = ¼ (that would take 13.9 s)."
      ],
      "answer": "6.93 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-rc"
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
      "question": "The SI unit of resistivity is",
      "options": [
        "Ω m",
        "Ω m⁻¹",
        "Ω",
        "S m⁻¹"
      ],
      "correctIndex": 0,
      "solution": "From R = ρL/A, ρ = RA/L has unit Ω × m²/m = Ω m. (S m⁻¹ is the unit of conductivity.)",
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
      "question": "Resistors of 2 Ω, 3 Ω and 6 Ω are connected in parallel. The equivalent resistance is",
      "options": [
        "0.5 Ω",
        "1 Ω",
        "11 Ω",
        "6 Ω"
      ],
      "correctIndex": 1,
      "solution": "1/R = 1/2 + 1/3 + 1/6 = 1 ⇒ R = 1 Ω, smaller than the smallest resistor.",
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
      "question": "If the current in a given wire is doubled, the drift speed of its electrons",
      "options": [
        "is unchanged",
        "becomes four times",
        "doubles",
        "halves"
      ],
      "correctIndex": 2,
      "solution": "I = neAv_d with n, e and A fixed, so v_d ∝ I: it doubles.",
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
      "question": "Assertion (A): The resistance of a metal wire increases as its temperature rises.\n\nReason (R): At higher temperature the ions vibrate more, so electrons collide more often and the relaxation time falls.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "ρ = m/(ne²τ); in a metal n hardly changes but τ falls with temperature, so ρ and R rise. Both true; the reason explains the assertion.",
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
      "question": "A 60 W lamp runs for 5 hours. The energy used is",
      "options": [
        "0.3 kWh",
        "300 kWh",
        "1.2 kWh",
        "0.06 kWh"
      ],
      "correctIndex": 0,
      "solution": "Energy = Pt = 60 W × 5 h = 300 W h = 0.3 kWh.",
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
      "question": "A wire of resistance R is cut into four equal parts, which are then connected in parallel. The resistance of the combination is",
      "options": [
        "R",
        "R/16",
        "R/4",
        "4R"
      ],
      "correctIndex": 1,
      "solution": "Each part has R/4. Four of them in parallel: (R/4)/4 = R/16.",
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
      "id": "dpp-p07",
      "number": 7,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A cell of emf 2 V and internal resistance 0.1 Ω is connected to a 3.9 Ω resistor. The current is",
      "options": [
        "0.05 A",
        "2 A",
        "0.5 A",
        "20 A"
      ],
      "correctIndex": 2,
      "solution": "I = E/(R + r) = 2/(3.9 + 0.1) = 0.5 A.",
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
      "question": "Bulbs rated 100 W and 60 W (both for 220 V) are connected in series across 220 V. Which glows brighter?",
      "options": [
        "the 100 W bulb",
        "both glow equally",
        "neither glows",
        "the 60 W bulb"
      ],
      "correctIndex": 3,
      "solution": "R = V²/P, so the 60 W bulb has the larger resistance. In series the current is the same, and P = I²R is larger for the larger resistance.",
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
      "id": "dpp-p10",
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In a metre bridge with 7 Ω in the right gap, the balance point is 30 cm from the left end. The resistance in the left gap is",
      "options": [
        "2.1 Ω",
        "4.9 Ω",
        "3 Ω",
        "16.3 Ω"
      ],
      "correctIndex": 2,
      "solution": "X/R = l/(100 − l) ⇒ X = 7 × 30/70 = 3 Ω.",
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
      "question": "A coil has resistance 4 Ω at 0 °C and 5 Ω at 100 °C. Its temperature coefficient of resistance is",
      "options": [
        "4 × 10⁻³ °C⁻¹",
        "2.5 × 10⁻³ °C⁻¹",
        "2 × 10⁻³ °C⁻¹",
        "2.5 × 10⁻² °C⁻¹"
      ],
      "correctIndex": 1,
      "solution": "R = R₀(1 + αΔT) ⇒ α = (5 − 4)/(4 × 100) = 2.5 × 10⁻³ °C⁻¹.",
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
      "question": "Statement I: In a series circuit the current is the same in every resistor.\nStatement II: In a parallel circuit, the larger resistor dissipates more power.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "Series resistors carry the same current: I is true. In parallel the voltage is the same, so P = V²/R is larger for the smaller resistor: II is false.",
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
      "question": "Ohm's law does not hold for",
      "options": [
        "a copper wire at constant temperature",
        "a nichrome wire at constant temperature",
        "a manganin resistor",
        "a semiconductor diode"
      ],
      "correctIndex": 3,
      "solution": "A diode conducts readily in one direction only and its current rises steeply beyond a threshold voltage, so V/I is not constant. Metal wires at constant temperature are ohmic.",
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
      "question": "Kirchhoff's loop rule is a consequence of the conservation of",
      "options": [
        "momentum",
        "mass",
        "energy",
        "charge"
      ],
      "correctIndex": 2,
      "solution": "Going round a closed loop a charge returns to the same potential, so the gains and losses of energy per unit charge must cancel. (The junction rule expresses conservation of charge.)",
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
      "question": "Assertion (A): The terminal voltage of a cell is less than its emf while it supplies current.\n\nReason (R): The emf is the work done by the cell per unit charge.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "Both statements are true. The terminal voltage is lower because of the drop Ir across the internal resistance, which the reason does not mention.",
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
      "question": "A wire is stretched uniformly so that its length increases by 10%. Its resistance increases by about",
      "options": [
        "21%",
        "10%",
        "20%",
        "11%"
      ],
      "correctIndex": 0,
      "solution": "At constant volume R ∝ L². (1.1)² = 1.21, an increase of 21%.",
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
      "question": "The SI unit of electric current is the",
      "options": [
        "ampere",
        "coulomb",
        "volt",
        "ohm"
      ],
      "correctIndex": 0,
      "solution": "Current is measured in amperes (A); one ampere is one coulomb per second.",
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
      "question": "Kirchhoff's junction rule is based on the conservation of",
      "options": [
        "momentum",
        "mass",
        "charge",
        "energy"
      ],
      "correctIndex": 2,
      "solution": "Charge cannot pile up at a junction in a steady state, so the current in equals the current out.",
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
      "question": "To get the largest current from n identical cells through an external resistance much smaller than the internal resistance of one cell, the cells should be connected",
      "options": [
        "half in series, half in parallel",
        "it makes no difference",
        "all in parallel",
        "all in series"
      ],
      "correctIndex": 2,
      "solution": "Series: I = nE/(R + nr) ≈ E/r when R ≪ r. Parallel: I = E/(R + r/n) ≈ nE/r. Parallel gives n times more.",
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
      "question": "Assertion (A): Once a capacitor in a DC circuit is fully charged, no current flows in its branch.\n\nReason (R): In the steady state the charge on the capacitor no longer changes.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The current in the capacitor's branch is dq/dt; when q is constant this is zero. Both true; the reason explains the assertion.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "n identical resistors have resistance R_s in series and R_p in parallel. The ratio R_s/R_p is",
      "options": [
        "1/n²",
        "2n",
        "n²",
        "n"
      ],
      "correctIndex": 2,
      "solution": "R_s = nR and R_p = R/n, so R_s/R_p = n².",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: For the same current, the drift speed is greater in a thinner part of a wire.\nStatement II: The relaxation time of electrons in a metal increases with temperature.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "v_d = I/(neA) is larger where A is smaller: I is true. More vibration means more frequent collisions, so τ decreases with temperature: II is false.",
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
      "question": "The dimensions of the product RC are",
      "options": [
        "dimensionless",
        "[T]",
        "[T⁻¹]",
        "[M L² T⁻³ A⁻²]"
      ],
      "correctIndex": 1,
      "solution": "R = V/I and C = Q/V, so RC = Q/I, which is a time. The time constant is measured in seconds.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A capacitor is charged fully from a battery through a resistor. The fraction of the energy supplied by the battery that is stored in the capacitor is",
      "options": [
        "one-half",
        "all of it",
        "one-quarter",
        "it depends on R"
      ],
      "correctIndex": 0,
      "solution": "The battery supplies QE = CE²; the capacitor stores ½CE². The other half is dissipated in the resistor, whatever its value.",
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
      "number": 7,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): When 100 W and 60 W bulbs (both rated for 220 V) are connected in series across 220 V, the 60 W bulb glows brighter.\n\nReason (R): In series, the bulb with the larger resistance dissipates more power.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "R = V²/P is larger for the 60 W bulb; with the same current, I²R is larger for it. Both true; the reason explains the assertion.",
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
  "experiments": [
    {
      "id": "exp-metre-bridge",
      "title": "Resistance of a wire using a metre bridge",
      "aim": "To find the resistance, and hence the resistivity, of a given wire using a metre bridge.",
      "method": [
        "Connect the wire in the left gap and a resistance box in the right gap; connect the cell and key across the bridge wire and the galvanometer between the central strip and a jockey.",
        "Choose R so that the balance point lies near the middle of the wire; record the balance length l.",
        "Calculate X = Rl/(100 − l). Interchange X and R, repeat, and take the mean to cancel end errors.",
        "Measure the length and diameter of the wire and calculate ρ = XπD²/(4L)."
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
      "id": "exp-ohms-law",
      "title": "Verification of Ohm's law",
      "aim": "To plot the I–V graph of a resistance wire and find its resistance.",
      "method": [
        "Connect the wire in series with an ammeter, a rheostat, a cell and a key, with a voltmeter across the wire.",
        "Vary the rheostat to obtain at least six pairs of readings of V and I, keeping the current small to avoid heating.",
        "Plot V against I; a straight line through the origin verifies Ohm's law, and its slope gives R."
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
      "text": "Current, current density, drift velocity (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ohm's law from the drift model; resistivity, conductivity, mobility.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Temperature dependence; alloys; semiconductors.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series and parallel resistors; networks.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Emf, internal resistance, terminal voltage.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cells in series and parallel.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Power, energy; maximum power transfer.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Kirchhoff's rules.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Wheatstone bridge (derivation); metre bridge.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "RC charging and discharging (derivation, JEE).",
      "provenance": {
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

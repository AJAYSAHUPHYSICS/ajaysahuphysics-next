// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12ElectromagneticInduction: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-electromagnetic-induction",
  "cls": "12",
  "slug": "electromagnetic-induction",
  "title": "Electromagnetic Induction",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 6 Electromagnetic Induction (rationalised)",
    "neetUnit": "Unit 14 Electromagnetic Induction and Alternating Currents",
    "jeeMainUnit": "Unit 14 Electromagnetic Induction and Alternating Currents",
    "jeeAdvancedArea": "Electricity and magnetism — Faraday's law, Lenz's law, self and mutual inductance, RL circuits",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "A changing magnetic flux through a circuit produces an emf in it. This chapter states that discovery quantitatively (Faraday's law) and gives the direction of the induced current (Lenz's law, which expresses conservation of energy). It works out the emf of conductors moving through a field — rods sliding on rails and rods or discs rotating in a field — and the forces and power involved. It describes eddy currents, then introduces self- and mutual inductance, the energy stored in an inductor, the growth and decay of current in LR circuits, and the AC generator.",
    "learningOutcomes": [
      "Calculate magnetic flux through a surface.",
      "State and apply Faraday's law of induction.",
      "Use Lenz's law to find the direction of induced currents and relate it to energy conservation.",
      "Find the motional emf of a moving rod, and the force and power needed to keep it moving.",
      "Find the emf of a rod or disc rotating in a uniform field.",
      "Explain eddy currents and their uses and drawbacks.",
      "Define self- and mutual inductance and calculate them for solenoids.",
      "Find the energy stored in an inductor and in a magnetic field.",
      "Describe the growth and decay of current in an LR circuit.",
      "Explain the working of an AC generator and find its peak emf."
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
      "id": "part-laws",
      "title": "Laws of Induction",
      "sectionIds": [
        "magnetic-flux",
        "faraday-law",
        "lenz-law",
        "motional-emf",
        "motional-energy",
        "rotating-rod",
        "eddy-currents"
      ]
    },
    {
      "id": "part-inductance",
      "title": "Inductance",
      "sectionIds": [
        "self-inductance",
        "mutual-inductance",
        "inductor-energy",
        "lr-circuits",
        "ac-generator"
      ]
    }
  ],
  "notes": [
    {
      "id": "magnetic-flux",
      "heading": "Magnetic flux",
      "body": "The magnetic flux through a plane area A in a uniform field B⃗ is\n\n  Φ_B = B⃗·A⃗ = BA cos θ,\n\nwhere A⃗ is a vector of magnitude A normal to the surface and θ is the angle between B⃗ and that normal. For a non-uniform field or curved surface, Φ_B = ∫B⃗·dA⃗.\n\n- θ = 0 (field perpendicular to the surface): Φ = BA, the maximum.\n- θ = 90° (field parallel to the surface): Φ = 0.\n- For a coil of N turns, the flux linkage is NΦ.\n\nThe SI unit of flux is the weber (Wb): 1 Wb = 1 T m². This is why the tesla is also written Wb m⁻².\n\nFlux is a scalar. It can change because B changes, because the area changes, or because the orientation θ changes — and each of these produces an induced emf.",
      "points": [
        "Φ = B⃗·A⃗ = BA cos θ (θ between B⃗ and the normal).",
        "Flux linkage = NΦ.",
        "1 Wb = 1 T m².",
        "Φ changes if B, A or θ changes."
      ],
      "figures": [
        {
          "id": "fig-d01-flux",
          "src": "/content/c12-electromagnetic-induction/D01-flux.svg",
          "alt": "A uniform magnetic field points to the right. A flat surface is seen edge-on, tilted so that its normal makes an angle θ with the field. The flux through the surface is BA cos θ.",
          "provenance": {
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
        "f-flux"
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
      "id": "faraday-law",
      "heading": "Faraday's law",
      "body": "Faraday found that a current appears in a coil whenever the magnetic flux through it changes — when a magnet moves towards or away from it, when a nearby current is switched on or off, or when the coil itself moves or turns in a field. The faster the change, the larger the effect.\n\nFaraday's law: the magnitude of the emf induced in a circuit equals the rate of change of the magnetic flux through it,\n\n  ε = −dΦ_B/dt; for N turns, ε = −N dΦ_B/dt.\n\nThe minus sign expresses Lenz's law (next section).\n\nAverage emf over a finite change: ε_avg = −NΔΦ/Δt.\n\nInduced charge. If the circuit has resistance R, the induced current is I = ε/R and the total charge that flows during a flux change ΔΦ is\n\n  Δq = NΔΦ/R,\n\nwhich depends only on the change in flux, not on how quickly it happened. This is the principle of a search coil used to measure fields.\n\nGraphs. Because ε = −dΦ/dt, the emf is minus the slope of the Φ–t graph: a steadily rising flux gives a constant emf, a steady flux gives none, and a falling flux gives an emf of the opposite sign.\n\nInduction does not need a complete circuit: a changing magnetic field produces an induced electric field whose lines form closed loops, with ∮E⃗·dl⃗ = −dΦ_B/dt. A conducting loop simply lets this field drive a current.",
      "points": [
        "ε = −N dΦ/dt; average ε = −NΔΦ/Δt.",
        "Induced charge Δq = NΔΦ/R — independent of time taken.",
        "emf = −(slope of Φ–t graph).",
        "A changing B creates a closed-loop induced electric field."
      ],
      "figures": [
        {
          "id": "fig-d02-flux-emf-graph",
          "src": "/content/c12-electromagnetic-induction/D02-flux-emf-graph.svg",
          "alt": "Two graphs sharing a time axis. Top: magnetic flux rises steadily from 0 to a maximum during the first 2 s, stays constant from 2 s to 4 s, and falls steadily to zero between 4 s and 5 s. Bottom: the induced emf, equal to minus the slope, is a constant negative value for the first 2 s, zero from 2 s to 4 s, and a larger positive value from 4 s to 5 s.",
          "provenance": {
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
        "f-faraday",
        "f-induced-charge"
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
      "id": "lenz-law",
      "heading": "Lenz's law",
      "body": "Lenz's law: the induced current flows in the direction that opposes the change in flux that produces it.\n\nExample: push the N pole of a magnet towards a coil. The flux through the coil (directed away from the magnet) increases. The induced current flows so that the face of the coil nearest the magnet becomes a north pole, repelling the approaching magnet. Seen from the magnet's side, that current is anticlockwise. Pull the magnet away and the current reverses: the near face becomes a south pole, attracting the retreating magnet.\n\nLenz's law is conservation of energy. If the induced current aided the change, the magnet would be pulled in faster, producing more current, which would pull it in faster still — energy would appear from nowhere. Because the current opposes the motion, you must do work to move the magnet, and that work appears as electrical energy (and finally as heat in the coil).\n\nA practical way to apply it:\n\n1. Find the direction of the original flux and whether it is increasing or decreasing.\n2. The induced field opposes an increase (points against the original) or supports a decrease (points along it).\n3. Use the right-hand rule to find the current that produces this induced field.\n\nNote that Lenz's law opposes the change, not the flux itself.",
      "points": [
        "Induced current opposes the change in flux.",
        "Approaching N pole → near face of coil becomes N (repulsion).",
        "Lenz's law follows from conservation of energy.",
        "It opposes the change of flux, not the flux."
      ],
      "figures": [
        {
          "id": "fig-d03-lenz",
          "src": "/content/c12-electromagnetic-induction/D03-lenz.svg",
          "alt": "Side view: a bar magnet with its north pole facing right moves towards a coil. The induced current makes the coil's near face a north pole, which repels the magnet. An inset shows the coil as seen from the magnet, with the induced current circulating anticlockwise.",
          "provenance": {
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
      "id": "motional-emf",
      "heading": "Motional emf",
      "body": "A straight conductor of length l moving with velocity v⃗ perpendicular to itself and to a uniform field B⃗ develops an emf\n\n  ε = Bvl\n\nbetween its ends. If v⃗ makes an angle with B⃗ or the rod is tilted, only the components that are mutually perpendicular count: ε = (v⃗ × B⃗)·l⃗.\n\nRod on rails. Let the rod slide along two parallel rails a distance l apart, joined at one end by a resistor R, with B⃗ perpendicular to the plane. If the rod is a distance x from the resistor, the flux is Φ = Blx, so\n\n  |ε| = dΦ/dt = Bl(dx/dt) = Blv.\n\nThe same result follows from the Lorentz force on the free charges in the rod: each feels qvB along the rod, so the work per unit charge in moving along the rod is vBl.\n\nWith B⃗ into the page and the rod moving to the right, the force qv⃗ × B⃗ on positive charges points up the rod, so the current flows up through the rod and round the circuit anticlockwise — exactly the direction Lenz's law predicts, because the induced current must create a field out of the page to oppose the growing inward flux.\n\nDerivation — Motional emf from the Lorentz force\n1. A free charge q in the rod moves with the rod at velocity v⃗, so it feels F = qvB along the rod.\n2. Moving it the full length l, this force does work W = qvBl.\n3. The emf is the work per unit charge: ε = W/q = Bvl.\n4. Check by flux: Φ = Blx, dΦ/dt = Blv, the same result.\nResult: ε = Bvl (rod, velocity and field mutually perpendicular).",
      "points": [
        "ε = Bvl for mutually perpendicular B, v, l.",
        "General: ε = (v⃗ × B⃗)·l⃗.",
        "Rod on rails: Φ = Blx ⇒ ε = Blv.",
        "Direction from qv⃗ × B⃗ or Lenz's law."
      ],
      "figures": [
        {
          "id": "fig-d04-motional-rod",
          "src": "/content/c12-electromagnetic-induction/D04-motional-rod.svg",
          "alt": "Two horizontal rails joined at the left by a resistor R, in a uniform field into the page. A rod across the rails moves right at speed v. The induced current flows up the rod and anticlockwise round the circuit. The magnetic force on the rod, B²l²v/R, points left, opposing the motion.",
          "provenance": {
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
        "f-motional"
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
      "id": "motional-energy",
      "heading": "Forces and energy in motional emf",
      "body": "In the rod-on-rails circuit of total resistance R the current is\n\n  I = Blv/R.\n\nThe field then exerts a force on the current-carrying rod, F = IlB, directed against the motion (Lenz's law again):\n\n  F = B²l²v/R.\n\nTo keep the rod moving at constant speed, an external agent must push with this force, delivering mechanical power\n\n  P = Fv = B²l²v²/R.\n\nThe electrical power dissipated in the resistor is I²R = (Blv/R)²R = B²l²v²/R — exactly the same. Mechanical work is converted into electrical energy and then into heat, as energy conservation requires.\n\nTerminal velocity. A rod of mass m sliding down smooth vertical rails (or pulled by a constant force F₀) speeds up until the magnetic drag balances the driving force: B²l²v_t/R = mg (or F₀), giving\n\n  v_t = mgR/(B²l²).\n\nThe approach to v_t is exponential, with time constant mR/(B²l²).\n\nRod given an initial push. With no driving force, the magnetic drag slows the rod: m dv/dt = −B²l²v/R, so v = v₀e^{−t/τ} with τ = mR/(B²l²), and the rod travels a total distance mv₀R/(B²l²) before stopping.\n\nDerivation — Power balance for a rod on rails\n1. Current: I = ε/R = Blv/R.\n2. Magnetic force on the rod: F = IlB = B²l²v/R, opposing v.\n3. Mechanical power to keep v constant: P_mech = Fv = B²l²v²/R.\n4. Electrical power in R: I²R = B²l²v²/R = P_mech.\nResult: F = B²l²v/R; P = B²l²v²/R; mechanical power = Joule heating.",
      "points": [
        "I = Blv/R; drag F = B²l²v/R opposing motion.",
        "P_mech = B²l²v²/R = I²R.",
        "Terminal velocity v_t = mgR/(B²l²).",
        "Free rod: v = v₀e^{−t/τ}, τ = mR/(B²l²)."
      ],
      "formulaRefs": [
        "f-motional-force"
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
      "id": "rotating-rod",
      "heading": "Rotating rod and disc",
      "body": "A metal rod of length L rotates with angular velocity ω about one end, in a plane perpendicular to a uniform field B. Different parts of the rod move at different speeds: a small piece dr at distance r moves at v = ωr and contributes dε = Bωr dr. Adding these,\n\n  ε = ∫₀ᴸ Bωr dr = ½BωL².\n\nThe same result comes from flux: the rod sweeps area ½L²θ, so the flux it cuts per second is B × ½L²ω.\n\nThe emf acts between the pivot and the free end. Which end is positive follows from qv⃗ × B⃗ on positive charges.\n\nFaraday disc. A metal disc of radius R rotating about its axis in a field along that axis behaves like many such rods in parallel: the emf between the centre and the rim is also ½BωR².\n\nIf the rod rotates about its centre, the two halves give equal emfs from the centre outwards, so the potential difference between the two ends is zero (each end is at ½Bω(L/2)² relative to the centre).\n\nDerivation — emf of a rotating rod\n1. An element dr at distance r from the pivot moves at speed v = ωr, perpendicular to both the rod and B.\n2. Its motional emf is dε = B(ωr)dr.\n3. Integrate from 0 to L: ε = Bω∫₀ᴸ r dr = ½BωL².\nResult: ε = ½BωL² between the pivot and the free end.",
      "points": [
        "Rod about one end: ε = ½BωL².",
        "Faraday disc: ε = ½BωR² (centre to rim).",
        "Rod about its centre: zero p.d. between the ends."
      ],
      "figures": [
        {
          "id": "fig-d05-rotating-rod",
          "src": "/content/c12-electromagnetic-induction/D05-rotating-rod.svg",
          "alt": "A uniform magnetic field into the page. A metal rod of length L is pivoted at one end, O, and rotates in the plane of the page with angular speed ω. A dashed circle shows the path of its free end. The emf between O and the free end is half B omega L squared.",
          "provenance": {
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
        "f-rotating-rod"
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
      "id": "eddy-currents",
      "heading": "Eddy currents",
      "body": "When a bulk piece of metal moves through a magnetic field, or sits in a changing field, induced currents circulate inside it. These eddy currents flow in closed paths within the metal and, by Lenz's law, oppose the change that causes them.\n\nConsequences and uses:\n\n- Electromagnetic damping. A metal plate swinging between magnet poles slows down quickly. Galvanometers use a coil wound on a metal frame so the needle settles without oscillating.\n- Magnetic braking in some trains and roller coasters: strong magnets near the rails induce eddy currents that slow the train smoothly.\n- Induction furnaces and cooktops: rapidly changing fields heat the metal itself.\n- Metal detectors sense the field of the eddy currents induced in a hidden object.\n\nDrawbacks: eddy currents waste energy as heat in the iron cores of transformers and motors. They are reduced by laminating the core — building it from thin insulated sheets, so the large current loops are broken up — or by using ferrites, which are poor conductors.\n\nA magnet dropped through a vertical copper tube falls slowly because of the eddy currents it induces in the tube, while a non-magnetic object of the same size falls freely.",
      "points": [
        "Eddy currents: induced current loops in bulk metal.",
        "Uses: damping, magnetic braking, induction heating, metal detectors.",
        "Losses in cores reduced by lamination.",
        "Magnet falls slowly in a copper tube."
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
      "id": "self-inductance",
      "heading": "Self-inductance",
      "body": "A current I in a coil produces a magnetic flux through the coil itself. For a coil without iron the flux linkage is proportional to the current:\n\n  NΦ = LI,\n\nwhere L is the self-inductance. If the current changes, the changing self-flux induces an emf in the coil,\n\n  ε = −L dI/dt,\n\nwhich (Lenz's law) opposes the change of current — a \"back emf\". Inductance plays the role for current that mass plays for velocity: it resists changes, not the value itself.\n\nThe SI unit is the henry (H): 1 H = 1 Wb A⁻¹ = 1 V s A⁻¹.\n\nLong solenoid. For n turns per metre, length l and cross-section A, B = μ₀nI and the flux linkage is (nl)(μ₀nI)A, so\n\n  L = μ₀n²Al = μ₀N²A/l.\n\nWith a core of relative permeability μ_r, L = μ_rμ₀n²Al.\n\nL depends only on the geometry and the core — not on the current.\n\nInductors in series (far apart, no mutual coupling) add like resistors: L = L₁ + L₂; in parallel, 1/L = 1/L₁ + 1/L₂.\n\nDerivation — Self-inductance of a long solenoid\n1. Field inside: B = μ₀nI.\n2. Flux through one turn: Φ = BA = μ₀nIA.\n3. Total turns N = nl, so NΦ = μ₀n²AlI.\n4. L = NΦ/I = μ₀n²Al.\nResult: L = μ₀n²Al = μ₀N²A/l (×μ_r with a core).",
      "points": [
        "NΦ = LI; ε = −L dI/dt.",
        "1 H = 1 Wb A⁻¹ = 1 V s A⁻¹.",
        "Solenoid L = μ₀n²Al = μ₀N²A/l.",
        "L depends on geometry and core only."
      ],
      "formulaRefs": [
        "f-self-inductance"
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
      "id": "mutual-inductance",
      "heading": "Mutual inductance",
      "body": "When two coils are close, a current I₂ in coil 2 produces flux through coil 1: N₁Φ₁ = M₁₂I₂. A changing I₂ then induces in coil 1\n\n  ε₁ = −M dI₂/dt.\n\nM is the mutual inductance, also in henry. It can be shown that M₁₂ = M₂₁ = M.\n\nTwo coaxial solenoids. Let an inner solenoid (radius r₁, n₁ turns per metre, length l) lie inside a long outer solenoid (n₂ turns per metre) that covers its whole length. A current I₂ in the outer coil gives a uniform field μ₀n₂I₂ inside it; the flux through each turn of the inner coil is μ₀n₂I₂πr₁², and it has n₁l turns, so\n\n  M = μ₀n₁n₂πr₁²l.\n\n(Only the inner area counts, because the outer coil's field fills the inner coil's area, while the inner coil's field is zero outside it — computing M the other way round gives the same result.)\n\nM depends on the geometry, the separation and orientation of the coils, and the core. For two coils with inductances L₁ and L₂, M = k√(L₁L₂), where the coupling coefficient k ≤ 1; k ≈ 1 for tightly wound coils on one iron core.\n\nMutual induction is the basis of the transformer (Chapter 23) and of wireless charging.\n\nDerivation — Mutual inductance of coaxial solenoids\n1. Current I₂ in the outer solenoid gives B₂ = μ₀n₂I₂ throughout its interior.\n2. Flux through one turn of the inner coil: Φ₁ = B₂πr₁² = μ₀n₂I₂πr₁².\n3. Inner coil has N₁ = n₁l turns: N₁Φ₁ = μ₀n₁n₂πr₁²l I₂.\n4. M = N₁Φ₁/I₂ = μ₀n₁n₂πr₁²l.\nResult: M = μ₀n₁n₂πr₁²l; M = k√(L₁L₂), k ≤ 1.",
      "points": [
        "ε₁ = −M dI₂/dt; M₁₂ = M₂₁.",
        "Coaxial solenoids: M = μ₀n₁n₂πr₁²l (inner area).",
        "M = k√(L₁L₂), k ≤ 1.",
        "Basis of transformers."
      ],
      "figures": [
        {
          "id": "fig-d06-coaxial-solenoids",
          "src": "/content/c12-electromagnetic-induction/D06-coaxial-solenoids.svg",
          "alt": "A long outer solenoid with n₂ turns per metre surrounds a shorter-radius inner solenoid of radius r₁ with n₁ turns per metre and length l, lying wholly inside it. The field of the outer coil passes through the area of the inner coil, giving mutual inductance μ₀n₁n₂πr₁²l.",
          "provenance": {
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
        "f-mutual"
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
      "id": "inductor-energy",
      "heading": "Energy stored in an inductor",
      "body": "To build up a current in an inductor, the source must push charge against the back emf L dI/dt. The power delivered is P = εI = LI dI/dt, so the work done in raising the current from 0 to I is\n\n  U = ∫₀ᴵ LI dI = ½LI².\n\nThis energy is stored in the magnetic field. For a long solenoid, U = ½(μ₀n²Al)I² and B = μ₀nI, so\n\n  U = (B²/2μ₀) × (Al),\n\nand the magnetic energy density is\n\n  u_B = B²/2μ₀,\n\nthe counterpart of the electric energy density ½ε₀E².\n\nWhen the current is switched off, this stored energy must go somewhere — which is why breaking an inductive circuit can produce a spark across the switch.\n\nDerivation — Energy stored in an inductor\n1. At current i the source works against the back emf L di/dt; power = L i di/dt.\n2. Work to go from 0 to I: U = ∫₀ᴵ L i di = ½LI².\n3. For a solenoid, substitute L = μ₀n²Al and B = μ₀nI: U = (B²/2μ₀)(Al).\nResult: U = ½LI²; u_B = B²/2μ₀.",
      "points": [
        "U = ½LI².",
        "Energy density u_B = B²/2μ₀.",
        "Analogue of ½CV² and ½ε₀E²."
      ],
      "formulaRefs": [
        "f-inductor-energy"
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
      "id": "lr-circuits",
      "heading": "LR circuits",
      "body": "Growth. Connect an inductor L and resistor R in series to a cell of emf E at t = 0. Kirchhoff's loop rule gives E − L di/dt − iR = 0, whose solution is\n\n  i = I₀(1 − e^{−t/τ}), I₀ = E/R, τ = L/R.\n\nAt t = 0 the current is zero (the inductor opposes the sudden change and acts like an open circuit); after a long time it reaches E/R (the inductor then acts like a plain wire). At t = τ the current has reached 63% of its final value.\n\nDecay. If the cell is removed and the inductor discharges through R, L di/dt + iR = 0, giving\n\n  i = I₀e^{−t/τ},\n\nfalling to 37% of I₀ after one time constant.\n\n · RC circuit · LR circuit\nTime constant · RC · L/R\nAt switch-on · capacitor acts as a short circuit · inductor acts as an open circuit\nLong after switch-on · capacitor acts as an open circuit · inductor acts as a short circuit\nEnergy stored · ½CV² · ½LI²\n\nUseful rule: the current through an inductor cannot change suddenly, just as the voltage across a capacitor cannot.",
      "points": [
        "Growth: i = (E/R)(1 − e^{−t/τ}); τ = L/R.",
        "Decay: i = I₀e^{−t/τ}.",
        "Inductor: open at t = 0⁺, short at t → ∞.",
        "Current in an inductor cannot jump."
      ],
      "figures": [
        {
          "id": "fig-d07-lr-curves",
          "src": "/content/c12-electromagnetic-induction/D07-lr-curves.svg",
          "alt": "Graph of current as a fraction of its final value I₀ against time in units of τ = L/R. The growth curve rises from zero towards I₀, reaching 0.63 I₀ at t = τ. The decay curve falls from I₀, reaching 0.37 I₀ at t = τ.",
          "provenance": {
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
        "f-lr"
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
      "id": "ac-generator",
      "heading": "The AC generator",
      "body": "An AC generator (dynamo) turns mechanical energy into electrical energy. A coil of N turns and area A is rotated with constant angular speed ω in a uniform field B. Its brushes and slip rings connect it to the external circuit.\n\nIf the normal to the coil makes angle θ = ωt with B⃗, the flux linkage is NBA cos ωt, so the induced emf is\n\n  ε = −d(NBA cos ωt)/dt = NBAω sin ωt = ε₀ sin ωt,\n\nwith peak value ε₀ = NBAω = 2πνNBA.\n\n- The emf is greatest when the plane of the coil is parallel to B (θ = 90°): the flux is then zero but changing fastest.\n- The emf is zero when the plane of the coil is perpendicular to B (θ = 0): the flux is greatest but momentarily not changing.\n\nThe output reverses direction twice each revolution — an alternating emf of frequency ν = ω/2π. In India the grid frequency is 50 Hz. In power stations the coil (armature) is usually fixed and the magnet (rotor) turns, driven by steam, water or wind turbines.\n\nDerivation — emf of a rotating coil\n1. At time t the normal to the coil makes θ = ωt with B⃗; flux linkage NΦ = NBA cos ωt.\n2. ε = −d(NΦ)/dt = NBAω sin ωt.\n3. Maximum value ε₀ = NBAω when sin ωt = ±1, i.e. when the plane of the coil is parallel to B⃗.\nResult: ε = NBAω sin ωt; ε₀ = NBAω.",
      "points": [
        "ε = NBAω sin ωt; ε₀ = NBAω = 2πνNBA.",
        "Max emf when the coil's plane ∥ B (flux zero).",
        "Zero emf when the coil's plane ⟂ B (flux maximum).",
        "Indian grid: 50 Hz."
      ],
      "figures": [
        {
          "id": "fig-d08-ac-generator",
          "src": "/content/c12-electromagnetic-induction/D08-ac-generator.svg",
          "alt": "Graph of induced emf against ωt over one revolution: a sine curve. The emf is zero at ωt = 0, π and 2π, when the plane of the coil is perpendicular to the field and the flux is greatest, and is ±ε₀ at π/2 and 3π/2, when the plane of the coil is parallel to the field and the flux is zero.",
          "provenance": {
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
        "f-ac-generator"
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
      "text": "Φ = BA cos θ; 1 Wb = 1 T m².",
      "ref": "magnetic-flux",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ε = −N dΦ/dt; emf = −slope of Φ–t.",
      "ref": "faraday-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Induced charge Δq = NΔΦ/R, independent of time.",
      "ref": "faraday-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lenz: induced current opposes the change in flux (energy conservation).",
      "ref": "lenz-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Approaching N pole → coil's near face becomes N.",
      "ref": "lenz-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Motional emf ε = Blv.",
      "ref": "motional-emf",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod on rails: F = B²l²v/R, P = B²l²v²/R = I²R.",
      "ref": "motional-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Terminal velocity v_t = mgR/B²l².",
      "ref": "motional-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rotating rod: ε = ½BωL²; disc ½BωR².",
      "ref": "rotating-rod",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Eddy currents: damping, braking, heating; reduced by lamination.",
      "ref": "eddy-currents",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ε = −L dI/dt; solenoid L = μ₀n²Al.",
      "ref": "self-inductance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Coaxial solenoids: M = μ₀n₁n₂πr₁²l; M = k√(L₁L₂).",
      "ref": "mutual-inductance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = ½LI²; u_B = B²/2μ₀.",
      "ref": "inductor-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "LR: τ = L/R; growth 1 − e^{−t/τ}; decay e^{−t/τ}.",
      "ref": "lr-circuits",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Generator: ε = NBAω sin ωt; max when the coil's plane ∥ B.",
      "ref": "ac-generator",
      "provenance": {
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
      "id": "f-flux",
      "label": "Magnetic flux",
      "expression": "Φ = B⃗·A⃗ = BA cos θ; flux linkage NΦ",
      "variables": [
        {
          "symbol": "Φ",
          "name": "magnetic flux",
          "unit": "Wb",
          "dimension": "[M L2 T-2 A-1]"
        },
        {
          "symbol": "B",
          "name": "magnetic field",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        },
        {
          "symbol": "A",
          "name": "area",
          "unit": "m²",
          "dimension": "[L2]"
        },
        {
          "symbol": "θ",
          "name": "angle between B⃗ and the normal",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "uniform field, plane area"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "measuring θ from the plane instead of the normal"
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
      "id": "f-faraday",
      "label": "Faraday's law",
      "expression": "ε = −N dΦ/dt; average ε = −NΔΦ/Δt",
      "variables": [
        {
          "symbol": "ε",
          "name": "induced emf",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "N",
          "name": "number of turns",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "any change of flux"
      ],
      "derivedFrom": "Experiment",
      "commonMistakes": [
        "forgetting N"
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
      "id": "f-induced-charge",
      "label": "Induced charge",
      "expression": "Δq = NΔΦ/R",
      "variables": [
        {
          "symbol": "Δq",
          "name": "charge circulated",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "R",
          "name": "circuit resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        }
      ],
      "conditions": [
        "resistive circuit"
      ],
      "derivedFrom": "Integrate I = ε/R",
      "commonMistakes": [
        "thinking a faster change moves more charge"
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
      "id": "f-motional",
      "label": "Motional emf",
      "expression": "ε = Bvl; general ε = (v⃗ × B⃗)·l⃗",
      "variables": [
        {
          "symbol": "v",
          "name": "speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "l",
          "name": "length of rod",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "B, v, l mutually perpendicular"
      ],
      "derivedFrom": "Lorentz force on free charges",
      "commonMistakes": [
        "including components of v along the rod"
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
      "id": "f-motional-force",
      "label": "Drag force and power on a moving rod",
      "expression": "I = Blv/R; F = B²l²v/R; P = B²l²v²/R; v_t = mgR/B²l²",
      "variables": [
        {
          "symbol": "F",
          "name": "magnetic drag force",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "m",
          "name": "mass of rod",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "rod on rails, total resistance R"
      ],
      "derivedFrom": "F = IlB with I = Blv/R",
      "commonMistakes": [
        "taking the drag force along the motion"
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
      "id": "f-rotating-rod",
      "label": "Rotating rod or disc",
      "expression": "ε = ½BωL² (rod about one end); disc ε = ½BωR²",
      "variables": [
        {
          "symbol": "ω",
          "name": "angular speed",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "L",
          "name": "length of rod",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "plane of rotation ⟂ B"
      ],
      "derivedFrom": "∫Bωr dr",
      "commonMistakes": [
        "using BωL² without the ½"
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
      "id": "f-self-inductance",
      "label": "Self-inductance",
      "expression": "NΦ = LI; ε = −L dI/dt; solenoid L = μ₀n²Al = μ₀N²A/l",
      "variables": [
        {
          "symbol": "L",
          "name": "self-inductance",
          "unit": "H",
          "dimension": "[M L2 T-2 A-2]"
        },
        {
          "symbol": "n",
          "name": "turns per metre",
          "unit": "m⁻¹",
          "dimension": "[L-1]"
        },
        {
          "symbol": "l",
          "name": "length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "long solenoid, no iron (×μ_r with core)"
      ],
      "derivedFrom": "Flux linkage of a solenoid",
      "commonMistakes": [
        "using N instead of n in μ₀n²Al"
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
      "id": "f-mutual",
      "label": "Mutual inductance",
      "expression": "ε₁ = −M dI₂/dt; coaxial solenoids M = μ₀n₁n₂πr₁²l; M = k√(L₁L₂)",
      "variables": [
        {
          "symbol": "M",
          "name": "mutual inductance",
          "unit": "H",
          "dimension": "[M L2 T-2 A-2]"
        },
        {
          "symbol": "r₁",
          "name": "radius of inner solenoid",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "k",
          "name": "coupling coefficient",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "inner solenoid inside the outer"
      ],
      "derivedFrom": "Flux of outer field through inner coil",
      "commonMistakes": [
        "using the outer radius"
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
      "id": "f-inductor-energy",
      "label": "Magnetic energy",
      "expression": "U = ½LI²; u_B = B²/2μ₀",
      "variables": [
        {
          "symbol": "U",
          "name": "stored energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "u_B",
          "name": "energy density",
          "unit": "J m⁻³",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "any inductor"
      ],
      "derivedFrom": "∫Li di",
      "commonMistakes": [
        "writing LI²"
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
      "id": "f-lr",
      "label": "LR circuit",
      "expression": "growth i = (E/R)(1 − e^{−t/τ}); decay i = I₀e^{−t/τ}; τ = L/R",
      "variables": [
        {
          "symbol": "τ",
          "name": "time constant",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "E",
          "name": "emf of cell",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "series L and R"
      ],
      "derivedFrom": "E − L di/dt − iR = 0",
      "commonMistakes": [
        "writing τ = LR or R/L"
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
      "id": "f-ac-generator",
      "label": "AC generator",
      "expression": "ε = NBAω sin ωt; ε₀ = NBAω = 2πνNBA",
      "variables": [
        {
          "symbol": "ε₀",
          "name": "peak emf",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "ν",
          "name": "frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "uniform rotation in uniform B"
      ],
      "derivedFrom": "ε = −d(NBA cos ωt)/dt",
      "commonMistakes": [
        "putting the maximum where the flux is maximum"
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
      "id": "g-laws",
      "title": "G1 — Flux, Faraday and Lenz",
      "formulaIds": [
        "f-flux",
        "f-faraday",
        "f-induced-charge"
      ]
    },
    {
      "id": "g-motional",
      "title": "G2 — Motional emf",
      "formulaIds": [
        "f-motional",
        "f-motional-force",
        "f-rotating-rod"
      ]
    },
    {
      "id": "g-inductance",
      "title": "G3 — Inductance and the generator",
      "formulaIds": [
        "f-self-inductance",
        "f-mutual",
        "f-inductor-energy",
        "f-lr",
        "f-ac-generator"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-flux",
    "f-faraday",
    "f-induced-charge",
    "f-motional",
    "f-motional-force",
    "f-rotating-rod",
    "f-self-inductance",
    "f-mutual"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A loop of area 0.02 m² is placed in a uniform field of 0.5 T so that the normal to the loop makes 60° with the field. Find the flux through it.",
      "steps": [
        "Given: A = 0.02 m²; B = 0.5 T; θ = 60°",
        "Required: Φ",
        "Principle: Φ = BA cos θ. — θ is measured from the normal.",
        "cos 60° = 0.5.",
        "Φ = 0.5 × 0.02 × 0.5 = 5 × 10⁻³ Wb.",
        "Alternative: Turned so its plane contains B, the loop would have zero flux.",
        "Trap: Using sin 60° by measuring from the plane."
      ],
      "answer": "5 × 10⁻³ Wb",
      "answerUnit": "Wb",
      "formulaRefs": [
        "f-flux"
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
      "problem": "The flux through each turn of a 100-turn coil falls from 0.02 Wb to 0.005 Wb in 0.1 s. Find the average induced emf.",
      "steps": [
        "Given: N = 100; ΔΦ = −0.015 Wb; Δt = 0.1 s",
        "Required: ε",
        "Principle: |ε| = NΔΦ/Δt. — Faraday's law for a finite change.",
        "|ΔΦ| = 0.015 Wb.",
        "ε = 100 × 0.015/0.1 = 15 V.",
        "Alternative: Without N the answer would be only 0.15 V.",
        "Trap: Forgetting the number of turns."
      ],
      "answer": "15 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-faraday"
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
      "problem": "A coil of 50 turns and area 0.01 m² lies with its plane perpendicular to a field of 0.2 T. The field is reduced uniformly to zero in 0.05 s. Find the emf.",
      "steps": [
        "Given: N = 50; A = 0.01 m²; ΔB = 0.2 T; Δt = 0.05 s",
        "Required: ε",
        "Principle: ε = NA ΔB/Δt. — Only B changes.",
        "ΔΦ per turn = 0.2 × 0.01 = 2 × 10⁻³ Wb.",
        "ε = 50 × 2 × 10⁻³/0.05 = 2 V.",
        "Alternative: By Lenz's law the induced current tries to keep the field in its original direction.",
        "Trap: Using the final flux (zero) instead of the change."
      ],
      "answer": "2 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-faraday",
        "f-flux"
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
      "problem": "A 200-turn coil of area 50 cm² and resistance 40 Ω lies perpendicular to a field of 0.4 T. It is turned over through 180°. How much charge flows?",
      "steps": [
        "Given: N = 200; A = 5 × 10⁻³ m²; B = 0.4 T; R = 40 Ω",
        "Required: Δq",
        "Principle: Δq = NΔΦ/R. — The charge depends only on the total change of flux.",
        "Flux per turn changes from +BA to −BA: ΔΦ = 2BA = 4 × 10⁻³ Wb.",
        "Δq = 200 × 4 × 10⁻³/40 = 0.02 C.",
        "Alternative: Turning it only through 90° would give half: 0.01 C.",
        "Trap: Taking ΔΦ = BA for a half turn."
      ],
      "answer": "0.02 C",
      "answerUnit": "C",
      "formulaRefs": [
        "f-induced-charge"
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
      "level": "board",
      "problem": "A rod 0.5 m long moves at 5 m s⁻¹ perpendicular to itself and to a field of 0.4 T. Find the emf across it.",
      "steps": [
        "Given: l = 0.5 m; v = 5 m s⁻¹; B = 0.4 T",
        "Required: ε",
        "Principle: ε = Blv. — Rod, velocity and field are mutually perpendicular.",
        "ε = 0.4 × 0.5 × 5.",
        "ε = 1 V.",
        "Alternative: If the rod moved along its own length, the emf would be zero.",
        "Trap: Including a component of v along the rod."
      ],
      "answer": "1 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-motional"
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
      "problem": "A rod slides at 4 m s⁻¹ on rails 0.4 m apart in a field of 0.5 T perpendicular to the rails' plane. The circuit resistance is 2 Ω. Find the current, the force needed to keep the speed constant and the power.",
      "steps": [
        "Given: v = 4 m s⁻¹; l = 0.4 m; B = 0.5 T; R = 2 Ω",
        "Required: I, F, P",
        "Principle: I = Blv/R; F = IlB; P = Fv. — At constant speed the applied force balances the magnetic drag.",
        "ε = 0.5 × 0.4 × 4 = 0.8 V; I = 0.8/2 = 0.4 A.",
        "F = IlB = 0.4 × 0.4 × 0.5 = 0.08 N.",
        "P = Fv = 0.32 W (= I²R = 0.16 × 2).",
        "Alternative: The mechanical power equals the Joule heating, as energy conservation requires.",
        "Trap: Taking the force along the motion."
      ],
      "answer": "0.08 N (I = 0.4 A, P = 0.32 W)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-motional",
        "f-motional-force"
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
      "level": "jee-advanced",
      "problem": "A rod of mass 20 g slides without friction down vertical rails 0.5 m apart, joined at the top by a 1 Ω resistor, in a horizontal field of 0.4 T perpendicular to the rails' plane. Find its terminal speed. (g = 10 m s⁻²)",
      "steps": [
        "Given: m = 0.02 kg; l = 0.5 m; B = 0.4 T; R = 1 Ω",
        "Required: v_t",
        "Principle: At terminal speed B²l²v/R = mg. — The drag grows with speed until it balances gravity.",
        "B²l² = 0.16 × 0.25 = 0.04.",
        "v_t = mgR/B²l² = 0.02 × 10 × 1/0.04 = 5 m s⁻¹.",
        "Alternative: At that speed the power mgv = 1 W is all dissipated in R: I = Blv/R = 1 A, I²R = 1 W.",
        "Trap: Forgetting to square B and l."
      ],
      "answer": "5 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-motional-force"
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
      "id": "se-08",
      "level": "jee-main",
      "problem": "A metal rod 1 m long rotates at 20 rad s⁻¹ about one end in a plane perpendicular to a field of 0.5 T. Find the emf between its ends.",
      "steps": [
        "Given: L = 1 m; ω = 20 rad s⁻¹; B = 0.5 T",
        "Required: ε",
        "Principle: ε = ½BωL². — Different parts move at different speeds; integrate.",
        "ε = ½ × 0.5 × 20 × 1².",
        "ε = 5 V.",
        "Alternative: Equivalently ε = B × (average speed ωL/2) × L.",
        "Trap: Using the speed of the free end for the whole rod (10 V)."
      ],
      "answer": "5 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-rotating-rod"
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
      "problem": "An aircraft with a 30 m wingspan flies horizontally at 250 m s⁻¹ where the vertical component of the Earth's field is 4 × 10⁻⁵ T. Find the emf between its wing tips.",
      "steps": [
        "Given: l = 30 m; v = 250 m s⁻¹; B_V = 4 × 10⁻⁵ T",
        "Required: ε",
        "Principle: ε = B_V lv. — Only the vertical component is perpendicular to both the wings and the velocity.",
        "ε = 4 × 10⁻⁵ × 30 × 250.",
        "ε = 0.3 V.",
        "Alternative: No current flows round a closed path through the aircraft, because the flux through any closed path fixed in the aircraft does not change, so the emfs round it cancel.",
        "Trap: Using the total Earth field."
      ],
      "answer": "0.3 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-motional"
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
      "problem": "The current in a 0.2 H inductor falls from 5 A to zero in 0.01 s. Find the average induced emf.",
      "steps": [
        "Given: L = 0.2 H; ΔI = −5 A; Δt = 0.01 s",
        "Required: ε",
        "Principle: ε = −L ΔI/Δt. — Self-induction.",
        "ΔI/Δt = −500 A s⁻¹.",
        "ε = −0.2 × (−500) = 100 V, tending to keep the current flowing.",
        "Alternative: Large emfs like this cause sparks when inductive circuits are broken.",
        "Trap: Expecting the emf to be small because the current is small."
      ],
      "answer": "100 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-self-inductance"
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
      "problem": "A solenoid 0.5 m long has 500 turns and cross-section 4 cm². Find its self-inductance.",
      "steps": [
        "Given: N = 500; l = 0.5 m; A = 4 × 10⁻⁴ m²",
        "Required: L",
        "Principle: L = μ₀N²A/l. — Long air-cored solenoid.",
        "N² = 2.5 × 10⁵.",
        "L = 4π × 10⁻⁷ × 2.5 × 10⁵ × 4 × 10⁻⁴/0.5 ≈ 2.51 × 10⁻⁴ H.",
        "Alternative: With an iron core of μ_r = 1000 it would be about 0.25 H.",
        "Trap: Using N instead of N²."
      ],
      "answer": "2.51 × 10⁻⁴ H",
      "answerUnit": "H",
      "formulaRefs": [
        "f-self-inductance"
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
      "problem": "An inner solenoid of radius 1 cm and 1000 turns per metre lies inside an outer solenoid of 2000 turns per metre. Both are 0.5 m long. Find their mutual inductance.",
      "steps": [
        "Given: r₁ = 0.01 m; n₁ = 1000 m⁻¹; n₂ = 2000 m⁻¹; l = 0.5 m",
        "Required: M",
        "Principle: M = μ₀n₁n₂πr₁²l. — The outer coil's field fills the inner coil's area.",
        "πr₁² = 3.14 × 10⁻⁴ m²; n₁n₂ = 2 × 10⁶ m⁻².",
        "M = 4π × 10⁻⁷ × 2 × 10⁶ × 3.14 × 10⁻⁴ × 0.5 ≈ 3.95 × 10⁻⁴ H.",
        "Alternative: A current changing at 100 A s⁻¹ in either coil would induce about 39.5 mV in the other.",
        "Trap: Using the outer solenoid's radius."
      ],
      "answer": "0.395 mH",
      "answerUnit": "mH",
      "formulaRefs": [
        "f-mutual"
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
      "level": "neet",
      "problem": "Two coils have mutual inductance 0.05 H. The current in one changes at 100 A s⁻¹. Find the emf induced in the other.",
      "steps": [
        "Given: M = 0.05 H; dI/dt = 100 A s⁻¹",
        "Required: ε",
        "Principle: ε = M dI/dt. — Mutual induction.",
        "ε = 0.05 × 100.",
        "ε = 5 V.",
        "Alternative: The same rate of change in the second coil would induce 5 V in the first (M₁₂ = M₂₁).",
        "Trap: Dividing by dI/dt instead of multiplying."
      ],
      "answer": "5 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-mutual"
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
      "problem": "Find the energy stored in a 0.4 H inductor carrying 3 A.",
      "steps": [
        "Given: L = 0.4 H; I = 3 A",
        "Required: U",
        "Principle: U = ½LI². — Energy stored in the magnetic field.",
        "I² = 9 A².",
        "U = ½ × 0.4 × 9 = 1.8 J.",
        "Alternative: Doubling the current would quadruple the energy to 7.2 J.",
        "Trap: Forgetting the ½."
      ],
      "answer": "1.8 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-inductor-energy"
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
      "id": "se-15",
      "level": "jee-main",
      "problem": "A 2 H inductor and a 10 Ω resistor are connected in series to a 20 V cell at t = 0. Find the time constant and the current after 0.2 s.",
      "steps": [
        "Given: L = 2 H; R = 10 Ω; E = 20 V",
        "Required: τ, i(0.2 s)",
        "Principle: i = (E/R)(1 − e^{−t/τ}), τ = L/R. — Growth of current in an LR circuit.",
        "τ = 2/10 = 0.2 s; I₀ = 20/10 = 2 A.",
        "At t = τ: i = 2(1 − e⁻¹) = 2 × 0.632 ≈ 1.26 A.",
        "Alternative: Energy finally stored: ½ × 2 × 2² = 4 J.",
        "Trap: Writing τ = R/L = 5 s."
      ],
      "answer": "1.26 A (τ = 0.2 s)",
      "answerUnit": "A",
      "formulaRefs": [
        "f-lr"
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
      "level": "neet",
      "problem": "A generator coil of 100 turns and area 0.02 m² rotates at 50 revolutions per second in a field of 0.5 T. Find the peak emf.",
      "steps": [
        "Given: N = 100; A = 0.02 m²; B = 0.5 T; ν = 50 Hz",
        "Required: ε₀",
        "Principle: ε₀ = NBAω, ω = 2πν. — Rotating coil in a uniform field.",
        "ω = 2π × 50 = 314 rad s⁻¹.",
        "ε₀ = 100 × 0.5 × 0.02 × 314 ≈ 314 V.",
        "Alternative: The emf is greatest when the coil's plane is parallel to B.",
        "Trap: Using ν instead of ω."
      ],
      "answer": "314 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-ac-generator"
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
      "id": "se-17",
      "level": "jee-advanced",
      "problem": "A rod of mass 0.1 kg on smooth horizontal rails 0.4 m apart, joined by a 0.5 Ω resistor, is given a speed of 2 m s⁻¹ in a vertical field of 0.5 T. How far does it travel before stopping, and what is the time constant of its slowing?",
      "steps": [
        "Given: m = 0.1 kg; l = 0.4 m; R = 0.5 Ω; B = 0.5 T; v₀ = 2 m s⁻¹",
        "Required: distance s",
        "Principle: m dv/dt = −(B²l²/R)v; write dv/dt = v dv/dx. — The magnetic drag is the only horizontal force.",
        "m v dv/dx = −(B²l²/R)v ⇒ dv/dx = −B²l²/mR: v falls linearly with distance.",
        "s = mv₀R/(B²l²) = 0.1 × 2 × 0.5/(0.25 × 0.16) = 0.1/0.04 = 2.5 m.",
        "In time, v = v₀e^{−t/τ} with τ = mR/B²l² = 0.05/0.04 = 1.25 s.",
        "Alternative: Energy check: all of ½mv₀² = 0.2 J ends up as heat in R.",
        "Trap: Assuming constant deceleration (the drag falls as the rod slows)."
      ],
      "answer": "2.5 m (τ = 1.25 s)",
      "answerUnit": "m",
      "formulaRefs": [
        "f-motional-force"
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
      "question": "The SI unit of magnetic flux is the",
      "options": [
        "gauss",
        "weber",
        "tesla",
        "henry"
      ],
      "correctIndex": 1,
      "solution": "Flux Φ = BA has unit T m², named the weber (Wb). The henry is the unit of inductance.",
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
      "question": "A coil of area 0.5 m² is placed with its plane perpendicular to a field of 0.2 T. The flux through it is",
      "options": [
        "0.1 Wb",
        "0.05 Wb",
        "zero",
        "0.4 Wb"
      ],
      "correctIndex": 0,
      "solution": "Plane perpendicular to B means the normal is along B (θ = 0): Φ = BA = 0.2 × 0.5 = 0.1 Wb.",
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
      "question": "The flux through each turn of a 200-turn coil changes by 4 × 10⁻³ Wb in 0.02 s. The average induced emf is",
      "options": [
        "0.4 V",
        "4 V",
        "400 V",
        "40 V"
      ],
      "correctIndex": 3,
      "solution": "ε = NΔΦ/Δt = 200 × 4 × 10⁻³/0.02 = 40 V.",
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
      "question": "Assertion (A): Lenz's law is a consequence of the conservation of energy.\n\nReason (R): Because the induced current opposes the change producing it, work must be done to produce the induced current.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "If the induced current aided the change, energy would grow without limit. Opposition means external work supplies the electrical energy. Both true; the reason explains the assertion.",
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
      "question": "A rod 0.5 m long moves at 10 m s⁻¹ perpendicular to itself and to a field of 0.2 T. The emf across it is",
      "options": [
        "2 V",
        "1 V",
        "10 V",
        "0.1 V"
      ],
      "correctIndex": 1,
      "solution": "ε = Blv = 0.2 × 0.5 × 10 = 1 V.",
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
      "id": "dpp-p06",
      "number": 6,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A bar magnet falls with its axis vertical through a fixed horizontal copper ring. While it approaches the ring, its acceleration is",
      "options": [
        "less than g",
        "equal to g",
        "greater than g",
        "zero"
      ],
      "correctIndex": 0,
      "solution": "The induced current in the ring opposes the approach, so the ring pushes up on the magnet and its acceleration is less than g.",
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
      "question": "The energy stored in a 0.5 H inductor carrying 4 A is",
      "options": [
        "8 J",
        "2 J",
        "1 J",
        "4 J"
      ],
      "correctIndex": 3,
      "solution": "The energy stored in the inductor's field is U = ½LI² = ½ × 0.5 × 4² = 4 J.",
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
      "question": "One henry is equal to",
      "options": [
        "1 Wb A",
        "1 T m² s",
        "1 V s A⁻¹",
        "1 V A s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "From ε = L dI/dt, L = ε/(dI/dt) has unit V/(A s⁻¹) = V s A⁻¹ (also Wb A⁻¹).",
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
      "question": "A rod 0.5 m long rotates at 40 rad s⁻¹ about one end, perpendicular to a field of 0.2 T. The emf between its ends is",
      "options": [
        "2 V",
        "0.5 V",
        "4 V",
        "1 V"
      ],
      "correctIndex": 3,
      "solution": "ε = ½BωL² = ½ × 0.2 × 40 × 0.25 = 1 V.",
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
      "question": "The number of turns of a solenoid is doubled, keeping its length and area unchanged. Its self-inductance becomes",
      "options": [
        "four times",
        "twice",
        "half",
        "unchanged"
      ],
      "correctIndex": 0,
      "solution": "L = μ₀N²A/l ∝ N², so doubling N multiplies L by 4.",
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
      "question": "Statement I: Transformer cores are laminated to reduce eddy-current losses.\nStatement II: Induction cooktops make use of eddy currents.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "Thin insulated laminations break up the eddy-current loops: I is true. A cooktop's changing field induces eddy currents that heat the pan: II is true.",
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
      "question": "A generator coil of 50 turns and area 0.1 m² rotates at 100 rad s⁻¹ in a field of 0.2 T. Its peak emf is",
      "options": [
        "200 V",
        "10 V",
        "100 V",
        "50 V"
      ],
      "correctIndex": 2,
      "solution": "ε₀ = NBAω = 50 × 0.2 × 0.1 × 100 = 100 V.",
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
      "question": "Two coils have mutual inductance 0.1 H. The current in one rises uniformly by 10 A in 0.5 s. The emf induced in the other is",
      "options": [
        "0.5 V",
        "5 V",
        "20 V",
        "2 V"
      ],
      "correctIndex": 3,
      "solution": "ε = M ΔI/Δt = 0.1 × 10/0.5 = 2 V.",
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
      "question": "Assertion (A): The emf of an AC generator is zero at the instant the flux through its coil is greatest.\n\nReason (R): The induced emf depends on the rate of change of flux, not on the flux itself.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With the coil's plane perpendicular to B, the flux is at its maximum and momentarily not changing, so ε = 0. Both true; the reason explains the assertion.",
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
      "question": "The flux through each turn of a 100-turn coil of resistance 10 Ω changes by 0.01 Wb. The charge that flows is",
      "options": [
        "10 C",
        "0.1 C",
        "1 C",
        "0.01 C"
      ],
      "correctIndex": 1,
      "solution": "Δq = NΔΦ/R = 100 × 0.01/10 = 0.1 C, however fast the change.",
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
      "question": "The direction of an induced current is given by",
      "options": [
        "Ampère's circuital law",
        "Lenz's law",
        "Coulomb's law",
        "Ohm's law"
      ],
      "correctIndex": 1,
      "solution": "Lenz's law: the induced current flows so as to oppose the change in flux that produces it.",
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
      "question": "An AC generator converts",
      "options": [
        "electrical energy into mechanical energy",
        "heat into electrical energy",
        "chemical energy into electrical energy",
        "mechanical energy into electrical energy"
      ],
      "correctIndex": 3,
      "solution": "Work done turning the coil against the magnetic drag on its currents becomes electrical energy.",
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
      "question": "Assertion (A): At the instant the switch is closed in a series LR circuit, the current is zero.\n\nReason (R): The current through an inductor cannot change suddenly.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Just before closing, the current is zero; an instantaneous jump would need an infinite back emf L di/dt. Both true; the reason explains the assertion.",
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
      "question": "Inductors of 2 H and 3 H, far apart, are connected in parallel. The equivalent inductance is",
      "options": [
        "5 H",
        "0.83 H",
        "6 H",
        "1.2 H"
      ],
      "correctIndex": 3,
      "solution": "Without mutual coupling inductors combine like resistors: 1/L = 1/2 + 1/3 ⇒ L = 1.2 H.",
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
      "question": "Statement I: The mutual inductance of two coils depends on their relative orientation.\nStatement II: The self-inductance of an air-cored coil depends on the current in it.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "Turning one coil changes how much of its flux links the other: I is true. L depends only on geometry and core: II is false.",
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
      "question": "A square loop moves at constant velocity straight through a region of uniform field wider than the loop. An emf is induced",
      "options": [
        "only while it enters and while it leaves, with opposite signs",
        "throughout, at a constant value",
        "only while it is wholly inside the field",
        "at no time"
      ],
      "correctIndex": 0,
      "solution": "The flux grows while the loop enters, stays constant while it is fully inside, and falls while it leaves, so emfs of opposite sign appear only during entry and exit.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A rod of length L rotates with angular speed ω about a perpendicular axis through its centre, in a field B along that axis. The potential difference between its two ends is",
      "options": [
        "¼BωL²",
        "zero",
        "½BωL²",
        "BωL²"
      ],
      "correctIndex": 1,
      "solution": "Each half develops ½Bω(L/2)² from the centre outwards, so both ends are at the same potential relative to the centre.",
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
      "number": 6,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): A strong magnet dropped down a long vertical copper tube soon falls at a steady speed.\n\nReason (R): Copper is a ferromagnetic material.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Eddy currents induced in the tube produce a drag that grows with speed until it balances the weight: the assertion is true. Copper is (weakly) diamagnetic, not ferromagnetic: the reason is false.",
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
  "experiments": [],
  "revisionChecklist": [
    {
      "id": "rev-01",
      "text": "Flux and Faraday's law.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lenz's law and energy conservation.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Motional emf (derivation); forces and power (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rotating rod and disc (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Eddy currents.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Self-inductance of a solenoid (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Mutual inductance of coaxial solenoids (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Energy in an inductor (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "LR growth and decay (JEE).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "AC generator (derivation).",
      "provenance": {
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

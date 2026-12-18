// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12MovingChargesAndMagnetism: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-moving-charges-and-magnetism",
  "cls": "12",
  "slug": "moving-charges-and-magnetism",
  "title": "Moving Charges and Magnetism",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 4 Moving Charges and Magnetism (rationalised)",
    "neetUnit": "Unit 13 Magnetic Effects of Current and Magnetism",
    "jeeMainUnit": "Unit 13 Magnetic Effects of Current and Magnetism",
    "jeeAdvancedArea": "Electricity and magnetism — Biot–Savart law, Ampère's law, Lorentz force, torque on loops, galvanometer",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Moving charges produce magnetic fields, and magnetic fields push on moving charges. This chapter treats both halves of that statement. It starts with the Lorentz force on a charge and the motion it produces — circles and helices in a uniform field, and the velocity selector in crossed fields — and the force on a current-carrying wire. It then finds the fields produced by currents, from the Biot–Savart law (circular loops and arcs) and from Ampère's circuital law (long wires, solenoids and toroids). It ends with the forces between currents, the torque on a current loop, and the moving-coil galvanometer and its conversion into ammeters and voltmeters.",
    "learningOutcomes": [
      "Use the Lorentz force F⃗ = q(E⃗ + v⃗ × B⃗) and the right-hand rule.",
      "Analyse circular and helical motion of a charge in a uniform magnetic field.",
      "Explain the velocity selector.",
      "Find the force on a current-carrying conductor in a magnetic field.",
      "Use the Biot–Savart law for a circular loop and an arc.",
      "Use Ampère's circuital law for a long wire, a solenoid and a toroid.",
      "Find the force per unit length between parallel currents.",
      "Find the torque on a current loop and define its magnetic moment.",
      "Explain the moving-coil galvanometer and convert it into an ammeter or a voltmeter."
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
      "id": "part-force",
      "title": "Magnetic Force",
      "sectionIds": [
        "magnetic-force",
        "motion-in-field",
        "combined-fields",
        "force-on-conductor"
      ]
    },
    {
      "id": "part-sources",
      "title": "Magnetic Fields of Currents",
      "sectionIds": [
        "biot-savart",
        "circular-loop",
        "ampere-law",
        "solenoid-toroid"
      ]
    },
    {
      "id": "part-torque",
      "title": "Forces, Torques and Meters",
      "sectionIds": [
        "parallel-currents",
        "torque-loop",
        "galvanometer"
      ]
    }
  ],
  "notes": [
    {
      "id": "magnetic-force",
      "heading": "Magnetic force on a moving charge",
      "body": "A charge q moving with velocity v⃗ through a magnetic field B⃗ feels a force\n\n  F⃗ = q v⃗ × B⃗, F = qvB sin θ,\n\nwhere θ is the angle between v⃗ and B⃗. With an electric field also present, the total (Lorentz) force is F⃗ = q(E⃗ + v⃗ × B⃗).\n\nFeatures of the magnetic force:\n\n- It is perpendicular to both v⃗ and B⃗. Its direction follows the right-hand rule for v⃗ × B⃗ (and is reversed for a negative charge).\n- It is zero for a charge at rest, or for a charge moving parallel or antiparallel to B⃗.\n- Because it is always perpendicular to the velocity, it does no work: it changes the direction of motion but never the speed or kinetic energy.\n\nThe SI unit of B is the tesla (T): a charge of 1 C moving at 1 m s⁻¹ perpendicular to a field of 1 T feels 1 N. So 1 T = 1 N A⁻¹ m⁻¹. A smaller unit, the gauss, is 10⁻⁴ T; the Earth's field is about 0.5 gauss.\n\nIn diagrams a field into the page is drawn as crosses (×) and a field out of the page as dots (·).",
      "points": [
        "F⃗ = q v⃗ × B⃗; F = qvB sin θ; Lorentz force q(E⃗ + v⃗ × B⃗).",
        "Force ⟂ v⃗ and B⃗; zero if v⃗ ∥ B⃗ or v = 0.",
        "Magnetic force does no work — speed and KE unchanged.",
        "1 T = 1 N A⁻¹ m⁻¹ = 10⁴ gauss."
      ],
      "figures": [
        {
          "id": "fig-d01-lorentz-force",
          "src": "/content/c12-moving-charges-and-magnetism/D01-lorentz-force.svg",
          "alt": "A uniform magnetic field directed into the page, shown by a grid of crosses. A positive charge moves to the right with velocity v. The magnetic force F = qv × B on it points up the page, perpendicular to both v and B.",
          "provenance": {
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
        "f-lorentz"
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
      "id": "motion-in-field",
      "heading": "Motion of a charge in a uniform magnetic field",
      "body": "Velocity perpendicular to B. The magnetic force qvB is perpendicular to v⃗ and constant in size, so it acts as a centripetal force and the charge moves in a circle:\n\n  qvB = mv²/r ⇒ r = mv/(qB) = p/(qB).\n\nThe period and angular frequency are\n\n  T = 2πr/v = 2πm/(qB), ω = qB/m,\n\nindependent of the speed: faster particles move on bigger circles but take the same time per revolution. This frequency is called the cyclotron frequency. Using kinetic energy K = ½mv², r = √(2mK)/(qB); for a charge accelerated from rest through potential V, r = √(2mV/q)/B.\n\nVelocity at an angle θ to B. Split v⃗ into v∥ = v cos θ along B⃗ and v⊥ = v sin θ across it. The perpendicular part gives circular motion of radius r = mv sin θ/(qB); the parallel part is unaffected. The path is a helix, with pitch (distance advanced along B in one revolution)\n\n  p = v cos θ × T = 2πmv cos θ/(qB).\n\nEntering a field region. A charge entering a bounded field region moves on an arc of a circle while inside. For entry at right angles to the boundary of a strip whose field is parallel to its faces: if the strip is thinner than the radius, the charge is deflected and leaves; if it is thicker, the charge turns back.\n\nDerivation — Radius and period of circular motion in a magnetic field\n1. With v⃗ ⟂ B⃗ the force has constant magnitude qvB and is always perpendicular to v⃗, so the speed stays v and the path is a circle.\n2. The magnetic force supplies the centripetal force: qvB = mv²/r.\n3. Solving: r = mv/(qB).\n4. Period: T = 2πr/v = 2πm/(qB), independent of v.\nResult: r = mv/qB; T = 2πm/qB; ω = qB/m.",
      "points": [
        "r = mv/qB = p/qB = √(2mK)/qB.",
        "T = 2πm/qB, ω = qB/m — independent of speed.",
        "Velocity at θ to B: helix of radius mv sin θ/qB and pitch 2πmv cos θ/qB."
      ],
      "figures": [
        {
          "id": "fig-d02-circular-path",
          "src": "/content/c12-moving-charges-and-magnetism/D02-circular-path.svg",
          "alt": "A uniform magnetic field directed out of the page, shown by dots. A positive charge moves round a circle clockwise. At the top of the circle its velocity points right and the magnetic force points down, towards the centre, supplying the centripetal force.",
          "provenance": {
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
        "f-radius"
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
      "id": "combined-fields",
      "heading": "Combined electric and magnetic fields",
      "body": "Velocity selector. Arrange a uniform electric field E⃗ and a uniform magnetic field B⃗ at right angles to each other and to the velocity of a beam of charged particles. The electric force qE and the magnetic force qvB act in opposite directions. They cancel when\n\n  qE = qvB ⇒ v = E/B.\n\nParticles with exactly this speed pass straight through, whatever their charge or mass; faster ones are deflected one way (magnetic force wins) and slower ones the other way. A slit at the exit selects one speed. Velocity selectors feed mass spectrometers, where a further magnetic field bends ions of equal speed into circles of radius r = mv/qB, sorting them by mass.\n\nJ. J. Thomson's measurement of e/m for the electron used exactly this balance: with only E the beam was deflected; adding B and adjusting it to restore the straight path gave v = E/B.\n\nThe cyclotron. Because the period 2πm/qB does not depend on speed, a charged particle circling in a magnetic field can be given a kick by an alternating electric field at the same frequency every half-turn. This is the principle of the cyclotron: the particle spirals outwards, gaining energy each half-turn, and leaves with kinetic energy q²B²R²/(2m) for a machine of radius R. (The cyclotron is not part of the current NCERT text; it is included here as an application of the constant period.)",
      "points": [
        "Crossed E and B: undeflected if v = E/B, independent of q and m.",
        "Mass spectrometer: same v, radius ∝ m/q.",
        "Cyclotron: frequency qB/2πm; maximum KE q²B²R²/2m."
      ],
      "formulaRefs": [
        "f-velocity-selector"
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
      "id": "force-on-conductor",
      "heading": "Force on a current-carrying conductor",
      "body": "A wire carrying a current contains charges drifting with velocity v⃗_d. Each feels q v⃗_d × B⃗, and the sum over all of them in a length L of wire (n per unit volume, cross-section A) is\n\n  F⃗ = (nALq) v⃗_d × B⃗ = I L⃗ × B⃗, F = BIL sin θ,\n\nwhere L⃗ points along the current and θ is the angle between the wire and B⃗. For a curved wire, F⃗ = I ∫ dl⃗ × B⃗.\n\nUseful results:\n\n- A straight wire parallel to B feels no force.\n- In a uniform field, the force on any wire between two points equals the force on a straight wire joining those points. A closed loop in a uniform field therefore feels zero net force (though it can feel a torque).\n- Direction: the right-hand rule for L⃗ × B⃗ (or Fleming's left-hand rule).\n\nA wire carrying current across a field can be held up against gravity if BIL = mg — the principle behind electromagnetic levitation demonstrations.",
      "points": [
        "F⃗ = I L⃗ × B⃗; F = BIL sin θ.",
        "Wire ∥ B: no force.",
        "Uniform field: curved wire = straight chord; closed loop: zero net force."
      ],
      "figures": [
        {
          "id": "fig-d03-force-on-wire",
          "src": "/content/c12-moving-charges-and-magnetism/D03-force-on-wire.svg",
          "alt": "A straight wire carries a current I to the right through a uniform magnetic field directed into the page. The force on a length L of the wire is BIL, directed up the page, perpendicular to both the wire and the field.",
          "provenance": {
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
        "f-force-wire"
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
      "id": "biot-savart",
      "heading": "The Biot–Savart law",
      "body": "The magnetic field produced by a small element dl⃗ of a wire carrying current I, at a point P whose position relative to the element is r⃗, is\n\n  dB⃗ = (μ₀/4π) I dl⃗ × r̂/r², dB = (μ₀/4π) I dl sin θ/r²,\n\nwhere θ is the angle between dl⃗ and r⃗, and μ₀ = 4π × 10⁻⁷ T m A⁻¹ is the permeability of free space. The total field is the vector sum (integral) over the whole wire.\n\nComparison with Coulomb's law:\n- Both fall off as 1/r² and both obey superposition.\n- The electric field of a point charge is along r̂; the magnetic field of a current element is perpendicular to both dl⃗ and r⃗.\n- The magnetic field of an element is zero along its own line (θ = 0 or 180°).\n\nThe constants are linked: 1/√(μ₀ε₀) = c = 3 × 10⁸ m s⁻¹, the speed of light — a clue, followed up in Chapter 24, that light is an electromagnetic wave.\n\nFinite straight wire. Integrating the Biot–Savart law along a straight wire gives, at perpendicular distance d,\n\n  B = (μ₀I/4πd)(sin α + sin β),\n\nwhere α and β are the angles that the ends of the wire subtend at P, measured from the perpendicular. For an infinitely long wire α = β = 90° and B = μ₀I/(2πd); at a point opposite one end of a semi-infinite wire, B = μ₀I/(4πd).",
      "points": [
        "dB = (μ₀/4π) I dl sin θ/r²; dB⃗ ⟂ dl⃗ and r⃗.",
        "μ₀ = 4π × 10⁻⁷ T m A⁻¹; c = 1/√(μ₀ε₀).",
        "Finite wire: B = (μ₀I/4πd)(sin α + sin β).",
        "No field along the line of a current element."
      ],
      "figures": [
        {
          "id": "fig-d04-biot-savart",
          "src": "/content/c12-moving-charges-and-magnetism/D04-biot-savart.svg",
          "alt": "A long wire carries current I upwards. A short element dl of the wire is at the origin of a vector r drawn to a point P on the right. The angle between dl and r is θ. The field dB at P due to the element points into the page, perpendicular to both dl and r.",
          "provenance": {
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
        "f-biot-savart"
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
      "id": "circular-loop",
      "heading": "Field of a circular current loop",
      "body": "For a circular loop of radius R carrying current I, the field at a point on its axis, a distance x from the centre, is\n\n  B = μ₀IR²/[2(R² + x²)^{3/2}], along the axis.\n\nAt the centre (x = 0) this becomes\n\n  B = μ₀I/(2R), and for N turns μ₀NI/(2R).\n\nFar along the axis (x ≫ R), B ≈ μ₀IR²/(2x³) = (μ₀/4π)(2m/x³), where m = IπR² is the loop's magnetic moment — the same form as the axial field of an electric dipole. A current loop is a magnetic dipole.\n\nCircular arc. An arc of the same radius subtending an angle φ (in radians) at the centre contributes the fraction φ/2π of the full-loop field:\n\n  B = μ₀Iφ/(4πR).\n\nA semicircle gives μ₀I/(4R). Straight wires pointing at the centre contribute nothing there (θ = 0 for every element).\n\nThe direction is given by the right-hand thumb rule: curl the fingers of the right hand in the direction of the current; the thumb points along B⃗ through the loop.\n\nDerivation — Field on the axis of a circular loop\n1. Take an element dl at the top of the loop. Its distance to P is s = √(R² + x²), and dl⃗ ⟂ s⃗, so dB = (μ₀/4π)I dl/s², directed perpendicular to s⃗.\n2. Resolve dB along the axis and perpendicular to it. The perpendicular components from diametrically opposite elements cancel.\n3. The axial component is dB × (R/s). Adding over the whole loop (∮dl = 2πR): B = (μ₀/4π)(I/s²)(R/s)(2πR).\n4. B = μ₀IR²/(2s³) = μ₀IR²/[2(R² + x²)^{3/2}].\nResult: B = μ₀IR²/2(R² + x²)^{3/2}; at the centre μ₀I/2R.",
      "points": [
        "Axis: B = μ₀IR²/2(R² + x²)^{3/2}; centre μ₀NI/2R.",
        "Arc of angle φ: B = μ₀Iφ/4πR; semicircle μ₀I/4R.",
        "Far field ∝ 1/x³: a loop is a magnetic dipole, m = IA.",
        "Right-hand thumb rule gives the direction."
      ],
      "figures": [
        {
          "id": "fig-d05-loop-axis",
          "src": "/content/c12-moving-charges-and-magnetism/D05-loop-axis.svg",
          "alt": "A circular loop of radius R seen obliquely, with current coming out of the page at the top of the loop and going into the page at the bottom. A point P lies on the axis a distance x from the centre. The field at P points along the axis, to the right, with magnitude μ₀IR²/2(R² + x²)^{3/2}.",
          "provenance": {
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
        "f-loop-axis"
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
      "id": "ampere-law",
      "heading": "Ampère's circuital law and the long straight wire",
      "body": "Ampère's circuital law: the line integral of B⃗ round any closed loop equals μ₀ times the total current threading the loop:\n\n  ∮ B⃗ · dl⃗ = μ₀ I_enclosed.\n\nCurrents are counted positive if they thread the loop in the direction given by the right-hand rule (fingers round the loop, thumb along the current). As with Gauss's law, the law always holds, but it gives B easily only when symmetry makes B⃗ constant in size and parallel to dl⃗ along a suitable Amperian loop.\n\nLong straight wire. By symmetry the field lines are circles centred on the wire, and B is the same at every point of a circle of radius r. Taking that circle as the Amperian loop:\n\n  B × 2πr = μ₀I ⇒ B = μ₀I/(2πr).\n\nThe field falls off as 1/r. Its direction follows the right-hand grip rule: thumb along the current, fingers curl in the direction of B⃗.\n\nInside a thick wire (radius a, current spread uniformly): only the fraction r²/a² of the current is enclosed, so B = μ₀Ir/(2πa²) for r < a — rising linearly to the surface and then falling as 1/r outside. A hollow pipe has B = 0 inside.\n\nDerivation — Field of a long straight wire from Ampère's law\n1. Symmetry: B⃗ must be tangent to circles centred on the wire, with the same magnitude at every point of a given circle.\n2. Choose an Amperian circle of radius r. Along it B⃗ ∥ dl⃗, so ∮B⃗·dl⃗ = B × 2πr.\n3. The current threading the circle is I.\n4. B × 2πr = μ₀I ⇒ B = μ₀I/(2πr).\nResult: B = μ₀I/(2πr), in circles round the wire (right-hand grip rule).",
      "points": [
        "∮B⃗·dl⃗ = μ₀I_enc.",
        "Long wire: B = μ₀I/2πr, circular field lines.",
        "Inside a thick uniform wire: B = μ₀Ir/2πa²; hollow pipe: 0 inside."
      ],
      "figures": [
        {
          "id": "fig-d06-ampere-wire",
          "src": "/content/c12-moving-charges-and-magnetism/D06-ampere-wire.svg",
          "alt": "A long straight wire perpendicular to the page carries current out of the page. Its magnetic field lines are concentric circles around it, running anticlockwise. A dashed circle of radius r is the Amperian loop; along it the field has constant magnitude B and is tangent to the loop.",
          "provenance": {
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
        "f-ampere",
        "f-straight-wire"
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
      "id": "solenoid-toroid",
      "heading": "Solenoid and toroid",
      "body": "A solenoid is a long coil of wire wound as a helix. When it carries a current, the fields of the turns add inside and nearly cancel outside. For a long solenoid with n turns per unit length:\n\n  B = μ₀nI inside (uniform, along the axis), B ≈ 0 outside.\n\nAt either end of a long solenoid the field on the axis falls to μ₀nI/2. The pattern of the field outside a finite solenoid resembles that of a bar magnet, with the end from which the field lines emerge acting as a north pole.\n\nA toroid is a solenoid bent into a ring. With N turns in total, at a distance r from the centre of the ring:\n\n  B = μ₀NI/(2πr) inside the windings, B = 0 in the open space inside the ring and outside it.\n\nFor a thin toroid of mean radius r, N/(2πr) = n and B ≈ μ₀nI, as for a solenoid. A toroid confines its field completely, which is why toroidal cores are used in transformers and in fusion experiments (tokamaks).\n\nDerivation — Field inside a long solenoid\n1. Take a rectangular Amperian loop of length L along the axis direction, with one long side inside the solenoid and one outside.\n2. Inside, B⃗ is uniform and along the axis: contribution BL. Outside, B ≈ 0. On the short sides B⃗ ⟂ dl⃗ (inside) or B = 0 (outside): no contribution.\n3. The loop is threaded by nL turns, each carrying I, so I_enc = nLI.\n4. BL = μ₀nLI ⇒ B = μ₀nI.\nResult: Long solenoid: B = μ₀nI inside, ≈ 0 outside; toroid: B = μ₀NI/2πr.",
      "points": [
        "Solenoid: B = μ₀nI inside, ≈ 0 outside; μ₀nI/2 at the ends.",
        "Toroid: B = μ₀NI/2πr in the windings, zero elsewhere.",
        "A solenoid's external field resembles a bar magnet's."
      ],
      "figures": [
        {
          "id": "fig-d07-solenoid",
          "src": "/content/c12-moving-charges-and-magnetism/D07-solenoid.svg",
          "alt": "Longitudinal section of a solenoid: a row of wire cross-sections along the top carries current out of the page and a row along the bottom carries current into the page. Inside, the field lines are straight, parallel and close together, pointing to the right; outside the field is very weak. A dashed rectangular Amperian loop has one long side inside the solenoid.",
          "provenance": {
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
        "f-solenoid"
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
      "id": "parallel-currents",
      "heading": "Force between parallel currents",
      "body": "Two long parallel wires a distance d apart carry currents I₁ and I₂. Wire 1 produces a field B₁ = μ₀I₁/(2πd) at wire 2, perpendicular to it, so a length L of wire 2 feels a force I₂LB₁. The force per unit length is\n\n  F/L = μ₀I₁I₂/(2πd).\n\n- Parallel wires whose currents flow the same way attract each other; wires whose currents flow opposite ways repel. (Note: the opposite of the rule for like charges.)\n- The forces on the two wires are equal and opposite, in line with Newton's third law.\n\nThis force was the basis of the former definition of the ampere: the current which, flowing in two infinitely long parallel wires 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N per metre of length. Since 2019 the ampere has been defined by fixing the value of the elementary charge e; μ₀ is now a measured quantity equal to 4π × 10⁻⁷ T m A⁻¹ to better than one part in 10⁹.",
      "points": [
        "F/L = μ₀I₁I₂/(2πd).",
        "Like currents attract; unlike currents repel.",
        "Equal and opposite forces on the two wires."
      ],
      "formulaRefs": [
        "f-parallel-currents"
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
      "id": "torque-loop",
      "heading": "Torque on a current loop",
      "body": "A rectangular loop of sides a and b, carrying current I, is placed in a uniform field B⃗. The net force on it is zero (closed loop in a uniform field), but the forces on opposite sides need not act along the same line, so there can be a torque.\n\nDefine the loop's magnetic dipole moment\n\n  m⃗ = NIA n̂,\n\nwhere N is the number of turns, A the area and n̂ the unit normal given by the right-hand rule (fingers along the current, thumb along n̂). Then\n\n  τ⃗ = m⃗ × B⃗, τ = NIAB sin θ,\n\nwhere θ is the angle between m⃗ and B⃗. The result holds for a plane loop of any shape. The torque tends to turn m⃗ into line with B⃗.\n\nEnergy. The potential energy of the loop in the field is U = −m⃗ · B⃗ = −mB cos θ — exactly as for an electric dipole in an electric field. θ = 0 is stable equilibrium; θ = 180° is unstable; the work needed to turn the loop from θ = 0 to 180° is 2mB.\n\nAn electron orbiting a nucleus is a tiny current loop, and so has a magnetic moment; this is the starting point for the magnetism of matter (Chapter 21).\n\nDerivation — Torque on a rectangular loop\n1. Let the loop's sides of length a be perpendicular to B⃗ and its sides of length b be in the plane containing B⃗ and the normal, with the normal at angle θ to B⃗.\n2. The forces on the two sides of length b are equal, opposite and along the same line: they cancel and give no torque.\n3. The sides of length a each feel F = IaB, in opposite directions, separated perpendicular to the forces by b sin θ: they form a couple.\n4. τ = IaB × b sin θ = IAB sin θ (A = ab); for N turns τ = NIAB sin θ = mB sin θ.\nResult: τ⃗ = m⃗ × B⃗, τ = NIAB sin θ, with m = NIA.",
      "points": [
        "m⃗ = NIA n̂ (A m²); right-hand rule for n̂.",
        "τ⃗ = m⃗ × B⃗; τ = NIAB sin θ; net force zero in uniform B.",
        "U = −m⃗·B⃗; work to flip from stable to unstable: 2mB."
      ],
      "figures": [
        {
          "id": "fig-d08-loop-torque",
          "src": "/content/c12-moving-charges-and-magnetism/D08-loop-torque.svg",
          "alt": "Top view of a rectangular coil in a uniform magnetic field pointing right. The two long sides of the coil appear as wire cross-sections: one with current out of the page, pushed up by a force IlB, and one with current into the page, pushed down by an equal force. The coil's magnetic moment m makes an angle θ with the field. The two forces form a couple that turns m towards B.",
          "provenance": {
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
        "f-magnetic-moment",
        "f-loop-torque"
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
      "id": "galvanometer",
      "heading": "The moving-coil galvanometer",
      "body": "A moving-coil galvanometer has a coil of N turns and area A pivoted between the concave poles of a permanent magnet, around a soft-iron cylinder. This shape makes the field radial, so the plane of the coil is always parallel to B⃗ and the torque is NIAB whatever the deflection. A spring provides a restoring torque kφ, where φ is the deflection. At equilibrium\n\n  NIAB = kφ ⇒ φ = (NAB/k) I.\n\nThe deflection is proportional to the current, so the scale is linear.\n\n- Current sensitivity: φ/I = NAB/k.\n- Voltage sensitivity: φ/V = NAB/(kG), where G is the coil's resistance.\n\nDoubling N doubles the current sensitivity, but if it also doubles G, the voltage sensitivity is unchanged.\n\nConversion into an ammeter. A galvanometer of resistance G gives full-scale deflection at a small current I_g. To measure currents up to I, connect a small shunt S in parallel so that only I_g goes through the coil:\n\n  I_g G = (I − I_g)S ⇒ S = I_g G/(I − I_g).\n\nThe ammeter's resistance (G ∥ S) is very small; an ideal ammeter has zero resistance.\n\nConversion into a voltmeter. To measure voltages up to V, connect a large resistance R in series:\n\n  V = I_g(G + R) ⇒ R = V/I_g − G.\n\nThe voltmeter's resistance is very large; an ideal voltmeter draws no current.",
      "points": [
        "Radial field ⇒ torque NIAB at all deflections; φ = (NAB/k)I.",
        "Current sensitivity NAB/k; voltage sensitivity NAB/(kG).",
        "Ammeter: shunt S = I_gG/(I − I_g) in parallel.",
        "Voltmeter: series R = V/I_g − G."
      ],
      "formulaRefs": [
        "f-galvanometer",
        "f-meter-conversion"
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
      "text": "F⃗ = q(E⃗ + v⃗ × B⃗); F = qvB sin θ; no work by the magnetic force.",
      "ref": "magnetic-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "1 T = 1 N A⁻¹ m⁻¹ = 10⁴ gauss.",
      "ref": "magnetic-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "r = mv/qB; T = 2πm/qB (independent of v).",
      "ref": "motion-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Helix: radius mv sin θ/qB, pitch 2πmv cos θ/qB.",
      "ref": "motion-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Velocity selector: v = E/B.",
      "ref": "combined-fields",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F⃗ = I L⃗ × B⃗; closed loop in uniform B: zero net force.",
      "ref": "force-on-conductor",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "dB = (μ₀/4π) I dl sin θ/r²; μ₀ = 4π × 10⁻⁷ T m A⁻¹.",
      "ref": "biot-savart",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Finite wire: (μ₀I/4πd)(sin α + sin β).",
      "ref": "biot-savart",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Loop centre: μ₀NI/2R; arc: μ₀Iφ/4πR.",
      "ref": "circular-loop",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "∮B⃗·dl⃗ = μ₀I_enc; long wire B = μ₀I/2πr.",
      "ref": "ampere-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Solenoid μ₀nI inside; toroid μ₀NI/2πr.",
      "ref": "solenoid-toroid",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F/L = μ₀I₁I₂/2πd; like currents attract.",
      "ref": "parallel-currents",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "m = NIA; τ = mB sin θ; U = −m⃗·B⃗.",
      "ref": "torque-loop",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Galvanometer: NIAB = kφ (radial field).",
      "ref": "galvanometer",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ammeter: shunt S = I_gG/(I − I_g); voltmeter: R = V/I_g − G.",
      "ref": "galvanometer",
      "provenance": {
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
      "id": "f-lorentz",
      "label": "Lorentz force",
      "expression": "F⃗ = q(E⃗ + v⃗ × B⃗); magnetic part F = qvB sin θ",
      "variables": [
        {
          "symbol": "B",
          "name": "magnetic field",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        },
        {
          "symbol": "v",
          "name": "velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "q",
          "name": "charge",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "point charge"
      ],
      "derivedFrom": "Experiment / definition of B",
      "commonMistakes": [
        "forgetting to reverse the direction for a negative charge"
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
      "id": "f-radius",
      "label": "Circular and helical motion",
      "expression": "r = mv/qB = √(2mK)/qB; T = 2πm/qB; pitch = 2πmv cos θ/qB",
      "variables": [
        {
          "symbol": "r",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "T",
          "name": "period",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "uniform B"
      ],
      "derivedFrom": "qvB = mv²/r",
      "commonMistakes": [
        "using v instead of v sin θ for the helix radius"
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
      "id": "f-velocity-selector",
      "label": "Velocity selector",
      "expression": "v = E/B (crossed fields, undeflected)",
      "variables": [
        {
          "symbol": "E",
          "name": "electric field",
          "unit": "V m⁻¹",
          "dimension": "[M L T-3 A-1]"
        }
      ],
      "conditions": [
        "E⃗ ⟂ B⃗ ⟂ v⃗"
      ],
      "derivedFrom": "qE = qvB",
      "commonMistakes": [
        "writing v = B/E"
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
      "id": "f-force-wire",
      "label": "Force on a current",
      "expression": "F⃗ = I L⃗ × B⃗; F = BIL sin θ",
      "variables": [
        {
          "symbol": "I",
          "name": "current",
          "unit": "A",
          "dimension": "[A]"
        },
        {
          "symbol": "L",
          "name": "length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "straight wire, uniform B"
      ],
      "derivedFrom": "Sum of q v⃗_d × B⃗",
      "commonMistakes": [
        "using the angle with the normal"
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
      "id": "f-biot-savart",
      "label": "Biot–Savart law",
      "expression": "dB = (μ₀/4π) I dl sin θ/r²; dB⃗ ∝ dl⃗ × r̂",
      "variables": [
        {
          "symbol": "μ₀",
          "name": "permeability of free space, 4π × 10⁻⁷",
          "unit": "T m A⁻¹",
          "dimension": "[M L T-2 A-2]"
        },
        {
          "symbol": "θ",
          "name": "angle between dl⃗ and r⃗",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "steady currents"
      ],
      "derivedFrom": "Experiment",
      "commonMistakes": [
        "taking dB⃗ along r⃗"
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
      "id": "f-straight-wire",
      "label": "Straight wire",
      "expression": "infinite: B = μ₀I/2πr; finite: (μ₀I/4πd)(sin α + sin β)",
      "variables": [
        {
          "symbol": "d",
          "name": "perpendicular distance",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "α, β measured from the perpendicular"
      ],
      "derivedFrom": "Biot–Savart integration or Ampère's law",
      "commonMistakes": [
        "using 1/r² dependence"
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
      "id": "f-loop-axis",
      "label": "Circular loop and arc",
      "expression": "axis: B = μ₀IR²/2(R² + x²)^{3/2}; centre μ₀NI/2R; arc μ₀Iφ/4πR",
      "variables": [
        {
          "symbol": "R",
          "name": "loop radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "x",
          "name": "distance along axis",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "φ",
          "name": "arc angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "circular loop"
      ],
      "derivedFrom": "Biot–Savart with axial components",
      "commonMistakes": [
        "using degrees for φ"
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
      "id": "f-ampere",
      "label": "Ampère's circuital law",
      "expression": "∮B⃗·dl⃗ = μ₀I_enc",
      "variables": [
        {
          "symbol": "I_enc",
          "name": "current through the loop",
          "unit": "A",
          "dimension": "[A]"
        }
      ],
      "conditions": [
        "steady currents"
      ],
      "derivedFrom": "Equivalent to Biot–Savart for steady currents",
      "commonMistakes": [
        "counting currents outside the loop"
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
      "id": "f-solenoid",
      "label": "Solenoid and toroid",
      "expression": "solenoid B = μ₀nI (μ₀nI/2 at the ends); toroid B = μ₀NI/2πr",
      "variables": [
        {
          "symbol": "n",
          "name": "turns per unit length",
          "unit": "m⁻¹",
          "dimension": "[L-1]"
        },
        {
          "symbol": "N",
          "name": "total turns",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "long solenoid"
      ],
      "derivedFrom": "Ampère's law with a rectangular loop",
      "commonMistakes": [
        "using total N instead of n"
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
      "id": "f-parallel-currents",
      "label": "Parallel currents",
      "expression": "F/L = μ₀I₁I₂/(2πd)",
      "variables": [
        {
          "symbol": "d",
          "name": "separation",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "long parallel wires"
      ],
      "derivedFrom": "F = I₂LB₁",
      "commonMistakes": [
        "thinking like currents repel"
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
      "id": "f-magnetic-moment",
      "label": "Magnetic moment of a loop",
      "expression": "m = NIA; U = −m⃗·B⃗",
      "variables": [
        {
          "symbol": "m",
          "name": "magnetic moment",
          "unit": "A m²",
          "dimension": "[A L2]"
        },
        {
          "symbol": "A",
          "name": "area",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "plane loop"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "omitting N"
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
      "id": "f-loop-torque",
      "label": "Torque on a loop",
      "expression": "τ⃗ = m⃗ × B⃗; τ = NIAB sin θ",
      "variables": [
        {
          "symbol": "τ",
          "name": "torque",
          "unit": "N m",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "θ",
          "name": "angle between m⃗ and B⃗",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "uniform B"
      ],
      "derivedFrom": "Couple on opposite sides",
      "commonMistakes": [
        "measuring θ from the plane of the coil"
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
      "id": "f-galvanometer",
      "label": "Moving-coil galvanometer",
      "expression": "NIAB = kφ; current sensitivity φ/I = NAB/k; voltage sensitivity NAB/kG",
      "variables": [
        {
          "symbol": "k",
          "name": "torsion constant",
          "unit": "N m rad⁻¹",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "φ",
          "name": "deflection",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "radial field"
      ],
      "derivedFrom": "Torque balance",
      "commonMistakes": [
        "assuming more turns always raises voltage sensitivity"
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
      "id": "f-meter-conversion",
      "label": "Ammeter and voltmeter",
      "expression": "shunt S = I_gG/(I − I_g); series R = V/I_g − G",
      "variables": [
        {
          "symbol": "G",
          "name": "galvanometer resistance",
          "unit": "Ω",
          "dimension": "[M L2 T-3 A-2]"
        },
        {
          "symbol": "I_g",
          "name": "full-scale current",
          "unit": "A",
          "dimension": "[A]"
        }
      ],
      "conditions": [
        "full-scale deflection at I_g"
      ],
      "derivedFrom": "Voltage division / current division",
      "commonMistakes": [
        "putting the shunt in series"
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
      "id": "g-force",
      "title": "G1 — Force on charges and currents",
      "formulaIds": [
        "f-lorentz",
        "f-radius",
        "f-velocity-selector",
        "f-force-wire"
      ]
    },
    {
      "id": "g-sources",
      "title": "G2 — Fields of currents",
      "formulaIds": [
        "f-biot-savart",
        "f-straight-wire",
        "f-loop-axis",
        "f-ampere",
        "f-solenoid"
      ]
    },
    {
      "id": "g-torque",
      "title": "G3 — Parallel currents, torque, galvanometer",
      "formulaIds": [
        "f-parallel-currents",
        "f-magnetic-moment",
        "f-loop-torque",
        "f-galvanometer",
        "f-meter-conversion"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-lorentz",
    "f-radius",
    "f-force-wire",
    "f-biot-savart",
    "f-straight-wire",
    "f-loop-axis",
    "f-ampere",
    "f-solenoid"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A proton moves at 2 × 10⁶ m s⁻¹ at right angles to a uniform magnetic field of 0.5 T. Find the magnetic force on it.",
      "steps": [
        "Given: q = 1.6 × 10⁻¹⁹ C; v = 2 × 10⁶ m s⁻¹; B = 0.5 T; θ = 90°",
        "Required: F",
        "Principle: F = qvB sin θ. — The velocity is perpendicular to the field, so sin θ = 1.",
        "F = 1.6 × 10⁻¹⁹ × 2 × 10⁶ × 0.5.",
        "F = 1.6 × 10⁻¹³ N, perpendicular to both v⃗ and B⃗.",
        "Alternative: Compared with the proton's weight (1.6 × 10⁻²⁶ N), the magnetic force is about 10¹³ times larger, so gravity can be ignored.",
        "Trap: Forgetting sin θ when the angle is not 90°."
      ],
      "answer": "1.6 × 10⁻¹³ N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-lorentz"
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
      "problem": "An electron moves at 3 × 10⁶ m s⁻¹ perpendicular to a uniform field of 1 mT. Find the radius of its circular path.",
      "steps": [
        "Given: v = 3 × 10⁶ m s⁻¹; B = 1 × 10⁻³ T; mₑ = 9.1 × 10⁻³¹ kg",
        "Required: r",
        "Principle: qvB = mv²/r ⇒ r = mv/qB. — The magnetic force supplies the centripetal force.",
        "mv = 9.1 × 10⁻³¹ × 3 × 10⁶ = 2.73 × 10⁻²⁴ kg m s⁻¹.",
        "qB = 1.6 × 10⁻¹⁹ × 10⁻³ = 1.6 × 10⁻²² C T.",
        "r = 2.73 × 10⁻²⁴/1.6 × 10⁻²² ≈ 1.71 × 10⁻² m = 1.71 cm.",
        "Alternative: Period T = 2πm/qB = 3.57 × 10⁻⁸ s, independent of the speed.",
        "Trap: Leaving B in millitesla."
      ],
      "answer": "1.71 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-radius"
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
      "level": "jee-main",
      "problem": "A proton enters a uniform field of 0.1 T with speed 4 × 10⁵ m s⁻¹ at 60° to the field. Find the radius and the pitch of its helix.",
      "steps": [
        "Given: v = 4 × 10⁵ m s⁻¹; θ = 60°; B = 0.1 T; mₚ = 1.67 × 10⁻²⁷ kg",
        "Required: r, p",
        "Principle: r = mv sin θ/qB; pitch = (v cos θ)T = 2πmv cos θ/qB. — Only the perpendicular component turns; the parallel component carries the particle along B.",
        "v⊥ = 4 × 10⁵ × 0.866 = 3.46 × 10⁵ m s⁻¹; v∥ = 2 × 10⁵ m s⁻¹.",
        "r = 1.67 × 10⁻²⁷ × 3.46 × 10⁵/(1.6 × 10⁻²⁰) ≈ 3.62 × 10⁻² m.",
        "T = 2πm/qB = 6.56 × 10⁻⁷ s; pitch = 2 × 10⁵ × 6.56 × 10⁻⁷ ≈ 0.131 m.",
        "Alternative: Pitch/radius = 2π cot θ = 2π/√3 ≈ 3.63, a quick check.",
        "Trap: Using v instead of v sin θ for the radius."
      ],
      "answer": "3.62 cm (pitch ≈ 13.1 cm)",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-radius"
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
      "id": "se-04",
      "level": "neet",
      "problem": "In crossed fields E = 3 × 10⁴ V m⁻¹ and B = 0.02 T, what speed of charged particle passes undeflected?",
      "steps": [
        "Given: E = 3 × 10⁴ V m⁻¹; B = 0.02 T",
        "Required: v",
        "Principle: qE = qvB ⇒ v = E/B. — The electric and magnetic forces must cancel.",
        "Undeflected motion needs qE = qvB.",
        "v = 3 × 10⁴/0.02 = 1.5 × 10⁶ m s⁻¹.",
        "Alternative: The result does not involve q or m, so electrons and protons of this speed both pass.",
        "Trap: Writing v = B/E."
      ],
      "answer": "1.5 × 10⁶ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-velocity-selector"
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
      "level": "board",
      "problem": "A 0.5 m wire carrying 4 A lies at 30° to a uniform field of 0.3 T. Find the force on it.",
      "steps": [
        "Given: L = 0.5 m; I = 4 A; B = 0.3 T; θ = 30°",
        "Required: F",
        "Principle: F = BIL sin θ. — Only the component of the wire perpendicular to B matters.",
        "sin 30° = 0.5.",
        "F = 0.3 × 4 × 0.5 × 0.5 = 0.3 N.",
        "Alternative: If the wire were perpendicular to B, the force would double to 0.6 N.",
        "Trap: Using cos 30°."
      ],
      "answer": "0.3 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-force-wire"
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
      "problem": "A horizontal wire of mass 0.05 kg per metre lies at right angles to a horizontal field of 0.5 T. What current makes the magnetic force balance its weight? (g = 9.8 m s⁻²)",
      "steps": [
        "Given: m/L = 0.05 kg m⁻¹; B = 0.5 T; g = 9.8 m s⁻²",
        "Required: I",
        "Principle: BIL = mg ⇒ I = (m/L)g/B. — The magnetic force must be upward and equal to the weight.",
        "Weight per metre = 0.05 × 9.8 = 0.49 N m⁻¹.",
        "I = 0.49/0.5 = 0.98 A, in the direction that makes I L⃗ × B⃗ point up.",
        "Alternative: The length cancels: any length of this wire floats at the same current.",
        "Trap: Forgetting to check the direction of the current."
      ],
      "answer": "0.98 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-force-wire"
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
      "problem": "Find the magnetic field 5 cm from a long straight wire carrying 10 A.",
      "steps": [
        "Given: I = 10 A; r = 0.05 m",
        "Required: B",
        "Principle: B = μ₀I/2πr. — Long straight wire.",
        "μ₀/2π = 2 × 10⁻⁷ T m A⁻¹.",
        "B = 2 × 10⁻⁷ × 10/0.05 = 4 × 10⁻⁵ T.",
        "Alternative: That is comparable to the Earth's field, which is why a nearby wire deflects a compass.",
        "Trap: Using r = 5 instead of 0.05 m."
      ],
      "answer": "4 × 10⁻⁵ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-straight-wire"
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
      "level": "board",
      "problem": "A circular coil of 100 turns and radius 10 cm carries 0.5 A. Find the field at its centre.",
      "steps": [
        "Given: N = 100; R = 0.1 m; I = 0.5 A",
        "Required: B",
        "Principle: B = μ₀NI/2R. — Every turn contributes equally at the centre.",
        "μ₀NI = 4π × 10⁻⁷ × 100 × 0.5 = 6.28 × 10⁻⁵.",
        "B = 6.28 × 10⁻⁵/0.2 = 3.14 × 10⁻⁴ T.",
        "Alternative: Written as π × 10⁻⁴ T.",
        "Trap: Using the diameter for R."
      ],
      "answer": "3.14 × 10⁻⁴ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-loop-axis"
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
      "problem": "A loop of radius 10 cm carries 5 A. Find the field on its axis 10 cm from the centre, and compare it with the field at the centre.",
      "steps": [
        "Given: R = 0.1 m; I = 5 A; x = 0.1 m",
        "Required: B",
        "Principle: B = μ₀IR²/2(R² + x²)^{3/2}. — Only the axial components of the elements' fields add.",
        "R² + x² = 0.02 m²; (0.02)^{3/2} = 2.83 × 10⁻³ m³.",
        "B = 4π × 10⁻⁷ × 5 × 0.01/(2 × 2.83 × 10⁻³) ≈ 1.11 × 10⁻⁵ T.",
        "At the centre B₀ = μ₀I/2R = 3.14 × 10⁻⁵ T; B/B₀ = 1/2√2 ≈ 0.354.",
        "Alternative: B/B₀ = [R²/(R² + x²)]^{3/2} = (1/2)^{3/2}.",
        "Trap: Forgetting the power 3/2."
      ],
      "answer": "1.11 × 10⁻⁵ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-loop-axis"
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
      "problem": "A solenoid 0.5 m long has 500 turns and carries 2 A. Find the field inside it.",
      "steps": [
        "Given: L = 0.5 m; N = 500; I = 2 A",
        "Required: B",
        "Principle: B = μ₀nI with n = N/L. — Long solenoid: uniform field inside.",
        "n = 500/0.5 = 1000 m⁻¹.",
        "B = 4π × 10⁻⁷ × 1000 × 2 ≈ 2.51 × 10⁻³ T.",
        "Alternative: Near either end the field is about half: 1.26 × 10⁻³ T.",
        "Trap: Using N = 500 instead of n."
      ],
      "answer": "2.51 × 10⁻³ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-solenoid"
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
      "problem": "Two long parallel wires 10 cm apart carry 10 A and 20 A in the same direction. Find the force per metre between them.",
      "steps": [
        "Given: I₁ = 10 A; I₂ = 20 A; d = 0.1 m",
        "Required: F/L",
        "Principle: F/L = μ₀I₁I₂/2πd. — Each wire sits in the field of the other.",
        "F/L = 2 × 10⁻⁷ × 10 × 20/0.1.",
        "F/L = 4 × 10⁻⁴ N m⁻¹, attractive (currents in the same direction).",
        "Alternative: Newton's third law: each wire feels the same 4 × 10⁻⁴ N per metre even though the currents differ.",
        "Trap: Saying the wire with the larger current feels a larger force."
      ],
      "answer": "4 × 10⁻⁴ N m⁻¹ (attractive)",
      "answerUnit": "N m⁻¹",
      "formulaRefs": [
        "f-parallel-currents"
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
      "problem": "Two long parallel wires 20 cm apart carry 10 A and 30 A in the same direction. Where between them is the magnetic field zero?",
      "steps": [
        "Given: I₁ = 10 A; I₂ = 30 A; d = 0.2 m",
        "Required: x from the 10 A wire",
        "Principle: Between like currents the two fields are opposite; set them equal. — B ∝ I/r for each wire.",
        "μ₀I₁/2πx = μ₀I₂/2π(d − x) ⇒ 10/x = 30/(0.2 − x).",
        "0.2 − x = 3x ⇒ x = 0.05 m = 5 cm from the 10 A wire.",
        "Alternative: The neutral point is always nearer the smaller current.",
        "Trap: Looking for the point outside the wires (that is for opposite currents)."
      ],
      "answer": "5 cm from the 10 A wire",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-straight-wire"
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
      "problem": "A long wire is bent into a hairpin: two long parallel straight parts joined by a semicircle of radius 5 cm. It carries 10 A. Find the field at the centre of the semicircle.",
      "steps": [
        "Given: R = 0.05 m; I = 10 A",
        "Required: B",
        "Principle: Superpose: semicircle μ₀I/4R plus two semi-infinite wires, each μ₀I/4πR. — All three parts give fields in the same direction at the centre.",
        "Semicircle: μ₀I/4R = 4π × 10⁻⁷ × 10/0.2 = 6.28 × 10⁻⁵ T.",
        "Each straight part ends at the perpendicular through the centre: μ₀I/4πR = 2 × 10⁻⁵ T; two give 4 × 10⁻⁵ T.",
        "B = 6.28 × 10⁻⁵ + 4 × 10⁻⁵ ≈ 1.03 × 10⁻⁴ T.",
        "Alternative: In compact form B = (μ₀I/4R)(1 + 2/π).",
        "Trap: Using μ₀I/2πR (an infinite wire) for each straight part."
      ],
      "answer": "1.03 × 10⁻⁴ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-loop-axis",
        "f-straight-wire"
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
      "level": "neet",
      "problem": "A square coil of 50 turns and side 10 cm carries 2 A in a field of 0.4 T. The normal to the coil makes 30° with the field. Find the torque.",
      "steps": [
        "Given: N = 50; A = 0.01 m²; I = 2 A; B = 0.4 T; θ = 30°",
        "Required: τ",
        "Principle: τ = NIAB sin θ. — θ is the angle between m⃗ (the normal) and B⃗.",
        "m = NIA = 50 × 2 × 0.01 = 1 A m².",
        "τ = 1 × 0.4 × sin 30° = 0.2 N m.",
        "Alternative: Maximum torque, with the plane of the coil along B, would be 0.4 N m.",
        "Trap: Taking θ as the angle between the plane of the coil and B."
      ],
      "answer": "0.2 N m",
      "answerUnit": "N m",
      "formulaRefs": [
        "f-magnetic-moment",
        "f-loop-torque"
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
      "problem": "A long cylindrical wire of radius 2 cm carries 10 A spread uniformly over its cross-section. Find the field 1 cm from the axis and 4 cm from the axis.",
      "steps": [
        "Given: a = 0.02 m; I = 10 A",
        "Required: B(1 cm), B(4 cm)",
        "Principle: Ampère's law: inside B = μ₀Ir/2πa²; outside B = μ₀I/2πr. — Inside, the loop encloses only the fraction r²/a² of the current.",
        "Inside: B = 2 × 10⁻⁷ × 10 × 0.01/(0.02)² = 5 × 10⁻⁵ T.",
        "Outside: B = 2 × 10⁻⁷ × 10/0.04 = 5 × 10⁻⁵ T.",
        "Alternative: The field peaks at the surface, where it is 1 × 10⁻⁴ T.",
        "Trap: Using the whole current for a point inside."
      ],
      "answer": "5 × 10⁻⁵ T at both points",
      "answerUnit": "T",
      "formulaRefs": [
        "f-ampere"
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
      "level": "neet",
      "problem": "A galvanometer of resistance 50 Ω gives full-scale deflection at 5 mA. What shunt converts it into a 0–5 A ammeter?",
      "steps": [
        "Given: G = 50 Ω; I_g = 5 × 10⁻³ A; I = 5 A",
        "Required: S",
        "Principle: I_gG = (I − I_g)S. — The shunt and galvanometer share the same voltage.",
        "I − I_g = 4.995 A.",
        "S = 5 × 10⁻³ × 50/4.995 ≈ 0.0501 Ω, connected in parallel.",
        "Alternative: For a 0–10 V voltmeter instead: R = 10/0.005 − 50 = 1950 Ω in series.",
        "Trap: Putting the shunt in series."
      ],
      "answer": "0.0501 Ω in parallel",
      "answerUnit": "Ω",
      "formulaRefs": [
        "f-meter-conversion"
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
      "problem": "A proton moving at 1 × 10⁶ m s⁻¹ enters, at right angles, a region 5 cm wide containing a uniform field of 0.2 T parallel to the boundaries. Through what angle is it deflected when it leaves?",
      "steps": [
        "Given: v = 1 × 10⁶ m s⁻¹; B = 0.2 T; d = 0.05 m",
        "Required: deflection θ",
        "Principle: Inside, the path is a circular arc of radius r = mv/qB; sin θ = d/r if r > d. — The proton turns through the angle subtended by the arc it covers across the strip.",
        "r = 1.67 × 10⁻²⁷ × 10⁶/(1.6 × 10⁻¹⁹ × 0.2) = 5.22 × 10⁻² m.",
        "r > d, so the proton gets through; sin θ = 0.05/0.0522 = 0.958.",
        "θ ≈ 73.4°.",
        "Alternative: If d exceeded r = 5.22 cm, the proton would turn back and leave through the side it entered.",
        "Trap: Using θ = d/r (small-angle) for a large deflection."
      ],
      "answer": "73.4°",
      "answerUnit": "degree",
      "formulaRefs": [
        "f-radius"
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
      "question": "The SI unit of magnetic field is the",
      "options": [
        "tesla",
        "weber",
        "gauss",
        "henry"
      ],
      "correctIndex": 0,
      "solution": "B is measured in tesla (T = N A⁻¹ m⁻¹). The weber is the unit of flux and the gauss (10⁻⁴ T) is not an SI unit.",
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
      "question": "A charged particle moves parallel to a uniform magnetic field. The magnetic force on it is",
      "options": [
        "qvB/2",
        "2qvB",
        "zero",
        "qvB"
      ],
      "correctIndex": 2,
      "solution": "F = qvB sin θ with θ = 0, so the force is zero and the particle continues in a straight line.",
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
      "question": "An electron moves at 2 × 10⁶ m s⁻¹ perpendicular to a field of 0.1 T. The magnetic force on it is",
      "options": [
        "6.4 × 10⁻¹⁴ N",
        "3.2 × 10⁻¹⁴ N",
        "3.2 × 10⁻¹³ N",
        "1.6 × 10⁻¹⁴ N"
      ],
      "correctIndex": 1,
      "solution": "F = qvB = 1.6 × 10⁻¹⁹ × 2 × 10⁶ × 0.1 = 3.2 × 10⁻¹⁴ N.",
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
      "question": "Assertion (A): A static magnetic field cannot change the kinetic energy of a charged particle.\n\nReason (R): The magnetic force on a moving charge is always perpendicular to its velocity.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "A force perpendicular to the velocity does no work (F⃗·v⃗ = 0), so the speed and kinetic energy stay constant. Both true; the reason explains the assertion.",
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
      "question": "A charged particle circles in a uniform magnetic field. If its speed is doubled, its period of revolution",
      "options": [
        "doubles",
        "halves",
        "becomes four times",
        "is unchanged"
      ],
      "correctIndex": 3,
      "solution": "T = 2πm/qB does not contain v. The radius doubles, but so does the speed, so the time per revolution is the same.",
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
      "question": "The magnetic field 10 cm from a long straight wire carrying 5 A is",
      "options": [
        "2 × 10⁻⁵ T",
        "5 × 10⁻⁵ T",
        "1 × 10⁻⁵ T",
        "1 × 10⁻⁶ T"
      ],
      "correctIndex": 2,
      "solution": "B = μ₀I/2πr = 2 × 10⁻⁷ × 5/0.1 = 1 × 10⁻⁵ T.",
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
      "question": "Both the current in a circular coil and its radius are doubled. The field at its centre",
      "options": [
        "becomes four times",
        "is unchanged",
        "doubles",
        "halves"
      ],
      "correctIndex": 1,
      "solution": "B = μ₀NI/2R ∝ I/R; doubling both leaves the ratio, and the field, unchanged.",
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
      "question": "Two long parallel wires carry currents in opposite directions. They",
      "options": [
        "repel each other",
        "attract each other",
        "exert no force on each other",
        "exert only a torque on each other"
      ],
      "correctIndex": 0,
      "solution": "Like currents attract and unlike currents repel. With opposite currents, each wire is pushed away from the other.",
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
      "question": "A long solenoid has 2000 turns per metre and carries 0.5 A. The field inside it is about",
      "options": [
        "1.26 × 10⁻⁵ T",
        "1.26 × 10⁻³ T",
        "6.28 × 10⁻⁴ T",
        "2.51 × 10⁻³ T"
      ],
      "correctIndex": 1,
      "solution": "B = μ₀nI = 4π × 10⁻⁷ × 2000 × 0.5 ≈ 1.26 × 10⁻³ T.",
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
      "question": "The torque on a current loop in a uniform magnetic field is greatest when",
      "options": [
        "the magnetic moment is parallel to the field",
        "the magnetic moment is antiparallel to the field",
        "the plane of the loop is parallel to the field",
        "the plane of the loop is perpendicular to the field"
      ],
      "correctIndex": 2,
      "solution": "τ = mB sin θ, where θ is between m⃗ (the normal) and B⃗. It is largest at θ = 90°, when the plane of the loop contains B⃗.",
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
      "question": "Statement I: A closed current loop in a uniform magnetic field experiences zero net force.\nStatement II: Such a loop experiences zero torque in every orientation.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "The forces on opposite sides cancel, so the net force is zero: I is true. They form a couple, so there is a torque mB sin θ unless m⃗ is along B⃗: II is false.",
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
      "question": "A galvanometer is converted into an ammeter by connecting",
      "options": [
        "a low resistance in parallel",
        "a high resistance in series",
        "a low resistance in series",
        "a high resistance in parallel"
      ],
      "correctIndex": 0,
      "solution": "The low-resistance shunt in parallel carries most of the current, so the meter has low total resistance and only I_g flows through the coil at full scale.",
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
      "question": "A galvanometer of resistance 100 Ω gives full-scale deflection at 10 mA. The shunt needed to make it read up to 1 A is about",
      "options": [
        "100 Ω",
        "1.01 Ω",
        "0.90 Ω",
        "10 Ω"
      ],
      "correctIndex": 1,
      "solution": "S = I_gG/(I − I_g) = 0.01 × 100/0.99 ≈ 1.01 Ω, connected in parallel.",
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
      "question": "Assertion (A): An electron and a proton moving with the same velocity perpendicular to the same magnetic field move on circles of different radii.\n\nReason (R): The radius r = mv/qB depends on the mass of the particle.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Their charges have equal magnitude, so with the same v and B, r ∝ m: the proton's circle is about 1840 times larger. Both true; the reason explains the assertion.",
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
      "question": "A proton and an alpha particle with the same kinetic energy enter the same uniform field at right angles. The ratio of their radii r_p : r_α is",
      "options": [
        "1 : 2",
        "2 : 1",
        "1 : √2",
        "1 : 1"
      ],
      "correctIndex": 3,
      "solution": "r = √(2mK)/qB. For the alpha particle m → 4m and q → 2e: √(4)/2 = 1, so the radii are equal.",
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
      "question": "The direction of the magnetic field around a straight current-carrying wire is given by",
      "options": [
        "Fleming's left-hand rule",
        "Lenz's law",
        "Coulomb's law",
        "the right-hand thumb rule"
      ],
      "correctIndex": 3,
      "solution": "Grip the wire with the right hand, thumb along the current: the curled fingers show the direction of the circular field lines.",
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
      "question": "The current sensitivity of a moving-coil galvanometer can be increased by",
      "options": [
        "increasing the number of turns",
        "increasing the torsion constant of the spring",
        "decreasing the area of the coil",
        "decreasing the magnetic field"
      ],
      "correctIndex": 0,
      "solution": "Current sensitivity φ/I = NAB/k rises with N, A and B and falls with k.",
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
      "question": "Assertion (A): The field inside a long ideal solenoid is uniform.\n\nReason (R): Applying Ampère's law to a rectangle with one side inside gives B = μ₀nI, whatever the position of that side.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The rectangle can be placed anywhere inside, and the result μ₀nI never depends on where the inner side lies, so the field is the same throughout. Both true; the reason explains the assertion.",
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
      "question": "A wire of length L is bent into a single circular loop and carries current I. Its magnetic moment is",
      "options": [
        "πIL²",
        "IL²/4π",
        "IL²/2π",
        "IL²/π"
      ],
      "correctIndex": 1,
      "solution": "2πr = L ⇒ r = L/2π. m = Iπr² = Iπ L²/4π² = IL²/4π.",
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
      "question": "Statement I: The field of an ideal toroid is zero in the open space enclosed by it.\nStatement II: Inside the core of a toroid, the field is the same at every distance r from its centre.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "A circle in the central hole encloses no current, so B = 0 there: I is true. In the core B = μ₀NI/2πr, which varies with r: II is false.",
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
      "question": "A wire bent into a semicircle of radius R lies in a plane perpendicular to a uniform field B and carries current I. The force on it is",
      "options": [
        "BIR",
        "zero",
        "2BIR",
        "πBIR"
      ],
      "correctIndex": 2,
      "solution": "In a uniform field a curved wire feels the same force as the straight chord joining its ends. The chord is the diameter 2R, so F = BI(2R).",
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
      "question": "The number of turns of a galvanometer coil is doubled, which also doubles its resistance. Its voltage sensitivity",
      "options": [
        "doubles",
        "halves",
        "becomes four times",
        "remains unchanged"
      ],
      "correctIndex": 3,
      "solution": "Voltage sensitivity = NAB/(kG). N doubles and G doubles, so the ratio is unchanged (while the current sensitivity doubles).",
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
      "id": "xp-p36",
      "number": 6,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): A current loop in a uniform field with its magnetic moment antiparallel to the field experiences no torque.\n\nReason (R): In that orientation the loop is in stable equilibrium.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "θ = 180° gives τ = mB sin 180° = 0: the assertion is true. But U = −mB cos θ is a maximum there, so a small disturbance grows: the equilibrium is unstable and the reason is false.",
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
      "id": "exp-galvanometer",
      "title": "Resistance and figure of merit of a galvanometer",
      "aim": "To find the resistance of a galvanometer by the half-deflection method and its figure of merit.",
      "method": [
        "Connect the galvanometer in series with a high resistance box R and a cell; adjust R to get an even deflection θ.",
        "Connect a shunt resistance box S across the galvanometer and adjust it until the deflection falls to θ/2; then G = RS/(R − S).",
        "Figure of merit k = E/[(R + G)θ], the current per division.",
        "Repeat for different R and average."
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
      "text": "Lorentz force and right-hand rule.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Circular and helical paths (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Velocity selector; mass spectrometer idea.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Force on a wire; loops in uniform fields.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Biot–Savart law; finite and infinite wires.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Loop on its axis (derivation); arcs.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ampère's law; long wire (derivation); thick wire.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Solenoid (derivation) and toroid.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Parallel currents.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Torque on a loop (derivation); magnetic moment; galvanometer and conversions.",
      "provenance": {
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

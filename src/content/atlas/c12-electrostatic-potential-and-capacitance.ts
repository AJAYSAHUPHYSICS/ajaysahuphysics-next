// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12ElectrostaticPotentialAndCapacitance: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-electrostatic-potential-and-capacitance",
  "cls": "12",
  "slug": "electrostatic-potential-and-capacitance",
  "title": "Electrostatic Potential and Capacitance",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 2 Electrostatic Potential and Capacitance (rationalised)",
    "neetUnit": "Unit 11 Electrostatics",
    "jeeMainUnit": "Unit 11 Electrostatics",
    "jeeAdvancedArea": "Electricity and magnetism — potential, capacitance, dielectrics, energy",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "The electrostatic force is conservative, so — like gravity — it has a potential energy, and per unit charge that energy becomes the electrostatic potential, a scalar that is usually easier to work with than the field. This chapter defines potential and potential difference, finds the potential of point charges, systems and dipoles, and links potential to field through equipotential surfaces and E = −dV/dr. It then turns to conductors in electrostatic equilibrium, to dielectrics, and to capacitors: how they store charge and energy, how dielectrics change them, and how they combine in circuits.",
    "learningOutcomes": [
      "Define electrostatic potential and potential difference and relate them to work.",
      "Find the potential of a point charge, a system of charges and a dipole.",
      "Draw equipotential surfaces and use E = −dV/dr.",
      "Find the potential energy of a system of charges and of a dipole in a field.",
      "State the electrostatic properties of conductors.",
      "Explain polarisation of dielectrics and the dielectric constant.",
      "Derive the capacitance of a parallel-plate capacitor, with and without dielectrics.",
      "Combine capacitors in series and parallel.",
      "Find the energy stored in a capacitor and the energy density of a field.",
      "Analyse charge sharing between capacitors."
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
      "id": "part-potential",
      "title": "Electrostatic Potential",
      "sectionIds": [
        "potential",
        "point-potential",
        "dipole-potential",
        "equipotentials",
        "potential-energy"
      ]
    },
    {
      "id": "part-conductors",
      "title": "Conductors and Dielectrics",
      "sectionIds": [
        "conductors",
        "dielectrics"
      ]
    },
    {
      "id": "part-capacitors",
      "title": "Capacitors",
      "sectionIds": [
        "capacitance",
        "dielectric-capacitor",
        "combinations",
        "energy-stored",
        "charge-sharing"
      ]
    }
  ],
  "notes": [
    {
      "id": "potential",
      "heading": "Potential and potential difference",
      "body": "The electrostatic force is conservative: the work it does on a charge moving from A to B depends only on the end points, not on the path. So we can define an electrostatic potential energy U, and, dividing by the charge, the electrostatic potential V.\n\nThe potential difference between B and A is the work done by an external agent, per unit positive charge, in moving a test charge slowly (without acceleration) from A to B:\n\n  V_B − V_A = W_AB/q = −∫_A^B E⃗ · dl⃗.\n\nThe potential at a point is the work done per unit charge in bringing a test charge from infinity (where V = 0) to that point. The SI unit is the volt: 1 V = 1 J C⁻¹.\n\nConsequences:\n\n- Moving a charge q through a potential difference ΔV changes its potential energy by qΔV. A positive charge \"falls\" from high to low potential, gaining kinetic energy; a negative charge does the opposite.\n- Field lines point from high to low potential. Moving along E⃗, V decreases.\n- The work done by the field round any closed path is zero.\n\nThe electron volt. The energy an electron gains in falling through 1 V is 1 eV = 1.6 × 10⁻¹⁹ J — a convenient unit for atomic and nuclear energies.",
      "points": [
        "V_B − V_A = W_AB/q = −∫E⃗·dl⃗; unit volt (J C⁻¹).",
        "V at a point: work per unit charge from infinity.",
        "Field points from high to low potential.",
        "ΔU = qΔV; 1 eV = 1.6 × 10⁻¹⁹ J."
      ],
      "formulaRefs": [
        "f-potential-def"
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
      "id": "point-potential",
      "heading": "Potential of a point charge and of charge systems",
      "body": "For a point charge q, the potential at distance r is\n\n  V = kq/r = q/(4πε₀r).\n\nV is positive near a positive charge and negative near a negative charge, and it falls off as 1/r — more slowly than the field (1/r²).\n\nSuperposition. Potential is a scalar, so the potential of several charges is simply the algebraic sum:\n\n  V = k Σ q_i/r_i.\n\nThis is usually much easier than adding field vectors. A point can have zero potential without zero field (midway between +q and −q), or zero field without zero potential (midway between two equal positive charges).\n\nCharged spherical shell or conducting sphere (charge Q, radius R):\n\n- outside (r ≥ R): V = kQ/r, as for a point charge;\n- inside (r ≤ R): E = 0, so V does not change: V = kQ/R everywhere inside.\n\nUniformly charged solid sphere (insulator): outside V = kQ/r; inside V = kQ(3R² − r²)/(2R³), which is 1.5 times the surface value at the centre.\n\nDerivation — Potential of a point charge\n1. Bring a unit positive charge from infinity to a point P at distance r from q, along a radial line.\n2. At distance x the field is kq/x², directed outward; the external force needed is −kq/x² (inward, for q > 0).\n3. Work per unit charge: V = −∫_∞^r E dx = −∫_∞^r (kq/x²) dx.\n4. = −kq[−1/x]_∞^r = kq/r.\nResult: V = kq/r = q/(4πε₀r), with V = 0 at infinity.",
      "points": [
        "Point charge: V = kq/r (sign of q included).",
        "Potentials add as scalars.",
        "Shell/conducting sphere: V = kQ/R inside (constant), kQ/r outside.",
        "V = 0 does not imply E = 0, and vice versa."
      ],
      "figures": [
        {
          "id": "fig-d01-shell-graphs",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D01-shell-graphs.svg",
          "alt": "Two graphs for a charged spherical shell of radius R. Left: potential V against distance r — constant at kQ/R from the centre out to R, then falling as kQ/r. Right: field E against r — zero inside the shell, jumping to kQ/R² at r = R, then falling as kQ/r².",
          "provenance": {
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
        "f-potential-point"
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
      "id": "dipole-potential",
      "heading": "Potential of a dipole",
      "body": "For a dipole of moment p, at a distance r from its centre that is large compared with its length, and at angle θ from the dipole axis,\n\n  V = kp cos θ/r².\n\n- On the axis (θ = 0 or 180°): V = ±kp/r².\n- On the equatorial line (θ = 90°): V = 0 at every point, although the field there is not zero.\n\nThe dipole potential falls off as 1/r², faster than that of a single charge (1/r), because the contributions of +q and −q nearly cancel. Unlike a single charge's potential, it depends on direction as well as distance.\n\nDerivation — Potential of a short dipole\n1. Let +q and −q be at distance a either side of the centre O, and let P be at distance r from O, at angle θ to the axis.\n2. Distances from P: r₁ ≈ r − a cos θ (to +q) and r₂ ≈ r + a cos θ (to −q), for r ≫ a.\n3. V = kq(1/r₁ − 1/r₂) = kq(r₂ − r₁)/(r₁r₂) ≈ kq(2a cos θ)/r².\n4. With p = 2aq: V = kp cos θ/r².\nResult: V = kp cos θ/r² = k p⃗ · r̂/r².",
      "points": [
        "V = kp cos θ/r² (r ≫ a).",
        "V = 0 on the equatorial line, although E ≠ 0 there.",
        "Dipole potential ∝ 1/r²."
      ],
      "formulaRefs": [
        "f-dipole-potential"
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
      "id": "equipotentials",
      "heading": "Equipotential surfaces and the field–potential relation",
      "body": "An equipotential surface is a surface on which the potential has the same value everywhere.\n\n- No work is done in moving a charge along an equipotential surface.\n- The field is everywhere perpendicular to equipotential surfaces. (If E⃗ had a component along the surface, moving along it would require work.)\n- Equipotentials never cross.\n- Where equipotentials (drawn at equal steps of V) are close together, the field is strong.\n\nExamples: for a point charge the equipotentials are concentric spheres; for a uniform field they are parallel planes perpendicular to the field.\n\nField from potential. Moving a small distance dl along E⃗ lowers the potential by dV = −E dl, so\n\n  E = −dV/dr,\n\nthe field is the negative of the rate of change of potential with distance, and it points in the direction of steepest decrease of V. In Cartesian components, E_x = −∂V/∂x, E_y = −∂V/∂y, E_z = −∂V/∂z.\n\nFor a uniform field between two parallel equipotentials a distance d apart with potential difference V,\n\n  E = V/d,\n\nwhich shows that V m⁻¹ is the same unit as N C⁻¹.",
      "points": [
        "Equipotentials ⟂ field lines; no work along them; they never cross.",
        "E = −dV/dr; E points towards decreasing V.",
        "Uniform field: E = V/d.",
        "Closely spaced equipotentials ⇒ strong field."
      ],
      "figures": [
        {
          "id": "fig-d02-equipotentials",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D02-equipotentials.svg",
          "alt": "Two panels. Left: a positive point charge with concentric dashed circles as equipotentials and straight radial field lines crossing them at right angles; the circles get farther apart with distance. Right: a uniform field shown by parallel horizontal arrows, with equally spaced vertical dashed lines as equipotentials, potential decreasing in the direction of the field.",
          "provenance": {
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
        "f-field-potential"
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
      "id": "potential-energy",
      "heading": "Potential energy of a system of charges",
      "body": "The potential energy of a system of point charges is the work done in assembling them from infinite separation. For two charges a distance r apart,\n\n  U = kq₁q₂/r.\n\nU is positive for like charges (work must be done to push them together) and negative for unlike charges (they attract, and work must be done to pull them apart).\n\nFor three or more charges, add the energy of every pair, counting each pair once:\n\n  U = k(q₁q₂/r₁₂ + q₁q₃/r₁₃ + q₂q₃/r₂₃).\n\nIn an external field. A single charge q at a point of potential V (due to external sources) has potential energy qV. Two charges in an external field have energy q₁V₁ + q₂V₂ + kq₁q₂/r₁₂.\n\nA dipole in a uniform external field has U = −p⃗ · E⃗ (Chapter 17).\n\nEnergy conservation. When charges move under electric forces alone, K + U is constant. A charge q of mass m accelerated from rest through a potential difference V gains ½mv² = qV, so v = √(2qV/m).",
      "points": [
        "Two charges: U = kq₁q₂/r (signs included).",
        "Many charges: sum over all pairs, once each.",
        "Charge in external potential: U = qV.",
        "From rest through V: ½mv² = qV."
      ],
      "formulaRefs": [
        "f-pe-system"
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
      "id": "conductors",
      "heading": "Conductors in electrostatic equilibrium",
      "body": "A conductor contains free electrons. When it is in electrostatic equilibrium (no charges moving), the following hold.\n\n1. E = 0 inside the material. Otherwise the free electrons would move.\n2. Any net charge resides on the surface. A Gaussian surface just inside the material has E = 0 on it, so it encloses no net charge.\n3. The whole conductor is an equipotential, inside and on the surface.\n4. Just outside, E⃗ is perpendicular to the surface, with magnitude E = σ/ε₀.\n5. Charge density is greatest where the surface curves most sharply. If two spheres of radii R₁ and R₂ are joined by a long wire, they share a common potential: kq₁/R₁ = kq₂/R₂, so q ∝ R and σ ∝ 1/R. At sharp points σ — and so the field — can become large enough to ionise air: this is the principle of the lightning conductor, and of the corona discharge from sharp points.\n\nCavities and shielding. Inside a hollow conductor with no charge in the cavity, the field is zero, whatever charges or fields are outside. This is electrostatic shielding: a car or an aircraft body protects the people inside from lightning; sensitive instruments are enclosed in metal boxes. If a charge q is placed inside the cavity, a charge −q is induced on the inner surface and +q appears on the outer surface (if the conductor was neutral).",
      "points": [
        "Inside a conductor: E = 0; net charge on the surface; whole conductor equipotential.",
        "Just outside: E = σ/ε₀, normal to the surface.",
        "Connected spheres: q ∝ R, σ ∝ 1/R — charge crowds at sharp points.",
        "Empty cavity: E = 0 (shielding); charge q in cavity induces −q on the inner surface."
      ],
      "figures": [
        {
          "id": "fig-d03-conductor",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D03-conductor.svg",
          "alt": "An irregularly shaped charged conductor, rounded at one end and pointed at the other. Positive charges sit only on its surface and crowd together at the pointed end. Field arrows leave the surface at right angles and are longest at the point. Inside, the field is zero and the whole conductor is at one potential.",
          "provenance": {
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
        "f-conductor"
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
      "id": "dielectrics",
      "heading": "Dielectrics and polarisation",
      "body": "A dielectric is an insulator. It has no free charges, but its molecules respond to a field.\n\n- Non-polar molecules (O₂, N₂, CO₂) have no dipole moment of their own; an external field displaces their electron clouds slightly, creating induced dipoles along the field.\n- Polar molecules (H₂O, HCl) have permanent dipole moments that point randomly; a field partly aligns them against thermal agitation.\n\nEither way the dielectric becomes polarised: it acquires a dipole moment per unit volume, the polarisation P⃗, along the field. Inside the material the dipoles cancel, but on the faces of a slab they leave uncancelled bound (induced) surface charges, negative on the side where the field enters and positive where it leaves. These produce a field opposite to the applied one, so the field inside is reduced:\n\n  E = E₀/K,\n\nwhere K is the dielectric constant (relative permittivity), K = ε/ε₀ ≥ 1. For vacuum K = 1, air ≈ 1.0006, paper ≈ 3.5, glass 5–10, water ≈ 80. A conductor behaves as if K → ∞ (the field inside vanishes).\n\nEach dielectric also has a dielectric strength, the largest field it can stand before it breaks down and conducts (about 3 × 10⁶ V m⁻¹ for dry air).",
      "points": [
        "Polar and non-polar molecules both give dipoles along E⃗.",
        "Bound surface charges reduce the field: E = E₀/K, K = ε/ε₀.",
        "Conductor ≈ K → ∞.",
        "Dielectric strength: maximum field before breakdown (air ≈ 3 × 10⁶ V m⁻¹)."
      ],
      "figures": [
        {
          "id": "fig-d04-dielectric",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D04-dielectric.svg",
          "alt": "A positively charged plate on the left and a negatively charged plate on the right, with a dielectric slab between them. The applied field E₀ points from left to right. The slab's molecules become dipoles aligned with the field, leaving bound negative charge on the slab's left face and bound positive charge on its right face. The field inside the slab is reduced to E₀/K.",
          "provenance": {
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
        "f-dielectric"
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
      "id": "capacitance",
      "heading": "Capacitance and the parallel-plate capacitor",
      "body": "A capacitor is a pair of conductors, insulated from each other, that carry equal and opposite charges +Q and −Q. The potential difference V between them is proportional to Q, and the constant of proportionality is the capacitance:\n\n  C = Q/V.\n\nThe SI unit is the farad (F) = C V⁻¹. A farad is very large; practical capacitors are measured in μF, nF and pF. Capacitance depends only on the shapes, sizes and separation of the conductors and on the medium between them — not on Q or V.\n\nIsolated sphere. A sphere of radius R (with the second \"plate\" at infinity) has V = kQ/R, so C = 4πε₀R. Even a sphere the size of the Earth has C ≈ 711 μF.\n\nParallel-plate capacitor. Two large plates of area A, a small distance d apart:\n\n  C = ε₀A/d.\n\nLarge plates close together give a large capacitance. The field between the plates is uniform (apart from small fringing at the edges) and zero outside.\n\nDerivation — Capacitance of a parallel-plate capacitor\n1. Let the plates carry +Q and −Q, so the surface charge densities are ±σ with σ = Q/A.\n2. Between two large oppositely charged sheets the field is E = σ/ε₀ = Q/(ε₀A), uniform; outside it is zero (Chapter 17).\n3. The potential difference across the gap is V = Ed = Qd/(ε₀A).\n4. C = Q/V = ε₀A/d.\nResult: C = ε₀A/d (neglecting edge effects; d ≪ plate size).",
      "points": [
        "C = Q/V (farad); depends only on geometry and medium.",
        "Isolated sphere: C = 4πε₀R.",
        "Parallel plates: C = ε₀A/d; E = σ/ε₀ between plates."
      ],
      "figures": [
        {
          "id": "fig-d05-parallel-plate",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D05-parallel-plate.svg",
          "alt": "Two horizontal parallel plates of area A a distance d apart. The top plate carries +Q and the bottom plate −Q. Between them the field points straight down from the positive to the negative plate and is uniform, with slight fringing at the edges; outside the plates the field is nearly zero.",
          "provenance": {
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
        "f-capacitance",
        "f-parallel-plate"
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
      "id": "dielectric-capacitor",
      "heading": "Capacitors with dielectrics",
      "body": "Filling the space between the plates with a dielectric of constant K reduces the field for a given charge by K, so V falls by K and\n\n  C = Kε₀A/d = KC₀.\n\nPartly filled gap. A slab of thickness t (< d) and dielectric constant K placed between the plates (parallel to them) gives\n\n  C = ε₀A/(d − t + t/K).\n\nA metal slab of thickness t acts like K → ∞: C = ε₀A/(d − t).\n\nBattery connected or disconnected? The effect of inserting a dielectric depends on what is held fixed:\n\n · Battery disconnected (Q fixed) · Battery connected (V fixed)\nC · × K · × K\nQ · unchanged · × K\nV · ÷ K · unchanged\nE · ÷ K · unchanged\nU · ÷ K · × K\n\nSide-by-side dielectrics. Two slabs filling the gap side by side (each covering part of the plate area) act as capacitors in parallel; two slabs stacked one above the other (each filling part of the gap) act in series.\n\nDerivation — Capacitor with a dielectric slab\n1. Let the plates carry ±Q. In the air gaps (total thickness d − t) the field is E₀ = Q/(ε₀A).\n2. Inside the slab the field is reduced to E₀/K.\n3. V = E₀(d − t) + (E₀/K)t = (Q/ε₀A)(d − t + t/K).\n4. C = Q/V = ε₀A/(d − t + t/K).\nResult: C = ε₀A/(d − t + t/K); t = d gives Kε₀A/d; a metal slab gives ε₀A/(d − t).",
      "points": [
        "Fully filled: C = KC₀.",
        "Slab of thickness t: C = ε₀A/(d − t + t/K); metal slab: ε₀A/(d − t).",
        "Q fixed: V, E and U fall by K. V fixed: Q and U rise by K.",
        "Side-by-side dielectrics: parallel; stacked: series."
      ],
      "formulaRefs": [
        "f-dielectric-slab"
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
      "id": "combinations",
      "heading": "Combinations of capacitors",
      "body": "Series. Capacitors connected end to end carry the same charge Q (the inner plates are charged only by induction). The potential differences add: V = V₁ + V₂ + … = Q/C₁ + Q/C₂ + …, so\n\n  1/C = 1/C₁ + 1/C₂ + … .\n\nThe combination is smaller than the smallest capacitor. The voltage divides in inverse proportion to capacitance: the smallest capacitor takes the largest share. For two in series, C = C₁C₂/(C₁ + C₂).\n\nParallel. Capacitors connected across the same two points have the same potential difference V. The charges add: Q = C₁V + C₂V + …, so\n\n  C = C₁ + C₂ + … .\n\nThe charge divides in proportion to capacitance.\n\nNetworks. Reduce step by step, combining series and parallel groups. Symmetry helps: points at the same potential can be joined (or a capacitor between them removed) without changing anything. A balanced bridge (C₁/C₂ = C₃/C₄) carries no charge on its middle capacitor.",
      "points": [
        "Series: same Q; 1/C = Σ1/C_i; V ∝ 1/C_i.",
        "Parallel: same V; C = ΣC_i; Q ∝ C_i.",
        "Two in series: C₁C₂/(C₁ + C₂).",
        "Balanced bridge: middle capacitor carries no charge."
      ],
      "figures": [
        {
          "id": "fig-d06-combinations",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D06-combinations.svg",
          "alt": "Left: three capacitors C₁, C₂ and C₃ connected end to end in series between two terminals; each carries the same charge and the reciprocals add. Right: three capacitors connected in parallel between two common junctions; each has the same potential difference and the capacitances add.",
          "provenance": {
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
        "f-series",
        "f-parallel"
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
      "id": "energy-stored",
      "heading": "Energy stored in a capacitor",
      "body": "Charging a capacitor means moving charge from one plate to the other against the growing potential difference. The work done is stored as electrostatic potential energy:\n\n  U = Q²/(2C) = ½CV² = ½QV.\n\nOn a graph of potential difference v against charge q (a straight line through the origin, slope 1/C) the stored energy is the area of the triangle under the line.\n\nWhere is the energy? For a parallel-plate capacitor, U = ½CV² = ½(ε₀A/d)(Ed)² = ½ε₀E² × (Ad). The product Ad is the volume of the field region, so the energy density of the field is\n\n  u = ½ε₀E² (in a dielectric, ½Kε₀E²).\n\nThis result holds for any electric field: energy is stored in the field itself.\n\nNote that a battery charging a capacitor through a resistor supplies energy QV but only ½QV ends up in the capacitor; the other half is dissipated as heat (and radiation), whatever the resistance.\n\nDerivation — Energy stored in a capacitor\n1. Suppose at some stage the capacitor carries charge q, so its potential difference is v = q/C.\n2. Moving a further charge dq from the negative to the positive plate needs work dW = v dq = (q/C) dq.\n3. Total work to charge from 0 to Q: W = ∫₀^Q (q/C) dq = Q²/(2C).\n4. Using Q = CV: U = Q²/(2C) = ½CV² = ½QV.\nResult: U = Q²/2C = ½CV² = ½QV; energy density u = ½ε₀E².",
      "points": [
        "U = Q²/2C = ½CV² = ½QV = area under the v–q line.",
        "Energy density u = ½ε₀E² (× K in a dielectric).",
        "Charging from a battery: battery gives QV, capacitor stores ½QV."
      ],
      "figures": [
        {
          "id": "fig-d07-energy-graph",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D07-energy-graph.svg",
          "alt": "Graph of potential difference v against charge q while a capacitor is charged: a straight line through the origin up to the final values Q and V. The triangular area under the line, ½QV, is the stored energy. A thin vertical strip of width dq at height v represents the work v dq needed to move one more small charge.",
          "provenance": {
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
        "f-energy-cap",
        "f-energy-density"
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
      "id": "charge-sharing",
      "heading": "Charge sharing and forces between plates",
      "body": "Connecting two charged capacitors. When capacitor C₁ at potential V₁ is joined (positive plate to positive plate) to C₂ at V₂, charge flows until they reach a common potential. Total charge is conserved:\n\n  V = (C₁V₁ + C₂V₂)/(C₁ + C₂).\n\nThe stored energy always decreases; the loss is\n\n  ΔU = C₁C₂(V₁ − V₂)²/[2(C₁ + C₂)],\n\nwhich is dissipated as heat in the connecting wires and as electromagnetic radiation. If the plates are joined with opposite polarity, replace V₂ by −V₂ (the charges partly cancel).\n\nForce between the plates. The plates of a charged capacitor attract each other. Each plate sits in the field σ/(2ε₀) of the other plate (not the total field σ/ε₀), so\n\n  F = Q × σ/(2ε₀) = Q²/(2ε₀A).\n\nThe same result follows from energy: with Q fixed, U = Q²x/(2ε₀A) for separation x, and F = dU/dx = Q²/(2ε₀A). The force per unit area, σ²/(2ε₀) = ½ε₀E², equals the energy density.",
      "points": [
        "Common potential: V = (C₁V₁ + C₂V₂)/(C₁ + C₂).",
        "Energy lost: C₁C₂(V₁ − V₂)²/2(C₁ + C₂).",
        "Force between plates: Q²/(2ε₀A) (field of one plate only).",
        "Electrostatic pressure on a plate = ½ε₀E²."
      ],
      "figures": [
        {
          "id": "fig-d08-charge-sharing",
          "src": "/content/c12-electrostatic-potential-and-capacitance/D08-charge-sharing.svg",
          "alt": "Two capacitors side by side joined by wires along the top and bottom, with an open switch S in the top wire. The left capacitor C₁ is charged to V₁ and the right capacitor C₂ is at V₂. When the switch is closed, charge flows until both reach the common potential (C₁V₁ + C₂V₂)/(C₁ + C₂), and some stored energy is lost.",
          "provenance": {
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
        "f-common-potential",
        "f-plate-force"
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
      "text": "V_B − V_A = W_AB/q; field points from high to low V.",
      "ref": "potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "1 eV = 1.6 × 10⁻¹⁹ J.",
      "ref": "potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Point charge V = kq/r; potentials add as scalars.",
      "ref": "point-potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shell/conducting sphere: V = kQ/R inside (constant), kQ/r outside.",
      "ref": "point-potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dipole V = kp cos θ/r²; zero on the equatorial line.",
      "ref": "dipole-potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E = −dV/dr; uniform field E = V/d; equipotentials ⟂ E.",
      "ref": "equipotentials",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = kq₁q₂/r per pair; ½mv² = qV from rest.",
      "ref": "potential-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conductor: E = 0 inside, charge on surface, equipotential, E = σ/ε₀ just outside.",
      "ref": "conductors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Joined spheres: q ∝ R, σ ∝ 1/R — sharp points discharge.",
      "ref": "conductors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dielectric reduces field: E = E₀/K.",
      "ref": "dielectrics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "C = Q/V; parallel plates ε₀A/d; sphere 4πε₀R.",
      "ref": "capacitance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Slab: C = ε₀A/(d − t + t/K); metal slab ε₀A/(d − t).",
      "ref": "dielectric-capacitor",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series 1/C = Σ1/C_i (same Q); parallel C = ΣC_i (same V).",
      "ref": "combinations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = Q²/2C = ½CV² = ½QV; u = ½ε₀E².",
      "ref": "energy-stored",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Common potential (C₁V₁ + C₂V₂)/(C₁ + C₂); energy always lost.",
      "ref": "charge-sharing",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Plate force Q²/(2ε₀A).",
      "ref": "charge-sharing",
      "provenance": {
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
      "id": "f-potential-def",
      "label": "Potential difference",
      "expression": "V_B − V_A = W_AB/q = −∫_A^B E⃗·dl⃗; ΔU = qΔV",
      "variables": [
        {
          "symbol": "V",
          "name": "potential",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        },
        {
          "symbol": "W",
          "name": "work by external agent",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "q",
          "name": "charge",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "charge moved slowly (no change in KE)"
      ],
      "derivedFrom": "Conservative nature of the electrostatic force",
      "commonMistakes": [
        "sign errors for negative charges"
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
      "id": "f-potential-point",
      "label": "Potential of a point charge",
      "expression": "V = kq/r; V = kΣq_i/r_i; shell: kQ/R inside, kQ/r outside",
      "variables": [
        {
          "symbol": "r",
          "name": "distance",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "k",
          "name": "1/4πε₀",
          "unit": "N m² C⁻²",
          "dimension": "[M L3 T-4 A-2]"
        }
      ],
      "conditions": [
        "V = 0 at infinity"
      ],
      "derivedFrom": "V = −∫_∞^r E dr",
      "commonMistakes": [
        "adding potentials as vectors",
        "dropping the sign of q"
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
      "id": "f-dipole-potential",
      "label": "Potential of a dipole",
      "expression": "V = kp cos θ/r²",
      "variables": [
        {
          "symbol": "p",
          "name": "dipole moment",
          "unit": "C m",
          "dimension": "[A T L]"
        },
        {
          "symbol": "θ",
          "name": "angle from axis",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "r ≫ dipole length"
      ],
      "derivedFrom": "Superposition of ±q potentials",
      "commonMistakes": [
        "using 1/r³ (that is the field)"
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
      "id": "f-field-potential",
      "label": "Field from potential",
      "expression": "E = −dV/dr; E_x = −∂V/∂x; uniform field E = V/d",
      "variables": [
        {
          "symbol": "E",
          "name": "field",
          "unit": "V m⁻¹",
          "dimension": "[M L T-3 A-1]"
        },
        {
          "symbol": "d",
          "name": "separation",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "E points towards decreasing V"
      ],
      "derivedFrom": "dV = −E⃗·dl⃗",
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
      "id": "f-pe-system",
      "label": "Potential energy of charges",
      "expression": "U = kq₁q₂/r; many charges: sum over pairs; in external V: qV",
      "variables": [
        {
          "symbol": "U",
          "name": "potential energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "zero at infinite separation"
      ],
      "derivedFrom": "Work to assemble from infinity",
      "commonMistakes": [
        "counting each pair twice"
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
      "id": "f-conductor",
      "label": "Conductors",
      "expression": "E_inside = 0; E_surface = σ/ε₀; joined spheres: q ∝ R, σ ∝ 1/R",
      "variables": [
        {
          "symbol": "σ",
          "name": "surface charge density",
          "unit": "C m⁻²",
          "dimension": "[A T L-2]"
        },
        {
          "symbol": "ε₀",
          "name": "permittivity of free space",
          "unit": "C² N⁻¹ m⁻²",
          "dimension": "[M-1 L-3 T4 A2]"
        }
      ],
      "conditions": [
        "electrostatic equilibrium"
      ],
      "derivedFrom": "Gauss's law with E = 0 inside",
      "commonMistakes": [
        "putting net charge inside the material"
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
      "id": "f-dielectric",
      "label": "Dielectric constant",
      "expression": "K = ε/ε₀ = E₀/E",
      "variables": [
        {
          "symbol": "K",
          "name": "dielectric constant",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "linear isotropic dielectric"
      ],
      "derivedFrom": "Bound surface charges oppose the applied field",
      "commonMistakes": [
        "taking K < 1"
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
      "id": "f-capacitance",
      "label": "Capacitance",
      "expression": "C = Q/V; isolated sphere C = 4πε₀R",
      "variables": [
        {
          "symbol": "C",
          "name": "capacitance",
          "unit": "F",
          "dimension": "[M-1 L-2 T4 A2]"
        },
        {
          "symbol": "Q",
          "name": "charge on either plate",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "equal and opposite charges"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "thinking C depends on Q or V"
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
      "id": "f-parallel-plate",
      "label": "Parallel-plate capacitor",
      "expression": "C = ε₀A/d; with dielectric KC₀",
      "variables": [
        {
          "symbol": "A",
          "name": "plate area",
          "unit": "m²",
          "dimension": "[L2]"
        },
        {
          "symbol": "d",
          "name": "plate separation",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "d ≪ plate size"
      ],
      "derivedFrom": "E = σ/ε₀ and V = Ed",
      "commonMistakes": [
        "forgetting to convert cm² to m²"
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
      "id": "f-dielectric-slab",
      "label": "Partly filled capacitor",
      "expression": "C = ε₀A/(d − t + t/K); metal slab: ε₀A/(d − t)",
      "variables": [
        {
          "symbol": "t",
          "name": "slab thickness",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "slab parallel to the plates"
      ],
      "derivedFrom": "V = E₀(d − t) + (E₀/K)t",
      "commonMistakes": [
        "using d − t + tK"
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
      "id": "f-series",
      "label": "Capacitors in series",
      "expression": "1/C = 1/C₁ + 1/C₂ + …; same Q",
      "variables": [
        {
          "symbol": "C_i",
          "name": "individual capacitance",
          "unit": "F",
          "dimension": "[M-1 L-2 T4 A2]"
        }
      ],
      "conditions": [
        "end-to-end connection"
      ],
      "derivedFrom": "V = ΣQ/C_i",
      "commonMistakes": [
        "adding series capacitances directly"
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
      "id": "f-parallel",
      "label": "Capacitors in parallel",
      "expression": "C = C₁ + C₂ + …; same V",
      "variables": [
        {
          "symbol": "C_i",
          "name": "individual capacitance",
          "unit": "F",
          "dimension": "[M-1 L-2 T4 A2]"
        }
      ],
      "conditions": [
        "connected across the same two points"
      ],
      "derivedFrom": "Q = ΣC_iV",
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
      "id": "f-energy-cap",
      "label": "Energy stored",
      "expression": "U = Q²/2C = ½CV² = ½QV",
      "variables": [
        {
          "symbol": "U",
          "name": "stored energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "any capacitor"
      ],
      "derivedFrom": "W = ∫(q/C) dq",
      "commonMistakes": [
        "using QV for the stored energy"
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
      "id": "f-energy-density",
      "label": "Energy density",
      "expression": "u = ½ε₀E² (× K in a dielectric)",
      "variables": [
        {
          "symbol": "u",
          "name": "energy per unit volume",
          "unit": "J m⁻³",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "any electric field"
      ],
      "derivedFrom": "U = ½CV² with C = ε₀A/d, V = Ed",
      "commonMistakes": [
        "forgetting the ½"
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
      "id": "f-common-potential",
      "label": "Charge sharing",
      "expression": "V = (C₁V₁ + C₂V₂)/(C₁ + C₂); ΔU = C₁C₂(V₁ − V₂)²/2(C₁ + C₂)",
      "variables": [
        {
          "symbol": "V₁, V₂",
          "name": "initial potentials",
          "unit": "V",
          "dimension": "[M L2 T-3 A-1]"
        }
      ],
      "conditions": [
        "like plates joined; for unlike, V₂ → −V₂"
      ],
      "derivedFrom": "Charge conservation",
      "commonMistakes": [
        "assuming energy is conserved"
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
      "id": "f-plate-force",
      "label": "Force between plates",
      "expression": "F = Q²/(2ε₀A) = ½ε₀E²A",
      "variables": [
        {
          "symbol": "F",
          "name": "attractive force",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "isolated capacitor (Q fixed)"
      ],
      "derivedFrom": "F = dU/dx at constant Q",
      "commonMistakes": [
        "using QE with E = σ/ε₀ (double the true force)"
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
      "id": "g-potential",
      "title": "G1 — Potential and potential energy",
      "formulaIds": [
        "f-potential-def",
        "f-potential-point",
        "f-dipole-potential",
        "f-field-potential",
        "f-pe-system"
      ]
    },
    {
      "id": "g-conductors",
      "title": "G2 — Conductors and dielectrics",
      "formulaIds": [
        "f-conductor",
        "f-dielectric"
      ]
    },
    {
      "id": "g-capacitors",
      "title": "G3 — Capacitance and combinations",
      "formulaIds": [
        "f-capacitance",
        "f-parallel-plate",
        "f-dielectric-slab",
        "f-series",
        "f-parallel"
      ]
    },
    {
      "id": "g-energy",
      "title": "G4 — Energy, charge sharing and forces",
      "formulaIds": [
        "f-energy-cap",
        "f-energy-density",
        "f-common-potential",
        "f-plate-force"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-potential-def",
    "f-potential-point",
    "f-field-potential",
    "f-pe-system",
    "f-conductor",
    "f-capacitance",
    "f-parallel-plate",
    "f-dielectric-slab"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "How much work is needed to move a charge of 2 μC from a point at 10 V to a point at 60 V?",
      "steps": [
        "Given: q = 2 × 10⁻⁶ C; ΔV = 60 − 10 = 50 V",
        "Required: W",
        "Principle: W = qΔV. — Potential difference is work per unit charge.",
        "ΔV = V_B − V_A = 50 V.",
        "W = qΔV = 2 × 10⁻⁶ × 50 = 1 × 10⁻⁴ J.",
        "Alternative: In electron volts per elementary charge this is simply 50 eV per unit e moved.",
        "Trap: Using 60 V instead of the difference."
      ],
      "answer": "1 × 10⁻⁴ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-potential-def"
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
      "problem": "Find the potential 9 cm from a point charge of +4 nC.",
      "steps": [
        "Given: q = 4 × 10⁻⁹ C; r = 0.09 m",
        "Required: V",
        "Principle: V = kq/r. — Point charge, V = 0 at infinity.",
        "V = 9 × 10⁹ × 4 × 10⁻⁹/0.09.",
        "V = 36/0.09 = 400 V.",
        "Alternative: The field there is V/r = 400/0.09 ≈ 4.4 × 10³ V m⁻¹.",
        "Trap: Squaring r (that gives the field)."
      ],
      "answer": "400 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-potential-point"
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
      "problem": "Charges +1 nC, +2 nC, −3 nC and +4 nC sit at the corners of a square of side 20 cm. Find the potential at the centre.",
      "steps": [
        "Given: side a = 0.2 m; charges 1, 2, −3, 4 nC",
        "Required: V",
        "Principle: Potentials add as scalars. — All corners are the same distance a/√2 from the centre.",
        "Distance from each corner: a/√2 = 0.1414 m.",
        "Σq = 1 + 2 − 3 + 4 = 4 nC.",
        "V = kΣq/r = 9 × 10⁹ × 4 × 10⁻⁹/0.1414 ≈ 255 V.",
        "Alternative: Treat it as a single 4 nC charge at distance 0.1414 m.",
        "Trap: Adding field-like vectors; potential is a scalar."
      ],
      "answer": "255 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-potential-point"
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
      "level": "jee-main",
      "problem": "Charges +6 nC and −2 nC are 0.4 m apart. Find the point between them where the potential is zero.",
      "steps": [
        "Given: q₁ = +6 nC; q₂ = −2 nC; d = 0.4 m",
        "Required: x from q₁",
        "Principle: kq₁/x + kq₂/(d − x) = 0. — Between unlike charges the two potentials have opposite signs.",
        "6/x = 2/(0.4 − x).",
        "6(0.4 − x) = 2x ⇒ 2.4 = 8x ⇒ x = 0.3 m from +6 nC.",
        "(A second zero lies outside, 0.6 m from +6 nC beyond the −2 nC charge: 6/x = 2/(x − 0.4).)",
        "Alternative: The zero of V is not where E = 0: the field there is not zero.",
        "Trap: Confusing a zero of potential with a null point of the field."
      ],
      "answer": "0.3 m from the +6 nC charge",
      "answerUnit": "m",
      "formulaRefs": [
        "f-potential-point"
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
      "level": "neet",
      "problem": "Two parallel plates 5 mm apart are held at a potential difference of 100 V. Find the field between them.",
      "steps": [
        "Given: V = 100 V; d = 5 × 10⁻³ m",
        "Required: E",
        "Principle: E = V/d. — The field between large parallel plates is uniform.",
        "E = 100/(5 × 10⁻³).",
        "E = 2 × 10⁴ V m⁻¹, from the higher- to the lower-potential plate.",
        "Alternative: A proton between the plates feels eE = 3.2 × 10⁻¹⁵ N.",
        "Trap: Leaving d in mm."
      ],
      "answer": "2 × 10⁴ V m⁻¹",
      "answerUnit": "V m⁻¹",
      "formulaRefs": [
        "f-field-potential"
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
      "problem": "The potential along the x-axis is V = 5x² + 3x volts (x in m). Find the field at x = 2 m.",
      "steps": [
        "Given: V(x) = 5x² + 3x",
        "Required: E at x = 2 m",
        "Principle: E_x = −dV/dx. — The field is the negative gradient of potential.",
        "dV/dx = 10x + 3 = 23 V m⁻¹ at x = 2 m.",
        "E_x = −23 V m⁻¹: magnitude 23 V m⁻¹, pointing along −x.",
        "Alternative: V increases with x, so E must point towards decreasing x.",
        "Trap: Dropping the minus sign and giving +x."
      ],
      "answer": "23 V m⁻¹ along −x",
      "answerUnit": "V m⁻¹",
      "formulaRefs": [
        "f-field-potential"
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
      "problem": "Three charges of +1 μC each are at the corners of an equilateral triangle of side 10 cm. Find the potential energy of the system.",
      "steps": [
        "Given: q = 1 × 10⁻⁶ C; a = 0.10 m",
        "Required: U",
        "Principle: Sum kq_iq_j/r_ij over the three pairs. — Each pair counted once.",
        "Each pair: kq²/a = 9 × 10⁹ × 10⁻¹²/0.1 = 0.09 J.",
        "Three pairs: U = 3 × 0.09 = 0.27 J.",
        "Alternative: This is the work needed to bring the charges in from infinity one by one: 0 + 0.09 + 0.18 J.",
        "Trap: Counting six pairs (each twice)."
      ],
      "answer": "0.27 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-pe-system"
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
      "problem": "An electron starts from rest and is accelerated through a potential difference of 100 V. Find its final speed.",
      "steps": [
        "Given: V = 100 V; e = 1.6 × 10⁻¹⁹ C; mₑ = 9.1 × 10⁻³¹ kg",
        "Required: v",
        "Principle: ½mv² = eV. — Energy conservation: loss of electric PE = gain of KE.",
        "KE gained = eV = 1.6 × 10⁻¹⁹ × 100 = 1.6 × 10⁻¹⁷ J (= 100 eV).",
        "v = √(2eV/m) = √(3.2 × 10⁻¹⁷/9.1 × 10⁻³¹) ≈ 5.93 × 10⁶ m s⁻¹.",
        "Alternative: Only 2% of the speed of light, so non-relativistic treatment is fine.",
        "Trap: Forgetting the factor 2 under the square root."
      ],
      "answer": "5.93 × 10⁶ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-pe-system",
        "f-potential-def"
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
      "problem": "Metal spheres of radii 2 cm and 6 cm, far apart, are joined by a thin wire and given a total charge of 8 nC. Find the charge on each and the ratio of their surface charge densities.",
      "steps": [
        "Given: R₁ = 2 cm; R₂ = 6 cm; q₁ + q₂ = 8 nC",
        "Required: q₁, q₂, σ₁/σ₂",
        "Principle: Joined conductors are at the same potential: q₁/R₁ = q₂/R₂. — Charge flows until the potentials are equal.",
        "q ∝ R: q₁ : q₂ = 2 : 6 ⇒ q₁ = 2 nC, q₂ = 6 nC.",
        "σ = q/(4πR²) ∝ 1/R ⇒ σ₁/σ₂ = R₂/R₁ = 3.",
        "Alternative: The smaller sphere has the larger surface field — the principle of sharp points.",
        "Trap: Sharing the charge equally."
      ],
      "answer": "3 : 1 for σ₁ : σ₂; q₁ = 2 nC, q₂ = 6 nC",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-conductor"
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
      "problem": "A parallel-plate capacitor has plates of area 0.02 m² separated by 1 mm of air. Find its capacitance.",
      "steps": [
        "Given: A = 0.02 m²; d = 1 × 10⁻³ m",
        "Required: C",
        "Principle: C = ε₀A/d. — Air ≈ vacuum.",
        "C = 8.85 × 10⁻¹² × 0.02/10⁻³.",
        "C = 1.77 × 10⁻¹⁰ F = 177 pF.",
        "Alternative: To reach 1 F with d = 1 mm the plates would need an area of about 1.1 × 10⁸ m².",
        "Trap: Not converting mm to m."
      ],
      "answer": "177 pF",
      "answerUnit": "pF",
      "formulaRefs": [
        "f-parallel-plate"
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
      "problem": "A capacitor is charged to 100 V and the battery is disconnected. A dielectric of constant 5 is then inserted to fill the gap. Find the new potential difference.",
      "steps": [
        "Given: V₀ = 100 V; K = 5; Q fixed",
        "Required: V",
        "Principle: Q constant; C becomes KC₀, so V = V₀/K. — With the battery removed, charge cannot change.",
        "C = 5C₀ and Q = C₀V₀ unchanged.",
        "V = Q/C = V₀/5 = 20 V.",
        "Alternative: Energy also falls by 5: U = Q²/2C.",
        "Trap: Keeping V fixed as if the battery were still connected."
      ],
      "answer": "20 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-dielectric",
        "f-parallel-plate"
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
      "problem": "A parallel-plate capacitor has A = 0.01 m² and d = 4 mm. A slab 2 mm thick with K = 4 is placed between the plates. Find the capacitance.",
      "steps": [
        "Given: A = 0.01 m²; d = 4 mm; t = 2 mm; K = 4",
        "Required: C",
        "Principle: C = ε₀A/(d − t + t/K). — Air gap and slab in series.",
        "d − t + t/K = 4 − 2 + 0.5 = 2.5 mm = 2.5 × 10⁻³ m.",
        "C = 8.85 × 10⁻¹² × 0.01/2.5 × 10⁻³ = 3.54 × 10⁻¹¹ F = 35.4 pF.",
        "Alternative: Without the slab C₀ = 22.1 pF; the slab raises C by a factor 1.6.",
        "Trap: Writing d − t + tK."
      ],
      "answer": "35.4 pF",
      "answerUnit": "pF",
      "formulaRefs": [
        "f-dielectric-slab"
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
      "level": "neet",
      "problem": "Capacitors of 2 μF and 3 μF are in series, and this pair is in parallel with a 4 μF capacitor. Find the equivalent capacitance.",
      "steps": [
        "Given: C₁ = 2 μF; C₂ = 3 μF; C₃ = 4 μF",
        "Required: C_eq",
        "Principle: Series: C₁C₂/(C₁ + C₂); parallel: add. — Reduce step by step.",
        "Series pair: 2 × 3/(2 + 3) = 1.2 μF.",
        "In parallel with 4 μF: 1.2 + 4 = 5.2 μF.",
        "Alternative: Check: the result exceeds 4 μF but is less than 2 + 3 + 4 = 9 μF.",
        "Trap: Adding the series pair directly (5 μF)."
      ],
      "answer": "5.2 μF",
      "answerUnit": "μF",
      "formulaRefs": [
        "f-series",
        "f-parallel"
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
      "problem": "Capacitors of 3 μF and 6 μF in series are connected across 90 V. Find the potential difference across the 3 μF capacitor.",
      "steps": [
        "Given: C₁ = 3 μF; C₂ = 6 μF; V = 90 V",
        "Required: V₁",
        "Principle: Series: same Q; V_i = Q/C_i. — The smaller capacitor takes the larger voltage.",
        "C = 3 × 6/9 = 2 μF; Q = CV = 2 × 90 = 180 μC.",
        "V₁ = Q/C₁ = 180/3 = 60 V (and V₂ = 30 V).",
        "Alternative: V₁/V₂ = C₂/C₁ = 2, so V₁ = 2/3 × 90 = 60 V.",
        "Trap: Giving the larger share to the larger capacitor."
      ],
      "answer": "60 V",
      "answerUnit": "V",
      "formulaRefs": [
        "f-series"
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
      "level": "neet",
      "problem": "Find the energy stored in a 10 μF capacitor charged to 200 V.",
      "steps": [
        "Given: C = 10 × 10⁻⁶ F; V = 200 V",
        "Required: U",
        "Principle: U = ½CV². — Work done in charging.",
        "U = ½ × 10 × 10⁻⁶ × 200².",
        "U = 5 × 10⁻⁶ × 4 × 10⁴ = 0.2 J.",
        "Alternative: Q = CV = 2 mC; U = ½QV = 0.5 × 2 × 10⁻³ × 200 = 0.2 J.",
        "Trap: Using QV (0.4 J), which is what the battery supplies."
      ],
      "answer": "0.2 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-energy-cap"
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
      "level": "jee-main",
      "problem": "A 4 μF capacitor charged to 100 V is connected to an uncharged 6 μF capacitor. Find the common potential and the energy lost.",
      "steps": [
        "Given: C₁ = 4 μF, V₁ = 100 V; C₂ = 6 μF, V₂ = 0",
        "Required: V, ΔU",
        "Principle: Charge conservation; energy loss formula. — Charge flows until both are at the same potential.",
        "V = (4 × 100 + 0)/(4 + 6) = 40 V.",
        "U_initial = ½ × 4 × 10⁻⁶ × 100² = 0.02 J; U_final = ½ × 10 × 10⁻⁶ × 40² = 0.008 J.",
        "ΔU = 0.012 J (check: C₁C₂V₁²/2(C₁ + C₂) = 24 × 10⁻¹² × 10⁴/(2 × 10 × 10⁻⁶) = 0.012 J).",
        "Alternative: The lost energy goes into heat in the wires and radiation.",
        "Trap: Assuming the stored energy stays at 0.02 J."
      ],
      "answer": "40 V; energy lost 0.012 J",
      "answerUnit": "V",
      "formulaRefs": [
        "f-common-potential"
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
      "problem": "A 10 μF air capacitor stays connected to a 100 V battery while a dielectric of constant 3 is slid in to fill it. Find the change in stored energy, the work done by the battery, and the work done on the slab by the field.",
      "steps": [
        "Given: C₀ = 10 μF; V = 100 V; K = 3",
        "Required: ΔU, W_battery, W_on slab",
        "Principle: V fixed; energy balance: W_battery = ΔU + W_on slab. — The battery pushes extra charge on as C rises.",
        "C = 30 μF. ΔU = ½(30 − 10) × 10⁻⁶ × 100² = 0.1 J.",
        "Extra charge ΔQ = (30 − 10) × 10⁻⁶ × 100 = 2 × 10⁻³ C; W_battery = ΔQ × V = 0.2 J.",
        "Work done by the field pulling the slab in = 0.2 − 0.1 = 0.1 J.",
        "Alternative: The slab is pulled in: if released it would accelerate into the gap.",
        "Trap: Assuming the battery's work all goes into stored energy."
      ],
      "answer": "0.1 J increase in stored energy (battery does 0.2 J; 0.1 J of work is done on the slab)",
      "answerUnit": "J",
      "formulaRefs": [
        "f-dielectric",
        "f-energy-cap"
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
      "question": "The volt is equivalent to",
      "options": [
        "N C⁻¹",
        "C J⁻¹",
        "J C",
        "J C⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Potential is work (or potential energy) per unit charge, so 1 V = 1 J C⁻¹. (N C⁻¹ is the unit of field, equal to V m⁻¹.)",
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
      "question": "The potential 10 cm from a point charge of +1 nC is",
      "options": [
        "9 V",
        "45 V",
        "90 V",
        "900 V"
      ],
      "correctIndex": 2,
      "solution": "V = kq/r = 9 × 10⁹ × 10⁻⁹/0.1 = 90 V. (900 V would be kq/r², the field in V m⁻¹.)",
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
      "question": "The work done in moving a charge between two points on the same equipotential surface is",
      "options": [
        "equal to the charge times the field",
        "zero",
        "positive",
        "negative"
      ],
      "correctIndex": 1,
      "solution": "W = qΔV and ΔV = 0 between points on an equipotential surface, so no work is done.",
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
      "question": "Assertion (A): Electric field lines point from regions of higher potential to regions of lower potential.\n\nReason (R): E = −dV/dr, so the potential decreases along the direction of the field.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The minus sign in E = −dV/dr means V falls as one moves along E⃗. Both true; the reason explains the assertion.",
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
      "question": "If the separation between the plates of a parallel-plate capacitor is doubled, its capacitance",
      "options": [
        "doubles",
        "is unchanged",
        "becomes four times",
        "halves"
      ],
      "correctIndex": 3,
      "solution": "C = ε₀A/d ∝ 1/d, so doubling d halves C.",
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
      "question": "Two 4 μF capacitors are connected in series. The equivalent capacitance is",
      "options": [
        "4 μF",
        "1 μF",
        "2 μF",
        "8 μF"
      ],
      "correctIndex": 2,
      "solution": "C = C₁C₂/(C₁ + C₂) = 16/8 = 2 μF. Identical capacitors in series give C/n.",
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
      "question": "The energy stored in a 2 μF capacitor charged to 50 V is",
      "options": [
        "2.5 × 10⁻⁶ J",
        "2.5 × 10⁻³ J",
        "5 × 10⁻³ J",
        "1.25 × 10⁻³ J"
      ],
      "correctIndex": 1,
      "solution": "U = ½CV² = ½ × 2 × 10⁻⁶ × 2500 = 2.5 × 10⁻³ J.",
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
      "question": "The potential at a point on the equatorial line of an electric dipole is",
      "options": [
        "zero",
        "kp/r²",
        "kp/r³",
        "2kp/r²"
      ],
      "correctIndex": 0,
      "solution": "V = kp cos θ/r² with θ = 90°, so V = 0. Every point of the equatorial line is equidistant from +q and −q.",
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
      "question": "The potential energy of charges +2 μC and −3 μC placed 0.3 m apart is",
      "options": [
        "−0.06 J",
        "−0.18 J",
        "0.18 J",
        "−0.54 J"
      ],
      "correctIndex": 1,
      "solution": "U = kq₁q₂/r = 9 × 10⁹ × (2 × 10⁻⁶)(−3 × 10⁻⁶)/0.3 = −0.18 J. Negative because unlike charges attract.",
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
      "question": "Three 3 μF capacitors are connected so that two are in parallel and this pair is in series with the third. The equivalent capacitance is",
      "options": [
        "4.5 μF",
        "1 μF",
        "2 μF",
        "9 μF"
      ],
      "correctIndex": 2,
      "solution": "Parallel pair: 3 + 3 = 6 μF. In series with 3 μF: 6 × 3/(6 + 3) = 2 μF.",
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
      "question": "Statement I: The electric field inside the material of a charged conductor in equilibrium is zero.\nStatement II: The potential inside a charged conductor is zero.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "E = 0 inside (otherwise free charges would move): I is true. E = 0 means V is constant, equal to the surface potential — not zero in general: II is false.",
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
      "question": "A capacitor remains connected to a battery while a dielectric of constant K is inserted to fill it. The energy stored",
      "options": [
        "becomes K times larger",
        "becomes K times smaller",
        "is unchanged",
        "becomes K² times larger"
      ],
      "correctIndex": 0,
      "solution": "V is fixed and C becomes KC₀, so U = ½CV² becomes K times larger (the battery supplies the extra energy).",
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
      "question": "An electron is accelerated from rest through 1 kV. Its kinetic energy is",
      "options": [
        "1.6 × 10⁻¹³ J",
        "1.6 × 10⁻¹⁶ J",
        "1.6 × 10⁻¹⁹ J",
        "1.6 × 10⁻²² J"
      ],
      "correctIndex": 1,
      "solution": "KE = eV = 1.6 × 10⁻¹⁹ × 1000 = 1.6 × 10⁻¹⁶ J = 1 keV.",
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
      "question": "Assertion (A): A charged conducting sphere has the same potential at its centre as at its surface.\n\nReason (R): The capacitance of an isolated conducting sphere of radius R is 4πε₀R.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "Both statements are true. The potentials are equal because E = 0 everywhere inside the conductor, so no work is done carrying a charge from the surface to the centre. The capacitance formula does not explain this.",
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
      "question": "In a uniform field of 500 V m⁻¹, the potential difference between two points 4 cm apart along the field is",
      "options": [
        "2000 V",
        "12.5 V",
        "200 V",
        "20 V"
      ],
      "correctIndex": 3,
      "solution": "ΔV = Ed = 500 × 0.04 = 20 V, the downstream point being at the lower potential.",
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
      "question": "The SI unit of capacitance is the",
      "options": [
        "volt",
        "coulomb",
        "henry",
        "farad"
      ],
      "correctIndex": 3,
      "solution": "C = Q/V has unit coulomb per volt, called the farad (F).",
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
      "question": "The equipotential surfaces of an isolated point charge are",
      "options": [
        "planes through the charge",
        "concentric spheres centred on the charge",
        "parallel planes",
        "coaxial cylinders"
      ],
      "correctIndex": 1,
      "solution": "V = kq/r depends only on r, so V is constant on spheres centred on the charge.",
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
      "question": "The potential at the centre of a uniformly charged insulating solid sphere of charge Q and radius R is",
      "options": [
        "2kQ/R",
        "1.5 kQ/R",
        "kQ/R",
        "zero"
      ],
      "correctIndex": 1,
      "solution": "Inside, V = kQ(3R² − r²)/(2R³). At r = 0 this is 3kQ/(2R) = 1.5 kQ/R — higher than at the surface because E ≠ 0 inside.",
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
      "id": "xp-p22",
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Between the plates of a charged parallel-plate capacitor, the graph of potential against distance from the positive plate is",
      "options": [
        "a straight line falling steadily",
        "a curve falling as 1/x",
        "a horizontal line",
        "a parabola"
      ],
      "correctIndex": 0,
      "solution": "The field between the plates is uniform, so V falls by E per metre: a straight line from the positive-plate potential to the negative-plate potential.",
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
      "id": "xp-p23",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A dielectric slab is inserted into a capacitor that stays connected to a battery. Which quantities stay the same?",
      "options": [
        "the charge on the plates",
        "the stored energy",
        "the capacitance",
        "the potential difference and the field between the plates"
      ],
      "correctIndex": 3,
      "solution": "The battery fixes V. With d unchanged, E = V/d is also unchanged. C, Q and U all increase by the factor K.",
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
      "question": "A hollow conducting sphere of radius 10 cm is at 900 V. The potential at a point 5 cm from its centre is",
      "options": [
        "zero",
        "900 V",
        "1800 V",
        "450 V"
      ],
      "correctIndex": 1,
      "solution": "Inside a conductor's cavity (with no charge in it) E = 0, so the potential is the same as on the surface: 900 V.",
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
      "question": "Statement I: In a series combination, the capacitor with the smallest capacitance has the largest potential difference across it.\nStatement II: In a parallel combination, every capacitor carries the same charge.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "Series capacitors carry the same Q, so V = Q/C is largest for the smallest C: I is true. In parallel they share the same V, and Q = CV differs: II is false.",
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
      "question": "The energy density of an electric field of 3 × 10⁶ V m⁻¹ in air is about",
      "options": [
        "13 J m⁻³",
        "4 J m⁻³",
        "40 J m⁻³",
        "80 J m⁻³"
      ],
      "correctIndex": 2,
      "solution": "u = ½ε₀E² = ½ × 8.85 × 10⁻¹² × 9 × 10¹² ≈ 40 J m⁻³ — about the most that air can hold before it breaks down.",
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
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A charged capacitor is disconnected from its battery and its plate separation is then doubled. The stored energy",
      "options": [
        "halves",
        "is unchanged",
        "becomes four times",
        "doubles"
      ],
      "correctIndex": 3,
      "solution": "Q is fixed and C halves, so U = Q²/(2C) doubles. The extra energy comes from the work done in pulling the attracting plates apart.",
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
      "question": "Assertion (A): When two capacitors at different potentials are joined, the total stored energy decreases.\n\nReason (R): The energy loss equals C₁C₂(V₁ − V₂)²/2(C₁ + C₂), which is positive whenever V₁ ≠ V₂.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Charge is conserved but energy is not: the loss formula is a perfect square times positive factors, so it is positive unless V₁ = V₂. Both true; the reason explains the assertion.",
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
      "text": "Potential and potential difference; electron volt.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Point charge potential (derivation); systems of charges.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dipole potential (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equipotentials; E = −dV/dr.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Potential energy of systems; charges in external fields.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conductors in equilibrium; shielding.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dielectrics, polarisation, K.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Parallel-plate capacitor (derivation); with slabs (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series and parallel combinations; networks.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Energy stored (derivation); energy density; charge sharing; plate force.",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12ElectricChargesAndFields: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-electric-charges-and-fields",
  "cls": "12",
  "slug": "electric-charges-and-fields",
  "title": "Electric Charges and Fields",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 1 Electric Charges and Fields (rationalised)",
    "neetUnit": "Unit 11 Electrostatics",
    "jeeMainUnit": "Unit 11 Electrostatics",
    "jeeAdvancedArea": "Electricity and magnetism — Coulomb's law, electric field, flux, Gauss's law",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Electrostatics is the physics of charges at rest. This chapter starts from the basic facts about electric charge — it comes in two kinds, it is conserved and it is quantised — and builds up Coulomb's law for the force between point charges, the principle of superposition, and the idea of the electric field as something that exists at every point in space. Field lines and electric dipoles give the field a picture and a simplest non-trivial example. The chapter ends with electric flux and Gauss's law, which turn the hardest field calculations for symmetric charge distributions into a few lines of algebra.",
    "learningOutcomes": [
      "State and apply the properties of electric charge: two kinds, additivity, conservation, quantisation.",
      "Use Coulomb's law in vector form, in vacuum and in a medium.",
      "Find the net force on a charge by superposition.",
      "Define the electric field and find it for point charges and their combinations.",
      "Draw and interpret electric field lines.",
      "Find the field of an electric dipole on its axis and on its equatorial line.",
      "Find the torque on, and the energy of, a dipole in a uniform field.",
      "Define electric flux and state Gauss's law.",
      "Use Gauss's law for an infinite line, an infinite plane sheet and a spherical shell."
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
      "id": "part-charge",
      "title": "Charge and Coulomb's Law",
      "sectionIds": [
        "electric-charge",
        "coulomb-law",
        "superposition"
      ]
    },
    {
      "id": "part-field",
      "title": "The Electric Field",
      "sectionIds": [
        "electric-field",
        "field-lines",
        "dipole",
        "dipole-in-field",
        "continuous-charge"
      ]
    },
    {
      "id": "part-gauss",
      "title": "Flux and Gauss's Law",
      "sectionIds": [
        "flux",
        "gauss-law",
        "gauss-applications"
      ]
    }
  ],
  "notes": [
    {
      "id": "electric-charge",
      "heading": "Electric charge and its properties",
      "body": "Rub a plastic comb on dry hair and it picks up scraps of paper; rub a glass rod with silk and it does the same. Experiments with such rubbed objects show that there are two kinds of charge, which Benjamin Franklin named positive and negative: like charges repel and unlike charges attract. A body that has equal amounts of both is neutral.\n\nOn the atomic scale, charge is carried by electrons (negative) and protons (positive). Rubbing transfers electrons from one body to the other: the body that gains electrons becomes negative, the one that loses them positive.\n\nElectric charge has three basic properties.\n\n1. Additivity. Charge is a scalar; the total charge of a system is the algebraic sum of its parts. A body carrying +3 μC and −5 μC has a net charge of −2 μC.\n2. Conservation. The total charge of an isolated system never changes. Charge can be transferred, and pairs of opposite charges can be created or destroyed together (as in pair production), but the net charge stays the same.\n3. Quantisation. Every free charge is a whole-number multiple of the elementary charge e = 1.602 × 10⁻¹⁹ C:\n\n  q = ne, n = 0, ±1, ±2, …\n\nBecause e is so small, quantisation does not show up in everyday charges — 1 μC is over 6 × 10¹² electrons — and charge can be treated as continuous.\n\nConductors (metals, the human body, salt water) contain charges that move freely; insulators (glass, plastic, dry wood) do not. A conductor can be charged without touching it, by induction: bring a charged rod near a neutral metal sphere, and the free electrons redistribute so that the near side carries charge opposite to the rod and the far side carries like charge. If the far side is earthed while the rod is held near, the like charge flows away; breaking the earth connection and then removing the rod leaves the sphere with a net charge opposite to the rod's. A charged body attracts a neutral one for the same reason: the induced opposite charge is nearer than the induced like charge.",
      "points": [
        "Two kinds of charge: like repel, unlike attract.",
        "Charge is additive, conserved and quantised: q = ne, e = 1.6 × 10⁻¹⁹ C.",
        "Induction charges a conductor with the opposite sign to the inducing body.",
        "A charged body attracts neutral bodies (induced charges)."
      ],
      "figures": [
        {
          "id": "fig-d01-induction",
          "src": "/content/c12-electric-charges-and-fields/D01-induction.svg",
          "alt": "A negatively charged rod is held near a neutral metal sphere on an insulating stand. Positive charge gathers on the near side of the sphere and negative charge on the far side. The far side is connected to earth, and electrons flow away to earth, so the sphere is left positively charged when the earth connection and then the rod are removed.",
          "provenance": {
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
        "f-quantisation"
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
      "id": "coulomb-law",
      "heading": "Coulomb's law",
      "body": "The force between two stationary point charges q₁ and q₂ separated by a distance r in vacuum is\n\n  F = k q₁q₂/r², k = 1/(4πε₀) = 8.99 × 10⁹ N m² C⁻² ≈ 9 × 10⁹ N m² C⁻²,\n\nwhere ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻² is the permittivity of free space. The force acts along the line joining the charges: it is repulsive for like charges (q₁q₂ > 0) and attractive for unlike charges.\n\nIn vector form, the force on q₂ due to q₁ is\n\n  F⃗₂₁ = k q₁q₂ r̂₁₂/r²,\n\nwhere r̂₁₂ is the unit vector from q₁ to q₂. The force on q₁ due to q₂ is F⃗₁₂ = −F⃗₂₁, as Newton's third law requires.\n\nOne coulomb is the charge which, placed 1 m from an equal charge in vacuum, repels it with a force of about 9 × 10⁹ N — an enormous force, which is why everyday charges are measured in μC and nC.\n\nIn a medium. If the charges are embedded in an insulating medium of relative permittivity (dielectric constant) ε_r = ε/ε₀, the force is reduced by that factor:\n\n  F_medium = F_vacuum/ε_r = q₁q₂/(4πε₀ε_r r²).\n\nFor water ε_r ≈ 80, which is why salts dissolve and split into ions in water.\n\nComparison with gravity. Both forces fall off as 1/r², but electric forces are vastly stronger: between two protons the electric repulsion is about 10³⁶ times the gravitational attraction. Gravity dominates on astronomical scales only because large bodies are almost exactly neutral.",
      "points": [
        "F = kq₁q₂/r², k = 9 × 10⁹ N m² C⁻²; along the line joining the charges.",
        "F⃗₂₁ = kq₁q₂ r̂₁₂/r²; F⃗₁₂ = −F⃗₂₁.",
        "In a medium F is divided by ε_r.",
        "Electric force between protons ≈ 10³⁶ × gravitational."
      ],
      "figures": [
        {
          "id": "fig-d02-coulomb-forces",
          "src": "/content/c12-electric-charges-and-fields/D02-coulomb-forces.svg",
          "alt": "Two rows. Top: two positive charges a distance r apart push each other away with equal and opposite forces along the line joining them. Bottom: a positive and a negative charge pull each other together with equal and opposite forces.",
          "provenance": {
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
        "f-coulomb"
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
      "id": "superposition",
      "heading": "Superposition of forces",
      "body": "When several charges act on one charge, the force from each pair is unaffected by the presence of the others. The net force is the vector sum of the individual Coulomb forces:\n\n  F⃗ on q = F⃗₁ + F⃗₂ + … + F⃗_n = Σ k qq_i r̂_i/r_i².\n\nThis principle of superposition is an experimental fact, and it is what makes electrostatics calculable. In practice:\n\n1. Draw each force on the chosen charge with the correct direction (away from like charges, towards unlike ones).\n2. Find each magnitude from Coulomb's law.\n3. Add the vectors, using components or symmetry.\n\nExample of symmetry. Two equal charges q at two corners of an equilateral triangle of side a each push a third charge q at the third corner with force F = kq²/a². The two forces are at 60° to each other, so the resultant is 2F cos 30° = √3 kq²/a², along the bisector, pointing away from the side joining the first two charges.\n\nEquilibrium of three collinear charges. A free charge placed on the line joining two fixed charges can be in equilibrium only where the two forces on it cancel. For two like charges this point lies between them, nearer the smaller charge; for unlike charges it lies outside, on the side of the smaller charge. For all three charges to be in equilibrium together, the middle charge must have the opposite sign to the outer two.",
      "points": [
        "Net force = vector sum of the pairwise Coulomb forces.",
        "Use symmetry to cancel components before adding magnitudes.",
        "Neutral point for like charges: between them, nearer the smaller one.",
        "Neutral point for unlike charges: outside, beyond the smaller one."
      ],
      "figures": [
        {
          "id": "fig-d03-superposition",
          "src": "/content/c12-electric-charges-and-fields/D03-superposition.svg",
          "alt": "Equal charges q sit at the three corners A, B and C of an equilateral triangle of side a. At C, the force from A points along AC extended and the force from B along BC extended, each of magnitude kq²/a² and 60° apart. Their resultant, √3 kq²/a², points straight away from side AB.",
          "provenance": {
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
        "f-superposition"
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
      "id": "electric-field",
      "heading": "The electric field",
      "body": "A charge Q changes the space around it: any other charge placed there feels a force. We describe this by the electric field E⃗, defined at each point as the force per unit positive test charge:\n\n  E⃗ = F⃗/q₀,\n\nwhere the test charge q₀ is small enough not to disturb the charges that produce the field. The SI unit is N C⁻¹ (equivalently V m⁻¹). Once E⃗ is known, the force on any charge q at that point is simply F⃗ = qE⃗ — along E⃗ for a positive charge, opposite to it for a negative one.\n\nField of a point charge. Putting q₀ at distance r from Q and dividing Coulomb's force by q₀:\n\n  E⃗ = kQ r̂/r², E = kQ/r².\n\nThe field points radially away from a positive charge and towards a negative one, and falls off as 1/r².\n\nField of several charges. By superposition, the fields of individual charges add as vectors: E⃗ = Σ kq_i r̂_i/r_i². A null point is where the total field vanishes. Between two like charges q₁ and q₂ a distance d apart, the null point is where q₁/x² = q₂/(d − x)², i.e. at x = d/(1 + √(q₂/q₁)) from q₁.\n\nWhy fields matter. The field is not just a calculating device. When a charge moves, the change in the force it exerts on a distant charge does not arrive instantly; it travels outwards at the speed of light. The field is the physical agent that carries this influence, and it can carry energy and momentum of its own — the basis of electromagnetic waves (Chapter 24).\n\nMotion in a uniform field. A charge q of mass m in a uniform field E has constant acceleration a = qE/m. All the equations of uniformly accelerated motion apply: a charge entering perpendicular to the field follows a parabola, like a projectile. Electrons, with their tiny mass, are accelerated enormously — about 1.8 × 10¹¹ m s⁻² in a field of only 1 N C⁻¹.",
      "points": [
        "E⃗ = F⃗/q₀ (N C⁻¹); force on q is qE⃗.",
        "Point charge: E = kQ/r², radial.",
        "Fields add as vectors; at a null point E⃗ = 0.",
        "Uniform field: a = qE/m, constant — projectile-like paths."
      ],
      "formulaRefs": [
        "f-field-def",
        "f-field-point"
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
      "id": "field-lines",
      "heading": "Electric field lines",
      "body": "An electric field line is a curve drawn so that the tangent at each point gives the direction of E⃗ there. Field lines make the pattern of a field visible at a glance.\n\nProperties of electrostatic field lines:\n\n1. They start on positive charges and end on negative charges (or run to or from infinity if the charges are unbalanced).\n2. Two field lines never cross: at a crossing point the field would have two directions at once.\n3. Where lines are close together the field is strong; where they spread out it is weak. More precisely, the number of lines crossing unit area perpendicular to them is proportional to E.\n4. The number of lines leaving or entering a charge is proportional to the size of the charge.\n5. Electrostatic field lines never form closed loops (this is because the electrostatic field is conservative — Chapter 18).\n6. In a uniform field the lines are parallel and equally spaced.\n7. Field lines meet the surface of a conductor at right angles.\n\nA field line is not the path of a charged particle. A charge released from rest starts off along the line, but once moving its velocity need not stay along the field — just as a projectile's path is not along the gravitational field.\n\nFor a dipole (+q and −q close together) the lines leave +q and curve round into −q. For two equal positive charges the lines repel each other: there is a null point midway between the charges, where no line passes.",
      "points": [
        "Tangent to a field line gives the direction of E⃗.",
        "Lines start on + and end on −; never cross; never form closed loops.",
        "Line density ∝ field strength.",
        "A field line is not, in general, the path of a charge."
      ],
      "figures": [
        {
          "id": "fig-d04-field-lines",
          "src": "/content/c12-electric-charges-and-fields/D04-field-lines.svg",
          "alt": "Two panels of computed field lines. Left: an electric dipole, with lines leaving the positive charge and curving round into the negative charge. Right: two equal positive charges, whose lines push away from each other, leaving a null point midway between the charges where no line passes.",
          "provenance": {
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
      "id": "dipole",
      "heading": "The electric dipole and its field",
      "body": "An electric dipole is a pair of equal and opposite charges +q and −q separated by a small distance 2a. Its strength is the dipole moment\n\n  p⃗ = q × 2a, directed from −q to +q.\n\nIts SI unit is the coulomb metre (C m). Many molecules are permanent dipoles (H₂O, HCl); others become dipoles when an external field pulls their charges apart (induced dipoles).\n\nField on the axis (the line through both charges), at distance r from the centre, on the side of +q:\n\n  E_axial = 2kpr/(r² − a²)² ≈ 2kp/r³ for r ≫ a, along p⃗.\n\nField on the equatorial line (the perpendicular bisector), at distance r from the centre:\n\n  E_eq = kp/(r² + a²)^{3/2} ≈ kp/r³ for r ≫ a, directed opposite to p⃗.\n\nSo, at the same large distance, the axial field is twice the equatorial field. For a short dipole (r ≫ a) the field falls off as 1/r³, faster than the 1/r² of a single charge, because the fields of the two charges nearly cancel far away. At a general point at angle θ from the axis,\n\n  E = (kp/r³)√(3 cos²θ + 1).\n\nDerivation — Field of a dipole on its axis\n1. Put −q at x = −a and +q at x = +a, and take a point P on the axis at x = r (r > a).\n2. Field of +q at P: kq/(r − a)², along +x. Field of −q at P: kq/(r + a)², along −x (towards −q).\n3. Net field along +x: E = kq[1/(r − a)² − 1/(r + a)²] = kq × 4ar/(r² − a²)².\n4. With p = 2aq: E = 2kpr/(r² − a²)², along p⃗.\n5. For r ≫ a, neglect a² beside r²: E ≈ 2kp/r³.\nResult: E_axial = 2kpr/(r² − a²)² ≈ 2kp/r³, along p⃗.",
      "points": [
        "p = q(2a), from −q to +q (C m).",
        "Short dipole: E_axial = 2kp/r³ along p⃗; E_eq = kp/r³ opposite to p⃗.",
        "Dipole field ∝ 1/r³.",
        "General point: E = (kp/r³)√(3 cos²θ + 1)."
      ],
      "figures": [
        {
          "id": "fig-d05-dipole-field",
          "src": "/content/c12-electric-charges-and-fields/D05-dipole-field.svg",
          "alt": "A dipole with −q on the left and +q on the right, separation 2a, and dipole moment p pointing from −q to +q. At a point on the axis a distance r to the right, the field points along p with magnitude 2kp/r³. At a point on the perpendicular bisector a distance r above the centre, the field points opposite to p with magnitude kp/r³.",
          "provenance": {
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
        "f-dipole-moment",
        "f-dipole-field"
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
      "id": "dipole-in-field",
      "heading": "A dipole in a uniform field",
      "body": "Place a dipole in a uniform field E⃗, with p⃗ at angle θ to E⃗. The charge +q feels a force qE⃗ and −q feels −qE⃗.\n\nNet force. The two forces are equal and opposite, so the net force is zero: a dipole in a uniform field does not accelerate as a whole.\n\nTorque. The forces do not act along the same line, so they form a couple. Its moment is (force) × (perpendicular separation) = qE × 2a sin θ:\n\n  τ = pE sin θ, τ⃗ = p⃗ × E⃗.\n\nThe torque tends to turn p⃗ into line with E⃗.\n\nPotential energy. The work done by an external agent in turning the dipole slowly from θ₁ to θ₂ is W = pE(cos θ₁ − cos θ₂). Choosing zero energy at θ = 90°, the potential energy is\n\n  U = −pE cos θ = −p⃗ · E⃗.\n\n- θ = 0: U = −pE, minimum — stable equilibrium.\n- θ = 180°: U = +pE, maximum — unstable equilibrium.\n- Turning the dipole from stable to unstable equilibrium needs work 2pE.\n\nNon-uniform field. If E⃗ varies with position, the forces on +q and −q are no longer equal, so there is also a net force. A dipole aligned with the field is pulled towards the region of stronger field — which is how a charged comb attracts neutral paper: it induces dipoles and then pulls them into its stronger field.",
      "points": [
        "Uniform field: net force zero; torque τ = pE sin θ (τ⃗ = p⃗ × E⃗).",
        "U = −pE cos θ; stable at θ = 0, unstable at 180°.",
        "Work to turn from θ₁ to θ₂: pE(cos θ₁ − cos θ₂).",
        "Non-uniform field: net force towards stronger field (if aligned)."
      ],
      "figures": [
        {
          "id": "fig-d06-dipole-torque",
          "src": "/content/c12-electric-charges-and-fields/D06-dipole-torque.svg",
          "alt": "Horizontal, equally spaced field lines pointing right show a uniform field E. A dipole is tilted at angle θ to the field. The force qE on the positive charge points right and the force −qE on the negative charge points left; the two forces are equal and opposite, so the net force is zero, but they form a couple of torque pE sin θ that turns the dipole towards the field direction.",
          "provenance": {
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
        "f-dipole-torque"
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
      "id": "continuous-charge",
      "heading": "Continuous charge distributions",
      "body": "When charge is spread over a wire, a surface or a volume, we describe it by a charge density:\n\n- linear density λ = dq/dl (C m⁻¹),\n- surface density σ = dq/dA (C m⁻²),\n- volume density ρ = dq/dV (C m⁻³).\n\nThe field is found by dividing the charge into small elements dq, each acting like a point charge, and adding (integrating) their fields:\n\n  E⃗ = ∫ k dq r̂/r².\n\nSymmetry usually makes most components cancel, leaving a single integral.\n\nUniformly charged ring on its axis. A ring of radius R carries charge Q. At a point P on its axis, at distance x from the centre, every element is at the same distance √(x² + R²) from P. The components of the element fields perpendicular to the axis cancel in pairs (elements on opposite sides of the ring), and the axial components add:\n\n  E = kQx/(x² + R²)^{3/2}, along the axis.\n\nChecks: at the centre (x = 0) E = 0, since opposite elements cancel exactly; far away (x ≫ R) E → kQ/x², the field of a point charge. In between, E is greatest at x = R/√2.\n\nDerivation — Field on the axis of a charged ring\n1. Take an element dq of the ring. Its distance from P is s = √(x² + R²), so its field at P has magnitude dE = k dq/s², along the line from dq to P.\n2. Resolve dE along the axis and perpendicular to it. The axial component is dE cos φ, where cos φ = x/s.\n3. The element diametrically opposite produces an equal perpendicular component in the opposite direction, so all perpendicular components cancel.\n4. Add the axial components: E = ∫ k dq x/s³ = (kx/s³) ∫ dq = kQx/(x² + R²)^{3/2}, since x and s are the same for every element.\nResult: E = kQx/(x² + R²)^{3/2} along the axis; maximum at x = R/√2.",
      "points": [
        "λ = dq/dl, σ = dq/dA, ρ = dq/dV.",
        "E⃗ = ∫ k dq r̂/r²; use symmetry to cancel components.",
        "Ring on axis: E = kQx/(x² + R²)^{3/2}; zero at the centre, maximum at x = R/√2."
      ],
      "figures": [
        {
          "id": "fig-d07-ring-axis",
          "src": "/content/c12-electric-charges-and-fields/D07-ring-axis.svg",
          "alt": "A ring of radius R seen obliquely, with a point P on its axis at distance x from the centre. Two diametrically opposite elements dq, at the top and bottom of the ring, each produce a field dE at P along the line joining them to P. The components of these fields perpendicular to the axis are equal and opposite and cancel; the components along the axis add.",
          "provenance": {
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
        "f-ring-axis"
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
      "id": "flux",
      "heading": "Electric flux",
      "body": "Electric flux through a surface measures how much field passes through it — roughly, the number of field lines crossing it. For a flat area A in a uniform field E⃗,\n\n  Φ = E⃗ · A⃗ = EA cos θ,\n\nwhere the area vector A⃗ has magnitude A and points along the normal to the surface, and θ is the angle between E⃗ and the normal. The unit of flux is N m² C⁻¹ (or V m).\n\n- θ = 0 (surface facing the field): Φ = EA, the largest value.\n- θ = 90° (field grazing the surface): Φ = 0.\n- θ > 90°: Φ is negative.\n\nFor a curved surface or non-uniform field, divide the surface into small elements and add: Φ = ∫ E⃗ · dA⃗.\n\nFor a closed surface the normal is always taken outwards. Field lines leaving the surface then contribute positive flux and lines entering contribute negative flux. A uniform field gives zero net flux through any closed surface, because every line that enters also leaves.",
      "points": [
        "Φ = E⃗ · A⃗ = EA cos θ (N m² C⁻¹).",
        "Closed surface: outward normal; outgoing flux positive.",
        "Uniform field ⇒ zero net flux through any closed surface."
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
      "id": "gauss-law",
      "heading": "Gauss's law",
      "body": "Gauss's law states that the total electric flux through any closed surface equals the total charge enclosed by the surface divided by ε₀:\n\n  ∮ E⃗ · dA⃗ = q_enclosed/ε₀.\n\nPoints to note:\n\n1. The closed surface (the Gaussian surface) can be any shape — it is an imaginary surface chosen for convenience.\n2. Only the charge inside counts towards the flux. Charges outside change the field at points on the surface, but they send as much flux in as out.\n3. The field E⃗ in the law is the total field, due to charges inside and outside.\n4. Gauss's law is equivalent to Coulomb's law for static charges; it rests on the inverse-square form of Coulomb's law.\n\nUseful results.\n- A charge q at the centre of a cube sends q/ε₀ through the whole cube, so q/(6ε₀) through each face.\n- A charge q at a corner of a cube: eight such cubes would surround it, so the flux through the cube is q/(8ε₀) (and zero through the three faces that meet at that corner).\n- If the net flux through a closed surface is zero, the net charge inside is zero — though there may be equal positive and negative charges inside.\n\nDerivation — Gauss's law for a point charge\n1. Surround a point charge q with a sphere of radius r centred on it.\n2. At every point of the sphere, E = kq/r², directed radially outwards, i.e. along the outward normal dA⃗.\n3. So E⃗ · dA⃗ = E dA everywhere, and E is constant over the sphere: Φ = E × 4πr² = (q/4πε₀r²) × 4πr².\n4. Φ = q/ε₀, independent of r. Any closed surface surrounding q is crossed by the same field lines, so the same result holds for every shape.\nResult: ∮ E⃗ · dA⃗ = q_enclosed/ε₀.",
      "points": [
        "∮ E⃗ · dA⃗ = q_enc/ε₀ for any closed surface.",
        "Charges outside contribute zero net flux but do affect E⃗ on the surface.",
        "Cube with q at centre: q/6ε₀ per face; at a corner: q/8ε₀ through the cube."
      ],
      "formulaRefs": [
        "f-gauss"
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
      "id": "gauss-applications",
      "heading": "Applications of Gauss's law",
      "body": "Gauss's law gives E directly when symmetry tells us the direction of E⃗ and that its magnitude is constant over a suitable Gaussian surface.\n\n1. Infinitely long straight line charge (density λ). By symmetry, E⃗ is radial and depends only on the distance r from the line. Use a coaxial cylinder of radius r and length l:\n\n  E = λ/(2πε₀r) = 2kλ/r.\n\n2. Infinite plane sheet (density σ). E⃗ is perpendicular to the sheet, pointing away on both sides (for σ > 0). Use a cylinder (pillbox) of cross-section A crossing the sheet: flux 2EA = σA/ε₀, so\n\n  E = σ/(2ε₀), independent of distance.\n\nTwo parallel sheets with +σ and −σ give a field σ/ε₀ between them and zero outside — the field inside a parallel-plate capacitor. Just outside a charged conductor the field is σ/ε₀, perpendicular to the surface (only one side has field).\n\n3. Uniformly charged thin spherical shell (radius R, charge Q). Use a concentric sphere of radius r:\n\n- outside (r > R): E = kQ/r² — as if all the charge were at the centre;\n- inside (r < R): no enclosed charge, so E = 0.\n\nThe field jumps from 0 to kQ/R² at the surface.\n\nSolid sphere with uniform charge density (an insulator). Outside, E = kQ/r²; inside, the enclosed charge is Q(r/R)³, so E = kQr/R³ — rising linearly from zero at the centre to kQ/R² at the surface.\n\nDerivation — Field of an infinite line charge\n1. By symmetry E⃗ is radial (perpendicular to the line) and has the same magnitude E at every point a distance r from it.\n2. Choose a Gaussian cylinder of radius r and length l, coaxial with the line.\n3. On the flat end faces E⃗ is parallel to the surface, so the flux is zero. On the curved face E⃗ is along the outward normal, so the flux is E × 2πrl.\n4. The charge enclosed is λl. Gauss's law: E × 2πrl = λl/ε₀.\nResult: E = λ/(2πε₀r) = 2kλ/r, radially outward for λ > 0.",
      "points": [
        "Line: E = λ/(2πε₀r) ∝ 1/r.",
        "Sheet: E = σ/(2ε₀), uniform; two opposite sheets: σ/ε₀ between, 0 outside.",
        "Shell: E = kQ/r² outside, 0 inside.",
        "Uniform solid sphere: E = kQr/R³ inside, kQ/r² outside.",
        "Conductor surface: E = σ/ε₀, normal to surface."
      ],
      "figures": [
        {
          "id": "fig-d08-gaussian-surfaces",
          "src": "/content/c12-electric-charges-and-fields/D08-gaussian-surfaces.svg",
          "alt": "Three panels. Left: an infinite line charge with a coaxial cylindrical Gaussian surface of radius r; the field points radially outwards through the curved face. Centre: an infinite charged sheet crossed by a cylindrical pillbox; the field points away from the sheet through both flat ends. Right: a charged spherical shell with two concentric Gaussian spheres, one outside where the field is kQ/r², and one inside where the field is zero.",
          "provenance": {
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
        "f-line-charge",
        "f-sheet",
        "f-shell"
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
      "text": "Like charges repel, unlike attract; charge is additive, conserved and quantised (q = ne).",
      "ref": "electric-charge",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "e = 1.6 × 10⁻¹⁹ C; 1 C ≈ 6.25 × 10¹⁸ electrons.",
      "ref": "electric-charge",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Induction leaves a conductor with charge opposite to the inducing body.",
      "ref": "electric-charge",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F = kq₁q₂/r², k = 9 × 10⁹ N m² C⁻²; divided by ε_r in a medium.",
      "ref": "coulomb-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Electric/gravitational force between two protons ≈ 10³⁶.",
      "ref": "coulomb-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Forces add as vectors (superposition).",
      "ref": "superposition",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E⃗ = F⃗/q₀; point charge E = kQ/r².",
      "ref": "electric-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "A charge in a uniform field has constant acceleration qE/m.",
      "ref": "electric-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Field lines never cross and never form closed loops; density ∝ E.",
      "ref": "field-lines",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Short dipole: E_axial = 2kp/r³, E_eq = kp/r³ (opposite to p⃗).",
      "ref": "dipole",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dipole in uniform E: F = 0, τ = pE sin θ, U = −pE cos θ.",
      "ref": "dipole-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ring on axis: E = kQx/(x² + R²)^{3/2}, max at x = R/√2.",
      "ref": "continuous-charge",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Φ = EA cos θ; zero net flux of a uniform field through a closed surface.",
      "ref": "flux",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gauss: ∮E⃗·dA⃗ = q_enc/ε₀; cube face with q at centre: q/6ε₀.",
      "ref": "gauss-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Line: λ/2πε₀r; sheet: σ/2ε₀; conductor surface: σ/ε₀.",
      "ref": "gauss-applications",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shell: 0 inside, kQ/r² outside; uniform solid sphere: kQr/R³ inside.",
      "ref": "gauss-applications",
      "provenance": {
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
      "id": "f-quantisation",
      "label": "Quantisation of charge",
      "expression": "q = ne, n = 0, ±1, ±2, …; e = 1.602 × 10⁻¹⁹ C",
      "variables": [
        {
          "symbol": "q",
          "name": "charge",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "n",
          "name": "integer",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "e",
          "name": "elementary charge",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "free (isolated) charges"
      ],
      "derivedFrom": "Experiment (Millikan)",
      "commonMistakes": [
        "allowing fractional n for a free charge"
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
      "id": "f-coulomb",
      "label": "Coulomb's law",
      "expression": "F = (1/4πε₀) q₁q₂/r² = kq₁q₂/r²; in a medium F/ε_r",
      "variables": [
        {
          "symbol": "F",
          "name": "force",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "k",
          "name": "Coulomb constant, 9 × 10⁹",
          "unit": "N m² C⁻²",
          "dimension": "[M L3 T-4 A-2]"
        },
        {
          "symbol": "r",
          "name": "separation",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "ε_r",
          "name": "relative permittivity",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "point charges at rest"
      ],
      "derivedFrom": "Experiment (torsion balance)",
      "commonMistakes": [
        "forgetting to square r",
        "not converting μC and cm to SI"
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
      "id": "f-superposition",
      "label": "Superposition",
      "expression": "F⃗ = F⃗₁ + F⃗₂ + … = Σ kqq_i r̂_i/r_i²",
      "variables": [
        {
          "symbol": "F⃗_i",
          "name": "force due to charge i",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "forces add as vectors"
      ],
      "derivedFrom": "Experiment",
      "commonMistakes": [
        "adding magnitudes instead of vectors"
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
      "id": "f-field-def",
      "label": "Electric field",
      "expression": "E⃗ = F⃗/q₀; F⃗ = qE⃗",
      "variables": [
        {
          "symbol": "E",
          "name": "electric field",
          "unit": "N C⁻¹",
          "dimension": "[M L T-3 A-1]"
        },
        {
          "symbol": "q₀",
          "name": "test charge",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "q₀ small enough not to disturb the source"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "taking the force on a negative charge along E⃗"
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
      "id": "f-field-point",
      "label": "Field of a point charge",
      "expression": "E = kQ/r², radial",
      "variables": [
        {
          "symbol": "Q",
          "name": "source charge",
          "unit": "C",
          "dimension": "[A T]"
        }
      ],
      "conditions": [
        "point charge or outside a spherical distribution"
      ],
      "derivedFrom": "Coulomb's law ÷ q₀",
      "commonMistakes": [
        "using kQ/r (that is the potential)"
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
      "id": "f-dipole-moment",
      "label": "Dipole moment",
      "expression": "p = q × 2a, from −q to +q",
      "variables": [
        {
          "symbol": "p",
          "name": "dipole moment",
          "unit": "C m",
          "dimension": "[A T L]"
        },
        {
          "symbol": "2a",
          "name": "separation",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "equal and opposite charges"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using a instead of 2a"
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
      "id": "f-dipole-field",
      "label": "Field of a short dipole",
      "expression": "E_axial = 2kp/r³ (along p⃗); E_eq = kp/r³ (opposite to p⃗); general: (kp/r³)√(3cos²θ + 1)",
      "variables": [
        {
          "symbol": "r",
          "name": "distance from centre",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "angle from the axis",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "r ≫ a"
      ],
      "derivedFrom": "Superposition of the two point-charge fields",
      "commonMistakes": [
        "using 1/r² dependence",
        "pointing E_eq along p⃗"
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
      "id": "f-dipole-torque",
      "label": "Dipole in a uniform field",
      "expression": "τ⃗ = p⃗ × E⃗, τ = pE sin θ; U = −p⃗·E⃗ = −pE cos θ; net force 0",
      "variables": [
        {
          "symbol": "τ",
          "name": "torque",
          "unit": "N m",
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
        "uniform field"
      ],
      "derivedFrom": "Couple of forces ±qE separated by 2a sin θ",
      "commonMistakes": [
        "using sin θ for the energy"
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
      "id": "f-ring-axis",
      "label": "Ring on its axis",
      "expression": "E = kQx/(x² + R²)^{3/2}; maximum at x = R/√2",
      "variables": [
        {
          "symbol": "x",
          "name": "distance from centre along axis",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "R",
          "name": "ring radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "uniformly charged thin ring"
      ],
      "derivedFrom": "Integrate axial components of k dq/s²",
      "commonMistakes": [
        "forgetting that perpendicular components cancel"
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
      "id": "f-flux",
      "label": "Electric flux",
      "expression": "Φ = E⃗·A⃗ = EA cos θ; Φ = ∫E⃗·dA⃗",
      "variables": [
        {
          "symbol": "Φ",
          "name": "flux",
          "unit": "N m² C⁻¹",
          "dimension": "[M L3 T-3 A-1]"
        },
        {
          "symbol": "A",
          "name": "area",
          "unit": "m²",
          "dimension": "[L2]"
        },
        {
          "symbol": "θ",
          "name": "angle between E⃗ and the normal",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "outward normal for a closed surface"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "measuring θ from the surface instead of the normal"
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
      "id": "f-gauss",
      "label": "Gauss's law",
      "expression": "∮E⃗·dA⃗ = q_enc/ε₀",
      "variables": [
        {
          "symbol": "q_enc",
          "name": "charge enclosed",
          "unit": "C",
          "dimension": "[A T]"
        },
        {
          "symbol": "ε₀",
          "name": "permittivity of free space",
          "unit": "C² N⁻¹ m⁻²",
          "dimension": "[M-1 L-3 T4 A2]"
        }
      ],
      "conditions": [
        "any closed surface"
      ],
      "derivedFrom": "Coulomb's law (inverse square)",
      "commonMistakes": [
        "counting charges outside the surface"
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
      "id": "f-line-charge",
      "label": "Infinite line charge",
      "expression": "E = λ/(2πε₀r) = 2kλ/r",
      "variables": [
        {
          "symbol": "λ",
          "name": "linear charge density",
          "unit": "C m⁻¹",
          "dimension": "[A T L-1]"
        }
      ],
      "conditions": [
        "infinitely long, uniform"
      ],
      "derivedFrom": "Gauss's law with a coaxial cylinder",
      "commonMistakes": [
        "using 1/r²"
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
      "id": "f-sheet",
      "label": "Plane sheet and conductor surface",
      "expression": "sheet: E = σ/2ε₀; between ±σ sheets: σ/ε₀; just outside a conductor: σ/ε₀",
      "variables": [
        {
          "symbol": "σ",
          "name": "surface charge density",
          "unit": "C m⁻²",
          "dimension": "[A T L-2]"
        }
      ],
      "conditions": [
        "infinite plane, uniform σ"
      ],
      "derivedFrom": "Gauss's law with a pillbox",
      "commonMistakes": [
        "using σ/ε₀ for an isolated sheet"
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
      "id": "f-shell",
      "label": "Spherical shell and solid sphere",
      "expression": "shell: kQ/r² (r > R), 0 (r < R); solid sphere (uniform ρ): kQr/R³ inside",
      "variables": [
        {
          "symbol": "R",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "spherical symmetry"
      ],
      "derivedFrom": "Gauss's law with a concentric sphere",
      "commonMistakes": [
        "giving a non-zero field inside a shell"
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
      "id": "g-charge",
      "title": "G1 — Charge, Coulomb's law, superposition",
      "formulaIds": [
        "f-quantisation",
        "f-coulomb",
        "f-superposition"
      ]
    },
    {
      "id": "g-field",
      "title": "G2 — Field, dipoles, continuous charge",
      "formulaIds": [
        "f-field-def",
        "f-field-point",
        "f-dipole-moment",
        "f-dipole-field",
        "f-dipole-torque",
        "f-ring-axis"
      ]
    },
    {
      "id": "g-gauss",
      "title": "G3 — Flux and Gauss's law",
      "formulaIds": [
        "f-flux",
        "f-gauss",
        "f-line-charge",
        "f-sheet",
        "f-shell"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-quantisation",
    "f-coulomb",
    "f-field-def",
    "f-field-point",
    "f-dipole-field",
    "f-dipole-torque",
    "f-flux",
    "f-gauss"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "How many electrons must be removed from a neutral metal sphere to give it a charge of +3.2 μC?",
      "steps": [
        "Given: q = +3.2 × 10⁻⁶ C; e = 1.6 × 10⁻¹⁹ C",
        "Required: n",
        "Principle: Quantisation: q = ne. — Removing electrons leaves an excess of positive charge.",
        "n = q/e = 3.2 × 10⁻⁶/1.6 × 10⁻¹⁹.",
        "n = 2 × 10¹³ electrons removed.",
        "Alternative: 1 μC ≈ 6.25 × 10¹² electrons, so 3.2 μC ≈ 3.2 × 6.25 × 10¹² = 2 × 10¹³.",
        "Trap: Adding electrons gives a negative charge, not a positive one."
      ],
      "answer": "2 × 10¹³ electrons",
      "answerUnit": "electrons",
      "formulaRefs": [
        "f-quantisation"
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
      "problem": "Charges of +2 μC and +3 μC are 30 cm apart in air. Find the force between them.",
      "steps": [
        "Given: q₁ = 2 × 10⁻⁶ C; q₂ = 3 × 10⁻⁶ C; r = 0.30 m",
        "Required: F",
        "Principle: F = kq₁q₂/r². — Point charges at rest in air (≈ vacuum).",
        "F = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶/(0.30)².",
        "F = 0.054/0.09 = 0.6 N, repulsive.",
        "Alternative: In oil of ε_r = 3 the same charges would repel with 0.6/3 = 0.2 N.",
        "Trap: Using 30 instead of 0.30 m."
      ],
      "answer": "0.6 N (repulsive)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-coulomb"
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
      "problem": "Compare the electric and gravitational forces between two protons. (mₚ = 1.67 × 10⁻²⁷ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻²)",
      "steps": [
        "Given: e = 1.6 × 10⁻¹⁹ C; mₚ = 1.67 × 10⁻²⁷ kg",
        "Required: F_e/F_g",
        "Principle: Both forces vary as 1/r², so r cancels in the ratio. — The ratio is independent of separation.",
        "F_e/F_g = ke²/(Gmₚ²).",
        "= (9 × 10⁹ × 2.56 × 10⁻³⁸)/(6.67 × 10⁻¹¹ × 2.79 × 10⁻⁵⁴) = 2.30 × 10⁻²⁸/1.86 × 10⁻⁶⁴.",
        "F_e/F_g ≈ 1.24 × 10³⁶.",
        "Alternative: Order of magnitude: (10¹⁰ × 10⁻³⁸)/(10⁻¹⁰ × 10⁻⁵⁴) ≈ 10³⁶.",
        "Trap: Thinking the ratio depends on the distance."
      ],
      "answer": "1.24 × 10³⁶",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-coulomb"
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
      "problem": "Charges +4 μC and −2 μC are fixed at x = 0 and x = 0.2 m. Find the net force on a +1 μC charge at x = 0.4 m.",
      "steps": [
        "Given: q₁ = +4 μC at 0; q₂ = −2 μC at 0.2 m; q = +1 μC at 0.4 m",
        "Required: F_net",
        "Principle: Superposition of Coulomb forces along the line. — All forces are along x, so they add as signed numbers.",
        "From q₁ (r = 0.4 m): 9 × 10⁹ × 4 × 10⁻¹²/0.16 = 0.225 N, repulsive, along +x.",
        "From q₂ (r = 0.2 m): 9 × 10⁹ × 2 × 10⁻¹²/0.04 = 0.45 N, attractive, along −x.",
        "Net: 0.45 − 0.225 = 0.225 N along −x (towards q₂).",
        "Alternative: Field at x = 0.4 m: 2.25 × 10⁵ − 4.5 × 10⁵ = −2.25 × 10⁵ N C⁻¹; F = qE = 0.225 N along −x.",
        "Trap: Taking both forces in the same direction."
      ],
      "answer": "0.225 N along −x (towards q₂)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-coulomb",
        "f-superposition"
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
      "problem": "Three charges of +1 μC each sit at the corners of an equilateral triangle of side 10 cm. Find the force on any one of them.",
      "steps": [
        "Given: q = 1 × 10⁻⁶ C; a = 0.10 m",
        "Required: F_net",
        "Principle: Vector sum of two equal forces 60° apart. — By symmetry the resultant is along the bisector.",
        "Each force: F = 9 × 10⁹ × 10⁻¹²/0.01 = 0.9 N.",
        "Angle between the two forces = 60°, so F_net = 2F cos 30° = √3 F.",
        "F_net = 1.732 × 0.9 ≈ 1.56 N, along the bisector, away from the opposite side.",
        "Alternative: Components: x parts cancel; y parts add: 2 × 0.9 × sin 60° = 1.56 N.",
        "Trap: Adding the two magnitudes to get 1.8 N."
      ],
      "answer": "1.56 N, away from the opposite side",
      "answerUnit": "N",
      "formulaRefs": [
        "f-superposition"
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
      "problem": "Find the electric field 20 cm from a point charge of +2 nC.",
      "steps": [
        "Given: Q = 2 × 10⁻⁹ C; r = 0.20 m",
        "Required: E",
        "Principle: E = kQ/r². — Point charge, radial field.",
        "E = 9 × 10⁹ × 2 × 10⁻⁹/(0.20)² = 18/0.04.",
        "E = 450 N C⁻¹, pointing away from the charge.",
        "Alternative: An electron placed there would feel 1.6 × 10⁻¹⁹ × 450 = 7.2 × 10⁻¹⁷ N towards the charge.",
        "Trap: Writing kQ/r = 90 (that is the potential in volts)."
      ],
      "answer": "450 N C⁻¹, away from the charge",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-field-point"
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
      "problem": "Charges +4q and +q are 30 cm apart. Where between them is the electric field zero?",
      "steps": [
        "Given: q₁ = 4q, q₂ = q; d = 30 cm",
        "Required: x from 4q",
        "Principle: At the null point the two fields are equal and opposite. — Between like charges the fields point in opposite directions.",
        "k(4q)/x² = kq/(30 − x)².",
        "Square root: 2/x = 1/(30 − x) ⇒ 60 − 2x = x ⇒ x = 20 cm.",
        "The null point is 20 cm from 4q (10 cm from q).",
        "Alternative: x = d/(1 + √(q₂/q₁)) = 30/(1 + ½) = 20 cm.",
        "Trap: Placing the null point nearer the larger charge."
      ],
      "answer": "20 cm from the +4q charge",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-field-point"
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
      "problem": "An electron is released from rest in a uniform field of 2000 N C⁻¹. Find its acceleration and the time it takes to move 1 cm.",
      "steps": [
        "Given: E = 2000 N C⁻¹; e = 1.6 × 10⁻¹⁹ C; mₑ = 9.1 × 10⁻³¹ kg; s = 0.01 m",
        "Required: a, t",
        "Principle: a = eE/m; then s = ½at². — A uniform field gives constant acceleration.",
        "a = 1.6 × 10⁻¹⁹ × 2000/9.1 × 10⁻³¹ ≈ 3.52 × 10¹⁴ m s⁻², opposite to E⃗.",
        "t = √(2s/a) = √(0.02/3.52 × 10¹⁴) ≈ 7.5 × 10⁻⁹ s.",
        "Alternative: Gravity (9.8 m s⁻²) is utterly negligible by comparison.",
        "Trap: Taking the acceleration along E⃗ for an electron."
      ],
      "answer": "3.52 × 10¹⁴ m s⁻²; t ≈ 7.5 ns",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-field-def"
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
      "problem": "Charges ±2 nC are 2 mm apart. Find the field 10 cm from the centre (a) on the axis, (b) on the equatorial line.",
      "steps": [
        "Given: q = 2 × 10⁻⁹ C; 2a = 2 × 10⁻³ m; r = 0.10 m",
        "Required: E_axial, E_eq",
        "Principle: Short dipole: E_axial = 2kp/r³, E_eq = kp/r³. — r = 100a, so the dipole is short.",
        "p = q × 2a = 2 × 10⁻⁹ × 2 × 10⁻³ = 4 × 10⁻¹² C m.",
        "E_axial = 2 × 9 × 10⁹ × 4 × 10⁻¹²/(0.1)³ = 72 N C⁻¹, along p⃗.",
        "E_eq = 36 N C⁻¹, opposite to p⃗.",
        "Alternative: Exact axial value 2kpr/(r² − a²)² differs by only 0.02%.",
        "Trap: Using a = 2 mm instead of 2a = 2 mm."
      ],
      "answer": "72 N C⁻¹ on the axis; 36 N C⁻¹ on the equatorial line",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-dipole-moment",
        "f-dipole-field"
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
      "problem": "A dipole of moment 4 × 10⁻⁹ C m is at 30° to a uniform field of 5 × 10⁴ N C⁻¹. Find the torque on it, and the work needed to turn it from alignment with the field to the opposite direction.",
      "steps": [
        "Given: p = 4 × 10⁻⁹ C m; E = 5 × 10⁴ N C⁻¹; θ = 30°",
        "Required: τ, W",
        "Principle: τ = pE sin θ; W = pE(cos θ₁ − cos θ₂). — The couple of ±qE turns the dipole.",
        "τ = 4 × 10⁻⁹ × 5 × 10⁴ × sin 30° = 2 × 10⁻⁴ × 0.5 = 1 × 10⁻⁴ N m.",
        "W(0° → 180°) = pE(1 − (−1)) = 2pE = 4 × 10⁻⁴ J.",
        "Alternative: Energy view: U goes from −pE to +pE, a change of 2pE.",
        "Trap: Using cos θ in the torque."
      ],
      "answer": "1 × 10⁻⁴ N m; W = 4 × 10⁻⁴ J",
      "answerUnit": "N m",
      "formulaRefs": [
        "f-dipole-torque"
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
      "problem": "An insulating sphere of radius 10 cm carries 1 μC spread uniformly through its volume. Find the field at 5 cm and at 20 cm from the centre.",
      "steps": [
        "Given: Q = 1 × 10⁻⁶ C; R = 0.10 m",
        "Required: E(5 cm), E(20 cm)",
        "Principle: Gauss's law: inside E = kQr/R³; outside E = kQ/r². — Only the charge inside radius r contributes.",
        "Inside (r = 0.05 m): E = 9 × 10⁹ × 10⁻⁶ × 0.05/(0.1)³ = 450/10⁻³ = 4.5 × 10⁵ N C⁻¹.",
        "Outside (r = 0.20 m): E = 9 × 10³/0.04 = 2.25 × 10⁵ N C⁻¹.",
        "Alternative: Enclosed charge at 5 cm = Q/8, so E = k(Q/8)/(0.05)² = 4.5 × 10⁵ N C⁻¹.",
        "Trap: Using the shell result (zero inside) for a solid sphere."
      ],
      "answer": "4.5 × 10⁵ N C⁻¹ at 5 cm; 2.25 × 10⁵ N C⁻¹ at 20 cm",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-shell",
        "f-gauss"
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
      "id": "se-12",
      "level": "neet",
      "problem": "A flat area of 0.02 m² is in a uniform field of 500 N C⁻¹ whose direction makes 60° with the normal to the area. Find the flux.",
      "steps": [
        "Given: A = 0.02 m²; E = 500 N C⁻¹; θ = 60°",
        "Required: Φ",
        "Principle: Φ = EA cos θ. — θ is measured from the normal.",
        "Φ = 500 × 0.02 × cos 60°.",
        "Φ = 10 × 0.5 = 5 N m² C⁻¹.",
        "Alternative: Perpendicular component of E = 250 N C⁻¹; × 0.02 m² = 5 N m² C⁻¹.",
        "Trap: Using sin 60° (angle taken from the surface)."
      ],
      "answer": "5 N m² C⁻¹",
      "answerUnit": "N m² C⁻¹",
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
      "id": "se-13",
      "level": "neet",
      "problem": "A charge of 8.85 μC is at the centre of a cube. Find the flux through one face.",
      "steps": [
        "Given: q = 8.85 × 10⁻⁶ C; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²",
        "Required: Φ_face",
        "Principle: Gauss's law and symmetry. — All six faces are equivalent.",
        "Total flux = q/ε₀ = 8.85 × 10⁻⁶/8.85 × 10⁻¹² = 10⁶ N m² C⁻¹.",
        "Per face: 10⁶/6 ≈ 1.67 × 10⁵ N m² C⁻¹.",
        "Alternative: The cube's size does not matter.",
        "Trap: Expecting the answer to depend on the cube's edge length."
      ],
      "answer": "1.67 × 10⁵ N m² C⁻¹",
      "answerUnit": "N m² C⁻¹",
      "formulaRefs": [
        "f-gauss"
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
      "problem": "A long straight wire carries 2 μC per metre. Find the field 10 cm from it.",
      "steps": [
        "Given: λ = 2 × 10⁻⁶ C m⁻¹; r = 0.10 m",
        "Required: E",
        "Principle: E = λ/(2πε₀r) = 2kλ/r. — Infinite line: cylindrical symmetry.",
        "E = 2 × 9 × 10⁹ × 2 × 10⁻⁶/0.10.",
        "E = 3.6 × 10⁵ N C⁻¹, radially outward.",
        "Alternative: At 20 cm the field would be half: 1.8 × 10⁵ N C⁻¹ (E ∝ 1/r).",
        "Trap: Using 1/r² as for a point charge."
      ],
      "answer": "3.6 × 10⁵ N C⁻¹",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-line-charge"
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
      "problem": "Two large parallel sheets carry surface charge densities +17.7 nC m⁻² and −17.7 nC m⁻². Find the field between them and outside them.",
      "steps": [
        "Given: σ = 17.7 × 10⁻⁹ C m⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻²",
        "Required: E",
        "Principle: Each sheet gives σ/2ε₀; superpose. — Between the sheets the two fields point the same way; outside they cancel.",
        "Each sheet: σ/2ε₀ = 17.7 × 10⁻⁹/(2 × 8.85 × 10⁻¹²) = 1000 N C⁻¹.",
        "Between: 1000 + 1000 = 2000 N C⁻¹, from + to −. Outside: 1000 − 1000 = 0.",
        "Alternative: Directly: σ/ε₀ = 2000 N C⁻¹.",
        "Trap: Using σ/2ε₀ for the field between the sheets."
      ],
      "answer": "2000 N C⁻¹ between; 0 outside",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-sheet"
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
      "problem": "A ring of radius 30 cm carries 1 μC uniformly. Find the field on its axis 40 cm from the centre, and where on the axis the field is greatest.",
      "steps": [
        "Given: Q = 1 × 10⁻⁶ C; R = 0.30 m; x = 0.40 m",
        "Required: E, x_max",
        "Principle: E = kQx/(x² + R²)^{3/2}; maximum at x = R/√2. — Perpendicular components cancel by symmetry.",
        "x² + R² = 0.16 + 0.09 = 0.25 m², so (x² + R²)^{3/2} = 0.125 m³.",
        "E = 9 × 10⁹ × 10⁻⁶ × 0.40/0.125 = 3600/0.125 = 2.88 × 10⁴ N C⁻¹.",
        "x_max = R/√2 = 0.30/1.414 ≈ 0.21 m.",
        "Alternative: Treating the ring as a point charge would give kQ/x² = 5.6 × 10⁴ N C⁻¹ — too large, because x is not ≫ R.",
        "Trap: Using kQ/(x² + R²) without the cos φ factor."
      ],
      "answer": "2.88 × 10⁴ N C⁻¹; maximum at x ≈ 21 cm",
      "answerUnit": "N C⁻¹",
      "formulaRefs": [
        "f-ring-axis"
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
      "problem": "A small ball of mass 5 g carrying +0.1 μC hangs on a light thread near a large vertical sheet with σ = 8.85 μC m⁻². Find the angle the thread makes with the vertical in equilibrium, and the tension. (g = 10 m s⁻²)",
      "steps": [
        "Given: m = 5 × 10⁻³ kg; q = 1 × 10⁻⁷ C; σ = 8.85 × 10⁻⁶ C m⁻²",
        "Required: θ, T",
        "Principle: Uniform sheet field σ/2ε₀; equilibrium of three forces. — The electric force is horizontal and the same at any distance from the sheet.",
        "E = σ/2ε₀ = 8.85 × 10⁻⁶/(2 × 8.85 × 10⁻¹²) = 5 × 10⁵ N C⁻¹.",
        "Electric force qE = 10⁻⁷ × 5 × 10⁵ = 0.05 N (horizontal, away from the sheet); weight mg = 0.05 N.",
        "tan θ = qE/mg = 1 ⇒ θ = 45°; T = √((qE)² + (mg)²) ≈ 0.071 N.",
        "Alternative: Because the sheet's field is uniform, the angle does not depend on how far the ball hangs from the sheet.",
        "Trap: Using σ/ε₀ (conductor surface) for an isolated sheet."
      ],
      "answer": "45°; T ≈ 0.071 N",
      "answerUnit": "°",
      "formulaRefs": [
        "f-sheet",
        "f-field-def"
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
      "question": "Which of the following is NOT true of electric charge?",
      "options": [
        "Charge is additive",
        "Like charges repel each other",
        "The net charge of an isolated system can increase with time",
        "Charge is quantised"
      ],
      "correctIndex": 2,
      "solution": "Charge is conserved: the net charge of an isolated system cannot change. Quantisation, additivity and the repulsion of like charges are all true.",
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
      "question": "The force between two point charges is F. If the distance between them is halved, the force becomes",
      "options": [
        "2F",
        "F/2",
        "F/4",
        "4F"
      ],
      "correctIndex": 3,
      "solution": "F ∝ 1/r²: halving r multiplies the force by 2² = 4.",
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
      "question": "Two charges of 1 μC each are 1 m apart in vacuum. The force between them is",
      "options": [
        "9 × 10⁻³ N",
        "9 × 10⁹ N",
        "9 × 10⁻⁶ N",
        "9 × 10⁻¹² N"
      ],
      "correctIndex": 0,
      "solution": "F = kq₁q₂/r² = 9 × 10⁹ × 10⁻⁶ × 10⁻⁶/1² = 9 × 10⁻³ N.",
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
      "question": "Two charges in air repel with force F. When the same arrangement is placed in a medium of dielectric constant 5, the force becomes",
      "options": [
        "F",
        "F/5",
        "5F",
        "F/25"
      ],
      "correctIndex": 1,
      "solution": "In a medium the Coulomb force is divided by the relative permittivity ε_r, so the force becomes F/5.",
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
      "question": "Assertion (A): A charged comb attracts small bits of neutral paper.\n\nReason (R): The comb induces charges in the paper, and the induced charge of opposite sign is nearer to the comb than the induced charge of the same sign.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The paper is polarised: opposite charge collects on the near side and like charge on the far side. The attraction of the nearer charge is stronger than the repulsion of the farther one, so there is a net attraction. Both true; the reason explains the assertion.",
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
      "question": "The electric field 3 m from a point charge of 5 μC is",
      "options": [
        "1.5 × 10⁴ N C⁻¹",
        "5 × 10⁻³ N C⁻¹",
        "4.5 × 10⁴ N C⁻¹",
        "5 × 10³ N C⁻¹"
      ],
      "correctIndex": 3,
      "solution": "E = kQ/r² = 9 × 10⁹ × 5 × 10⁻⁶/9 = 5 × 10³ N C⁻¹. (1.5 × 10⁴ comes from kQ/r, which is the potential in volts.)",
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
      "question": "The SI unit of electric dipole moment is",
      "options": [
        "C m",
        "C m⁻¹",
        "N C⁻¹",
        "C m²"
      ],
      "correctIndex": 0,
      "solution": "p = q × 2a, a charge times a distance, so its unit is the coulomb metre (C m).",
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
      "question": "For a short dipole, the ratio of the field on its axis to the field on its equatorial line, at the same distance from the centre, is",
      "options": [
        "4 : 1",
        "2 : 1",
        "1 : 2",
        "1 : 1"
      ],
      "correctIndex": 1,
      "solution": "E_axial = 2kp/r³ and E_eq = kp/r³, so the ratio is 2 : 1. (The two fields are also oppositely directed relative to p⃗.)",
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
      "question": "The torque on a dipole in a uniform field is greatest when the angle between p⃗ and E⃗ is",
      "options": [
        "180°",
        "45°",
        "90°",
        "0°"
      ],
      "correctIndex": 2,
      "solution": "τ = pE sin θ is largest when sin θ = 1, i.e. θ = 90°.",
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
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A closed surface encloses charges of +2 μC and −5 μC. The net electric flux through it is",
      "options": [
        "7.9 × 10⁵ N m² C⁻¹",
        "3.4 × 10⁵ N m² C⁻¹",
        "zero",
        "−3.4 × 10⁵ N m² C⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Φ = q_enc/ε₀ = (2 − 5) × 10⁻⁶/8.85 × 10⁻¹² ≈ −3.4 × 10⁵ N m² C⁻¹. The negative sign means more flux enters than leaves.",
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
      "question": "Statement I: Two electric field lines can cross each other.\nStatement II: Field lines are closer together where the field is stronger.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are false",
        "Statement I is false and Statement II is true",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "At a crossing the field would have two directions at once, so field lines never cross: I is false. Line density is proportional to field strength: II is true.",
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
      "question": "The electric field due to a large, uniformly charged plane sheet, at a distance r from it,",
      "options": [
        "is proportional to r",
        "does not depend on r",
        "is proportional to 1/r",
        "is proportional to 1/r²"
      ],
      "correctIndex": 1,
      "solution": "Gauss's law with a pillbox gives E = σ/(2ε₀), which contains no r: the field of an infinite sheet is uniform.",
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
      "question": "A thin spherical shell carries charge Q spread uniformly. The electric field at a point inside the shell is",
      "options": [
        "zero",
        "kQ/R², its value at the surface",
        "kQ/r², as for a point charge",
        "kQr/R³"
      ],
      "correctIndex": 0,
      "solution": "A concentric Gaussian sphere inside the shell encloses no charge, and by symmetry E is radial and uniform on it, so E × 4πr² = 0 ⇒ E = 0.",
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
      "question": "Assertion (A): A dipole placed in a uniform electric field experiences no net force.\n\nReason (R): The dipole moment points from the negative charge to the positive charge.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "The forces qE⃗ and −qE⃗ on the two charges cancel, so the assertion is true. The reason is also a true statement, but the direction convention for p⃗ does not explain why the forces cancel.",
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
      "question": "Charges +q and +4q are fixed 9 cm apart. A third charge placed on the line between them is in equilibrium at a distance from +q of",
      "options": [
        "4.5 cm",
        "1.8 cm",
        "3 cm",
        "6 cm"
      ],
      "correctIndex": 2,
      "solution": "Equal forces: q/x² = 4q/(9 − x)² ⇒ 9 − x = 2x ⇒ x = 3 cm from +q (nearer the smaller charge).",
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
      "question": "The SI unit of electric field is",
      "options": [
        "N m² C⁻¹",
        "C m",
        "N C⁻¹",
        "C N⁻¹"
      ],
      "correctIndex": 2,
      "solution": "Electric field is force per unit charge: newton per coulomb (equivalently V m⁻¹).",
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
      "question": "At a point on the equatorial line of an electric dipole, the field is directed",
      "options": [
        "opposite to the dipole moment",
        "along the dipole moment",
        "perpendicular to the dipole axis",
        "towards the centre of the dipole"
      ],
      "correctIndex": 0,
      "solution": "On the equatorial line, the components of the two fields perpendicular to the axis cancel, and the components parallel to the axis add, pointing from +q towards −q, i.e. opposite to p⃗.",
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
      "question": "An electron and a proton are placed in the same uniform electric field. Compared with the proton, the electron experiences",
      "options": [
        "a force of equal size but an acceleration about 1840 times larger",
        "the same force and the same acceleration",
        "a larger force and a larger acceleration",
        "a smaller force but a larger acceleration"
      ],
      "correctIndex": 0,
      "solution": "Both carry charge of magnitude e, so |F| = eE is the same (in opposite directions). a = F/m, and the electron is about 1840 times lighter.",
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
      "question": "For a uniformly charged insulating solid sphere of radius R, the graph of field E against distance r from the centre",
      "options": [
        "falls as 1/r² everywhere",
        "rises linearly from zero to the surface, then falls as 1/r²",
        "is zero inside and falls as 1/r² outside",
        "is constant inside and falls as 1/r² outside"
      ],
      "correctIndex": 1,
      "solution": "Inside, E = kQr/R³ (linear in r, zero at the centre); outside, E = kQ/r². The two agree at r = R, where E is greatest.",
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
      "question": "Assertion (A): Electrostatic field lines never form closed loops.\n\nReason (R): The electrostatic field is conservative: the work done by it round any closed path is zero.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "If a field line closed on itself, carrying a charge round it would give positive work all the way round, contradicting the conservative nature of the electrostatic field. Both true; the reason explains the assertion.",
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
      "question": "A point charge q sits at one corner of a cube. The flux through one of the three faces that do NOT touch that corner is",
      "options": [
        "q/24ε₀",
        "q/8ε₀",
        "q/6ε₀",
        "zero"
      ],
      "correctIndex": 0,
      "solution": "Eight such cubes would surround the charge, so this cube receives q/8ε₀. The three faces meeting at the charge have E⃗ in their planes (zero flux); the other three share q/8ε₀ equally: q/24ε₀ each.",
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
      "id": "xp-p26",
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: A large, uniformly charged plane sheet produces a field that does not depend on the distance from it.\nStatement II: Just outside the surface of a charged conductor the field is σ/(2ε₀).",
      "options": [
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "The sheet's field σ/(2ε₀) is uniform: I is true. For a conductor, the field inside is zero, so all the flux leaves through one face of the pillbox: E = σ/ε₀, not σ/(2ε₀). II is false.",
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
      "question": "A small ball of mass m and charge q hangs on a thread in a uniform horizontal field E. In equilibrium the thread makes an angle θ with the vertical, where",
      "options": [
        "sin θ = qE/mg",
        "cos θ = qE/mg",
        "tan θ = mg/qE",
        "tan θ = qE/mg"
      ],
      "correctIndex": 3,
      "solution": "Tension balances the horizontal force qE and the weight mg: T sin θ = qE and T cos θ = mg, so tan θ = qE/mg.",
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
      "question": "Four equal charges +q sit at the corners of a square. The electric field at the centre of the square is",
      "options": [
        "√2 kq/a² along a side",
        "2kq/a² along a diagonal",
        "zero",
        "4kq/a² towards a corner"
      ],
      "correctIndex": 2,
      "solution": "Charges at opposite corners are equidistant from the centre and give equal and opposite fields, so the four fields cancel in pairs.",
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
      "id": "xp-p36",
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): Two large parallel sheets with charge densities +σ and −σ produce no field in the region outside them.\n\nReason (R): Outside the sheets, the fields of the two sheets are equal in magnitude and opposite in direction.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Each sheet gives σ/(2ε₀), uniform. Outside, the +σ field points away from the + sheet and the −σ field points towards the − sheet: opposite directions, so they cancel. Both true; the reason explains the assertion.",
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
      "text": "Properties of charge; charging by induction.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Coulomb's law (vector form; medium).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Superposition and equilibrium of charges.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Electric field of point charges; null points.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Field lines and their properties.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dipole field on axis and equatorial line (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Torque and energy of a dipole in a uniform field.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ring on its axis (derivation, JEE).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Flux; Gauss's law (statement and point-charge derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Line, sheet and shell by Gauss's law (derivations).",
      "provenance": {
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

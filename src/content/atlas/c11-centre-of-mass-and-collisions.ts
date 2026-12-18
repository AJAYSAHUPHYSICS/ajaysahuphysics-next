// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11CentreOfMassAndCollisions: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-centre-of-mass-and-collisions",
  "cls": "11",
  "slug": "centre-of-mass-and-collisions",
  "title": "Centre of Mass and Collisions",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 6 System of Particles and Rotational Motion (centre of mass parts) and Ch. 5 (collisions)",
    "neetUnit": "Unit 5 Rotational Motion (centre of mass); Unit 4 (collisions)",
    "jeeMainUnit": "Unit 5 Rotational Motion (centre of mass); Unit 4 (collisions)",
    "jeeAdvancedArea": "Mechanics — systems of particles, centre of mass and its motion, impulse, momentum conservation, collisions",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Real bodies are not points: a thrown hammer tumbles, an exploding firework scatters, a person walking on a boat makes the boat move. Yet in each case one special point — the centre of mass — moves as if the whole mass were concentrated there and all external forces acted on it. This chapter defines the centre of mass for discrete and continuous systems, shows how it moves under external forces, develops conservation of momentum for systems, introduces the centre-of-mass frame and reduced mass for two-body problems and collisions, and treats systems whose mass changes, such as rockets and conveyor belts.",
    "learningOutcomes": [
      "Locate the centre of mass of systems of particles and of uniform rods, rings, discs, hemispheres and cones.",
      "Find the centre of mass of composite bodies and bodies with cavities.",
      "Derive and use M a⃗_cm = F⃗_ext and P⃗ = M v⃗_cm.",
      "Apply conservation of momentum to systems: man on a boat, explosions, recoil.",
      "Use the centre-of-mass frame, König's theorem and reduced mass to analyse two-body motion and collisions.",
      "Solve two-body spring problems and impulsive (string-tightening) problems.",
      "Apply the thrust equation and the rocket equation to variable-mass systems."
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
      "id": "part-cm",
      "title": "Locating the Centre of Mass",
      "sectionIds": [
        "cm-particles",
        "cm-continuous",
        "cm-composite"
      ]
    },
    {
      "id": "part-motion",
      "title": "Motion of a System",
      "sectionIds": [
        "cm-motion",
        "system-momentum",
        "cm-frame",
        "two-body",
        "impulsive-systems",
        "variable-mass",
        "centre-of-gravity"
      ]
    }
  ],
  "notes": [
    {
      "id": "cm-particles",
      "heading": "Centre of mass of a system of particles",
      "body": "For particles of masses m₁, m₂, … at positions r⃗₁, r⃗₂, …, the centre of mass (CM) is the point\n\n  r⃗_cm = (m₁r⃗₁ + m₂r⃗₂ + …)/(m₁ + m₂ + …) = Σmᵢr⃗ᵢ/M,\n\na mass-weighted average of the positions. In components, x_cm = Σmᵢxᵢ/M, and similarly for y and z.\n\nTwo particles. Put m₁ at the origin and m₂ at distance d along x: x_cm = m₂d/(m₁ + m₂). The CM lies on the line joining them and divides it inversely as the masses: r₁/r₂ = m₂/m₁, where r₁ and r₂ are the distances of m₁ and m₂ from the CM. The CM is closer to the heavier particle; for equal masses it is at the midpoint.\n\nProperties.\n- The CM need not lie on any particle or inside the material (a ring's CM is at its empty centre).\n- Its location does not depend on the choice of origin (the point itself is fixed; only its coordinates change).\n- For a symmetric body of uniform density, the CM lies on every axis or plane of symmetry.\n- Σmᵢ(r⃗ᵢ − r⃗_cm) = 0: the mass-weighted displacements from the CM add to zero.",
      "points": [
        "r⃗_cm = Σmᵢr⃗ᵢ/M — weighted average position.",
        "Two particles: CM divides the join inversely as the masses.",
        "CM lies on symmetry axes; it may lie outside the material."
      ],
      "figures": [
        {
          "id": "fig-d01-cm-two-particles",
          "src": "/content/c11-centre-of-mass-and-collisions/D01-cm-two-particles.svg",
          "alt": "Two particles on a horizontal line: m₁ = 3 kg on the left and m₂ = 1 kg on the right, separated by d. The centre of mass, marked by a gold cross, is closer to the heavier particle: its distance r₁ from m₁ is d/4 and its distance r₂ from m₂ is 3d/4, so that m₁r₁ = m₂r₂.",
          "provenance": {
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
        "f-cm-discrete",
        "f-cm-two"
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
      "id": "cm-continuous",
      "heading": "Centre of mass of continuous bodies",
      "body": "For a continuous body, replace the sum by an integral over small mass elements dm:\n\n  r⃗_cm = (1/M)∫r⃗ dm.\n\nChoose dm to suit the shape: λ dx for a rod (λ = mass per unit length), σ dA for a sheet, ρ dV for a solid. Use symmetry first to decide which coordinates are zero.\n\nStandard results (uniform bodies; distance measured from the centre of the flat face or the centre of curvature along the symmetry axis):\n\nBody · CM position\nRod of length L · L/2 from either end\nSemicircular ring, radius R · 2R/π from the centre\nSemicircular disc · 4R/(3π)\nHemispherical shell · R/2\nSolid hemisphere · 3R/8\nSolid cone, height h · h/4 from the base (3h/4 from the apex)\nHollow cone (curved surface) · h/3 from the base\nTriangular lamina · at the centroid (intersection of medians)\n\nNon-uniform rod. If λ = λ₀x/L on a rod from 0 to L: M = λ₀L/2 and x_cm = (∫λx dx)/M = (λ₀L²/3)/(λ₀L/2) = 2L/3 — shifted toward the denser end.\n\nDerivation — centre of mass of a uniform semicircular ring\n1. Place the ring (mass M, radius R) symmetric about the y-axis, centre at the origin; by symmetry x_cm = 0.\n2. Take an element at angle θ subtending dθ: dm = (M/πR)(R dθ) = (M/π) dθ, at height y = R sin θ.\n3. y_cm = (1/M)∫₀^π R sin θ (M/π) dθ = (R/π)[−cos θ]₀^π = (R/π)(2).\nResult: y_cm = 2R/π ≈ 0.64R from the centre, on the axis of symmetry.",
      "points": [
        "r⃗_cm = (1/M)∫r⃗ dm; use symmetry first.",
        "Semicircular ring 2R/π; semicircular disc 4R/3π.",
        "Hemispherical shell R/2; solid hemisphere 3R/8; solid cone h/4 from the base."
      ],
      "figures": [
        {
          "id": "fig-d02-semicircle-ring",
          "src": "/content/c11-centre-of-mass-and-collisions/D02-semicircle-ring.svg",
          "alt": "A uniform semicircular ring of radius R centred at the origin O, symmetric about the vertical y-axis. A small element at angle θ from the x-axis, subtending dθ, is highlighted with its height y = R sin θ. The centre of mass is marked on the y-axis at height 2R/π above O.",
          "provenance": {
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
        "f-cm-continuous",
        "f-cm-standard"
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
      "id": "cm-composite",
      "heading": "Composite bodies and bodies with cavities",
      "body": "A composite body is treated as a set of simple parts, each replaced by a point mass at its own CM:\n\n  x_cm = (M₁x₁ + M₂x₂ + …)/(M₁ + M₂ + …).\n\nAn L-shaped lamina, for example, is split into two rectangles.\n\nCavities (negative-mass method). A body with a hole is the full body minus the removed part. Treat the removed part as a negative mass at its CM:\n\n  x_cm = (M x₁ − m x₂)/(M − m),\n\nwhere M and x₁ belong to the full body and m and x₂ to the removed piece. For uniform plates, masses are proportional to areas; for solids, to volumes.\n\nExample. From a uniform disc of radius R, a disc of radius R/2 is removed, touching the rim (its centre at x = R/2 from the original centre). Areas: πR² and πR²/4, so masses are in the ratio 4 : 1. x_cm = (4·0 − 1·R/2)/(4 − 1) = −R/6: the CM shifts R/6 away from the hole.",
      "points": [
        "Composite body: each part acts as a point mass at its own CM.",
        "Cavity: subtract the removed mass (negative mass at its CM).",
        "Uniform lamina: mass ∝ area; solid: mass ∝ volume.",
        "Disc with a hole of radius R/2 at the rim: CM shifts R/6 away from the hole."
      ],
      "figures": [
        {
          "id": "fig-d03-disc-cavity",
          "src": "/content/c11-centre-of-mass-and-collisions/D03-disc-cavity.svg",
          "alt": "A uniform disc of radius R centred at O with a circular hole of radius R/2 cut out, the hole touching the rim on the right with its centre at x = R/2. The centre of mass of the remaining plate, marked in gold, lies on the line of centres at x = −R/6, on the side away from the hole.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d08-l-lamina",
          "src": "/content/c11-centre-of-mass-and-collisions/D08-l-lamina.svg",
          "alt": "A uniform L-shaped lamina made of two rectangles: a vertical strip 2 cm wide and 6 cm tall, and a horizontal strip 4 cm long and 2 cm tall attached at the bottom right, giving an overall width of 6 cm. The centres of the two rectangles are marked, and the combined centre of mass lies on the line joining them, closer to the larger rectangle, at (2.2 cm, 2.2 cm) from the outer corner.",
          "provenance": {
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
        "f-cm-cavity"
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
      "id": "cm-motion",
      "heading": "Motion of the centre of mass",
      "body": "Differentiating r⃗_cm = Σmᵢr⃗ᵢ/M with respect to time (masses constant):\n\n  v⃗_cm = Σmᵢv⃗ᵢ/M,  a⃗_cm = Σmᵢa⃗ᵢ/M.\n\nHence the total momentum of the system is P⃗ = Σmᵢv⃗ᵢ = M v⃗_cm.\n\nNewton's second law for a system. The force on each particle is the sum of external and internal forces. Adding over all particles, the internal forces cancel in action–reaction pairs (third law), leaving\n\n  M a⃗_cm = F⃗_ext.\n\nThe centre of mass moves like a single particle of mass M acted on by the total external force — however complicated the internal motions are. A diver's body rotates and twists, but the CM follows a parabola; a bomb exploding in flight scatters fragments, but (until any fragment lands) their CM continues along the original parabola.\n\nConsequences.\n- Internal forces cannot change the motion of the CM.\n- If F⃗_ext = 0, the CM moves with constant velocity (or stays at rest).\n- If only one component of F⃗_ext is zero, the CM velocity is constant in that direction.\n\nDerivation — Newton's second law for the centre of mass\n1. For particle i: mᵢa⃗ᵢ = F⃗ᵢ,ext + Σⱼ F⃗ᵢⱼ (internal forces from all other particles j).\n2. Add over all particles: Σmᵢa⃗ᵢ = ΣF⃗ᵢ,ext + Σᵢ Σⱼ F⃗ᵢⱼ.\n3. By the third law F⃗ᵢⱼ = −F⃗ⱼᵢ, so the internal double sum is zero.\n4. Σmᵢa⃗ᵢ = M a⃗_cm by definition of the CM.\nResult: M a⃗_cm = F⃗_ext — internal forces cannot accelerate the centre of mass.",
      "points": [
        "v⃗_cm = Σmᵢv⃗ᵢ/M; P⃗ = Mv⃗_cm.",
        "M a⃗_cm = F⃗_ext; internal forces cancel.",
        "Explosion in flight: CM keeps following the original path (until a fragment hits something)."
      ],
      "formulaRefs": [
        "f-cm-velocity",
        "f-cm-acceleration"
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
      "id": "system-momentum",
      "heading": "Momentum of a system and its conservation",
      "body": "Since F⃗_ext = dP⃗/dt, the total momentum of a system is conserved when the net external force is zero. Equivalently, the CM velocity is constant. This is often the quickest route through a problem: instead of tracking internal forces (friction between a person's feet and a boat, the forces inside a gun), use the fact that the CM does not move.\n\nPerson on a boat. A person of mass m walks a distance L (relative to the boat) from one end of a boat of mass M floating on still water (water resistance neglected). The CM of person + boat stays fixed, so if the boat moves back by x and the person moves forward by L − x relative to the water:\n\n  m(L − x) = Mx ⇒ x = mL/(m + M).\n\nThe same reasoning applies to a person climbing a rope ladder hanging from a balloon, or a block sliding on a free wedge (horizontal CM fixed).\n\nExplosions. A shell moving with velocity v⃗ splits into fragments; momentum just before equals the vector sum of fragment momenta just after. If a shell at the top of its flight (velocity u horizontal) breaks into two equal pieces and one falls vertically from rest, the other must carry the whole momentum: mu = (m/2)v ⇒ v = 2u. It lands farther away, and the CM of the two pieces still lands where the unbroken shell would have — provided both pieces land at the same time.",
      "points": [
        "F⃗_ext = 0 ⇒ P⃗ constant ⇒ CM velocity constant.",
        "Person walking L on a free boat: boat moves mL/(m + M) backward.",
        "Explosion: vector momentum conserved; CM continues on the original path."
      ],
      "figures": [
        {
          "id": "fig-d04-man-boat",
          "src": "/content/c11-centre-of-mass-and-collisions/D04-man-boat.svg",
          "alt": "Top: a person of mass m stands at the left end of a boat of mass M and length L on still water; a dashed vertical line marks the system's centre of mass. Bottom: the person has walked to the right end; the boat has moved left by x = mL/(m + M) and the person has moved right by L − x relative to the water, while the dashed centre-of-mass line has not moved.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d05-shell-explosion",
          "src": "/content/c11-centre-of-mass-and-collisions/D05-shell-explosion.svg",
          "alt": "A shell is fired from the origin along a parabolic path. At the highest point it explodes into two equal fragments. One fragment falls vertically to the ground from rest; the other moves horizontally with twice the shell's speed and lands farther away. The centre of mass of the two fragments, shown dashed, continues along the original parabola and lands at the original range R, midway between the two landing points.",
          "provenance": {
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
        "f-man-boat"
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
      "id": "cm-frame",
      "heading": "The centre-of-mass frame and reduced mass",
      "body": "The centre-of-mass frame is the frame moving with v⃗_cm. In it, the CM is at rest and the total momentum is zero — a big simplification.\n\nKönig's theorem. The kinetic energy of a system in any inertial frame is\n\n  K = ½M v_cm² + K′,\n\nwhere K′ is the kinetic energy measured in the CM frame. The first term is the \"bulk\" kinetic energy of the system's translation; only K′ can be converted into other forms by internal forces.\n\nTwo bodies and reduced mass. For two bodies with relative velocity v⃗_rel = v⃗₁ − v⃗₂,\n\n  K′ = ½ μ v_rel²,  μ = m₁m₂/(m₁ + m₂).\n\nμ is called the reduced mass; it is smaller than either mass and equals m/2 for equal masses. The two-body motion separates into the CM's uniform motion and the relative motion of a single fictitious particle of mass μ.\n\nThis immediately explains why a perfectly inelastic collision loses exactly ½μ v_rel² (all of K′) and why momentum conservation prevents the loss of ½M v_cm².",
      "points": [
        "CM frame: total momentum zero.",
        "K = ½Mv_cm² + K′ (König).",
        "Two bodies: K′ = ½μv_rel², μ = m₁m₂/(m₁ + m₂).",
        "Only K′ is available for deformation, heat or spring energy."
      ],
      "formulaRefs": [
        "f-koenig",
        "f-reduced-mass"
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
      "id": "two-body",
      "heading": "Collisions and two-body problems in the CM frame",
      "body": "Many problems become short in CM language.\n\nCollision with coefficient e. In the CM frame each body's velocity simply reverses and is multiplied by e. So the relative velocity becomes −e times its initial value and the kinetic energy lost is\n\n  ΔK = ½μ v_rel² (1 − e²),\n\nthe same formula met in Chapter 5, now with a clear meaning.\n\nTwo blocks joined by a spring. Blocks m₁ and m₂ on a smooth floor, connected by a spring of constant k. If one is given a velocity v₀:\n- the CM moves uniformly at v_cm = m₁v₀/(m₁ + m₂);\n- at maximum compression (or extension) the blocks have the same velocity v_cm, so all of K′ = ½μv₀² is stored in the spring: x_max = v₀√(μ/k);\n- the blocks oscillate about the CM with angular frequency ω = √(k/μ) (Chapter 14).\n\nBullet and block. A bullet embedding in a block on a smooth floor loses ½μv² to heat; a block hit on a spring-loaded cart, or a ball hitting a free wedge, are handled the same way — conserve momentum in the free direction and use energy for the rest.",
      "points": [
        "In the CM frame a collision just reverses and scales velocities by e.",
        "KE loss = ½μv_rel²(1 − e²).",
        "Two blocks + spring: at maximum compression both move with v_cm; x_max = v₀√(μ/k)."
      ],
      "figures": [
        {
          "id": "fig-d06-two-block-spring",
          "src": "/content/c11-centre-of-mass-and-collisions/D06-two-block-spring.svg",
          "alt": "Two blocks m₁ and m₂ on a smooth floor joined by a light spring of constant k. Block m₁ is given a velocity v₀ toward m₂. A note states that at maximum compression both blocks move with the common velocity v_cm = m₁v₀/(m₁ + m₂), and the maximum compression is x_max = v₀√(μ/k) with μ the reduced mass.",
          "provenance": {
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
        "f-relative-ke"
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
      "id": "impulsive-systems",
      "heading": "Impulsive forces in systems",
      "body": "An impulsive force is a very large force acting for a very short time, producing a finite change of momentum. During that instant, ordinary (non-impulsive) forces like gravity or a spring force contribute negligible impulse and can be ignored.\n\nString becoming taut. Two blocks joined by a slack string: when the string suddenly tightens, an impulsive tension acts. If the string is inextensible and does not rebound, the blocks move with a common velocity along the string afterwards (like a perfectly inelastic collision); momentum along the string is conserved if no external impulse acts.\n\nExample. A 2 kg block moving at 6 m s⁻¹ jerks a 1 kg block at rest through a slack string on a smooth floor. After the jerk: v = (2 × 6)/3 = 4 m s⁻¹. The impulse of the tension on the 1 kg block is 1 × 4 = 4 N s, and the kinetic energy lost is ½μv_rel² = ½ × (2/3) × 36 = 12 J.\n\nPulley jerks. If a block hanging over a pulley is jerked into motion by a string attached to a moving block, the impulse acts on both through the string; equate the impulses (same tension) and use the constraint for the final velocities. Gravity's impulse is negligible during the jerk.\n\nNormal impulses. A ball hitting a smooth floor receives an impulse along the normal only; the tangential velocity is unchanged.",
      "points": [
        "During an impulse, finite forces (gravity, springs) are negligible.",
        "Slack string tightening (no rebound) ⇒ common velocity along the string.",
        "Smooth surface: impulse only along the normal; tangential velocity unchanged."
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
      "id": "variable-mass",
      "heading": "Variable-mass systems: rockets and conveyor belts",
      "body": "When a body gains or loses mass continuously, apply momentum conservation to the body plus the mass being exchanged in a short time dt.\n\nRocket. A rocket ejects exhaust gas at speed u relative to the rocket, at a rate |dm/dt|. The gas leaving in dt carries backward momentum, and the rocket receives a forward thrust\n\n  F_thrust = u |dm/dt|.\n\nWith gravity: m dv/dt = u|dm/dt| − mg.\n\nRocket equation. In free space (no gravity), integrating m dv = −u dm from mass m₀ to m gives\n\n  v = v₀ + u ln(m₀/m).\n\nThe final speed depends on the exhaust speed and the mass ratio, not on how quickly the fuel is burnt. Near the Earth with constant burn time t, subtract gt.\n\nConveyor belt. Sand falls vertically onto a belt moving horizontally at constant speed v, at a rate dm/dt. Each grain must be accelerated to v, so the belt needs an extra horizontal force\n\n  F = v (dm/dt)\n\nand extra power Fv = v² dm/dt — twice the rate at which the sand gains kinetic energy (half the work becomes heat as the sand slides into place).\n\nDerivation — the rocket equation (free space)\n1. At time t: rocket mass m, velocity v (ground frame). In dt it ejects mass dm_e = −dm (dm < 0) with velocity v − u.\n2. Momentum conservation: mv = (m + dm)(v + dv) + (−dm)(v − u).\n3. Expanding and dropping the product dm dv: 0 = m dv + u dm ⇒ dv = −u dm/m.\n4. Integrate from (m₀, v₀) to (m, v): v − v₀ = −u ln(m/m₀) = u ln(m₀/m).\nResult: v = v₀ + u ln(m₀/m); thrust = u|dm/dt|.",
      "points": [
        "Thrust = u_rel |dm/dt|.",
        "Rocket equation: Δv = u ln(m₀/m) in free space.",
        "Conveyor belt: F = v dm/dt, power = v² dm/dt."
      ],
      "figures": [
        {
          "id": "fig-d07-rocket",
          "src": "/content/c11-centre-of-mass-and-collisions/D07-rocket.svg",
          "alt": "A rocket of mass m moving upward with velocity v. Exhaust gas leaves the nozzle downward at speed u relative to the rocket at a rate |dm/dt|. The upward thrust u|dm/dt| and the weight mg act on the rocket.",
          "provenance": {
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
        "f-thrust",
        "f-rocket-equation",
        "f-conveyor"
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
      "id": "centre-of-gravity",
      "heading": "Centre of gravity",
      "body": "The centre of gravity (CG) is the point through which the resultant gravitational force on a body acts, i.e. about which the torques of the weights of all its parts add to zero. In a uniform gravitational field (any ordinary object near the Earth's surface) the CG coincides with the CM. For a very tall object, such as a skyscraper hundreds of metres high, g weakens slightly with height, so the CG lies very slightly below the CM.\n\nFinding the CG experimentally. Hang a flat irregular sheet from a point and mark the vertical line through the support; repeat from another point. The CG lies where the lines meet, because a freely hanging body comes to rest with its CG vertically below the support.\n\nStability. A body standing on a base is stable as long as the vertical line through its CG falls within the base. A low CG and a wide base make toppling harder — hence the design of racing cars, buses with heavy chassis, and the stance of a wrestler.",
      "points": [
        "CG = CM in a uniform field.",
        "Freely suspended body rests with its CG below the support.",
        "Stable while the vertical through the CG passes within the base."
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
      "text": "r⃗_cm = Σmᵢr⃗ᵢ/M — mass-weighted average position.",
      "ref": "cm-particles",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Two particles: m₁r₁ = m₂r₂; CM nearer the heavier one.",
      "ref": "cm-particles",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "CM lies on every symmetry axis; it can lie outside the material.",
      "ref": "cm-particles",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Continuous body: r⃗_cm = (1/M)∫r⃗ dm.",
      "ref": "cm-continuous",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Semicircular ring 2R/π; semicircular disc 4R/3π.",
      "ref": "cm-continuous",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hemispherical shell R/2; solid hemisphere 3R/8; solid cone h/4 from base.",
      "ref": "cm-continuous",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod with λ ∝ x: CM at 2L/3 from the light end.",
      "ref": "cm-continuous",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cavity: x_cm = (Mx₁ − mx₂)/(M − m) — subtract the removed mass.",
      "ref": "cm-composite",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Disc minus a rim-touching disc of radius R/2: CM shifts R/6 away.",
      "ref": "cm-composite",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v⃗_cm = Σmᵢv⃗ᵢ/M, P⃗ = Mv⃗_cm.",
      "ref": "cm-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "M a⃗_cm = F⃗_ext — internal forces never move the CM.",
      "ref": "cm-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Explosion in flight: fragments' CM continues on the original path.",
      "ref": "cm-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Person walking L on a free boat: boat moves mL/(m + M).",
      "ref": "system-momentum",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shell splits at the top, one half drops from rest: other half moves at 2u.",
      "ref": "system-momentum",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "CM frame: total momentum zero.",
      "ref": "cm-frame",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "K = ½Mv_cm² + K′; two bodies: K′ = ½μv_rel², μ = m₁m₂/(m₁ + m₂).",
      "ref": "cm-frame",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-017",
      "text": "Collision loss = ½μv_rel²(1 − e²).",
      "ref": "two-body",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-018",
      "text": "Two blocks + spring: x_max = v₀√(μ/k), both move at v_cm at that instant.",
      "ref": "two-body",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-019",
      "text": "Slack string jerks taut: common velocity along the string; ignore gravity during the jerk.",
      "ref": "impulsive-systems",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-020",
      "text": "Smooth surface impulse is normal only; tangential velocity unchanged.",
      "ref": "impulsive-systems",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-021",
      "text": "Thrust = u|dm/dt| (u relative to the rocket).",
      "ref": "variable-mass",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-022",
      "text": "Rocket: v = v₀ + u ln(m₀/m) (free space).",
      "ref": "variable-mass",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-023",
      "text": "Conveyor belt: F = v dm/dt, P = v² dm/dt (half becomes heat).",
      "ref": "variable-mass",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-024",
      "text": "CG = CM in uniform g; stable while the vertical through CG stays within the base.",
      "ref": "centre-of-gravity",
      "provenance": {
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
      "id": "f-cm-discrete",
      "label": "Centre of mass of particles",
      "expression": "r⃗_cm = Σmᵢr⃗ᵢ/M; x_cm = Σmᵢxᵢ/M",
      "variables": [
        {
          "symbol": "r⃗_cm",
          "name": "position of the CM",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "mᵢ",
          "name": "mass of particle i",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "M",
          "name": "total mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "any system of point masses"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "forgetting to divide by the total mass"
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
      "id": "f-cm-two",
      "label": "Two-particle CM",
      "expression": "r₁ = m₂d/(m₁ + m₂); r₂ = m₁d/(m₁ + m₂)",
      "variables": [
        {
          "symbol": "d",
          "name": "separation",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "r₁, r₂",
          "name": "distances of m₁, m₂ from the CM",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "two point masses"
      ],
      "derivedFrom": "x_cm with m₁ at the origin",
      "commonMistakes": [
        "placing the CM nearer the lighter mass"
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
      "id": "f-cm-continuous",
      "label": "CM of a continuous body",
      "expression": "r⃗_cm = (1/M)∫r⃗ dm",
      "variables": [
        {
          "symbol": "dm",
          "name": "mass element (λ dx, σ dA, ρ dV)",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "continuous distribution"
      ],
      "derivedFrom": "Limit of the discrete sum",
      "commonMistakes": [
        "integrating position without the density weighting for non-uniform bodies"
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
      "id": "f-cm-standard",
      "label": "Standard CM positions",
      "expression": "semicircular ring 2R/π; semicircular disc 4R/3π; hemispherical shell R/2; solid hemisphere 3R/8; solid cone h/4 from base",
      "variables": [
        {
          "symbol": "R",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "h",
          "name": "height of cone",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "uniform bodies; measured from the centre (flat face) along the symmetry axis"
      ],
      "derivedFrom": "Integration using symmetry",
      "commonMistakes": [
        "measuring the cone's h/4 from the apex"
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
      "id": "f-cm-cavity",
      "label": "CM of a body with a cavity",
      "expression": "x_cm = (Mx₁ − mx₂)/(M − m)",
      "variables": [
        {
          "symbol": "M, x₁",
          "name": "mass and CM of the complete body",
          "unit": "kg, m",
          "dimension": "M; L"
        },
        {
          "symbol": "m, x₂",
          "name": "mass and CM of the removed part",
          "unit": "kg, m",
          "dimension": "M; L"
        }
      ],
      "conditions": [
        "removed part treated as negative mass"
      ],
      "derivedFrom": "Composite-body formula with a negative mass",
      "commonMistakes": [
        "using the area of the remaining part for the removed mass"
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
      "id": "f-cm-velocity",
      "label": "Velocity of the CM and total momentum",
      "expression": "v⃗_cm = Σmᵢv⃗ᵢ/M; P⃗ = Mv⃗_cm",
      "variables": [
        {
          "symbol": "v⃗_cm",
          "name": "velocity of the CM",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "P⃗",
          "name": "total momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        }
      ],
      "conditions": [
        "constant masses"
      ],
      "derivedFrom": "d/dt of r⃗_cm",
      "commonMistakes": [
        "averaging speeds without mass weighting"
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
      "id": "f-cm-acceleration",
      "label": "Second law for a system",
      "expression": "M a⃗_cm = F⃗_ext = dP⃗/dt",
      "variables": [
        {
          "symbol": "a⃗_cm",
          "name": "acceleration of the CM",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        },
        {
          "symbol": "F⃗_ext",
          "name": "net external force",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "inertial frame"
      ],
      "derivedFrom": "Sum of second laws; internal forces cancel",
      "commonMistakes": [
        "including internal forces"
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
      "id": "f-man-boat",
      "label": "Person walking on a free boat",
      "expression": "x_boat = mL/(m + M)",
      "variables": [
        {
          "symbol": "m",
          "name": "mass of the person",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "M",
          "name": "mass of the boat",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "L",
          "name": "distance walked relative to the boat",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "no horizontal external force (still water, no drag)"
      ],
      "derivedFrom": "CM stays fixed",
      "commonMistakes": [
        "using L as the person's displacement relative to the water"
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
      "id": "f-reduced-mass",
      "label": "Reduced mass",
      "expression": "μ = m₁m₂/(m₁ + m₂)",
      "variables": [
        {
          "symbol": "μ",
          "name": "reduced mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "two-body problems"
      ],
      "derivedFrom": "Separating CM and relative motion",
      "commonMistakes": [
        "using m₁ + m₂"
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
      "id": "f-koenig",
      "label": "König's theorem",
      "expression": "K = ½Mv_cm² + K′",
      "variables": [
        {
          "symbol": "K′",
          "name": "kinetic energy in the CM frame",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "any system"
      ],
      "derivedFrom": "Substituting v⃗ᵢ = v⃗_cm + v⃗ᵢ′",
      "commonMistakes": [
        "assuming all KE can be lost in a collision"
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
      "id": "f-relative-ke",
      "label": "KE in the CM frame (two bodies) and collision loss",
      "expression": "K′ = ½μv_rel²; ΔK = ½μv_rel²(1 − e²)",
      "variables": [
        {
          "symbol": "v_rel",
          "name": "relative speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "e",
          "name": "coefficient of restitution",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "two bodies"
      ],
      "derivedFrom": "König's theorem for two bodies",
      "commonMistakes": [
        "using the total mass instead of μ"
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
      "id": "f-thrust",
      "label": "Thrust on a rocket",
      "expression": "F_thrust = u |dm/dt|",
      "variables": [
        {
          "symbol": "u",
          "name": "exhaust speed relative to the rocket",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "dm/dt",
          "name": "rate of mass ejection",
          "unit": "kg s⁻¹",
          "dimension": "[M T-1]"
        }
      ],
      "conditions": [
        "exhaust speed constant relative to the rocket"
      ],
      "derivedFrom": "Momentum balance over dt",
      "commonMistakes": [
        "using the exhaust speed relative to the ground"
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
      "id": "f-rocket-equation",
      "label": "Rocket equation",
      "expression": "v = v₀ + u ln(m₀/m) (− gt near Earth)",
      "variables": [
        {
          "symbol": "m₀",
          "name": "initial mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "m",
          "name": "current mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "constant u; free space (or uniform g with constant burn)"
      ],
      "derivedFrom": "Integrating dv = −u dm/m",
      "commonMistakes": [
        "using log base 10"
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
      "id": "f-conveyor",
      "label": "Conveyor belt force and power",
      "expression": "F = v dm/dt; P = v² dm/dt",
      "variables": [
        {
          "symbol": "v",
          "name": "belt speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "material dropped vertically onto a belt moving at constant speed"
      ],
      "derivedFrom": "Momentum given to new material per second",
      "commonMistakes": [
        "taking P = ½v² dm/dt (that is only the KE gain rate)"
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
      "id": "g-locate",
      "title": "G1 — Locating the centre of mass",
      "formulaIds": [
        "f-cm-discrete",
        "f-cm-two",
        "f-cm-continuous",
        "f-cm-standard",
        "f-cm-cavity"
      ]
    },
    {
      "id": "g-motion",
      "title": "G2 — Motion of the centre of mass",
      "formulaIds": [
        "f-cm-velocity",
        "f-cm-acceleration",
        "f-man-boat"
      ]
    },
    {
      "id": "g-cmframe",
      "title": "G3 — CM frame, reduced mass, collisions",
      "formulaIds": [
        "f-reduced-mass",
        "f-koenig",
        "f-relative-ke"
      ]
    },
    {
      "id": "g-variable",
      "title": "G4 — Variable mass",
      "formulaIds": [
        "f-thrust",
        "f-rocket-equation",
        "f-conveyor"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-cm-discrete",
    "f-cm-two",
    "f-cm-continuous",
    "f-cm-standard",
    "f-cm-cavity",
    "f-cm-velocity",
    "f-cm-acceleration",
    "f-man-boat"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Masses of 3 kg and 1 kg are placed 40 cm apart. Locate their centre of mass.",
      "steps": [
        "Given: m₁ = 3 kg; m₂ = 1 kg; d = 40 cm",
        "Required: distance of the CM from m₁",
        "Principle: r₁ = m₂d/(m₁ + m₂). — The CM divides the join inversely as the masses.",
        "r₁ = 1 × 40/4 = 10 cm from the 3 kg mass.",
        "Check: r₂ = 30 cm and m₁r₁ = 30 = m₂r₂.",
        "Trap: Placing it 10 cm from the lighter mass."
      ],
      "answer": "10 cm from the 3 kg mass",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-cm-two"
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
      "problem": "Masses 1 kg, 2 kg and 3 kg are placed at (0, 0), (2, 0) and (0, 2) metres respectively. Find the coordinates of their centre of mass.",
      "steps": [
        "Given: (1 kg, 0, 0); (2 kg, 2, 0); (3 kg, 0, 2)",
        "Required: (x_cm, y_cm)",
        "Principle: x_cm = Σmᵢxᵢ/M, y_cm = Σmᵢyᵢ/M. — Each coordinate is an independent weighted average.",
        "M = 6 kg.",
        "x_cm = (0 + 4 + 0)/6 = 2/3 m.",
        "y_cm = (0 + 0 + 6)/6 = 1 m.",
        "Trap: Dividing by the number of particles (3) instead of the total mass."
      ],
      "answer": "(0.67 m, 1 m)",
      "answerUnit": "m",
      "formulaRefs": [
        "f-cm-discrete"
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
      "problem": "A circular hole of radius R/2 is cut from a uniform disc of radius R so that the hole touches the rim. Find the shift of the centre of mass.",
      "steps": [
        "Given: disc radius R; hole radius R/2, centre at R/2 from O",
        "Required: x_cm of the remainder",
        "Principle: Negative-mass method; mass ∝ area. — The plate is a full disc minus a small disc.",
        "Masses ∝ areas: full disc M, removed piece M/4.",
        "x_cm = (M·0 − (M/4)(R/2))/(M − M/4) = (−MR/8)/(3M/4) = −R/6.",
        "For R = 30 cm the shift is 5 cm, away from the hole.",
        "Trap: Using the remaining area 3/4 as the subtracted mass."
      ],
      "answer": "R/6 away from the hole (5 cm for R = 30 cm)",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-cm-cavity"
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
      "problem": "A uniform L-shaped lamina consists of a 2 cm × 6 cm vertical strip and a 4 cm × 2 cm strip attached at the bottom right (outer dimensions 6 cm × 6 cm). Find its centre of mass measured from the outer corner.",
      "steps": [
        "Given: A: 2 × 6 cm², centre (1, 3); B: 4 × 2 cm², centre (4, 1)",
        "Required: (x_cm, y_cm)",
        "Principle: Composite body: parts act as point masses at their own CMs. — Each rectangle's CM is at its centre.",
        "Areas 12 and 8 cm² (masses in that ratio).",
        "x_cm = (12 × 1 + 8 × 4)/20 = 44/20 = 2.2 cm.",
        "y_cm = (12 × 3 + 8 × 1)/20 = 2.2 cm — equal, as the shape is symmetric about the diagonal.",
        "Trap: Splitting the L into overlapping rectangles (double-counting the corner)."
      ],
      "answer": "(2.2 cm, 2.2 cm)",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-cm-discrete"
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
      "problem": "A 2 kg body moves at 3 m s⁻¹ along +x and a 3 kg body moves at 2 m s⁻¹ along −x. Find the velocity of their centre of mass.",
      "steps": [
        "Given: m₁ = 2 kg, v₁ = +3 m s⁻¹; m₂ = 3 kg, v₂ = −2 m s⁻¹",
        "Required: v_cm",
        "Principle: v_cm = Σmᵢvᵢ/M. — Momentum-weighted, not a plain average.",
        "Total momentum = 6 − 6 = 0.",
        "v_cm = 0/5 = 0: the CM is at rest.",
        "Trap: Averaging the speeds: (3 + 2)/2."
      ],
      "answer": "0 (CM at rest)",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-cm-velocity"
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
      "problem": "A 60 kg person stands at one end of a 140 kg boat 5 m long, floating at rest on still water. The person walks to the other end. How far does the boat move? (Neglect water resistance.)",
      "steps": [
        "Given: m = 60 kg; M = 140 kg; L = 5 m",
        "Required: boat displacement",
        "Principle: No horizontal external force ⇒ CM fixed. — Friction between feet and boat is internal.",
        "Let the boat move back x; the person moves forward 5 − x relative to the water.",
        "60(5 − x) = 140x ⇒ 300 = 200x ⇒ x = 1.5 m.",
        "Trap: Taking the person's displacement as 5 m relative to the water."
      ],
      "answer": "1.5 m backward",
      "answerUnit": "m",
      "formulaRefs": [
        "f-man-boat"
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
      "problem": "A shell fired at 100 m s⁻¹ at 30° above the horizontal explodes at the top of its path into two equal halves. One half falls vertically from rest. Find the speed of the other half just after the explosion and where it lands (g = 10 m s⁻²).",
      "steps": [
        "Given: u = 100 m s⁻¹; θ = 30°; equal halves; one half drops from rest",
        "Required: speed of the second half and its range",
        "Principle: Horizontal momentum conserved in the explosion; CM continues on the parabola. — Explosion forces are internal; gravity's impulse in the instant is negligible.",
        "Velocity at the top: u cos 30° ≈ 86.6 m s⁻¹ horizontal.",
        "m(86.6) = (m/2)(0) + (m/2)v ⇒ v ≈ 173.2 m s⁻¹.",
        "Unbroken range R = u² sin 60°/g ≈ 866 m. First half lands at R/2 ≈ 433 m; the CM lands at R, so the second half lands at 3R/2 ≈ 1299 m.",
        "Trap: Assuming the second half continues at the original speed."
      ],
      "answer": "≈ 173 m s⁻¹; lands ≈ 1.3 km from the gun",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-cm-acceleration"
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
      "problem": "A rod of length 2 m lies along the x-axis from x = 0 to 2 m with linear density λ = (3 + 2x) kg m⁻¹. Find its mass and centre of mass.",
      "steps": [
        "Given: λ = 3 + 2x; 0 ≤ x ≤ 2 m",
        "Required: M and x_cm",
        "Principle: M = ∫λ dx; x_cm = ∫λx dx/M. — The density varies along the rod.",
        "M = ∫₀² (3 + 2x) dx = 6 + 4 = 10 kg.",
        "∫₀² (3x + 2x²) dx = 6 + 16/3 = 34/3.",
        "x_cm = (34/3)/10 = 17/15 ≈ 1.13 m (beyond the midpoint, toward the denser end).",
        "Trap: Answering 1 m (the midpoint) for a non-uniform rod."
      ],
      "answer": "10 kg; ≈ 1.13 m from x = 0",
      "answerUnit": "m",
      "formulaRefs": [
        "f-cm-continuous"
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
      "problem": "A thin uniform wire of length 31.4 cm is bent into a semicircle. Find the distance of its centre of mass from the centre of the circle. (Use π = 3.14.)",
      "steps": [
        "Given: length πR = 31.4 cm",
        "Required: y_cm",
        "Principle: y_cm = 2R/π for a semicircular ring. — Standard result from integration.",
        "R = 31.4/3.14 = 10 cm.",
        "y_cm = 2R/π = 20/3.14 ≈ 6.37 cm, on the symmetry axis.",
        "Trap: Using 4R/3π (that is for a semicircular disc)."
      ],
      "answer": "≈ 6.37 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-cm-standard"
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
      "problem": "Two blocks of 2 kg and 3 kg on a smooth floor are pushed apart by a compressed spring between them, while an external horizontal force of 10 N acts on the 3 kg block. Find the acceleration of the centre of mass.",
      "steps": [
        "Given: m₁ = 2 kg, m₂ = 3 kg; F_ext = 10 N; spring force internal",
        "Required: a_cm",
        "Principle: M a_cm = F_ext. — The spring force is internal and cancels.",
        "F_ext = 10 N; M = 5 kg.",
        "a_cm = 10/5 = 2 m s⁻² along the external force, whatever the spring does.",
        "Trap: Adding the spring force to the external force."
      ],
      "answer": "2 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-cm-acceleration"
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
      "problem": "A 50 kg skater at rest on smooth ice throws a 2 kg ball horizontally at 10 m s⁻¹. Find the skater's recoil speed and the total kinetic energy produced.",
      "steps": [
        "Given: M = 50 kg; m = 2 kg; v = 10 m s⁻¹",
        "Required: V and KE",
        "Principle: Momentum conservation of the system (no horizontal external force). — Muscular forces are internal.",
        "50V = 2 × 10 ⇒ V = 0.4 m s⁻¹.",
        "KE = ½ × 2 × 100 + ½ × 50 × 0.16 = 100 + 4 = 104 J (from the skater's muscles).",
        "Trap: Assuming KE is conserved (it was zero initially)."
      ],
      "answer": "0.4 m s⁻¹; 104 J",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-cm-velocity"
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
      "problem": "Blocks of 2 kg and 3 kg rest on a smooth floor, joined by a light spring (k = 300 N m⁻¹) at its natural length. The 2 kg block is given 5 m s⁻¹ toward the other. Find the maximum compression.",
      "steps": [
        "Given: m₁ = 2 kg; m₂ = 3 kg; v₀ = 5 m s⁻¹; k = 300 N m⁻¹",
        "Required: x_max",
        "Principle: At maximum compression both move at v_cm; K′ = ½μv₀² goes into the spring. — Momentum conservation fixes the KE that cannot be stored.",
        "μ = 6/5 = 1.2 kg.",
        "½kx² = ½μv₀² ⇒ x = 5√(1.2/300) = 5 × 0.0632 ≈ 0.316 m.",
        "Check: v_cm = 2 m s⁻¹; KE 25 J → 10 J bulk + 15 J in the spring = ½ × 300 × x² ⇒ x² = 0.1.",
        "Trap: Using ½m₁v₀² = ½kx² (ignoring the motion of the CM)."
      ],
      "answer": "≈ 0.32 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-reduced-mass",
        "f-relative-ke"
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
      "level": "jee-main",
      "problem": "A 4 kg block moving at 6 m s⁻¹ on a smooth floor is connected by a slack inextensible string to a 2 kg block at rest. Find the common speed after the string becomes taut, the impulse of the tension, and the kinetic energy lost.",
      "steps": [
        "Given: m₁ = 4 kg, u = 6 m s⁻¹; m₂ = 2 kg at rest",
        "Required: v, J, ΔK",
        "Principle: Momentum conserved; string jerk acts like a perfectly inelastic collision. — The tension is an impulsive internal force.",
        "v = 24/6 = 4 m s⁻¹.",
        "Impulse on the 2 kg block = 2 × 4 = 8 N s.",
        "ΔK = ½μu² = ½ × (8/6) × 36 = 24 J (check: 72 − 48).",
        "Trap: Assuming the string conserves KE."
      ],
      "answer": "4 m s⁻¹; 8 N s; 24 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-relative-ke"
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
      "problem": "A 1 kg block starts from rest at the top of a smooth 4 kg wedge resting on a smooth floor. The block descends a vertical height of 0.5 m. When it reaches the bottom it moves horizontally, relative to the ground, at speed v while the wedge moves at V. Find v and V (g = 10 m s⁻²).",
      "steps": [
        "Given: m = 1 kg; M = 4 kg; h = 0.5 m; smooth everywhere",
        "Required: v and V",
        "Principle: Horizontal momentum conserved; mechanical energy conserved. — No horizontal external force; no friction.",
        "Momentum: 1 × v = 4V ⇒ V = v/4.",
        "Energy: 1 × 10 × 0.5 = ½ × 1 × v² + ½ × 4 × (v/4)² = ½v²(1 + 1/4) = 0.625v².",
        "v² = 8 ⇒ v ≈ 2.83 m s⁻¹; V ≈ 0.71 m s⁻¹ in the opposite direction.",
        "Trap: Taking v = √(2gh) as for a fixed wedge."
      ],
      "answer": "v ≈ 2.83 m s⁻¹, V ≈ 0.71 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-cm-velocity"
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
      "problem": "A 5000 kg rocket ejects gas at 800 m s⁻¹ relative to it. Find the rate of fuel consumption needed (a) to just lift off, and (b) to give an initial upward acceleration of 20 m s⁻² (g = 10 m s⁻²).",
      "steps": [
        "Given: m = 5000 kg; u = 800 m s⁻¹",
        "Required: |dm/dt| for both cases",
        "Principle: Thrust u|dm/dt| − mg = ma. — Thrust is the only upward force.",
        "(a) u|dm/dt| = mg ⇒ |dm/dt| = 5 × 10⁴/800 = 62.5 kg s⁻¹.",
        "(b) u|dm/dt| = m(g + a) = 5000 × 30 ⇒ |dm/dt| = 1.5 × 10⁵/800 = 187.5 kg s⁻¹.",
        "Trap: Forgetting gravity in (b)."
      ],
      "answer": "62.5 kg s⁻¹; 187.5 kg s⁻¹",
      "answerUnit": "kg s⁻¹",
      "formulaRefs": [
        "f-thrust"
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
      "problem": "A rocket in free space starts from rest with total mass 1000 kg, of which 800 kg is fuel. The exhaust speed relative to the rocket is 2 km s⁻¹. Find its speed when all the fuel is burnt.",
      "steps": [
        "Given: m₀ = 1000 kg; m = 200 kg; u = 2000 m s⁻¹",
        "Required: v_final",
        "Principle: v = u ln(m₀/m). — Constant exhaust speed relative to the rocket.",
        "Mass ratio m₀/m = 5.",
        "v = 2000 × ln 5 = 2000 × 1.609 ≈ 3219 m s⁻¹.",
        "Trap: Using log₁₀ 5 = 0.699."
      ],
      "answer": "≈ 3.22 km s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-rocket-equation"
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
      "problem": "Sand drops vertically at 3 kg s⁻¹ onto a conveyor belt moving horizontally at a constant 2 m s⁻¹. Find (a) the extra force needed to keep the belt moving, (b) the extra power, (c) the rate at which the sand gains kinetic energy, and (d) the rate at which heat is produced. Explain the difference.",
      "steps": [
        "Given: dm/dt = 3 kg s⁻¹; v = 2 m s⁻¹",
        "Required: F, P, dK/dt, heat rate",
        "Principle: F = v dm/dt from momentum; energy balance. — Sand slides on the belt before reaching belt speed, so friction dissipates energy.",
        "(a) F = v dm/dt = 2 × 3 = 6 N.",
        "(b) P = Fv = 12 W.",
        "(c) dK/dt = ½(dm/dt)v² = ½ × 3 × 4 = 6 W.",
        "(d) Heat = 12 − 6 = 6 W: exactly half the input power, whatever the values, because in the belt's frame each grain arrives with speed v and is brought to rest by friction (like a perfectly inelastic collision).",
        "Alternative: In the belt's frame the sand arrives with horizontal speed v and is stopped by friction: heat rate = ½(dm/dt)v², the same 6 W.",
        "Trap: Equating the belt power to the sand's KE gain (6 W)."
      ],
      "answer": "6 N; 12 W; 6 W; 6 W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-conveyor"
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
      "question": "The centre of mass of a thin uniform circular ring lies",
      "options": [
        "at the centre of the ring, where there is no material",
        "on the ring, at its lowest point",
        "anywhere on the ring",
        "at a distance R/2 from the centre"
      ],
      "correctIndex": 0,
      "solution": "By symmetry the CM must lie on every diameter, so it is at the centre. This shows that the CM need not lie inside the material.",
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
      "question": "Masses of 2 kg and 6 kg are placed at x = 0 and x = 4 m. Their centre of mass is at",
      "options": [
        "x = 4 m",
        "x = 3 m",
        "x = 2 m",
        "x = 1 m"
      ],
      "correctIndex": 1,
      "solution": "x_cm = (2 × 0 + 6 × 4)/8 = 3 m — nearer the heavier mass.",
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
      "question": "Three equal masses are placed at the vertices of an equilateral triangle of side a. The distance of their centre of mass from each vertex is",
      "options": [
        "a/3",
        "a√3/2",
        "a/√3",
        "a/2"
      ],
      "correctIndex": 2,
      "solution": "For equal masses the CM is the centroid, which lies two-thirds of the way along each median from the vertex: (2/3)(a√3/2) = a/√3.",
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
      "question": "A 1 kg particle moves at 4 m s⁻¹ along +x and a 3 kg particle moves at 2 m s⁻¹ along +y. The speed of their centre of mass is about",
      "options": [
        "2.5 m s⁻¹",
        "3 m s⁻¹",
        "1 m s⁻¹",
        "1.8 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v⃗_cm = (1 × 4î + 3 × 2ĵ)/4 = (î + 1.5ĵ) m s⁻¹; |v_cm| = √(1 + 2.25) ≈ 1.8 m s⁻¹.",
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
      "question": "Assertion (A): When a bomb at rest explodes, the centre of mass of the fragments stays at rest (until any fragment hits something).\n\nReason (R): The forces of the explosion are internal to the system.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Internal forces cancel in pairs, so with no external force (or negligible gravity over the short time considered) M a⃗_cm = 0 and the CM, initially at rest, stays at rest. Both true; the reason explains the assertion.",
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
      "question": "A 50 kg person walks 10 m from one end to the other of a 200 kg boat floating at rest on still water. The boat moves through",
      "options": [
        "10 m",
        "2 m",
        "2.5 m",
        "8 m"
      ],
      "correctIndex": 1,
      "solution": "The CM stays fixed: x = mL/(m + M) = 50 × 10/250 = 2 m, opposite to the person's walk. The person moves 8 m relative to the water.",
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
      "question": "From a uniform disc of radius 24 cm, a disc of radius 12 cm is cut out so that the hole touches the rim. The centre of mass of the remaining plate shifts from the original centre by",
      "options": [
        "6 cm",
        "12 cm",
        "4 cm",
        "8 cm"
      ],
      "correctIndex": 2,
      "solution": "Masses ∝ areas: M and M/4, with the removed CM at 12 cm. x_cm = −(M/4)(12)/(3M/4) = −4 cm, i.e. 4 cm away from the hole (= R/6).",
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
      "question": "Statement I: The centre of mass of a body must lie within the material of the body.\nStatement II: For a uniform body with an axis of symmetry, the centre of mass lies on that axis.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Both statements are false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 3,
      "solution": "A ring, a horseshoe or a bent rod has its CM where there is no material, so I is false. Symmetry forces the CM onto every symmetry axis of a uniform body, so II is true.",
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
      "question": "A 3 kg object at rest explodes into pieces of 1 kg and 2 kg. The 1 kg piece moves at 10 m s⁻¹. The speed of the 2 kg piece is",
      "options": [
        "5 m s⁻¹",
        "10 m s⁻¹",
        "20 m s⁻¹",
        "2.5 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "Total momentum stays zero: 1 × 10 = 2 × v ⇒ v = 5 m s⁻¹, in the opposite direction.",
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
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A thin uniform wire is bent into a semicircle of radius 11 cm. Taking π = 22/7, its centre of mass is at a distance from the centre of the circle of",
      "options": [
        "4.67 cm",
        "5.5 cm",
        "7 cm",
        "3.5 cm"
      ],
      "correctIndex": 2,
      "solution": "For a semicircular ring y_cm = 2R/π = 22 × 7/22 = 7 cm. (4.67 cm = 4R/3π is the result for a semicircular disc.)",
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
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Two skaters at rest on smooth ice push each other apart. A graph of the x-coordinate of their centre of mass against time is",
      "options": [
        "a straight line with negative slope",
        "a horizontal straight line",
        "a straight line with positive slope",
        "a parabola"
      ],
      "correctIndex": 1,
      "solution": "The pushes are internal and there is no horizontal external force, so the CM stays at rest: x_cm is constant — a horizontal line.",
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
      "number": 12,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A 2 kg ball moving at 6 m s⁻¹ collides head-on with a 4 kg ball at rest. The coefficient of restitution is 0.5. The kinetic energy lost in the collision is",
      "options": [
        "18 J",
        "24 J",
        "36 J",
        "12 J"
      ],
      "correctIndex": 0,
      "solution": "μ = 2 × 4/6 = 4/3 kg. ΔK = ½μv_rel²(1 − e²) = ½ × (4/3) × 36 × 0.75 = 18 J. (24 J would be lost if the balls stuck together.)",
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
      "id": "dpp-p13",
      "number": 13,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The centre of mass of a uniform solid cone of height 12 cm lies on its axis at a distance from the base of",
      "options": [
        "4 cm",
        "9 cm",
        "6 cm",
        "3 cm"
      ],
      "correctIndex": 3,
      "solution": "For a solid cone the CM is h/4 = 3 cm above the base (9 cm below the apex). 4 cm = h/3 is the value for a hollow cone.",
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
      "number": 14,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "External forces of 10 N and 5 N, both along +x, act on two particles of masses 2 kg and 3 kg respectively. The acceleration of their centre of mass is",
      "options": [
        "1 m s⁻²",
        "2 m s⁻²",
        "3 m s⁻²",
        "5 m s⁻²"
      ],
      "correctIndex": 2,
      "solution": "M a_cm = ΣF_ext ⇒ a_cm = 15/5 = 3 m s⁻².",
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
      "number": 15,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A rocket ejects 2 kg of gas per second at 500 m s⁻¹ relative to itself. The thrust on the rocket is",
      "options": [
        "2000 N",
        "1000 N",
        "250 N",
        "500 N"
      ],
      "correctIndex": 1,
      "solution": "Thrust = u|dm/dt| = 500 × 2 = 1000 N.",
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
      "number": 16,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A 20 g bullet moving at 500 m s⁻¹ embeds itself in a 980 g block resting on a smooth floor. The heat produced is about",
      "options": [
        "2450 J",
        "2500 J",
        "50 J",
        "1225 J"
      ],
      "correctIndex": 0,
      "solution": "Common velocity v = 10/1 = 10 m s⁻¹. Initial KE 2500 J, final ½ × 1 × 100 = 50 J. Heat = 2450 J (= ½μu² with μ = 0.0196 kg).",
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
      "id": "dpp-p41",
      "number": 17,
      "level": "board",
      "label": "Practice question",
      "question": "The centre of mass of a uniform rod of length L lies",
      "options": [
        "at its midpoint",
        "at one end",
        "at L/3 from one end",
        "outside the rod"
      ],
      "correctIndex": 0,
      "solution": "A uniform rod is symmetric about its midpoint, so the CM is at L/2 from either end.",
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
      "question": "The total linear momentum of a system of particles equals",
      "options": [
        "zero always",
        "the momentum of the heaviest particle",
        "the total mass times the velocity of the centre of mass",
        "the sum of the speeds times the total mass"
      ],
      "correctIndex": 2,
      "solution": "P⃗ = Σmᵢv⃗ᵢ = M v⃗_cm, obtained by differentiating M r⃗_cm = Σmᵢr⃗ᵢ.",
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
      "question": "A gun floating at rest in deep space fires a bullet. The centre of mass of the gun–bullet system",
      "options": [
        "moves with the bullet",
        "moves with the gun",
        "moves at half the bullet's speed",
        "remains at rest"
      ],
      "correctIndex": 3,
      "solution": "The firing forces are internal and no external force acts, so the CM stays at rest while the bullet and gun move in opposite directions with equal and opposite momenta.",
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
      "question": "The centre of mass of a uniform solid hemisphere of radius 8 cm is at a distance from the centre of its flat face of",
      "options": [
        "3.4 cm",
        "2 cm",
        "3 cm",
        "4 cm"
      ],
      "correctIndex": 2,
      "solution": "Solid hemisphere: 3R/8 = 3 cm. (R/2 = 4 cm is for a hemispherical shell; 4R/3π ≈ 3.4 cm is for a semicircular disc.)",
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
      "question": "Two 1 kg blocks on a smooth floor are joined by a spring of constant 200 N m⁻¹ at its natural length. One block is given 4 m s⁻¹ toward the other. The maximum compression is",
      "options": [
        "0.1 m",
        "0.2 m",
        "0.28 m",
        "0.4 m"
      ],
      "correctIndex": 1,
      "solution": "μ = 0.5 kg. ½kx² = ½μv₀² ⇒ x = 4√(0.5/200) = 0.2 m. Using the full mass (1 kg) gives 0.28 m, which ignores the CM's motion.",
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
      "id": "xp-p22",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "At the top of its flight a shell moving horizontally at 50 m s⁻¹ splits into two equal halves. One half retraces its path back to the gun. The speed of the other half just after the explosion is",
      "options": [
        "100 m s⁻¹",
        "50 m s⁻¹",
        "200 m s⁻¹",
        "150 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "To retrace its path, one half must move at 50 m s⁻¹ backward. Momentum: m × 50 = (m/2)(−50) + (m/2)v ⇒ v = 150 m s⁻¹ forward.",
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
      "id": "xp-p23",
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): The kinetic energy of a system can change while its total momentum stays constant.\n\nReason (R): Internal forces can do net work on a system although their total impulse is zero.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "In an explosion or a frictional collision, internal forces cancel in pairs (no change in total momentum), but the displacements of their points of application differ, so their total work need not be zero. Both true; the reason explains the assertion.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A 3 kg block moving at 4 m s⁻¹ on a smooth floor is tied by a slack string to a 1 kg block at rest. When the string becomes taut (no rebound), the common speed is",
      "options": [
        "1.33 m s⁻¹",
        "2 m s⁻¹",
        "3 m s⁻¹",
        "4 m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "The jerk is an internal impulse: 3 × 4 = 4v ⇒ v = 3 m s⁻¹. Kinetic energy is lost (24 J → 18 J).",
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
      "id": "xp-p27",
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: The reduced mass of two bodies is smaller than either of their masses.\nStatement II: The reduced mass of two equal masses m is m/2.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "μ = m₁m₂/(m₁ + m₂) = m₁ × m₂/(m₁ + m₂) < m₁ (since m₂/(m₁ + m₂) < 1), and similarly < m₂. For equal masses μ = m²/2m = m/2. Both true.",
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
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Two 1 kg particles move along the same line in the same direction at 5 m s⁻¹ and 1 m s⁻¹. The kinetic energy of the system in its centre-of-mass frame is",
      "options": [
        "9 J",
        "8 J",
        "4 J",
        "13 J"
      ],
      "correctIndex": 2,
      "solution": "K′ = ½μv_rel² = ½ × 0.5 × 4² = 4 J. Check with König: total 13 J = ½ × 2 × 3² (= 9 J) + 4 J.",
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
      "id": "xp-p35",
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A 1 kg block falls freely through 0.8 m, after which a light string attached to it, passing over a fixed smooth pulley, becomes taut and jerks a 2 kg block resting on the floor into motion. Taking g = 10 m s⁻², the common speed just after the jerk is",
      "options": [
        "4 m s⁻¹",
        "2 m s⁻¹",
        "2.67 m s⁻¹",
        "1.33 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Speed before the jerk u = √(2 × 10 × 0.8) = 4 m s⁻¹. The same impulsive tension J acts on both (gravity negligible during the jerk): 1(4 − v) = J and 2v = J ⇒ v = 4/3 ≈ 1.33 m s⁻¹. Momentum is not conserved as a vector here (the pulley exerts an impulse), but the impulse equations along the string work.",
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
      "number": 9,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): In free space, a rocket's final speed after burning a given mass of fuel does not depend on how quickly the fuel is burnt.\n\nReason (R): The rocket equation gives Δv = u ln(m₀/m), which contains only the exhaust speed and the mass ratio.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Integrating dv = −u dm/m gives Δv = u ln(m₀/m) — no time appears. (With gravity, slower burning wastes more on −gt.) Both true; the reason explains the assertion.",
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
      "id": "xp-p39",
      "number": 10,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "For the two blocks joined by a spring (one given an initial push, smooth floor), which describes the velocity–time graphs of the blocks and of their centre of mass?",
      "options": [
        "All three graphs are horizontal lines",
        "v_cm oscillates; the blocks' velocities are constant",
        "All three velocities decrease steadily to zero",
        "v_cm is a horizontal line; each block's velocity oscillates about it"
      ],
      "correctIndex": 3,
      "solution": "No external horizontal force ⇒ v_cm constant. Relative to the CM the blocks oscillate (SHM with ω = √(k/μ)), so each block's velocity oscillates about v_cm, in opposite phase, with amplitudes inversely proportional to their masses.",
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
      "text": "CM of particles; two-particle division rule.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "CM of rod, semicircular ring (derivation), disc, hemisphere, cone.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Composite bodies and cavities.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Motion of CM: M a_cm = F_ext (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Momentum conservation for a system; person on a boat; explosions.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "CM frame, König's theorem, reduced mass.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Two-body springs and collision energy loss.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Impulsive tension and normal impulses.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Thrust, rocket equation (derivation), conveyor belts.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Centre of gravity and stability.",
      "provenance": {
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

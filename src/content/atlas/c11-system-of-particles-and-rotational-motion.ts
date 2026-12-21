// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11SystemOfParticlesAndRotationalMotion: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-system-of-particles-and-rotational-motion",
  "cls": "11",
  "slug": "system-of-particles-and-rotational-motion",
  "title": "Rotational Motion",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 6 System of Particles and Rotational Motion (rotational parts)",
    "neetUnit": "Unit 5 Rotational Motion",
    "jeeMainUnit": "Unit 5 Rotational Motion",
    "jeeAdvancedArea": "Mechanics — rigid body, moment of inertia, parallel and perpendicular axes theorems, torque, angular momentum and its conservation, rolling without slipping",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "A rigid body can translate, rotate, or do both at once. This chapter builds the rotational counterparts of the ideas of mechanics — angular displacement, velocity and acceleration; torque in place of force; moment of inertia in place of mass; angular momentum in place of linear momentum — and shows that they obey laws of exactly the same form. It covers static equilibrium of rigid bodies, the calculation of moments of inertia with the parallel- and perpendicular-axis theorems, rotational dynamics and energy, conservation of angular momentum, and finally rolling motion, which combines translation and rotation.",
    "learningOutcomes": [
      "Describe rotation about a fixed axis using θ, ω, α and the rotational equations of motion.",
      "Calculate torque as r⃗ × F⃗ and solve equilibrium problems for rigid bodies.",
      "Define moment of inertia, find it for standard bodies and apply the parallel- and perpendicular-axis theorems.",
      "Use τ = Iα for bodies rotating about a fixed axis, including pulleys with mass.",
      "Apply rotational kinetic energy, work and power.",
      "Use angular momentum L = Iω, angular impulse, and conservation of angular momentum.",
      "Analyse rolling without slipping: velocities, kinetic energy, motion on an incline and the friction required.",
      "Analyse the transition from sliding to pure rolling."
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
      "id": "part-statics",
      "title": "Kinematics, Torque and Equilibrium",
      "sectionIds": [
        "rotational-kinematics",
        "torque",
        "angular-momentum-particle",
        "equilibrium"
      ]
    },
    {
      "id": "part-dynamics",
      "title": "Moment of Inertia and Rotational Dynamics",
      "sectionIds": [
        "moment-of-inertia",
        "axis-theorems",
        "rotational-dynamics",
        "rotational-energy",
        "angular-momentum-conservation"
      ]
    },
    {
      "id": "part-rolling",
      "title": "Rolling Motion",
      "sectionIds": [
        "rolling",
        "rolling-incline",
        "sliding-to-rolling"
      ]
    }
  ],
  "notes": [
    {
      "id": "rotational-kinematics",
      "heading": "Rotational kinematics",
      "body": "In a rigid body the distances between all pairs of particles stay fixed. When it rotates about a fixed axis, every particle moves in a circle centred on the axis, and every line in the body turns through the same angle in the same time. So a single angular displacement θ describes the whole body.\n\n- Angular velocity ω = dθ/dt (rad s⁻¹), directed along the axis by the right-hand rule.\n- Angular acceleration α = dω/dt (rad s⁻²).\n\nFor constant α the equations mirror those of linear motion:\n\n  ω = ω₀ + αt,  θ = ω₀t + ½αt²,  ω² = ω₀² + 2αθ.\n\nLinking to linear quantities. A particle at distance r from the axis has speed v = ωr, tangential acceleration a_t = αr, and centripetal acceleration a_c = ω²r = v²/r. Its total acceleration is √(a_t² + a_c²).\n\nNote: 1 revolution = 2π rad; ω (rad s⁻¹) = 2π × (revolutions per second) = 2πN/60 for N rpm.",
      "points": [
        "Every particle of a rigid body has the same θ, ω, α.",
        "Constant α: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.",
        "v = ωr; a_t = αr; a_c = ω²r."
      ],
      "formulaRefs": [
        "f-rot-kinematics",
        "f-v-omega-r"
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
      "id": "torque",
      "heading": "Torque",
      "body": "The turning effect of a force about a point O is its torque (moment of force):\n\n  τ⃗ = r⃗ × F⃗,  |τ| = rF sin θ = F d⊥,\n\nwhere r⃗ is the position of the point of application relative to O, θ is the angle between r⃗ and F⃗, and d⊥ = r sin θ is the moment arm — the perpendicular distance from O to the line of action of the force. Torque is measured in N m (not joules — it is not energy).\n\n- A force through O (d⊥ = 0) has no torque about O.\n- The same force has the greatest torque when it is perpendicular to r⃗.\n- This is why door handles are far from the hinges and why a longer spanner loosens a tight nut.\n\nCouple. Two equal and opposite forces with different lines of action form a couple. Its net force is zero, but its torque Fd (d = separation of the lines of action) is the same about every point. A couple produces pure rotation.\n\nTorque about an axis. For rotation about a fixed axis, only the component of τ⃗ along the axis matters; forces parallel to the axis or passing through it produce no turning about it.",
      "points": [
        "τ⃗ = r⃗ × F⃗; |τ| = F × moment arm.",
        "Force through the point: zero torque.",
        "Couple: zero net force, torque Fd about any point."
      ],
      "figures": [
        {
          "id": "fig-d01-torque",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D01-torque.svg",
          "alt": "A spanner turning a nut at point O. A force F acts at the end of the spanner at position r from O, at angle θ to r. The line of action of F is extended as a dashed line, and the perpendicular distance d⊥ = r sin θ from O to this line is marked. The torque is τ = F d⊥.",
          "provenance": {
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
        "f-torque"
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
      "id": "angular-momentum-particle",
      "heading": "Angular momentum of a particle",
      "body": "The angular momentum of a particle about a point O is\n\n  L⃗ = r⃗ × p⃗,  |L| = mvr sin θ = p d⊥,\n\nwhere d⊥ is the perpendicular distance from O to the line of the velocity. Units: kg m² s⁻¹ (= J s).\n\nDifferentiating, dL⃗/dt = v⃗ × p⃗ + r⃗ × F⃗ = 0 + τ⃗, so\n\n  τ⃗ = dL⃗/dt,\n\nthe rotational form of the second law. If the net torque about a point is zero, the angular momentum about that point is constant.\n\nParticle moving in a straight line. A particle moving uniformly along a line that misses O by distance d has constant angular momentum mvd about O — even though it is not \"rotating\". Central forces (always directed toward a fixed point, like gravity on a planet) exert zero torque about that point, so a planet's angular momentum about the Sun is conserved; this leads to Kepler's second law (Chapter 8).",
      "points": [
        "L⃗ = r⃗ × p⃗; |L| = p × perpendicular distance.",
        "τ⃗ = dL⃗/dt.",
        "Central force ⇒ L conserved about the centre."
      ],
      "formulaRefs": [
        "f-angular-momentum"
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
      "id": "equilibrium",
      "heading": "Equilibrium of a rigid body",
      "body": "A rigid body is in mechanical equilibrium when it has no linear and no angular acceleration:\n\n  ΣF⃗ = 0 (translational equilibrium),  Στ⃗ = 0 about any point (rotational equilibrium).\n\nIf the net force is zero, the net torque is the same about every point, so the torque equation may be taken about whichever point is most convenient — usually a point where unknown forces act, so that they drop out.\n\nPrinciple of moments (lever). For a light rod balanced on a pivot, the clockwise and anticlockwise moments are equal: F₁d₁ = F₂d₂. A small effort with a long arm balances a large load with a short arm (mechanical advantage d₁/d₂).\n\nLadder against a wall. A uniform ladder of weight W and length L rests on rough ground against a smooth wall at angle θ with the ground. Forces: W at the middle, normal N₁ and friction f at the foot, normal N₂ from the wall (horizontal). Then N₁ = W, f = N₂, and torques about the foot give N₂ L sin θ = W(L/2) cos θ ⇒ f = (W/2) cot θ. The ladder does not slip if f ≤ μN₁, i.e. tan θ ≥ 1/(2μ).\n\nToppling. A block on a rough incline or pushed by a horizontal force topples rather than slides if the normal force would have to act outside the base to keep it from turning. A body is stable while the vertical through its centre of gravity falls inside its base.",
      "points": [
        "Equilibrium: ΣF⃗ = 0 and Στ⃗ = 0 (about any point).",
        "Take moments about a point where unknown forces act.",
        "Ladder on smooth wall: slips if tan θ < 1/(2μ)."
      ],
      "figures": [
        {
          "id": "fig-d02-ladder",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D02-ladder.svg",
          "alt": "A uniform ladder of length L leans against a smooth vertical wall, making angle θ with the rough floor. Forces: weight W at the ladder's midpoint acting down; normal force N₁ from the floor acting up at the foot; friction f at the foot acting toward the wall; and horizontal normal force N₂ from the wall at the top, acting away from the wall.",
          "provenance": {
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
        "f-rigid-equilibrium"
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
      "id": "moment-of-inertia",
      "heading": "Moment of inertia",
      "body": "The moment of inertia of a body about an axis measures its resistance to changes in rotational motion about that axis:\n\n  I = Σmᵢrᵢ²  (discrete),  I = ∫r² dm  (continuous),\n\nwhere r is the perpendicular distance from the axis. Unit kg m². Unlike mass, I depends on the axis and on how the mass is distributed: mass far from the axis counts much more.\n\nThe radius of gyration k is defined by I = Mk² — the distance from the axis at which the whole mass, concentrated in a ring, would have the same I.\n\nStandard results (uniform bodies, mass M):\n\nBody · Axis · I\nThin ring, radius R · through centre, ⊥ plane · MR²\nThin ring · diameter · MR²/2\nDisc / solid cylinder, radius R · central axis · MR²/2\nDisc · diameter · MR²/4\nHollow cylinder (thin) · central axis · MR²\nSolid sphere · diameter · 2MR²/5\nSpherical shell · diameter · 2MR²/3\nRod, length L · through centre, ⊥ rod · ML²/12\nRod · through one end, ⊥ rod · ML²/3\nRectangular plate a × b · through centre, ⊥ plate · M(a² + b²)/12\n\nFor the same mass and radius: ring > disc, and shell > solid sphere, because more mass lies farther from the axis.\n\nDerivation — moment of inertia of a uniform rod about its centre\n1. Rod of mass M, length L along x from −L/2 to L/2; λ = M/L.\n2. Element dx at x has dm = (M/L)dx and contributes x² dm.\n3. I = ∫ (from −L/2 to L/2) (M/L)x² dx = (M/L)[x³/3] = (M/L)(L³/12).\nResult: I_centre = ML²/12 (and, by the parallel-axis theorem, ML²/3 about an end).",
      "points": [
        "I = Σmr² = ∫r² dm; depends on the axis.",
        "I = Mk² defines the radius of gyration.",
        "Ring MR², disc MR²/2, solid sphere 2MR²/5, shell 2MR²/3, rod ML²/12 (centre) or ML²/3 (end)."
      ],
      "formulaRefs": [
        "f-moi-def",
        "f-radius-gyration",
        "f-moi-standard"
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
      "id": "axis-theorems",
      "heading": "Parallel- and perpendicular-axis theorems",
      "body": "Parallel-axis theorem. If I_cm is the moment of inertia about an axis through the centre of mass, the moment of inertia about a parallel axis at distance d is\n\n  I = I_cm + Md².\n\nI is least about an axis through the CM. Examples: rod about an end, ML²/12 + M(L/2)² = ML²/3; disc about a tangent perpendicular to its plane, MR²/2 + MR² = 3MR²/2; solid sphere about a tangent, 2MR²/5 + MR² = 7MR²/5.\n\nPerpendicular-axis theorem (plane laminas only). For a flat body in the x–y plane,\n\n  I_z = I_x + I_y,\n\nwhere the z-axis is perpendicular to the plane and all three axes meet at a point. Example: a ring has I_z = MR², and by symmetry I_x = I_y, so the moment of inertia about a diameter is MR²/2. For a disc, the diameter value is MR²/4. For a square plate of side a, I about any in-plane line through its centre is Ma²/12.\n\nDerivation — parallel-axis theorem\n1. Let the CM be the origin and the new axis pass through (d, 0), parallel to z.\n2. A particle at (x, y) is at squared distance (x − d)² + y² from the new axis.\n3. I = Σm[(x − d)² + y²] = Σm(x² + y²) − 2dΣmx + d²Σm.\n4. Σm(x² + y²) = I_cm, Σmx = M x_cm = 0 (origin at the CM), Σm = M.\nResult: I = I_cm + Md².",
      "points": [
        "I = I_cm + Md² — least about the CM.",
        "I_z = I_x + I_y for laminas only.",
        "Ring about a diameter MR²/2; disc about a diameter MR²/4."
      ],
      "figures": [
        {
          "id": "fig-d03-parallel-axis",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D03-parallel-axis.svg",
          "alt": "A flat body with its centre of mass marked. Two parallel axes perpendicular to the page are shown: one through the centre of mass with moment of inertia I_cm, and another a distance d away. The moment of inertia about the second axis is I = I_cm + Md².",
          "provenance": {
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
        "f-parallel-axis",
        "f-perpendicular-axis"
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
      "id": "rotational-dynamics",
      "heading": "Rotational dynamics: τ = Iα",
      "body": "For a rigid body rotating about a fixed axis, each particle has tangential acceleration αrᵢ, so the torque needed on it is mᵢrᵢ²α. Summing:\n\n  τ_net = Iα,\n\nthe rotational form of F = ma (torque and I taken about the same fixed axis — or about the CM even if it accelerates).\n\nPulley with mass. A block of mass m hangs from a light string wound on a pulley (disc) of mass M and radius R that turns freely. Block: mg − T = ma. Pulley: TR = Iα, and no slipping gives a = αR. Hence\n\n  a = mg/(m + I/R²),\n\nwhich for a disc (I = MR²/2) is a = mg/(m + M/2). The pulley's inertia acts like extra mass I/R². With two blocks on a massive pulley (Atwood), the tensions on the two sides are now different: their difference provides the pulley's torque.\n\nRod pivoted at one end. Released from horizontal: τ = MgL/2, I = ML²/3, so α = 3g/2L initially, and the free end's acceleration (3g/2) exceeds g.\n\nDerivation — acceleration of a block on a string wound round a massive pulley\n1. Block (down positive): mg − T = ma.\n2. Pulley (radius R, moment of inertia I): TR = Iα.\n3. String does not slip: a = αR, so T = Iα/R = Ia/R².\n4. Substitute: mg − Ia/R² = ma ⇒ a(m + I/R²) = mg.\nResult: a = mg/(m + I/R²); for a uniform disc a = 2mg/(2m + M), T = Mmg/(2m + M).",
      "points": [
        "τ_net = Iα about a fixed axis (or about the CM).",
        "Massive pulley: a = mg/(m + I/R²); tensions differ on the two sides.",
        "Rod released from horizontal about its end: α = 3g/2L."
      ],
      "figures": [
        {
          "id": "fig-d04-pulley-mass",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D04-pulley-mass.svg",
          "alt": "A uniform disc pulley of mass M and radius R mounted on a fixed horizontal axle. A light string wound round it hangs down on the right to a block of mass m. Forces on the block: tension T up, weight mg down; the block accelerates down with a. The tension exerts torque TR on the pulley, giving angular acceleration α = a/R.",
          "provenance": {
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
        "f-torque-alpha"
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
      "id": "rotational-energy",
      "heading": "Rotational kinetic energy, work and power",
      "body": "A body rotating with angular velocity ω has kinetic energy\n\n  K = Σ½mᵢ(ωrᵢ)² = ½Iω².\n\nWork by a torque. A force F acting tangentially at radius r through a small rotation dθ moves its point of application r dθ, doing work dW = Fr dθ = τ dθ. So\n\n  W = ∫τ dθ,  P = dW/dt = τω,\n\nand the work–energy theorem for rotation reads W_net = Δ(½Iω²).\n\nEnergy methods are often the quickest route: a rod of length L pivoted at one end and released from the horizontal has, at the vertical position, ½(ML²/3)ω² = Mg(L/2) ⇒ ω = √(3g/L). The tip moves at √(3gL), faster than a stone dropped through L (√(2gL)).\n\nFlywheels store energy in rotation; heavy rims (large I) store more energy for a given ω.",
      "points": [
        "K_rot = ½Iω².",
        "W = ∫τ dθ; P = τω.",
        "Rod released from horizontal about one end: ω_bottom = √(3g/L)."
      ],
      "formulaRefs": [
        "f-rot-ke",
        "f-rot-power"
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
      "id": "angular-momentum-conservation",
      "heading": "Angular momentum of a rigid body and its conservation",
      "body": "For a rigid body rotating about a fixed (symmetry) axis, the angular momentum about that axis is\n\n  L = Iω,  and τ = dL/dt.\n\nAngular impulse. ∫τ dt = ΔL, the rotational counterpart of J = Δp. A sharp blow of impulse J at distance d from a fixed axis gives angular impulse Jd.\n\nConservation. If the net external torque about an axis is zero, L about that axis stays constant:\n\n  I₁ω₁ = I₂ω₂.\n\n- A spinning skater pulls in the arms: I decreases, so ω increases. Kinetic energy ½Iω² = L²/2I increases — the skater's muscles do work.\n- A diver tucks to spin faster and opens out to slow the rotation before entering the water.\n- A child jumping onto a rotating merry-go-round (radially) slows it: I increases.\n\nCollisions with pivoted bodies. When a particle hits a rod pivoted at one end, the pivot exerts an impulsive force, so linear momentum is not conserved — but the pivot force has no torque about the pivot, so angular momentum about the pivot is conserved. For a free rod (no pivot), both linear momentum and angular momentum about the CM are conserved.",
      "points": [
        "L = Iω; τ = dL/dt; angular impulse = ΔL.",
        "No external torque ⇒ I₁ω₁ = I₂ω₂ (KE may change).",
        "Pivoted body struck: conserve L about the pivot, not linear momentum."
      ],
      "figures": [
        {
          "id": "fig-d05-rod-collision",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D05-rod-collision.svg",
          "alt": "A uniform rod of length L hangs vertically from a frictionless pivot P at its top end. A small ball of mass m moving horizontally with speed u strikes the rod at its lower end and sticks. Angular momentum about the pivot is conserved: m u L = (ML²/3 + mL²)ω.",
          "provenance": {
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
        "f-l-rigid",
        "f-l-conservation",
        "f-angular-impulse"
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
      "id": "rolling",
      "heading": "Rolling without slipping",
      "body": "A wheel that rolls without slipping on a fixed surface combines translation of its centre with rotation about the centre. The point in contact with the ground must be momentarily at rest (otherwise it would slide), so\n\n  v_cm = ωR,  a_cm = αR.\n\nVelocities of points. Each point's velocity = v⃗_cm + ω⃗ × r⃗. The contact point has velocity 0, the centre v_cm, the top 2v_cm, and a point level with the centre on the rim √2 v_cm at 45°. Equivalently, at each instant the wheel rotates about the contact point (the instantaneous axis of rotation) with angular velocity ω.\n\nKinetic energy. By König's theorem,\n\n  K = ½Mv² + ½I_cmω² = ½Mv²(1 + k²/R²),\n\nwith k the radius of gyration about the centre. The fraction of KE that is rotational is (k²/R²)/(1 + k²/R²): ring ½, disc ⅓, solid sphere 2/7, shell 2/5.\n\nFriction in rolling. For pure rolling on a level surface at constant speed, no friction is needed. Static friction acts only when something tries to make the body slip (an incline, an applied force, braking); it does no work in pure rolling because the contact point does not move.",
      "points": [
        "Pure rolling: v = ωR; contact point at rest; top moves at 2v.",
        "K = ½Mv²(1 + k²/R²).",
        "Rotational share: ring ½, disc ⅓, sphere 2/7, shell 2/5.",
        "Static friction in pure rolling does no work."
      ],
      "figures": [
        {
          "id": "fig-d06-rolling-velocities",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D06-rolling-velocities.svg",
          "alt": "A wheel of radius R rolling to the right without slipping on level ground. The centre moves at v; the top point moves at 2v; the contact point is momentarily at rest; a point level with the centre on the front rim moves at √2 v directed at 45° downward-forward. Velocity arrows are proportional to the distance from the contact point, which acts as the instantaneous axis.",
          "provenance": {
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
        "f-rolling-condition",
        "f-rolling-ke"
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
      "id": "rolling-incline",
      "heading": "Rolling down an incline",
      "body": "A body of mass M, radius R and radius of gyration k rolls without slipping down an incline of angle θ.\n\nBy energy. After descending height h: Mgh = ½Mv²(1 + k²/R²) ⇒ v = √[2gh/(1 + k²/R²)].\n\nBy forces. Along the incline: Mg sin θ − f = Ma. About the centre: fR = Iα = Mk²(a/R). Eliminating f,\n\n  a = g sin θ/(1 + k²/R²),  f = Mg sin θ · k²/(k² + R²).\n\nRace down an incline. Bodies with smaller k²/R² arrive first, independent of mass and radius: solid sphere (2/5) beats disc (1/2), which beats shell (2/3), which beats ring (1). A block sliding without friction beats them all (k = 0).\n\nMinimum friction coefficient. Rolling without slipping needs f ≤ μN = μMg cos θ:\n\n  μ ≥ tan θ · k²/(k² + R²) = tan θ/(1 + R²/k²).\n\nFor a solid sphere μ ≥ (2/7) tan θ; for a ring μ ≥ (1/2) tan θ. If μ is smaller, the body rolls with slipping.\n\nDerivation — acceleration of a body rolling down an incline\n1. Translation along the incline: Mg sin θ − f = Ma.\n2. Rotation about the centre: fR = I_cm α with I_cm = Mk².\n3. Rolling condition a = αR ⇒ f = Mk²a/R².\n4. Substitute: Mg sin θ = Ma(1 + k²/R²).\nResult: a = g sin θ/(1 + k²/R²); friction needed f = Mg sin θ · k²/(k² + R²).",
      "points": [
        "a = g sin θ/(1 + k²/R²); v = √[2gh/(1 + k²/R²)].",
        "Order of arrival: solid sphere, disc, shell, ring (mass and radius irrelevant).",
        "Rolling needs μ ≥ tan θ/(1 + R²/k²)."
      ],
      "figures": [
        {
          "id": "fig-d07-rolling-incline",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D07-rolling-incline.svg",
          "alt": "A round body of radius R rolls without slipping down an incline of angle θ. Forces: weight Mg acting down from the centre, normal force N perpendicular to the incline at the contact point, and static friction f acting up the incline at the contact point. The acceleration a of the centre is down the incline and the angular acceleration α is clockwise.",
          "provenance": {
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
        "f-rolling-incline"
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
      "id": "sliding-to-rolling",
      "heading": "From sliding to rolling",
      "body": "A bowling ball released with speed v₀ and no spin first slides. Kinetic friction μMg acts backward at the contact point: it decelerates the centre (a = μg) and exerts a torque that increases the spin (α = μMgR/I). Slipping stops when v = ωR.\n\nThe quickest method uses angular momentum about the contact line: the friction force passes through the contact point, and gravity and the normal force are balanced and in line, so the angular momentum about any point on the ground line is conserved:\n\n  Mv₀R = MvR + I_cmω = MvR(1 + k²/R²)\n\n  ⇒ v = v₀/(1 + k²/R²).\n\nFor a solid sphere v = 5v₀/7; for a ring v₀/2. The time taken is t = (v₀ − v)/(μg), and the kinetic energy lost to friction is the difference between ½Mv₀² and the final rolling KE.\n\nBackspin. If the body also has backspin ω₀ (opposite to rolling), the same method gives Mv₀R − Iω₀ = MvR(1 + k²/R²); if this is negative the body ends up rolling back toward the bowler. A ring given v₀ with backspin ω₀ = v₀/R stops completely.",
      "points": [
        "Sliding ball: friction decelerates translation and speeds up spin until v = ωR.",
        "L about the contact line is conserved ⇒ v = v₀/(1 + k²/R²).",
        "Solid sphere ends at 5v₀/7; ring at v₀/2."
      ],
      "figures": [
        {
          "id": "fig-d08-sliding-to-rolling",
          "src": "/content/c11-system-of-particles-and-rotational-motion/D08-sliding-to-rolling.svg",
          "alt": "Three snapshots of a ball on a level floor. First: launched with speed v₀ and no spin; kinetic friction acts backward at the contact point. Middle: the ball has slowed and has gained spin, still slipping (v > ωR). Last: pure rolling with v = ωR = 5v₀/7 for a solid sphere; friction is now zero.",
          "provenance": {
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
        "f-pure-rolling"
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
      "text": "Rigid body: one θ, ω, α for all particles.",
      "ref": "rotational-kinematics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Constant α: ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ.",
      "ref": "rotational-kinematics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v = ωr, a_t = αr, a_c = ω²r.",
      "ref": "rotational-kinematics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "τ = r⃗ × F⃗ = F × moment arm; unit N m (not J).",
      "ref": "torque",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Couple: zero net force, same torque Fd about any point.",
      "ref": "torque",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "L⃗ = r⃗ × p⃗; τ⃗ = dL⃗/dt; straight-line motion has L = mvd⊥.",
      "ref": "angular-momentum-particle",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equilibrium: ΣF = 0, Στ = 0 about any point.",
      "ref": "equilibrium",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ladder (smooth wall): slips unless tan θ ≥ 1/(2μ).",
      "ref": "equilibrium",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I = Σmr² — depends on axis and mass distribution.",
      "ref": "moment-of-inertia",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ring MR², disc MR²/2, sphere 2MR²/5, shell 2MR²/3.",
      "ref": "moment-of-inertia",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod: ML²/12 (centre), ML²/3 (end).",
      "ref": "moment-of-inertia",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I = I_cm + Md²; minimum about the CM.",
      "ref": "axis-theorems",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I_z = I_x + I_y — laminas only; ring diameter MR²/2, disc diameter MR²/4.",
      "ref": "axis-theorems",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "τ = Iα; massive pulley: a = mg/(m + I/R²).",
      "ref": "rotational-dynamics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Tensions differ on the two sides of a massive pulley.",
      "ref": "rotational-dynamics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "K_rot = ½Iω²; P = τω; W = ∫τ dθ.",
      "ref": "rotational-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod released from horizontal about one end: ω = √(3g/L) at the bottom.",
      "ref": "rotational-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "L = Iω; no external torque ⇒ I₁ω₁ = I₂ω₂ (KE may change).",
      "ref": "angular-momentum-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pivoted body hit: conserve L about the pivot (pivot impulse ≠ 0).",
      "ref": "angular-momentum-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rolling: v = ωR; top 2v; contact point at rest.",
      "ref": "rolling",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "K_roll = ½Mv²(1 + k²/R²).",
      "ref": "rolling",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Incline: a = g sin θ/(1 + k²/R²); sphere wins, ring last.",
      "ref": "rolling-incline",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rolling needs μ ≥ tan θ/(1 + R²/k²); sphere (2/7)tan θ.",
      "ref": "rolling-incline",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sliding → rolling: v = v₀/(1 + k²/R²); sphere 5v₀/7.",
      "ref": "sliding-to-rolling",
      "provenance": {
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
      "id": "f-rot-kinematics",
      "label": "Rotational equations (constant α)",
      "expression": "ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ",
      "variables": [
        {
          "symbol": "θ",
          "name": "angular displacement",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "ω",
          "name": "angular velocity",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "α",
          "name": "angular acceleration",
          "unit": "rad s⁻²",
          "dimension": "[T-2]"
        }
      ],
      "conditions": [
        "constant angular acceleration"
      ],
      "derivedFrom": "Integration of α = dω/dt",
      "commonMistakes": [
        "mixing revolutions and radians"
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
      "id": "f-v-omega-r",
      "label": "Linear–angular relations",
      "expression": "v = ωr; a_t = αr; a_c = ω²r",
      "variables": [
        {
          "symbol": "r",
          "name": "distance from the axis",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "v",
          "name": "speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "rotation about a fixed axis"
      ],
      "derivedFrom": "Arc length s = rθ",
      "commonMistakes": [
        "forgetting the centripetal component in the total acceleration"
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
      "id": "f-torque",
      "label": "Torque",
      "expression": "τ⃗ = r⃗ × F⃗; |τ| = rF sin θ = F d⊥",
      "variables": [
        {
          "symbol": "τ",
          "name": "torque",
          "unit": "N m",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "d⊥",
          "name": "moment arm",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "about a chosen point or axis"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using the distance to the point of application instead of the moment arm",
        "calling N m joules"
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
      "id": "f-angular-momentum",
      "label": "Angular momentum of a particle",
      "expression": "L⃗ = r⃗ × p⃗; τ⃗ = dL⃗/dt",
      "variables": [
        {
          "symbol": "L",
          "name": "angular momentum",
          "unit": "kg m² s⁻¹",
          "dimension": "[M L2 T-1]"
        },
        {
          "symbol": "p",
          "name": "linear momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        }
      ],
      "conditions": [
        "about a fixed point (or the CM)"
      ],
      "derivedFrom": "Definition; differentiating gives τ",
      "commonMistakes": [
        "thinking a particle moving in a straight line has no angular momentum"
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
      "id": "f-rigid-equilibrium",
      "label": "Equilibrium of a rigid body",
      "expression": "ΣF⃗ = 0; Στ⃗ = 0 (about any point)",
      "variables": [
        {
          "symbol": "F⃗",
          "name": "external forces",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "rigid body at rest or uniform motion without angular acceleration"
      ],
      "derivedFrom": "a_cm = 0 and α = 0",
      "commonMistakes": [
        "taking moments about a point where several unknowns do NOT act"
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
      "id": "f-moi-def",
      "label": "Moment of inertia",
      "expression": "I = Σmᵢrᵢ² = ∫r² dm",
      "variables": [
        {
          "symbol": "I",
          "name": "moment of inertia",
          "unit": "kg m²",
          "dimension": "[M L2]"
        },
        {
          "symbol": "r",
          "name": "perpendicular distance from the axis",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "about a specified axis"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using distance from a point instead of from the axis"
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
      "id": "f-radius-gyration",
      "label": "Radius of gyration",
      "expression": "I = Mk²; k = √(I/M)",
      "variables": [
        {
          "symbol": "k",
          "name": "radius of gyration",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "about a specified axis"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "confusing k with the distance of the CM from the axis"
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
      "id": "f-moi-standard",
      "label": "Standard moments of inertia",
      "expression": "ring MR²; disc MR²/2; solid sphere 2MR²/5; shell 2MR²/3; rod ML²/12 (centre), ML²/3 (end); plate M(a² + b²)/12",
      "variables": [
        {
          "symbol": "M",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "R, L",
          "name": "radius, length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "uniform bodies; central symmetry axes"
      ],
      "derivedFrom": "Integration of ∫r² dm",
      "commonMistakes": [
        "using the central-axis value for a diameter"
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
      "id": "f-parallel-axis",
      "label": "Parallel-axis theorem",
      "expression": "I = I_cm + Md²",
      "variables": [
        {
          "symbol": "I_cm",
          "name": "MoI about a parallel axis through the CM",
          "unit": "kg m²",
          "dimension": "[M L2]"
        },
        {
          "symbol": "d",
          "name": "distance between the axes",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "axes parallel; one passes through the CM"
      ],
      "derivedFrom": "Σm[(x − d)² + y²] with Σmx = 0",
      "commonMistakes": [
        "applying it between two axes neither of which passes through the CM"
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
      "id": "f-perpendicular-axis",
      "label": "Perpendicular-axis theorem",
      "expression": "I_z = I_x + I_y",
      "variables": [
        {
          "symbol": "I_z",
          "name": "MoI about the axis ⊥ to the lamina",
          "unit": "kg m²",
          "dimension": "[M L2]"
        }
      ],
      "conditions": [
        "plane laminas only; axes concurrent"
      ],
      "derivedFrom": "r² = x² + y² for points in the plane",
      "commonMistakes": [
        "using it for three-dimensional bodies"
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
      "id": "f-torque-alpha",
      "label": "Rotational second law",
      "expression": "τ_net = Iα",
      "variables": [
        {
          "symbol": "τ_net",
          "name": "net external torque about the axis",
          "unit": "N m",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "fixed axis, or axis through the CM"
      ],
      "derivedFrom": "Sum of mᵢrᵢ²α over particles",
      "commonMistakes": [
        "using the same tension on both sides of a massive pulley"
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
      "id": "f-rot-ke",
      "label": "Rotational kinetic energy",
      "expression": "K = ½Iω²",
      "variables": [
        {
          "symbol": "K",
          "name": "rotational kinetic energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "rotation about a fixed axis or the CM"
      ],
      "derivedFrom": "Σ½m(ωr)²",
      "commonMistakes": [
        "forgetting the translational part for a rolling body"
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
      "id": "f-rot-power",
      "label": "Work and power of a torque",
      "expression": "W = ∫τ dθ; P = τω",
      "variables": [
        {
          "symbol": "P",
          "name": "power",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "torque about the rotation axis"
      ],
      "derivedFrom": "dW = F r dθ",
      "commonMistakes": [
        "using τ in place of energy"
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
      "id": "f-l-rigid",
      "label": "Angular momentum of a rigid body",
      "expression": "L = Iω",
      "variables": [
        {
          "symbol": "L",
          "name": "angular momentum about the axis",
          "unit": "kg m² s⁻¹",
          "dimension": "[M L2 T-1]"
        }
      ],
      "conditions": [
        "rotation about a fixed symmetry axis"
      ],
      "derivedFrom": "Σmᵢrᵢ²ω",
      "commonMistakes": [
        "adding I values about different axes"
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
      "id": "f-l-conservation",
      "label": "Conservation of angular momentum",
      "expression": "τ_ext = 0 ⇒ I₁ω₁ = I₂ω₂",
      "variables": [
        {
          "symbol": "I₁, I₂",
          "name": "moments of inertia before/after",
          "unit": "kg m²",
          "dimension": "[M L2]"
        }
      ],
      "conditions": [
        "no external torque about the axis"
      ],
      "derivedFrom": "τ = dL/dt",
      "commonMistakes": [
        "assuming kinetic energy is also conserved"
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
      "id": "f-angular-impulse",
      "label": "Angular impulse",
      "expression": "∫τ dt = ΔL",
      "variables": [
        {
          "symbol": "∫τ dt",
          "name": "angular impulse",
          "unit": "N m s",
          "dimension": "[M L2 T-1]"
        }
      ],
      "conditions": [
        "about a fixed point or the CM"
      ],
      "derivedFrom": "Integrating τ = dL/dt",
      "commonMistakes": [
        "ignoring the impulsive force at a pivot in linear-momentum balance"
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
      "id": "f-rolling-condition",
      "label": "Rolling without slipping",
      "expression": "v_cm = ωR; a_cm = αR; v_top = 2v_cm; v_contact = 0",
      "variables": [
        {
          "symbol": "R",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "no slipping on a fixed surface"
      ],
      "derivedFrom": "Contact point at rest",
      "commonMistakes": [
        "assuming friction is always μN in rolling"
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
      "id": "f-rolling-ke",
      "label": "Kinetic energy of rolling",
      "expression": "K = ½Mv²(1 + k²/R²)",
      "variables": [
        {
          "symbol": "k",
          "name": "radius of gyration about the centre",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "pure rolling"
      ],
      "derivedFrom": "½Mv² + ½Iω² with ω = v/R",
      "commonMistakes": [
        "using only ½Mv²"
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
      "id": "f-rolling-incline",
      "label": "Rolling down an incline",
      "expression": "a = g sin θ/(1 + k²/R²); v = √[2gh/(1 + k²/R²)]; μ_min = tan θ/(1 + R²/k²)",
      "variables": [
        {
          "symbol": "θ",
          "name": "incline angle",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "h",
          "name": "height descended",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "pure rolling"
      ],
      "derivedFrom": "Force and torque equations with a = αR",
      "commonMistakes": [
        "thinking heavier or larger bodies roll faster"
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
      "id": "f-pure-rolling",
      "label": "Sliding to pure rolling",
      "expression": "v_final = v₀/(1 + k²/R²) (launched without spin)",
      "variables": [
        {
          "symbol": "v₀",
          "name": "initial sliding speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "level surface; friction acts until slipping stops"
      ],
      "derivedFrom": "Angular momentum about the contact line conserved",
      "commonMistakes": [
        "conserving linear momentum (friction is external)"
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
      "id": "g-kin",
      "title": "G1 — Rotational kinematics",
      "formulaIds": [
        "f-rot-kinematics",
        "f-v-omega-r"
      ]
    },
    {
      "id": "g-torque",
      "title": "G2 — Torque, angular momentum of a particle, equilibrium",
      "formulaIds": [
        "f-torque",
        "f-angular-momentum",
        "f-rigid-equilibrium"
      ]
    },
    {
      "id": "g-moi",
      "title": "G3 — Moment of inertia",
      "formulaIds": [
        "f-moi-def",
        "f-radius-gyration",
        "f-moi-standard",
        "f-parallel-axis",
        "f-perpendicular-axis"
      ]
    },
    {
      "id": "g-dyn",
      "title": "G4 — Rotational dynamics and energy",
      "formulaIds": [
        "f-torque-alpha",
        "f-rot-ke",
        "f-rot-power"
      ]
    },
    {
      "id": "g-angmom",
      "title": "G5 — Angular momentum of rigid bodies",
      "formulaIds": [
        "f-l-rigid",
        "f-l-conservation",
        "f-angular-impulse"
      ]
    },
    {
      "id": "g-rolling",
      "title": "G6 — Rolling",
      "formulaIds": [
        "f-rolling-condition",
        "f-rolling-ke",
        "f-rolling-incline",
        "f-pure-rolling"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-rot-kinematics",
    "f-v-omega-r",
    "f-torque",
    "f-angular-momentum",
    "f-rigid-equilibrium",
    "f-moi-def",
    "f-radius-gyration",
    "f-moi-standard"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A 40 N force is applied at the end of a 25 cm spanner (a) perpendicular to the spanner, (b) at 30° to the spanner. Find the torque about the nut in each case.",
      "steps": [
        "Given: F = 40 N; r = 0.25 m",
        "Required: τ in both cases",
        "Principle: τ = rF sin θ. — Only the perpendicular component of the force turns the nut.",
        "(a) τ = 0.25 × 40 × 1 = 10 N m.",
        "(b) τ = 0.25 × 40 × sin 30° = 5 N m.",
        "Trap: Using cos 30° in (b)."
      ],
      "answer": "10 N m; 5 N m",
      "answerUnit": "N m",
      "formulaRefs": [
        "f-torque"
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
      "problem": "A fan accelerates uniformly from rest to 600 rpm in 5 s. Find its angular acceleration and the number of revolutions made.",
      "steps": [
        "Given: ω₀ = 0; ω = 600 rpm; t = 5 s",
        "Required: α and revolutions",
        "Principle: Constant-α rotational equations. — They mirror the linear equations of motion.",
        "ω = 600 × 2π/60 = 20π rad s⁻¹ ≈ 62.8 rad s⁻¹.",
        "α = ω/t = 4π ≈ 12.6 rad s⁻².",
        "θ = ½αt² = ½ × 4π × 25 = 50π rad = 25 revolutions.",
        "Trap: Leaving ω in rpm."
      ],
      "answer": "≈ 12.6 rad s⁻²; 25 revolutions",
      "answerUnit": "rad s⁻²",
      "formulaRefs": [
        "f-rot-kinematics"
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
      "problem": "Find the moment of inertia of a uniform disc of mass 2 kg and radius 0.1 m about (a) a tangent perpendicular to its plane, (b) a tangent in its plane.",
      "steps": [
        "Given: M = 2 kg; R = 0.1 m",
        "Required: I in both cases",
        "Principle: Parallel-axis (and perpendicular-axis) theorems. — Standard values are about central axes.",
        "(a) I = MR²/2 + MR² = 3MR²/2 = 3 × 2 × 0.01/2 = 0.03 kg m².",
        "(b) Diameter: MR²/4; tangent in plane: MR²/4 + MR² = 5MR²/4 = 0.025 kg m².",
        "Trap: Using MR²/2 for the diameter (that is the central perpendicular axis)."
      ],
      "answer": "0.03 kg m²; 0.025 kg m²",
      "answerUnit": "kg m²",
      "formulaRefs": [
        "f-parallel-axis",
        "f-perpendicular-axis"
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
      "problem": "Find the radius of gyration of a uniform rod of length 1.2 m about (a) an axis through its centre, (b) an axis through one end, both perpendicular to the rod.",
      "steps": [
        "Given: L = 1.2 m",
        "Required: k in both cases",
        "Principle: I = Mk². — k depends on the axis.",
        "(a) k = √(L²/12) = L/√12 = 1.2/3.464 ≈ 0.346 m.",
        "(b) k = L/√3 = 1.2/1.732 ≈ 0.693 m.",
        "Trap: Confusing k with the distance of the CM from the axis (0.6 m)."
      ],
      "answer": "≈ 0.346 m; ≈ 0.693 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-radius-gyration",
        "f-moi-standard"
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
      "problem": "A constant torque of 20 N m acts on a wheel of moment of inertia 4 kg m², initially at rest. Find its angular velocity after 3 s and the work done.",
      "steps": [
        "Given: τ = 20 N m; I = 4 kg m²; t = 3 s",
        "Required: ω and W",
        "Principle: τ = Iα; W = ΔK. — Constant torque ⇒ constant α.",
        "α = 20/4 = 5 rad s⁻²; ω = 15 rad s⁻¹.",
        "W = ½Iω² = ½ × 4 × 225 = 450 J (check: θ = 22.5 rad, τθ = 450 J).",
        "Trap: Using τ × t for the work."
      ],
      "answer": "15 rad s⁻¹; 450 J",
      "answerUnit": "rad s⁻¹",
      "formulaRefs": [
        "f-torque-alpha",
        "f-rot-ke",
        "f-rot-power"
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
      "level": "board",
      "problem": "A uniform 4 m beam of weight 200 N rests on supports at its ends. A 300 N load is placed 1 m from the left end. Find the reactions at the supports.",
      "steps": [
        "Given: L = 4 m; W = 200 N at 2 m; 300 N at 1 m",
        "Required: R_left and R_right",
        "Principle: Equilibrium: ΣF = 0, Στ = 0. — Taking moments about one support removes its unknown reaction.",
        "Moments about the left support: R_right × 4 = 300 × 1 + 200 × 2 = 700 ⇒ R_right = 175 N.",
        "R_left = 500 − 175 = 325 N.",
        "Trap: Forgetting the beam's own weight at its centre."
      ],
      "answer": "325 N (left), 175 N (right)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-rigid-equilibrium"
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
      "problem": "A 2 kg block hangs from a light string wound on a uniform disc pulley of mass 4 kg and radius 0.2 m mounted on a frictionless horizontal axle. Taking g = 10 m s⁻², find the block's acceleration and the string tension.",
      "steps": [
        "Given: m = 2 kg; M = 4 kg; R = 0.2 m",
        "Required: a and T",
        "Principle: Block: mg − T = ma; pulley: TR = Iα with a = αR. — The pulley's inertia must be accelerated too.",
        "I/R² = M/2 = 2 kg.",
        "a = mg/(m + I/R²) = 20/4 = 5 m s⁻².",
        "T = m(g − a) = 2 × 5 = 10 N (check: T = (M/2)a = 10 N).",
        "Trap: Taking T = mg = 20 N."
      ],
      "answer": "5 m s⁻²; 10 N",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-torque-alpha"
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
      "problem": "A skater spins at 2 rev s⁻¹ with moment of inertia 4 kg m². Pulling in the arms reduces it to 1.6 kg m². Find the new spin rate and the ratio of the final to initial kinetic energy.",
      "steps": [
        "Given: ω₁ = 2 rev s⁻¹; I₁ = 4 kg m²; I₂ = 1.6 kg m²",
        "Required: ω₂ and K₂/K₁",
        "Principle: Conservation of angular momentum. — Ice exerts negligible torque about the vertical axis.",
        "ω₂ = I₁ω₁/I₂ = 4 × 2/1.6 = 5 rev s⁻¹.",
        "K = L²/2I with L fixed ⇒ K₂/K₁ = I₁/I₂ = 2.5.",
        "Trap: Assuming kinetic energy is conserved."
      ],
      "answer": "5 rev s⁻¹; KE increases 2.5 times",
      "answerUnit": "rev s⁻¹",
      "formulaRefs": [
        "f-l-conservation"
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
      "problem": "A solid sphere, a disc and a ring, all released from rest, roll without slipping down the same incline from a height of 1.4 m. Find the speed of each at the bottom (g = 10 m s⁻²).",
      "steps": [
        "Given: h = 1.4 m; k²/R²: 2/5, 1/2, 1",
        "Required: v for each",
        "Principle: Energy: Mgh = ½Mv²(1 + k²/R²). — Static friction does no work in pure rolling.",
        "Sphere: v² = 2gh/(7/5) = 28/1.4 = 20 ⇒ v ≈ 4.47 m s⁻¹.",
        "Disc: v² = 28/1.5 ≈ 18.67 ⇒ v ≈ 4.32 m s⁻¹.",
        "Ring: v² = 28/2 = 14 ⇒ v ≈ 3.74 m s⁻¹. The sphere is fastest.",
        "Trap: Answering √(2gh) for all three."
      ],
      "answer": "sphere ≈ 4.47, disc ≈ 4.32, ring ≈ 3.74 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-rolling-incline",
        "f-rolling-ke"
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
      "problem": "A uniform rod of length 1.5 m is pivoted at one end and released from the horizontal position. Find (a) its initial angular acceleration, (b) its angular velocity when vertical (g = 10 m s⁻²).",
      "steps": [
        "Given: L = 1.5 m; pivot at one end",
        "Required: α₀ and ω at the vertical",
        "Principle: τ = Iα; energy conservation. — The pivot force has no torque about the pivot and does no work.",
        "(a) α = (MgL/2)/(ML²/3) = 3g/2L = 30/3 = 10 rad s⁻².",
        "(b) ½(ML²/3)ω² = MgL/2 ⇒ ω = √(3g/L) = √20 ≈ 4.47 rad s⁻¹.",
        "Trap: Using I = ML²/12 (about the centre)."
      ],
      "answer": "10 rad s⁻²; ≈ 4.47 rad s⁻¹",
      "answerUnit": "rad s⁻²",
      "formulaRefs": [
        "f-torque-alpha",
        "f-rot-ke"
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
      "level": "board",
      "problem": "A 2 kg disc rolls without slipping on a level floor at 3 m s⁻¹. Find its translational, rotational and total kinetic energy.",
      "steps": [
        "Given: M = 2 kg; v = 3 m s⁻¹; I = MR²/2",
        "Required: K_trans, K_rot, K",
        "Principle: K = ½Mv² + ½Iω², ω = v/R. — Rolling combines translation and rotation.",
        "K_trans = ½ × 2 × 9 = 9 J.",
        "K_rot = ½(MR²/2)(v/R)² = ¼Mv² = 4.5 J.",
        "K = 13.5 J (rotational share one third).",
        "Trap: Forgetting the rotational part."
      ],
      "answer": "9 J, 4.5 J, 13.5 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-rolling-ke"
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
      "problem": "Masses of 5 kg and 3 kg hang over a uniform disc pulley of mass 4 kg and radius 0.1 m (no slipping, frictionless axle). Taking g = 10 m s⁻², find the acceleration and both tensions.",
      "steps": [
        "Given: m₁ = 5 kg; m₂ = 3 kg; M = 4 kg",
        "Required: a, T₁, T₂",
        "Principle: Second law for each block; τ = Iα for the pulley. — The tensions differ because the pulley needs a net torque.",
        "5g − T₁ = 5a; T₂ − 3g = 3a; (T₁ − T₂)R = (MR²/2)(a/R) ⇒ T₁ − T₂ = 2a.",
        "Adding: 2g = (5 + 3 + 2)a ⇒ a = 2 m s⁻².",
        "T₁ = 5(10 − 2) = 40 N; T₂ = 3(10 + 2) = 36 N.",
        "Trap: Writing T₁ = T₂ (which gives 2.5 m s⁻²)."
      ],
      "answer": "2 m s⁻²; 40 N and 36 N",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-torque-alpha"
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
      "problem": "A uniform ladder rests against a smooth vertical wall. The coefficient of friction with the floor is 0.4. Find the least angle with the floor at which it can stand without slipping.",
      "steps": [
        "Given: smooth wall; μ = 0.4",
        "Required: θ_min",
        "Principle: ΣF = 0, Στ = 0 about the foot. — Moments about the foot remove N₁ and f.",
        "N₁ = W; f = N₂.",
        "Moments about the foot: N₂ L sin θ = W (L/2) cos θ ⇒ f = (W/2) cot θ.",
        "No slip: (W/2) cot θ ≤ 0.4W ⇒ tan θ ≥ 1.25 ⇒ θ ≥ 51.3°.",
        "Trap: Taking moments about the centre (keeps every unknown)."
      ],
      "answer": "≈ 51.3°",
      "answerUnit": "degree",
      "formulaRefs": [
        "f-rigid-equilibrium"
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
      "problem": "A uniform rod of mass 3 kg and length 1 m hangs from a pivot at its top end. A 0.5 kg ball moving horizontally at 8 m s⁻¹ strikes the lower end and sticks. Find the angular velocity just after the impact.",
      "steps": [
        "Given: M = 3 kg; L = 1 m; m = 0.5 kg; u = 8 m s⁻¹",
        "Required: ω",
        "Principle: Angular momentum about the pivot conserved. — The pivot's impulsive force has no torque about the pivot; linear momentum is NOT conserved.",
        "L before = muL = 0.5 × 8 × 1 = 4 kg m² s⁻¹.",
        "I after = ML²/3 + mL² = 1 + 0.5 = 1.5 kg m².",
        "ω = 4/1.5 ≈ 2.67 rad s⁻¹.",
        "Trap: Conserving linear momentum: 4 = (3 + 0.5)v_cm."
      ],
      "answer": "≈ 2.67 rad s⁻¹",
      "answerUnit": "rad s⁻¹",
      "formulaRefs": [
        "f-l-conservation",
        "f-angular-impulse"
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
      "problem": "A solid cylinder rolls without slipping down an incline of 37°. Find (a) its acceleration and (b) the minimum coefficient of static friction required (g = 10 m s⁻², sin 37° ≈ 0.6, tan 37° ≈ 0.75).",
      "steps": [
        "Given: k²/R² = 1/2; θ = 37°",
        "Required: a and μ_min",
        "Principle: a = g sin θ/(1 + k²/R²); f ≤ μN. — Static friction supplies the torque for α.",
        "(a) a = 6/1.5 = 4 m s⁻².",
        "Friction f = Mg sin θ − Ma = M(6 − 4) = 2M.",
        "(b) μ ≥ f/N = 2M/(M × 8) = 0.25 (= tan θ/3).",
        "Trap: Setting f = μ_s N in the equations while the cylinder is rolling."
      ],
      "answer": "4 m s⁻²; μ ≥ 0.25",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-rolling-incline"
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
      "problem": "A solid ball is launched along a level lane at 7 m s⁻¹ without spin. μ_k = 0.2. Find its speed when it starts rolling, the time taken and the distance slid (g = 10 m s⁻²).",
      "steps": [
        "Given: v₀ = 7 m s⁻¹; k²/R² = 2/5; μ_k = 0.2",
        "Required: v, t, s",
        "Principle: Angular momentum about the contact line conserved; then kinematics. — Friction passes through the contact line.",
        "v = v₀/(1 + 2/5) = 5 m s⁻¹.",
        "Deceleration μg = 2 m s⁻² ⇒ t = (7 − 5)/2 = 1 s.",
        "s = (7 + 5)/2 × 1 = 6 m.",
        "Alternative: Forces: v = 7 − 2t, ω = (5μg/2R)t = 5t/R; rolling when 7 − 2t = 5t ⇒ t = 1 s.",
        "Trap: Conserving linear momentum (friction is external)."
      ],
      "answer": "5 m s⁻¹; 1 s; 6 m",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-pure-rolling"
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
      "problem": "A uniform rod of mass 2 kg and length 1.2 m lies on a smooth horizontal table. It receives a horizontal impulse of 3 N s perpendicular to it at one end. Find (a) the velocity of its centre, (b) its angular velocity, (c) the point that is momentarily at rest just after the blow, (d) the kinetic energy given.",
      "steps": [
        "Given: M = 2 kg; L = 1.2 m; J = 3 N s at an end",
        "Required: v_cm, ω, rest point, K",
        "Principle: Linear impulse = ΔP; angular impulse about the CM = ΔL. — The rod is free: no pivot.",
        "(a) v_cm = J/M = 1.5 m s⁻¹.",
        "(b) J(L/2) = (ML²/12)ω ⇒ ω = 6J/(ML) = 18/2.4 = 7.5 rad s⁻¹.",
        "(c) Point at distance x from the CM on the other side with v_cm = ωx ⇒ x = 0.2 m = L/6 from the centre, i.e. 2L/3 = 0.8 m from the struck end.",
        "(d) K = ½Mv_cm² + ½Iω² = 2.25 + ½ × 0.24 × 56.25 = 2.25 + 6.75 = 9 J.",
        "Alternative: The rest point is the centre of percussion relative to the struck end: a pivot there would feel no impulsive reaction.",
        "Trap: Applying only J = Mv_cm and forgetting the rotation."
      ],
      "answer": "1.5 m s⁻¹; 7.5 rad s⁻¹; 0.8 m from the struck end; 9 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-angular-impulse"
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
      "question": "A door is easiest to open when the push is applied",
      "options": [
        "at the far edge, along the plane of the door toward the hinges",
        "at the middle, at any angle",
        "at the edge farthest from the hinges, perpendicular to the door",
        "near the hinges, perpendicular to the door"
      ],
      "correctIndex": 2,
      "solution": "Torque = F × moment arm. The moment arm is largest when the force is applied far from the hinge line and perpendicular to the door; a force along the door toward the hinges has zero moment arm.",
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
      "question": "A wheel starts from rest with a uniform angular acceleration of 2 rad s⁻². The angle it turns through in the first 5 s is",
      "options": [
        "10 rad",
        "50 rad",
        "12.5 rad",
        "25 rad"
      ],
      "correctIndex": 3,
      "solution": "θ = ω₀t + ½αt² = 0 + ½ × 2 × 25 = 25 rad.",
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
      "question": "A ring and a disc have the same mass and the same radius. The ratio of their moments of inertia about their central axes perpendicular to their planes is",
      "options": [
        "2 : 1",
        "1 : 2",
        "1 : 1",
        "4 : 1"
      ],
      "correctIndex": 0,
      "solution": "I_ring = MR², I_disc = MR²/2, so I_ring : I_disc = 2 : 1. All of the ring's mass is at distance R; the disc's mass is spread inward.",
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
      "question": "The moment of inertia of a uniform rod of mass 3 kg and length 2 m about an axis through one end, perpendicular to the rod, is",
      "options": [
        "3 kg m²",
        "4 kg m²",
        "1 kg m²",
        "12 kg m²"
      ],
      "correctIndex": 1,
      "solution": "I_end = ML²/3 = 3 × 4/3 = 4 kg m² (= ML²/12 + M(L/2)² = 1 + 3).",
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
      "question": "Assertion (A): A diver can increase her rate of somersaulting in mid-air by pulling her knees to her chest.\n\nReason (R): With no external torque about her centre of mass, her angular momentum Iω is constant, so reducing I increases ω.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Gravity acts at the CM, so it exerts no torque about the CM: L = Iω is conserved. Tucking reduces I, so ω increases. Both true; the reason explains the assertion.",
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
      "question": "A torque of 12 N m acts on a flywheel of moment of inertia 3 kg m², initially at rest. Its angular velocity after 4 s is",
      "options": [
        "4 rad s⁻¹",
        "36 rad s⁻¹",
        "9 rad s⁻¹",
        "16 rad s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "α = τ/I = 4 rad s⁻²; ω = αt = 16 rad s⁻¹.",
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
      "question": "A turntable of moment of inertia 0.4 kg m² spins at 30 rpm. A 0.2 kg lump of clay is dropped onto it at 0.5 m from the axis and sticks. The new speed is",
      "options": [
        "26.7 rpm",
        "30 rpm",
        "33.3 rpm",
        "15 rpm"
      ],
      "correctIndex": 0,
      "solution": "I₂ = 0.4 + 0.2 × 0.25 = 0.45 kg m². ω₂ = 0.4 × 30/0.45 ≈ 26.7 rpm (angular momentum conserved).",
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
      "question": "Statement I: The perpendicular-axis theorem can be applied to a solid sphere.\nStatement II: The moment of inertia of a body is least about an axis through its centre of mass, among all parallel axes.",
      "options": [
        "Both statements are false",
        "Statement I is false and Statement II is true",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 1,
      "solution": "The perpendicular-axis theorem holds only for plane laminas, so I is false. By I = I_cm + Md², the CM axis gives the least value: II is true.",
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
      "question": "A solid sphere rolls without slipping. The fraction of its total kinetic energy that is rotational is",
      "options": [
        "1/3",
        "1/2",
        "2/7",
        "2/5"
      ],
      "correctIndex": 2,
      "solution": "K_rot/K = (k²/R²)/(1 + k²/R²) = (2/5)/(7/5) = 2/7. (2/5 is the shell's fraction; 1/3 the disc's; 1/2 the ring's.)",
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
      "question": "A solid sphere rolls without slipping down an incline of 30° (g = 10 m s⁻²). Its acceleration is",
      "options": [
        "3.57 m s⁻²",
        "5 m s⁻²",
        "2.5 m s⁻²",
        "3.33 m s⁻²"
      ],
      "correctIndex": 0,
      "solution": "a = g sin θ/(1 + 2/5) = 5/1.4 ≈ 3.57 m s⁻². (3.33 m s⁻² would be a disc, 2.5 m s⁻² a ring.)",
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
      "question": "A flywheel of moment of inertia 2 kg m² rotates at 10 rad s⁻¹. The work needed to stop it is",
      "options": [
        "20 J",
        "200 J",
        "50 J",
        "100 J"
      ],
      "correctIndex": 3,
      "solution": "By the work–energy theorem the work needed equals the kinetic energy ½Iω² = ½ × 2 × 100 = 100 J.",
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
      "question": "A ring rolls without slipping on a level floor at 4 m s⁻¹ and then up an incline. Taking g = 10 m s⁻², the greatest height it reaches is",
      "options": [
        "1.2 m",
        "2.4 m",
        "1.6 m",
        "0.8 m"
      ],
      "correctIndex": 2,
      "solution": "Total KE of a rolling ring = ½Mv²(1 + 1) = Mv² = 16M. It all becomes Mgh: h = 16/10 = 1.6 m. Using only ½Mv² gives 0.8 m.",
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
      "question": "A constant torque acts on a wheel initially at rest. The graph of its angular momentum against time is",
      "options": [
        "a straight line with negative slope",
        "a straight line through the origin",
        "a horizontal line",
        "a parabola through the origin"
      ],
      "correctIndex": 1,
      "solution": "τ = dL/dt is constant, so L = τt — a straight line through the origin with slope τ.",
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
      "question": "A light rod is pivoted at its centre. A 6 kg mass hangs 20 cm to the left of the pivot. To balance it, a 4 kg mass must hang to the right at",
      "options": [
        "30 cm",
        "20 cm",
        "13.3 cm",
        "40 cm"
      ],
      "correctIndex": 0,
      "solution": "Principle of moments: 6g × 20 = 4g × d ⇒ d = 30 cm.",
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
      "question": "A wheel rolls without slipping with its centre moving at 5 m s⁻¹. The speed of the topmost point relative to the ground is",
      "options": [
        "5 m s⁻¹",
        "7.07 m s⁻¹",
        "0 m s⁻¹",
        "10 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Top point: v_cm + ωR = 2v_cm = 10 m s⁻¹. The contact point is at rest.",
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
      "question": "A 1 kg block hangs from a light string wound on a uniform disc pulley of mass 2 kg and radius 0.1 m, free to turn about a fixed horizontal axis. Released from rest, the block falls 1 m. Taking g = 10 m s⁻², its speed then is",
      "options": [
        "2.24 m s⁻¹",
        "3.65 m s⁻¹",
        "3.16 m s⁻¹",
        "4.47 m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "Energy: mgh = ½mv² + ½(MR²/2)(v/R)² = ½v²(m + M/2) ⇒ 10 = ½v²(2) ⇒ v = √10 ≈ 3.16 m s⁻¹. (4.47 m s⁻¹ ignores the pulley.)",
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
      "question": "The SI unit of angular momentum is",
      "options": [
        "N m",
        "kg m² s⁻²",
        "kg m² s⁻¹",
        "kg m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "L = Iω has units kg m² × s⁻¹ (equivalently J s). N m (= kg m² s⁻²) is the unit of torque.",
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
      "question": "A couple consists of two equal and opposite forces of 5 N whose lines of action are 0.4 m apart. Its torque is",
      "options": [
        "2 N m",
        "4 N m",
        "1 N m",
        "0 N m"
      ],
      "correctIndex": 0,
      "solution": "Torque of a couple = F × (perpendicular separation) = 5 × 0.4 = 2 N m, the same about every point; its net force is zero.",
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
      "question": "In rotational motion, the quantity analogous to mass in linear motion is",
      "options": [
        "angular velocity",
        "moment of inertia",
        "torque",
        "angular momentum"
      ],
      "correctIndex": 1,
      "solution": "τ = Iα mirrors F = ma, and K = ½Iω² mirrors ½mv²: the moment of inertia plays the role of mass.",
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
      "question": "The moment of inertia of a uniform square plate of mass M and side a about a diagonal is",
      "options": [
        "Ma²/12",
        "Ma²/6",
        "Ma²/3",
        "Ma²/24"
      ],
      "correctIndex": 0,
      "solution": "About the axis ⊥ plate through the centre, I_z = Ma²/6. The two diagonals are perpendicular in-plane axes with equal I by symmetry: 2I_d = Ma²/6 ⇒ I_d = Ma²/12 (the same as about a line through the centre parallel to a side).",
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
      "question": "Masses of 4 kg and 2 kg hang over a uniform disc pulley of mass 4 kg (no slipping). Taking g = 10 m s⁻², the acceleration of the masses is",
      "options": [
        "3.33 m s⁻²",
        "2 m s⁻²",
        "5 m s⁻²",
        "2.5 m s⁻²"
      ],
      "correctIndex": 3,
      "solution": "a = (m₁ − m₂)g/(m₁ + m₂ + M/2) = 20/8 = 2.5 m s⁻². Ignoring the pulley gives 3.33 m s⁻².",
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
      "question": "A uniform rod of length 0.6 m, pivoted at one end, is released from the horizontal (g = 10 m s⁻²). The speed of its free end as it passes the vertical is",
      "options": [
        "2.45 m s⁻¹",
        "4.24 m s⁻¹",
        "3.46 m s⁻¹",
        "6 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Energy: Mg(L/2) = ½(ML²/3)ω² ⇒ ω = √(3g/L). Tip speed ωL = √(3gL) = √18 ≈ 4.24 m s⁻¹ — faster than a stone dropped through L (√(2gL) ≈ 3.46 m s⁻¹).",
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
      "question": "Assertion (A): When a body rolls without slipping down a rough incline, its mechanical energy is conserved.\n\nReason (R): The static friction force acts at the contact point, which is momentarily at rest, so it does no work.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The friction acts at a point with zero velocity, so its power F⃗·v⃗ is zero at every instant; only gravity does work. Both true; the reason explains the assertion.",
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
      "question": "A person stands at the centre of a platform rotating freely at 1 rev s⁻¹, holding two 5 kg dumbbells at 0.8 m from the axis. The platform plus person have I = 3.6 kg m² (dumbbells excluded). When the dumbbells are pulled to 0.2 m, the rotation rate becomes",
      "options": [
        "2.5 rev s⁻¹",
        "4 rev s⁻¹",
        "1.6 rev s⁻¹",
        "2 rev s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "I₁ = 3.6 + 2 × 5 × 0.64 = 10 kg m²; I₂ = 3.6 + 2 × 5 × 0.04 = 4 kg m². ω₂ = 10 × 1/4 = 2.5 rev s⁻¹.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "For a body rotating about a fixed axis with constant angular momentum L but variable moment of inertia I, the graph of its kinetic energy against 1/I is",
      "options": [
        "a horizontal line",
        "a straight line through the origin",
        "a parabola",
        "a rectangular hyperbola"
      ],
      "correctIndex": 1,
      "solution": "K = L²/2I = (L²/2)(1/I): proportional to 1/I, so a straight line through the origin with slope L²/2.",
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
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: A solid sphere and a hollow sphere of equal mass and radius are released together on an incline and roll without slipping; the solid sphere reaches the bottom first.\nStatement II: The time to roll down depends on the masses of the spheres.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "a = g sin θ/(1 + k²/R²): k²/R² is 2/5 for the solid sphere and 2/3 for the shell, so the solid sphere is faster — I true. The mass cancels, so II is false.",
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
      "number": 8,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A uniform 6 m plank of weight 300 N rests on two supports, one at its left end and the other 4 m from the left end. A 600 N person walks from the left end toward the right. How far from the left end can the person go before the plank starts to tip?",
      "options": [
        "4.5 m",
        "5 m",
        "6 m",
        "4.25 m"
      ],
      "correctIndex": 0,
      "solution": "On the verge of tipping, the left support's reaction is zero; moments about the right support (at 4 m): 600 × (x − 4) = 300 × (4 − 3) ⇒ x = 4.5 m.",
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
      "number": 9,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A horizontal force F is applied at the top of a ring of mass M resting on a rough floor, and the ring rolls without slipping. The friction force on the ring is",
      "options": [
        "F backward",
        "zero",
        "F/2 backward",
        "F/2 forward"
      ],
      "correctIndex": 1,
      "solution": "F + f = Ma (f taken forward); torque about the centre: (F − f)R = MR²(a/R) = MRa ⇒ F − f = Ma. Together f = 0 and a = F/M. For a ring pushed at the top no friction is needed.",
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
      "number": 10,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): When a ball strikes a rod pivoted at one end, the linear momentum of the ball–rod system is generally not conserved during the impact.\n\nReason (R): The pivot exerts an impulsive force on the rod during the impact.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The pivot reaction becomes large during the short impact and gives a finite impulse — an external impulse — so linear momentum changes. Its torque about the pivot is zero, so angular momentum about the pivot is conserved instead. Both true; the reason explains the assertion.",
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
      "number": 11,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "For a ball launched without spin on a rough floor, which describes the graphs of v_cm and ωR against time?",
      "options": [
        "Both rise linearly",
        "v_cm falls linearly and ωR rises linearly from zero until they meet, after which both stay constant",
        "Both fall linearly to zero",
        "v_cm stays constant while ωR rises"
      ],
      "correctIndex": 1,
      "solution": "During slipping, constant kinetic friction gives constant deceleration of the centre and constant angular acceleration, so both are straight lines. When v_cm = ωR, slipping (and friction) stop and both stay constant.",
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
      "text": "Rotational kinematics and linear–angular relations.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Torque, couple, angular momentum of a particle.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equilibrium problems: lever, ladder, toppling.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "MoI of standard bodies; rod derivation; radius of gyration.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Parallel-axis (derivation) and perpendicular-axis theorems.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "τ = Iα; pulley with mass (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rotational KE, work, power.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conservation of angular momentum; pivoted collisions; angular impulse.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rolling: velocities, KE, incline (derivation), minimum μ.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sliding to rolling.",
      "provenance": {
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

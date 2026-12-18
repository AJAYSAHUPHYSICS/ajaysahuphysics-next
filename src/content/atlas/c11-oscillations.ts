// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11Oscillations: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-oscillations",
  "cls": "11",
  "slug": "oscillations",
  "title": "Oscillations",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 13 Oscillations (rationalised)",
    "neetUnit": "Unit 10 Oscillations and Waves",
    "jeeMainUnit": "Unit 10 Oscillations and Waves",
    "jeeAdvancedArea": "Mechanics — simple harmonic motion; damped and forced oscillations (qualitative)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "An oscillation is a motion that repeats itself about an equilibrium position. This chapter develops simple harmonic motion (SHM) — the simplest and most important oscillation — from its defining condition, a restoring force proportional to displacement. It describes SHM by its displacement, velocity and acceleration, links it to uniform circular motion, works out its energy, and applies it to springs, pendulums and other systems, before turning to the effects of damping and of a periodic driving force (resonance).",
    "learningOutcomes": [
      "Define periodic and oscillatory motion, period, frequency and angular frequency.",
      "Describe SHM by x = A cos(ωt + φ) and find its velocity and acceleration.",
      "Relate SHM to the projection of uniform circular motion.",
      "Recognise SHM from a = −ω²x and find ω from the restoring force.",
      "Derive and use the kinetic, potential and total energy of SHM.",
      "Find the period of spring–mass systems, combined springs and the simple pendulum.",
      "Find the period of other oscillators such as the physical pendulum and a liquid column.",
      "Describe damped and forced oscillations and resonance qualitatively."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-shm",
      "title": "Simple Harmonic Motion",
      "sectionIds": [
        "periodic-motion",
        "shm-kinematics",
        "shm-circle",
        "shm-force"
      ]
    },
    {
      "id": "part-systems",
      "title": "Energy and Oscillating Systems",
      "sectionIds": [
        "shm-energy",
        "spring-mass",
        "simple-pendulum",
        "other-oscillators"
      ]
    },
    {
      "id": "part-damped-forced",
      "title": "Superposition, Damping and Resonance",
      "sectionIds": [
        "superposition",
        "damped-oscillations",
        "forced-oscillations"
      ]
    }
  ],
  "notes": [
    {
      "id": "periodic-motion",
      "heading": "Periodic and oscillatory motion",
      "body": "A motion that repeats itself at regular intervals is periodic; the smallest interval after which it repeats is the period T. The frequency ν = 1/T is the number of repetitions per second (unit hertz, Hz = s⁻¹), and the angular frequency is ω = 2πν = 2π/T (rad s⁻¹).\n\nA periodic motion in which a body moves to and fro about a fixed equilibrium position is an oscillation (or vibration). Every oscillation is periodic, but not every periodic motion is an oscillation: the Earth's orbit is periodic but has no equilibrium point to swing about.\n\nOscillations occur near positions of stable equilibrium: when the body is displaced, a restoring force acts towards the equilibrium position. The body overshoots because of its inertia, and the motion repeats.\n\nA function that repeats with period T can be built from sines and cosines of ωt and its multiples. The simplest periodic functions, sin ωt and cos ωt, describe simple harmonic motion.",
      "points": [
        "T = 1/ν = 2π/ω.",
        "Oscillation = periodic motion about stable equilibrium.",
        "Restoring force + inertia ⇒ oscillation."
      ],
      "formulaRefs": [
        "f-period-frequency"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "shm-kinematics",
      "heading": "Displacement, velocity and acceleration in SHM",
      "body": "In simple harmonic motion the displacement from equilibrium varies sinusoidally with time:\n\n  x(t) = A cos(ωt + φ).\n\n- A, the amplitude, is the maximum displacement (x ranges from −A to +A).\n- ωt + φ is the phase; it fixes the position and direction of motion at time t.\n- φ, the phase constant (initial phase), is set by the starting conditions: x(0) = A cos φ.\n\nDifferentiating:\n\n  v = dx/dt = −Aω sin(ωt + φ),  a = dv/dt = −Aω² cos(ωt + φ) = −ω²x.\n\nSo the velocity leads the displacement by π/2, and the acceleration is in antiphase with the displacement (Fig. D01). Eliminating time gives\n\n  v = ±ω√(A² − x²).\n\nAt the mean position (x = 0): speed is maximum, v_max = Aω, and acceleration is zero. At the extreme positions (x = ±A): v = 0 and |a| is maximum, a_max = Aω².\n\nThe amplitude and phase constant come from the initial position x₀ and velocity v₀: A = √(x₀² + (v₀/ω)²).",
      "points": [
        "x = A cos(ωt + φ); v = −Aω sin(ωt + φ); a = −ω²x.",
        "v = ±ω√(A² − x²); v_max = Aω; a_max = Aω².",
        "v leads x by π/2; a is in antiphase with x."
      ],
      "figures": [
        {
          "id": "fig-d01-shm-graphs",
          "src": "/content/c11-oscillations/D01-shm-graphs.svg",
          "alt": "Three graphs against time over two periods, for x = A cos ωt. Displacement x starts at +A; velocity v = −Aω sin ωt starts at zero and leads x by a quarter period; acceleration a = −Aω² cos ωt is a mirror image of x, in antiphase with it.",
          "provenance": {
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
        "f-shm-displacement",
        "f-shm-velocity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "shm-circle",
      "heading": "SHM and the reference circle",
      "body": "Let a point P move round a circle of radius A at constant angular speed ω, starting at angle φ from the x-axis. At time t its angle is ωt + φ, and its projection on the x-axis is\n\n  x = A cos(ωt + φ).\n\nSo the projection of uniform circular motion on any diameter is simple harmonic motion (Fig. D02). The circle is called the reference circle.\n\nThe picture gives the whole of SHM at a glance:\n- the amplitude is the radius A, and the angular frequency is the angular speed ω of P;\n- the phase is the angle of P from the x-axis;\n- P's velocity Aω is tangential; its x-component −Aω sin(ωt + φ) is the SHM velocity;\n- P's centripetal acceleration Aω² points to the centre; its x-component −Aω² cos(ωt + φ) = −ω²x is the SHM acceleration.\n\nThe reference circle is a quick way to find the time between two positions: the time is (angle swept by P)/ω. For example, moving from x = A to x = A/2 sweeps 60°, i.e. one-sixth of a revolution, taking T/6.",
      "points": [
        "Projection of uniform circular motion on a diameter is SHM.",
        "Phase = angle on the reference circle.",
        "Time between positions = angle swept/ω."
      ],
      "figures": [
        {
          "id": "fig-d02-reference-circle",
          "src": "/content/c11-oscillations/D02-reference-circle.svg",
          "alt": "A point P moves anticlockwise round a circle of radius A at angular speed ω. Its angle from the x-axis is ωt + φ. The foot of the perpendicular from P to the horizontal diameter, Q, moves back and forth between −A and +A in SHM with x = A cos(ωt + φ). P's tangential velocity Aω and centripetal acceleration Aω² are shown; their x-components are the velocity and acceleration of Q.",
          "provenance": {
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
      "id": "shm-force",
      "heading": "Force law for SHM",
      "body": "From a = −ω²x and Newton's second law, the net force on a particle of mass m in SHM is\n\n  F = ma = −mω²x = −kx, with k = mω².\n\nSHM is the motion of a particle under a restoring force proportional to its displacement from equilibrium. Conversely, whenever a body's equation of motion can be written as\n\n  d²x/dt² = −ω²x (ω² a positive constant),\n\nthe body executes SHM with angular frequency ω and period T = 2π/ω. This is the practical test for SHM: write the restoring force (or torque) for a small displacement and compare it with −(constant) × (displacement).\n\nThe constant k is the force constant: ω = √(k/m), T = 2π√(m/k). Note that the period does not depend on the amplitude — SHM is isochronous.\n\nSmall oscillations. Near a minimum of potential energy U(x), the force is F = −dU/dx ≈ −U″(x₀)(x − x₀), so any stable equilibrium gives SHM for small displacements, with k = U″(x₀).",
      "points": [
        "SHM ⇔ F = −kx ⇔ a = −ω²x.",
        "ω = √(k/m); T independent of amplitude.",
        "Small oscillations about any stable equilibrium: k = U″(x₀)."
      ],
      "figures": [
        {
          "id": "fig-d04-spring-mass",
          "src": "/content/c11-oscillations/D04-spring-mass.svg",
          "alt": "A block on a smooth horizontal floor, attached to a wall by a spring. The block has been pulled a distance x to the right of its equilibrium position (dashed line); the spring pulls it back with force F = −kx, directed towards equilibrium.",
          "provenance": {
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
        "f-shm-defining"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "shm-energy",
      "heading": "Energy in SHM",
      "body": "The restoring force −kx is conservative, with potential energy U = ½kx² (taking U = 0 at equilibrium). The kinetic energy is K = ½mv² = ½mω²(A² − x²) = ½k(A² − x²). So the total mechanical energy is\n\n  E = K + U = ½kA² = ½mω²A²,\n\nconstant and proportional to the square of the amplitude. Energy passes back and forth between kinetic and potential forms (Fig. D03): at the mean position it is all kinetic; at the extremes it is all potential.\n\nAs functions of time, K = E sin²(ωt + φ) and U = E cos²(ωt + φ). Each oscillates at twice the frequency of the motion (period T/2), and the time-averages are ⟨K⟩ = ⟨U⟩ = E/2.\n\nK = U when ½k(A² − x²) = ½kx², i.e. at x = ±A/√2.\n\nDerivation — Total energy in SHM\n1. Potential energy: U = ∫₀ˣ kx′ dx′ = ½kx².\n2. Kinetic energy: v² = ω²(A² − x²), so K = ½mω²(A² − x²) = ½k(A² − x²) using k = mω².\n3. Total: E = ½k(A² − x²) + ½kx² = ½kA².\n4. E is independent of x and t: mechanical energy is conserved.\nResult: E = ½kA² = ½mω²A²; K = ½k(A² − x²), U = ½kx².",
      "points": [
        "E = ½kA² = ½mω²A² ∝ A².",
        "K = ½k(A² − x²); U = ½kx².",
        "K and U oscillate with period T/2; averages E/2 each.",
        "K = U at x = ±A/√2."
      ],
      "figures": [
        {
          "id": "fig-d03-energy",
          "src": "/content/c11-oscillations/D03-energy.svg",
          "alt": "Energy against displacement x from −A to +A. The potential energy U = ½kx² is an upward parabola, zero at the centre; the kinetic energy K = ½k(A² − x²) is a downward parabola, largest at the centre and zero at ±A; their sum, the total energy E = ½kA², is a horizontal line. The curves cross at x = ±A/√2, where K = U = E/2.",
          "provenance": {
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
        "f-shm-energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "spring-mass",
      "heading": "Spring–mass systems",
      "body": "A block of mass m on a smooth horizontal surface, attached to a spring of force constant k, feels F = −kx when displaced by x. So\n\n  T = 2π√(m/k), ν = (1/2π)√(k/m).\n\nVertical spring. Hanging the mass stretches the spring by x₀ = mg/k to a new equilibrium. Measuring displacement from this new equilibrium, gravity and the extra spring force combine to −kx, so the period is the same, T = 2π√(m/k) = 2π√(x₀/g).\n\nCombining springs (Fig. D08):\n- Parallel (both stretched by the same x): forces add, k = k₁ + k₂.\n- Series (same force in each): extensions add, 1/k = 1/k₁ + 1/k₂.\n- A block between two springs fixed to opposite walls: a displacement stretches one and compresses the other, so both forces act the same way — effectively parallel, k = k₁ + k₂.\n\nCutting a spring. k ∝ 1/(length): cutting a spring into n equal pieces gives each piece force constant nk.\n\nMass of the spring. A spring of mass m_s adds about m_s/3 to the oscillating mass: T ≈ 2π√((m + m_s/3)/k).\n\nDerivation — Vertical spring–mass system\n1. At equilibrium the spring is stretched by x₀: kx₀ = mg.\n2. Displace the mass a further x downward. Spring force upward = k(x₀ + x); weight downward = mg.\n3. Net force (taking down as positive) = mg − k(x₀ + x) = −kx.\n4. So a = −(k/m)x: SHM with T = 2π√(m/k), the same as for the horizontal spring.\nResult: Gravity shifts the equilibrium but does not change the period: T = 2π√(m/k).",
      "points": [
        "T = 2π√(m/k), independent of g and of amplitude.",
        "Parallel k₁ + k₂; series k₁k₂/(k₁ + k₂).",
        "Cut into n pieces: each nk."
      ],
      "figures": [
        {
          "id": "fig-d08-springs-combination",
          "src": "/content/c11-oscillations/D08-springs-combination.svg",
          "alt": "Three arrangements. Left: a mass hangs from a bar supported by two springs side by side (parallel), effective constant k₁ + k₂. Middle: a mass hangs from two springs joined end to end (series), with 1/k = 1/k₁ + 1/k₂. Right: a block on a smooth floor between two springs fixed to opposite walls; a displacement stretches one and compresses the other, so the effective constant is k₁ + k₂.",
          "provenance": {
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
        "f-spring-period",
        "f-springs"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "simple-pendulum",
      "heading": "The simple pendulum",
      "body": "A simple pendulum is a point mass (bob) m on a light, inextensible string of length L, swinging in a vertical plane. When the string makes an angle θ with the vertical, the tension acts along the string, and the component of the weight along the arc, mg sin θ, pulls the bob back towards the lowest point (Fig. D05).\n\nFor small angles (sin θ ≈ θ in radians, good to 1% up to about 14°), the motion is SHM with\n\n  T = 2π√(L/g).\n\nThe period depends only on L and g — not on the mass of the bob, and (for small swings) not on the amplitude. A seconds pendulum has T = 2 s, so L = g/π² ≈ 0.99 m.\n\nEffective g. In a frame with acceleration a₀, replace g by the effective gravity |g⃗ − a⃗₀|: in a lift accelerating upward g_eff = g + a₀ (T decreases); accelerating downward g_eff = g − a₀; in free fall g_eff = 0 and the pendulum does not oscillate. In a vehicle accelerating horizontally, g_eff = √(g² + a₀²).\n\nAt large amplitudes the period is slightly longer than 2π√(L/g).\n\nDerivation — Period of a simple pendulum\n1. Take torque about the point of suspension: the tension passes through it; the weight gives τ = −mgL sin θ.\n2. Moment of inertia of the bob: I = mL². So mL² d²θ/dt² = −mgL sin θ.\n3. For small θ, sin θ ≈ θ: d²θ/dt² = −(g/L)θ.\n4. This is SHM in θ with ω² = g/L, so T = 2π√(L/g).\nResult: T = 2π√(L/g) for small oscillations; independent of mass and amplitude.",
      "points": [
        "T = 2π√(L/g) (small angles).",
        "Independent of the bob's mass.",
        "Accelerating frame: use g_eff.",
        "Seconds pendulum: L ≈ 1 m."
      ],
      "figures": [
        {
          "id": "fig-d05-pendulum",
          "src": "/content/c11-oscillations/D05-pendulum.svg",
          "alt": "A simple pendulum of length L hanging from a fixed support, displaced by angle θ from the vertical. Forces on the bob: tension T along the string towards the support and weight mg downward. The weight is resolved into mg cos θ along the string (outward) and mg sin θ along the arc towards the lowest point, which is the restoring force.",
          "provenance": {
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
        "f-pendulum"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "other-oscillators",
      "heading": "Other oscillating systems",
      "body": "The method is always the same: displace the system slightly, write the restoring force or torque, and reduce it to a = −ω²x or α = −ω²θ.\n\nPhysical (compound) pendulum. A rigid body pivoted at a distance d from its centre of mass: τ = −mgd sin θ ≈ −mgdθ, and Iα = τ gives\n\n  T = 2π√(I/(mgd)),\n\nwhere I is the moment of inertia about the pivot. A uniform rod of length L pivoted at one end (I = mL²/3, d = L/2) has T = 2π√(2L/3g).\n\nTorsion pendulum. A disc on a wire twisted by θ feels a restoring torque −κθ: T = 2π√(I/κ).\n\nLiquid in a U-tube. A liquid column of total length L, displaced so one side rises by y, has an unbalanced weight of a column 2y high: T = 2π√(L/2g).\n\nFloating body. A cylinder floating upright with depth h submerged, pushed down by y, gets an extra buoyancy ρ_l gAy, giving T = 2π√(h/g).\n\nTunnel through the Earth. Inside a uniform Earth, gravity is proportional to the distance from the centre, F = −(mg/R)r, so a body dropped into a straight tunnel through the centre oscillates with T = 2π√(R/g) ≈ 84 minutes.",
      "points": [
        "Physical pendulum T = 2π√(I/mgd).",
        "Torsion T = 2π√(I/κ); U-tube T = 2π√(L/2g).",
        "Floating cylinder T = 2π√(h/g); Earth tunnel T = 2π√(R/g)."
      ],
      "formulaRefs": [
        "f-physical-pendulum"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "heading": "Superposition of SHMs",
      "body": "When a particle is subjected to two SHMs of the same frequency along the same line, x₁ = A₁ sin ωt and x₂ = A₂ sin(ωt + δ), the result is again SHM of the same frequency:\n\n  x = A sin(ωt + ε), with A = √(A₁² + A₂² + 2A₁A₂ cos δ), tan ε = A₂ sin δ/(A₁ + A₂ cos δ).\n\nThis is easiest to see with phasors: represent each SHM by a rotating vector of length equal to its amplitude; the resultant is their vector sum. In phase (δ = 0): A = A₁ + A₂. In antiphase (δ = π): A = |A₁ − A₂|. At δ = π/2: A = √(A₁² + A₂²).\n\nTwo perpendicular SHMs of the same frequency give, in general, an elliptical path (a straight line if they are in phase, a circle if the amplitudes are equal and δ = π/2).\n\nRecognising SHM in disguise. x = a sin ωt + b cos ωt is SHM of amplitude √(a² + b²). But x = sin²ωt = ½ − ½cos 2ωt is SHM about x = ½ with angular frequency 2ω, while x = sin ωt + sin 2ωt is periodic but not simple harmonic.",
      "points": [
        "A = √(A₁² + A₂² + 2A₁A₂ cos δ).",
        "Phasors add as vectors.",
        "a sin ωt + b cos ωt: amplitude √(a² + b²)."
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
      "id": "damped-oscillations",
      "heading": "Damped oscillations",
      "body": "Real oscillations die away because of friction and air resistance. For a damping force proportional to velocity, F_d = −bv, the equation of motion m d²x/dt² + b dx/dt + kx = 0 has (for light damping) the solution\n\n  x = A₀e^{−bt/2m} cos(ω′t + φ), with ω′ = √(k/m − b²/4m²).\n\nThe amplitude decays exponentially with time constant 2m/b (Fig. D06), and the oscillation is slightly slower than undamped (ω′ < ω₀). Since E ∝ A², the energy decays as e^{−bt/m}, twice as fast as the amplitude.\n\nIf damping is strong enough (b ≥ 2√(km)), the system does not oscillate at all. Critical damping returns it to equilibrium fastest without overshooting — the aim in the design of car shock absorbers and the needles of moving-coil meters.",
      "points": [
        "Amplitude ∝ e^{−bt/2m}; energy ∝ e^{−bt/m}.",
        "ω′ = √(ω₀² − b²/4m²) < ω₀.",
        "Critical damping: quickest return without oscillation."
      ],
      "figures": [
        {
          "id": "fig-d06-damped",
          "src": "/content/c11-oscillations/D06-damped.svg",
          "alt": "Displacement against time for a lightly damped oscillator. The oscillations keep a nearly constant period, but their amplitude shrinks exponentially, staying inside a dashed envelope ±A₀e^{−bt/2m}.",
          "provenance": {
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
        "f-damped"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "forced-oscillations",
      "heading": "Forced oscillations and resonance",
      "body": "A system with natural angular frequency ω₀ = √(k/m) can be driven by a periodic force F₀ cos ωt. After the initial (transient) motion dies away, the system oscillates at the driving frequency ω, not at ω₀, with amplitude\n\n  A = F₀/√((k − mω²)² + b²ω²).\n\nWhen ω is far from ω₀ the amplitude is small. As ω approaches ω₀, it rises sharply: this is resonance (Fig. D07). The lighter the damping, the higher and narrower the resonance peak; with no damping the amplitude would grow without limit.\n\nExamples: pushing a swing in time with its natural swings; a singer shattering a glass; tuning a radio (an electrical resonance, Chapter 23). Resonance can also be destructive: marching soldiers break step on bridges, and machines and buildings are designed so that their natural frequencies do not match likely driving frequencies.",
      "points": [
        "Steady state oscillates at the driving frequency.",
        "Resonance: amplitude largest near ω = ω₀.",
        "Less damping ⇒ taller, sharper peak."
      ],
      "figures": [
        {
          "id": "fig-d07-resonance",
          "src": "/content/c11-oscillations/D07-resonance.svg",
          "alt": "Steady-state amplitude of a driven oscillator against driving angular frequency ω, for three amounts of damping. Each curve peaks close to the natural frequency ω₀. The lightest damping gives the tallest, narrowest peak; heavier damping gives lower, broader peaks.",
          "provenance": {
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
    }
  ],
  "shortNotes": [
    {
      "id": "sn-001",
      "text": "T = 1/ν = 2π/ω; oscillation = periodic motion about stable equilibrium.",
      "ref": "periodic-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "x = A cos(ωt + φ); v = ±ω√(A² − x²); a = −ω²x.",
      "ref": "shm-kinematics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v_max = Aω (mean position); a_max = Aω² (extremes).",
      "ref": "shm-kinematics",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "SHM = projection of uniform circular motion; time = angle/ω.",
      "ref": "shm-circle",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "SHM ⇔ F = −kx; ω = √(k/m); T independent of A.",
      "ref": "shm-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E = ½kA²; K = ½k(A² − x²); U = ½kx².",
      "ref": "shm-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "K and U oscillate at 2ω; K = U at x = ±A/√2.",
      "ref": "shm-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spring: T = 2π√(m/k), same horizontal or vertical.",
      "ref": "spring-mass",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Parallel k₁ + k₂; series k₁k₂/(k₁ + k₂); cut in n: nk.",
      "ref": "spring-mass",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pendulum: T = 2π√(L/g); accelerating frame: g_eff.",
      "ref": "simple-pendulum",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Physical pendulum T = 2π√(I/mgd); U-tube 2π√(L/2g).",
      "ref": "other-oscillators",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "A = √(A₁² + A₂² + 2A₁A₂ cos δ).",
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
      "id": "sn-013",
      "text": "Damped: A ∝ e^{−bt/2m}; E ∝ e^{−bt/m}.",
      "ref": "damped-oscillations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Forced: oscillates at driving ω; resonance near ω₀.",
      "ref": "forced-oscillations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Critical damping: fastest return without overshoot (shock absorbers).",
      "ref": "damped-oscillations",
      "provenance": {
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
      "id": "f-period-frequency",
      "label": "Period, frequency, angular frequency",
      "expression": "T = 1/ν = 2π/ω",
      "variables": [
        {
          "symbol": "T",
          "name": "period",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "ν",
          "name": "frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "ω",
          "name": "angular frequency",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "any periodic motion"
      ],
      "derivedFrom": "Definitions",
      "commonMistakes": [
        "confusing ν (Hz) with ω (rad s⁻¹)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-shm-displacement",
      "label": "SHM displacement",
      "expression": "x = A cos(ωt + φ)",
      "variables": [
        {
          "symbol": "A",
          "name": "amplitude",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "φ",
          "name": "phase constant",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "SHM about x = 0"
      ],
      "derivedFrom": "Solution of a = −ω²x",
      "commonMistakes": [
        "using degrees inside ωt when ω is in rad s⁻¹"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-shm-velocity",
      "label": "SHM velocity and acceleration",
      "expression": "v = −Aω sin(ωt + φ) = ±ω√(A² − x²); a = −ω²x",
      "variables": [
        {
          "symbol": "v",
          "name": "velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "a",
          "name": "acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "SHM"
      ],
      "derivedFrom": "Differentiate x(t)",
      "commonMistakes": [
        "putting the maximum speed at the extremes"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-shm-defining",
      "label": "Force law for SHM",
      "expression": "F = −kx; a = −ω²x; ω = √(k/m)",
      "variables": [
        {
          "symbol": "k",
          "name": "force constant",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        },
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "restoring force ∝ displacement"
      ],
      "derivedFrom": "Newton's second law with a = −ω²x",
      "commonMistakes": [
        "omitting the minus sign (restoring)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-shm-energy",
      "label": "Energy in SHM",
      "expression": "E = ½kA² = ½mω²A²; K = ½k(A² − x²); U = ½kx²",
      "variables": [
        {
          "symbol": "E",
          "name": "total mechanical energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "undamped SHM"
      ],
      "derivedFrom": "U = ∫kx dx; K = ½mv²",
      "commonMistakes": [
        "thinking E depends on x"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-spring-period",
      "label": "Spring–mass period",
      "expression": "T = 2π√(m/k)",
      "variables": [
        {
          "symbol": "k",
          "name": "spring constant",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        }
      ],
      "conditions": [
        "light spring; horizontal or vertical"
      ],
      "derivedFrom": "ω = √(k/m)",
      "commonMistakes": [
        "thinking the period depends on g or amplitude"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-springs",
      "label": "Combining springs",
      "expression": "parallel: k = k₁ + k₂; series: 1/k = 1/k₁ + 1/k₂",
      "variables": [
        {
          "symbol": "k₁, k₂",
          "name": "spring constants",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        }
      ],
      "conditions": [
        "light springs"
      ],
      "derivedFrom": "Equal extension (parallel) or equal force (series)",
      "commonMistakes": [
        "swapping the series and parallel rules (they are the reverse of resistors)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pendulum",
      "label": "Simple pendulum",
      "expression": "T = 2π√(L/g); accelerating frame: g → g_eff",
      "variables": [
        {
          "symbol": "L",
          "name": "length to the bob's centre",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "g",
          "name": "acceleration due to gravity",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "small angles (θ ≲ 10–15°)"
      ],
      "derivedFrom": "Torque −mgL sin θ ≈ −mgLθ",
      "commonMistakes": [
        "including the bob's mass",
        "using g − a for an upward-accelerating lift"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-physical-pendulum",
      "label": "Physical pendulum",
      "expression": "T = 2π√(I/(mgd)); torsion: T = 2π√(I/κ)",
      "variables": [
        {
          "symbol": "I",
          "name": "moment of inertia about the pivot",
          "unit": "kg m²",
          "dimension": "[M L2]"
        },
        {
          "symbol": "d",
          "name": "pivot-to-centre-of-mass distance",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "small angles"
      ],
      "derivedFrom": "Iα = −mgd θ",
      "commonMistakes": [
        "using I about the centre of mass instead of the pivot"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "label": "Superposition of parallel SHMs",
      "expression": "A = √(A₁² + A₂² + 2A₁A₂ cos δ)",
      "variables": [
        {
          "symbol": "δ",
          "name": "phase difference",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "same frequency, same line"
      ],
      "derivedFrom": "Phasor addition",
      "commonMistakes": [
        "adding amplitudes directly when out of phase"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-damped",
      "label": "Damped oscillation",
      "expression": "x = A₀e^{−bt/2m} cos(ω′t + φ); ω′ = √(k/m − b²/4m²)",
      "variables": [
        {
          "symbol": "b",
          "name": "damping constant",
          "unit": "kg s⁻¹",
          "dimension": "[M T-1]"
        }
      ],
      "conditions": [
        "light damping, F_d = −bv"
      ],
      "derivedFrom": "m ẍ + b ẋ + kx = 0",
      "commonMistakes": [
        "using the same decay constant for amplitude and energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "label": "Forced oscillation amplitude",
      "expression": "A = F₀/√((k − mω²)² + b²ω²)",
      "variables": [
        {
          "symbol": "F₀",
          "name": "driving-force amplitude",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "ω",
          "name": "driving angular frequency",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "steady state"
      ],
      "derivedFrom": "m ẍ + b ẋ + kx = F₀ cos ωt",
      "commonMistakes": [
        "thinking the system oscillates at ω₀ when driven"
      ],
      "provenance": {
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
      "id": "g-shm",
      "title": "G1 — Describing SHM",
      "formulaIds": [
        "f-period-frequency",
        "f-shm-displacement",
        "f-shm-velocity",
        "f-shm-defining"
      ]
    },
    {
      "id": "g-energy",
      "title": "G2 — Energy, springs and pendulums",
      "formulaIds": [
        "f-shm-energy",
        "f-spring-period",
        "f-springs",
        "f-pendulum",
        "f-physical-pendulum"
      ]
    },
    {
      "id": "g-damped",
      "title": "G3 — Superposition, damping, resonance",
      "formulaIds": [
        "f-superposition",
        "f-damped",
        "f-resonance"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-period-frequency",
    "f-shm-displacement",
    "f-shm-velocity",
    "f-shm-defining",
    "f-shm-energy",
    "f-spring-period",
    "f-pendulum"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A particle moves according to x = 0.05 cos(4πt + π/3), with x in metres and t in seconds. Find its amplitude, angular frequency, frequency and period.",
      "steps": [
        "Given: x = 0.05 cos(4πt + π/3)",
        "Required: A, ω, ν, T",
        "Principle: Compare with x = A cos(ωt + φ). — Each constant has a fixed place in the standard form.",
        "A = 0.05 m; ω = 4π rad s⁻¹; φ = π/3.",
        "ν = ω/2π = 2 Hz; T = 1/ν = 0.5 s.",
        "Alternative: T = 2π/ω = 2π/4π = 0.5 s directly.",
        "Trap: Reading 4π as the frequency in Hz."
      ],
      "answer": "0.5 s (period); A = 0.05 m, ν = 2 Hz",
      "answerUnit": "s",
      "formulaRefs": [
        "f-shm-displacement",
        "f-period-frequency"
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
      "problem": "A body executes SHM with amplitude 4 cm and period 0.2 s. Find its maximum speed and maximum acceleration.",
      "steps": [
        "Given: A = 0.04 m; T = 0.2 s",
        "Required: v_max, a_max",
        "Principle: v_max = Aω; a_max = Aω². — Both follow from x = A cos(ωt + φ).",
        "ω = 2π/T = 10π ≈ 31.4 rad s⁻¹.",
        "v_max = 0.04 × 31.4 ≈ 1.26 m s⁻¹.",
        "a_max = 0.04 × (31.4)² ≈ 39.5 m s⁻².",
        "Alternative: a_max = v_max × ω.",
        "Trap: Using ν instead of ω."
      ],
      "answer": "1.26 m s⁻¹; a_max ≈ 39.5 m s⁻²",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-shm-velocity"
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
      "problem": "In SHM of amplitude 10 cm and angular frequency 5 rad s⁻¹, find the speed when the displacement is 6 cm.",
      "steps": [
        "Given: A = 0.10 m; ω = 5 rad s⁻¹; x = 0.06 m",
        "Required: v",
        "Principle: v = ω√(A² − x²). — Time-free form of the SHM velocity.",
        "√(0.10² − 0.06²) = √(0.0064) = 0.08 m.",
        "v = 5 × 0.08 = 0.40 m s⁻¹.",
        "Alternative: Energy: ½mv² = ½mω²(A² − x²) — the same equation.",
        "Trap: Computing ω(A − x) = 0.2 m s⁻¹."
      ],
      "answer": "0.40 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-shm-velocity"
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
      "level": "jee-main",
      "problem": "A particle in SHM has period 1.2 s. Find the shortest time it takes to move from the mean position to half the amplitude.",
      "steps": [
        "Given: T = 1.2 s; x: 0 → A/2",
        "Required: t",
        "Principle: Reference circle: t = (angle swept)/ω. — x = A sin ωt from the mean position.",
        "A/2 = A sin ωt ⇒ ωt = π/6.",
        "t = (π/6)/(2π/T) = T/12 = 0.1 s.",
        "Alternative: From A/2 to A takes T/4 − T/12 = T/6 = 0.2 s: the particle is slower near the extreme.",
        "Trap: Assuming half the distance takes half of T/4 (0.15 s)."
      ],
      "answer": "0.1 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-shm-displacement"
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
      "problem": "A 0.5 kg block on a smooth horizontal surface is attached to a spring of force constant 200 N m⁻¹. Find the period of its oscillations.",
      "steps": [
        "Given: m = 0.5 kg; k = 200 N m⁻¹",
        "Required: T",
        "Principle: T = 2π√(m/k). — Restoring force −kx gives SHM.",
        "√(m/k) = √(0.5/200) = 0.05 s.",
        "T = 2π × 0.05 ≈ 0.314 s.",
        "Alternative: ω = √(k/m) = 20 rad s⁻¹, T = 2π/20.",
        "Trap: Writing 2π√(k/m)."
      ],
      "answer": "0.314 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-spring-period",
        "f-shm-defining"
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
      "problem": "A 0.2 kg mass oscillates on a spring (k = 80 N m⁻¹) with amplitude 5 cm. Find its total energy, and its kinetic energy when x = 3 cm.",
      "steps": [
        "Given: k = 80 N m⁻¹; A = 0.05 m; x = 0.03 m",
        "Required: E, K",
        "Principle: E = ½kA²; K = ½k(A² − x²). — Energy is conserved in SHM.",
        "E = ½ × 80 × 0.05² = 0.1 J.",
        "U = ½ × 80 × 0.03² = 0.036 J ⇒ K = 0.1 − 0.036 = 0.064 J.",
        "Alternative: K = ½ × 80 × (0.0025 − 0.0009) = 0.064 J.",
        "Trap: Using x in cm."
      ],
      "answer": "0.1 J; K = 0.064 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-shm-energy"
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
      "problem": "At what displacement, as a fraction of the amplitude, are the kinetic and potential energies of a particle in SHM equal?",
      "steps": [
        "Given: K = U",
        "Required: x/A",
        "Principle: K = ½k(A² − x²), U = ½kx². — Equal halves of the constant total energy.",
        "½k(A² − x²) = ½kx² ⇒ A² = 2x².",
        "x = A/√2 ≈ 0.707A.",
        "Alternative: Each is E/2, and U = ½kx² = ¼kA² ⇒ x² = A²/2.",
        "Trap: Answering x = A/2 (where U = E/4)."
      ],
      "answer": "0.707 (x = A/√2)",
      "answerUnit": "—",
      "formulaRefs": [
        "f-shm-energy"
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
      "problem": "Find the period of a simple pendulum 1.0 m long at a place where g = 9.8 m s⁻². What length gives a period of exactly 2 s?",
      "steps": [
        "Given: L = 1.0 m; g = 9.8 m s⁻²",
        "Required: T, L₂",
        "Principle: T = 2π√(L/g). — Small oscillations of a pendulum are SHM.",
        "T = 2π√(1.0/9.8) = 2π × 0.3194 ≈ 2.01 s.",
        "For T = 2 s: L = gT²/4π² = 9.8 × 4/39.48 ≈ 0.993 m.",
        "Alternative: Since g ≈ π², T ≈ 2√L — a metre-long pendulum beats seconds.",
        "Trap: Including the mass of the bob."
      ],
      "answer": "2.01 s; L ≈ 0.993 m for T = 2 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-pendulum"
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
      "problem": "A pendulum has period 2.0 s at rest. Find its period in a lift accelerating upward at g/3.",
      "steps": [
        "Given: T₀ = 2.0 s; a = g/3 upward",
        "Required: T",
        "Principle: T ∝ 1/√g_eff; g_eff = g + a for upward acceleration. — In the lift's frame, a pseudo-force mg/3 acts downward.",
        "g_eff = g + g/3 = 4g/3.",
        "T = T₀√(g/g_eff) = 2.0 × √(3/4) ≈ 1.73 s.",
        "Alternative: Accelerating downward at g/3 would give T = 2√(3/2) ≈ 2.45 s.",
        "Trap: Using g − a for upward acceleration."
      ],
      "answer": "1.73 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-pendulum"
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
      "problem": "Two springs of constants 300 N m⁻¹ and 600 N m⁻¹ support a 2 kg mass. Find the period when they are joined (a) in parallel, (b) in series.",
      "steps": [
        "Given: k₁ = 300 N m⁻¹; k₂ = 600 N m⁻¹; m = 2 kg",
        "Required: T_parallel, T_series",
        "Principle: Parallel k₁ + k₂; series k₁k₂/(k₁ + k₂). — Same extension (parallel) or same force (series).",
        "(a) k = 900 N m⁻¹: T = 2π√(2/900) ≈ 0.296 s.",
        "(b) k = 300 × 600/900 = 200 N m⁻¹: T = 2π√(2/200) ≈ 0.628 s.",
        "Alternative: Ratio T_s/T_p = √(900/200) ≈ 2.12.",
        "Trap: Using the resistor rules (which are the other way round)."
      ],
      "answer": "0.296 s (parallel); 0.628 s (series)",
      "answerUnit": "s",
      "formulaRefs": [
        "f-springs",
        "f-spring-period"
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
      "problem": "A mass hung from a spring stretches it by 2.45 cm at equilibrium. Find the period of its vertical oscillations. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: x₀ = 0.0245 m",
        "Required: T",
        "Principle: kx₀ = mg ⇒ m/k = x₀/g. — The mass and k are not needed separately.",
        "T = 2π√(x₀/g) = 2π√(0.0245/9.8) = 2π × 0.05.",
        "T ≈ 0.314 s.",
        "Alternative: Same as a pendulum of length 2.45 cm.",
        "Trap: Thinking vertical oscillations depend on g in addition to m/k."
      ],
      "answer": "0.314 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-spring-period"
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
      "problem": "A block on a spring (ω = 10 rad s⁻¹) is released from x = 3 cm with an initial speed of 0.4 m s⁻¹. Find the amplitude.",
      "steps": [
        "Given: x₀ = 0.03 m; v₀ = 0.4 m s⁻¹; ω = 10 rad s⁻¹",
        "Required: A",
        "Principle: A = √(x₀² + (v₀/ω)²). — Energy at the start = ½kA².",
        "v₀/ω = 0.04 m.",
        "A = √(0.03² + 0.04²) = 0.05 m = 5 cm.",
        "Alternative: ½mv₀² + ½kx₀² = ½kA² gives the same.",
        "Trap: Taking the release point as the amplitude."
      ],
      "answer": "0.05 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-shm-displacement",
        "f-shm-energy"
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
      "level": "jee-advanced",
      "problem": "A uniform rod 1.5 m long swings about a horizontal axis through one end. Find the period of small oscillations and the length of the equivalent simple pendulum. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: L = 1.5 m; I = mL²/3; d = L/2",
        "Required: T, L_eq",
        "Principle: T = 2π√(I/mgd). — Rigid body pivoted off its centre of mass.",
        "I/(md) = (L²/3)/(L/2) = 2L/3 = 1.0 m.",
        "T = 2π√(1.0/9.8) ≈ 2.01 s; the equivalent simple pendulum is 1.0 m long.",
        "Alternative: Torque −mg(L/2)θ = (mL²/3)α ⇒ ω² = 3g/2L.",
        "Trap: Using I about the centre, mL²/12."
      ],
      "answer": "2.01 s; L_eq = 2L/3 = 1.0 m",
      "answerUnit": "s",
      "formulaRefs": [
        "f-physical-pendulum"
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
      "problem": "A U-tube contains a liquid column of total length 40 cm. The liquid is displaced and released. Find the period of its oscillations. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: L = 0.40 m",
        "Required: T",
        "Principle: Restoring force = weight of a 2y column. — Displacing one side by y makes a 2y level difference.",
        "F = −(2ρAg)y and mass = ρAL ⇒ ω² = 2g/L.",
        "T = 2π√(L/2g) = 2π√(0.40/19.6) ≈ 0.898 s.",
        "Alternative: Independent of density and cross-section.",
        "Trap: Using a level difference of y instead of 2y."
      ],
      "answer": "0.898 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-physical-pendulum",
        "f-shm-defining"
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
      "level": "jee-main",
      "problem": "Find the amplitude of the motion x = 3 sin ωt + 4 cos ωt (in cm), and of x = 3 sin ωt + 4 sin(ωt + π/3).",
      "steps": [
        "Given: A₁ = 3 cm, A₂ = 4 cm",
        "Required: A in each case",
        "Principle: A = √(A₁² + A₂² + 2A₁A₂ cos δ). — Same frequency, same line ⇒ phasor addition.",
        "First: cos ωt = sin(ωt + π/2), so δ = π/2: A = √(9 + 16) = 5 cm.",
        "Second: δ = π/3: A = √(9 + 16 + 2 × 12 × 0.5) = √37 ≈ 6.08 cm.",
        "Alternative: Phasors at right angles: 3-4-5 triangle.",
        "Trap: Adding amplitudes directly (7 cm)."
      ],
      "answer": "5 cm; √37 ≈ 6.08 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-superposition"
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
      "problem": "A lightly damped oscillator loses half its amplitude in 10 s. How long does it take to lose half its energy?",
      "steps": [
        "Given: A ∝ e^{−bt/2m}; A halves in 10 s",
        "Required: t for E to halve",
        "Principle: E ∝ A² ∝ e^{−bt/m}. — Energy decays twice as fast as amplitude.",
        "e^{−b(10)/2m} = ½ ⇒ b/2m = ln 2/10.",
        "E halves when e^{−bt/m} = ½ ⇒ t = ln 2/(b/m) = 10/2 = 5 s.",
        "Alternative: When A falls to A/√2, E falls to E/2: half the time of a halving.",
        "Trap: Assuming energy also halves in 10 s."
      ],
      "answer": "5 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-damped"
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
      "problem": "A 1 kg block on a smooth floor sits between two springs (k₁ = 40 N m⁻¹, k₂ = 60 N m⁻¹) attached to walls on either side, both unstretched. It is struck so that it starts from equilibrium at 0.5 m s⁻¹. Find the period, the amplitude and the maximum force on the block.",
      "steps": [
        "Given: m = 1 kg; k₁ + k₂ = 100 N m⁻¹; v₀ = 0.5 m s⁻¹ at x = 0",
        "Required: T, A, F_max",
        "Principle: Effective k = k₁ + k₂; v_max = Aω. — Both springs push the block back towards equilibrium.",
        "k = 100 N m⁻¹ ⇒ ω = √(100/1) = 10 rad s⁻¹; T = 2π/10 ≈ 0.628 s.",
        "Starting at x = 0, v₀ is the maximum speed: A = v₀/ω = 0.05 m.",
        "F_max = kA = 100 × 0.05 = 5 N (at the extremes).",
        "Alternative: Energy: ½mv₀² = ½kA² ⇒ A = v₀√(m/k).",
        "Trap: Treating the two springs as in series."
      ],
      "answer": "0.628 s; A = 0.05 m; F_max = 5 N",
      "answerUnit": "s",
      "formulaRefs": [
        "f-springs",
        "f-spring-period",
        "f-shm-velocity"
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
      "question": "A particle executes SHM when its acceleration is",
      "options": [
        "proportional to its velocity",
        "proportional to the square of its displacement",
        "proportional to its displacement from equilibrium and directed towards equilibrium",
        "constant in magnitude and direction"
      ],
      "correctIndex": 2,
      "solution": "SHM is defined by a = −ω²x: the acceleration is proportional to the displacement and always points back towards the mean position.",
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
      "question": "A particle in SHM has amplitude 0.1 m and angular frequency 20 rad s⁻¹. Its maximum speed is",
      "options": [
        "0.5 m s⁻¹",
        "40 m s⁻¹",
        "200 m s⁻¹",
        "2 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v_max = Aω = 0.1 × 20 = 2 m s⁻¹, reached at the mean position.",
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
      "question": "In SHM, the phase difference between displacement and acceleration is",
      "options": [
        "π",
        "π/2",
        "0",
        "π/4"
      ],
      "correctIndex": 0,
      "solution": "a = −ω²x: the acceleration always points opposite to the displacement, i.e. they differ in phase by π.",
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
      "question": "The mass attached to a spring is made four times as large. The period of oscillation becomes",
      "options": [
        "unchanged",
        "2 times",
        "4 times",
        "half"
      ],
      "correctIndex": 1,
      "solution": "T = 2π√(m/k) ∝ √m: √4 = 2, so the period doubles.",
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
      "question": "The length of a simple pendulum is increased by 21%. Its period increases by",
      "options": [
        "42%",
        "4.6%",
        "10%",
        "21%"
      ],
      "correctIndex": 2,
      "solution": "T ∝ √L: √1.21 = 1.1, an increase of 10%.",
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
      "question": "If the amplitude of a simple harmonic oscillator is doubled, its total energy becomes",
      "options": [
        "2 times",
        "unchanged",
        "half",
        "4 times"
      ],
      "correctIndex": 3,
      "solution": "E = ½kA² ∝ A²: doubling A multiplies E by 4. (The period is unchanged.)",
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
      "question": "Assertion (A): The period of a simple pendulum does not depend on the mass of its bob.\n\nReason (R): Both the restoring force and the inertia of the bob are proportional to its mass.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Restoring force mg sin θ and inertia m both scale with m, so m cancels from a = −(g/L)x. Both true; the reason explains the assertion.",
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
      "question": "A particle in SHM has amplitude 5 cm and ω = 4 rad s⁻¹. Its speed at x = 3 cm is",
      "options": [
        "12 cm s⁻¹",
        "16 cm s⁻¹",
        "20 cm s⁻¹",
        "8 cm s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "v = ω√(A² − x²) = 4 × √(25 − 9) = 4 × 4 = 16 cm s⁻¹.",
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
      "question": "A spring of force constant k is cut into two equal halves. The force constant of each half is",
      "options": [
        "k",
        "4k",
        "2k",
        "k/2"
      ],
      "correctIndex": 2,
      "solution": "k ∝ 1/length: each half stretches half as much under the same force, so its constant is 2k.",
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
      "question": "A pendulum clock is placed in a lift that falls freely. The pendulum",
      "options": [
        "oscillates with a shorter period",
        "oscillates with a longer period",
        "oscillates with the same period",
        "stops oscillating"
      ],
      "correctIndex": 3,
      "solution": "In free fall g_eff = g − g = 0, so there is no restoring force and T = 2π√(L/0) is infinite: the pendulum does not oscillate.",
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
      "question": "Statement I: In SHM, the speed is maximum at the mean position.\nStatement II: In SHM, the acceleration is maximum at the mean position.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "v = ω√(A² − x²) is largest at x = 0: I is true. a = −ω²x is zero at x = 0 and largest at the extremes: II is false.",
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
      "question": "A particle executes SHM with frequency ν. Its kinetic energy oscillates with frequency",
      "options": [
        "4ν",
        "2ν",
        "ν",
        "ν/2"
      ],
      "correctIndex": 1,
      "solution": "K = E sin²(ωt + φ) = (E/2)[1 − cos 2(ωt + φ)], which repeats at 2ω, i.e. frequency 2ν.",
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
      "question": "Two springs of constants 100 N m⁻¹ and 300 N m⁻¹ are connected in series. Their effective constant is",
      "options": [
        "75 N m⁻¹",
        "400 N m⁻¹",
        "200 N m⁻¹",
        "150 N m⁻¹"
      ],
      "correctIndex": 0,
      "solution": "1/k = 1/100 + 1/300 = 4/300 ⇒ k = 75 N m⁻¹ (less than either spring).",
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
      "question": "Assertion (A): In SHM the total mechanical energy is the same at every position.\n\nReason (R): In SHM the kinetic energy is the same at every position.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "E = ½kA² is constant (assertion true). K = ½k(A² − x²) varies with x, being maximum at the centre and zero at the extremes, so the reason is false.",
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
      "question": "When the displacement of a particle in SHM is half its amplitude, the fraction of its total energy that is kinetic is",
      "options": [
        "1/2",
        "1/√2",
        "3/4",
        "1/4"
      ],
      "correctIndex": 2,
      "solution": "U = ½k(A/2)² = E/4, so K = E − E/4 = 3E/4.",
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
      "question": "Which of these is periodic but NOT oscillatory?",
      "options": [
        "a swinging pendulum",
        "a vibrating guitar string",
        "the motion of the Earth round the Sun",
        "a mass bouncing on a spring"
      ],
      "correctIndex": 2,
      "solution": "The orbit repeats every year but has no equilibrium position about which the Earth moves to and fro; the other three oscillate about equilibrium.",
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
      "question": "A seconds pendulum has a period of",
      "options": [
        "2 s",
        "1 s",
        "0.5 s",
        "60 s"
      ],
      "correctIndex": 0,
      "solution": "A seconds pendulum takes 1 s for each swing from one side to the other, so a full oscillation takes 2 s (L ≈ 0.99 m).",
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
      "question": "Which of these displacement functions represents SHM?",
      "options": [
        "x = 2 sin ωt + 3 cos ωt",
        "x = sin ωt + sin 2ωt",
        "x = e^{−ωt}",
        "x = ωt sin ωt"
      ],
      "correctIndex": 0,
      "solution": "a sin ωt + b cos ωt is a single sinusoid of amplitude √13 at frequency ω. The others either contain two frequencies, never return, or have a growing amplitude.",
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
      "question": "A simple pendulum of period T hangs in a car accelerating horizontally at a = g. Its period becomes",
      "options": [
        "about 0.71T",
        "about 1.41T",
        "T",
        "about 0.84T"
      ],
      "correctIndex": 3,
      "solution": "g_eff = √(g² + a²) = √2 g. T ∝ 1/√g_eff ⇒ T′ = T/√(√2) = T/1.189 ≈ 0.84T.",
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
      "question": "Assertion (A): A mass on a vertical spring oscillates with the same period as on a horizontal spring of the same force constant.\n\nReason (R): Gravity only shifts the equilibrium position; the net restoring force about the new equilibrium is still −kx.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With x measured from the stretched equilibrium, mg − k(x₀ + x) = −kx. Both true; the reason explains the assertion.",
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
      "question": "Two SHMs x₁ = 4 sin ωt and x₂ = 4 sin(ωt + 2π/3) (in cm) act along the same line. The amplitude of the resultant motion is",
      "options": [
        "4 cm",
        "8 cm",
        "0",
        "4√3 cm"
      ],
      "correctIndex": 0,
      "solution": "A = √(16 + 16 + 32 cos 120°) = √(32 − 16) = 4 cm.",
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
      "question": "Statement I: In the steady state, a driven oscillator vibrates at the frequency of the driving force.\nStatement II: At resonance, reducing the damping reduces the amplitude.",
      "options": [
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "After the transient dies out, the motion follows the driving frequency: I is true. Less damping makes the resonance peak taller, not lower: II is false.",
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
      "question": "The motion x = 3 sin² ωt is",
      "options": [
        "SHM about x = 0 with angular frequency ω",
        "periodic but not SHM",
        "not periodic",
        "SHM about x = 1.5 with angular frequency 2ω"
      ],
      "correctIndex": 3,
      "solution": "3 sin² ωt = 1.5 − 1.5 cos 2ωt: SHM of amplitude 1.5 about x = 1.5, with angular frequency 2ω.",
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
      "question": "A particle moves in the potential U(x) = 2x² − 8x + 5 (SI units), and has mass 1 kg. The angular frequency of small oscillations about equilibrium is",
      "options": [
        "√2 rad s⁻¹",
        "8 rad s⁻¹",
        "2 rad s⁻¹",
        "4 rad s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "Equilibrium at U′ = 4x − 8 = 0 ⇒ x = 2. k = U″ = 4 N m⁻¹; ω = √(k/m) = 2 rad s⁻¹.",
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
      "question": "Assertion (A): A pendulum clock that keeps correct time at sea level loses time at the top of a mountain.\n\nReason (R): The period of a pendulum is proportional to the square root of g.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "At altitude g is smaller, so T = 2π√(L/g) is longer and the clock runs slow (assertion true). T ∝ 1/√g, not √g, so the reason is false.",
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
      "id": "exp-pendulum-g",
      "title": "Determining g with a simple pendulum",
      "aim": "Find the acceleration due to gravity from the period of a simple pendulum at several lengths.",
      "method": [
        "Suspend a small heavy bob on a light thread from a rigid clamp; measure the length L from the point of suspension to the centre of the bob.",
        "Displace the bob by a small angle (under about 10°) and release it without pushing.",
        "Time 20 oscillations, starting the count at the lowest point; repeat and average, then find T.",
        "Repeat for 5–6 lengths and plot T² against L; the graph is a straight line through the origin.",
        "g = 4π²/(slope). Precautions: keep the amplitude small; avoid conical swinging; use a fiducial mark at the lowest point."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-spring-constant",
      "title": "Spring constant from oscillations",
      "aim": "Find the force constant of a helical spring by timing the oscillations of masses hung from it.",
      "method": [
        "Hang the spring from a rigid support and attach a hanger.",
        "Add a known mass m, pull it down slightly and release; time 20 oscillations to find T.",
        "Repeat for several masses and plot T² against m.",
        "The slope equals 4π²/k, so k = 4π²/slope; the intercept on the m-axis is about −m_s/3.",
        "Precautions: small vertical oscillations; no sideways swinging; do not overstretch the spring."
      ],
      "provenance": {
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
      "text": "Periodic vs oscillatory motion; T, ν, ω.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "x, v, a in SHM; phase relations.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Reference circle.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Force law; identifying SHM.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Energy in SHM (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spring–mass, vertical spring (derivation), combinations.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Simple pendulum (derivation); effective g.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Physical pendulum, U-tube, floating body.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Superposition of SHMs.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Damped oscillations (qualitative).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Forced oscillations and resonance.",
      "provenance": {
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

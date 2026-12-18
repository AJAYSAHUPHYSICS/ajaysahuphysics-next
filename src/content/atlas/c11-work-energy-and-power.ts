// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11WorkEnergyAndPower: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-work-energy-and-power",
  "cls": "11",
  "slug": "work-energy-and-power",
  "title": "Work, Energy and Power",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 5 Work, Energy and Power (rationalised)",
    "neetUnit": "Unit 4 Work, Energy and Power",
    "jeeMainUnit": "Unit 4 Work, Energy and Power",
    "jeeAdvancedArea": "Mechanics — kinetic and potential energy, work and power, conservation of energy and momentum, elastic and inelastic collisions",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Newton's laws tell us how forces change velocity from instant to instant. Very often, however, we only want to connect a body's speed at one place with its speed at another, without following every detail in between. The ideas of work and energy do exactly this. This chapter defines work done by constant and variable forces, proves the work–energy theorem, introduces potential energy for conservative forces, establishes conservation of mechanical energy, defines power, and applies these ideas to motion in a vertical circle and to collisions.",
    "learningOutcomes": [
      "Calculate the work done by constant and variable forces, including from an F–x graph.",
      "State and derive the work–energy theorem and apply it to problems with several forces.",
      "Distinguish conservative and non-conservative forces and define potential energy.",
      "Derive the potential energy of a spring and use F = −dU/dx.",
      "Apply conservation of mechanical energy, and the generalised energy equation when friction acts.",
      "Interpret potential-energy curves: turning points and stable, unstable and neutral equilibrium.",
      "Define power, use P = F⃗·v⃗ and convert between energy and power units.",
      "Analyse motion in a vertical circle, including the minimum speed conditions.",
      "Analyse elastic and inelastic collisions in one and two dimensions using the coefficient of restitution."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-work-energy",
      "title": "Work and Energy",
      "sectionIds": [
        "work-constant",
        "work-variable",
        "work-energy-theorem",
        "conservative-forces",
        "gravity-pe",
        "spring-pe",
        "energy-conservation",
        "potential-curves",
        "power"
      ]
    },
    {
      "id": "part-applications",
      "title": "Vertical Circle and Collisions",
      "sectionIds": [
        "vertical-circle",
        "collisions-1d",
        "collisions-2d"
      ]
    }
  ],
  "notes": [
    {
      "id": "work-constant",
      "heading": "Work done by a constant force",
      "body": "In physics, work is done on a body when a force acts on it and the point of application moves with a component along the force. For a constant force F⃗ and a displacement d⃗,\n\n  W = F⃗·d⃗ = F d cos θ,\n\nwhere θ is the angle between the force and the displacement. Work is a scalar; its SI unit is the joule (1 J = 1 N m, dimensions M L² T⁻²).\n\nSign of work.\n- 0 ≤ θ < 90°: W > 0 (the force helps the motion — e.g. gravity on a falling ball).\n- θ = 90°: W = 0 (the force is perpendicular to the motion — e.g. the normal force on a block sliding on a level floor, or the tension in a string whirling a stone in a horizontal circle).\n- 90° < θ ≤ 180°: W < 0 (the force opposes the motion — e.g. kinetic friction on a sliding block).\n\nNo displacement, no work. A person holding a heavy suitcase still does no mechanical work on it, though their muscles tire (the effort goes into internal processes in the body). A person carrying the suitcase along a level corridor at constant velocity also does (ideally) no work on it, because the supporting force is vertical while the displacement is horizontal.\n\nSeveral forces. The work done by each force is calculated separately; the net work is their algebraic sum, which equals the work done by the net force.\n\nFrame dependence. Displacement depends on the frame of reference, so the work done by a force can be different in different frames. The work–energy theorem holds in every inertial frame.",
      "points": [
        "W = F d cos θ = F⃗·d⃗ — a scalar, in joules.",
        "Positive when the force helps the motion, negative when it opposes, zero when perpendicular.",
        "Normal force on a body sliding on a fixed surface does no work.",
        "Net work = sum of works by all forces = work by the net force."
      ],
      "figures": [
        {
          "id": "fig-d02-work-sign",
          "src": "/content/c11-work-energy-and-power/D02-work-sign.svg",
          "alt": "Three panels, each with a block moving to the right (displacement d shown by a grey arrow). Left: force F at a small angle above the direction of motion — work positive. Middle: force perpendicular to the motion — work zero. Right: force pointing back against the motion at an obtuse angle — work negative.",
          "provenance": {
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
        "f-work-constant"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "work-variable",
      "heading": "Work done by a variable force",
      "body": "When the force changes with position, divide the path into small steps dx over which F is nearly constant. The work in one step is F(x) dx, and the total is the integral\n\n  W = ∫ F(x) dx   (from x₁ to x₂).\n\nGeometrically, work equals the area under the F–x graph between x₁ and x₂, with area below the x-axis counted as negative. For a force given as a graph, the work is found by adding areas of triangles, rectangles and trapezia — no formula for F(x) is needed.\n\nIn three dimensions, W = ∫F⃗·dr⃗ = ∫(Fₓ dx + F_y dy + F_z dz) along the path.\n\nExample. A force F = (3x² + 2) N acts along x. From x = 0 to x = 2 m: W = [x³ + 2x]₀² = 8 + 4 = 12 J.\n\nDerivation — work as the area under the F–x graph\n1. Split the displacement from x₁ to x₂ into n small intervals Δx.\n2. In each interval F is almost constant, so ΔW ≈ F(x) Δx — the area of a thin strip under the graph.\n3. Total work ≈ Σ F(x) Δx, the sum of the strip areas.\n4. As Δx → 0 the sum becomes the definite integral, i.e. the exact area under the curve.\nResult: W = ∫ₓ₁ˣ² F(x) dx = area under the F–x graph.",
      "points": [
        "Variable force: W = ∫F dx.",
        "Work = signed area under the F–x graph.",
        "Area below the axis contributes negative work."
      ],
      "figures": [
        {
          "id": "fig-d01-work-area",
          "src": "/content/c11-work-energy-and-power/D01-work-area.svg",
          "alt": "Graph of force F against position x. The force rises linearly from 0 to 10 N between x = 0 and 2 m, stays at 10 N until x = 4 m, then falls linearly to −5 N at x = 7 m, crossing zero at x = 6 m. The area above the axis is shaded gold and labelled positive work; the small triangle below the axis between 6 m and 7 m is shaded blue and labelled negative work.",
          "provenance": {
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
        "f-work-variable"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "work-energy-theorem",
      "heading": "Kinetic energy and the work–energy theorem",
      "body": "The kinetic energy of a body of mass m moving with speed v is\n\n  K = ½ m v².\n\nIt is a scalar, never negative, and depends on the frame. Because p = mv, it can also be written K = p²/2m. Two useful consequences: for equal momenta the lighter body has more kinetic energy (gun and bullet), and for equal kinetic energies the heavier body has more momentum.\n\nWork–energy theorem. The net work done on a body by all the forces acting on it equals the change in its kinetic energy:\n\n  W_net = K_f − K_i.\n\nThe theorem is a consequence of the second law, but it is often much easier to use: it involves scalars only, and it needs only the end-point speeds, not the time taken. It holds for constant or variable forces and along curved paths, and includes the work of every force — conservative or not.\n\nUsing it. Identify all forces; find the work done by each (gravity, normal force, friction, applied force, spring); add them; equate to ΔK. For example, a block sliding to rest on a rough floor: −μ_k mg d = 0 − ½mu² ⇒ d = u²/(2μ_k g).\n\nDerivation — work–energy theorem from the second law\n1. Along the direction of motion, F_net = m dv/dt.\n2. Write dv/dt = (dv/dx)(dx/dt) = v dv/dx, so F_net = m v dv/dx.\n3. Multiply by dx: F_net dx = m v dv.\n4. Integrate between the initial and final states: ∫F_net dx = ∫ m v dv = ½mv_f² − ½mv_i².\nResult: W_net = ½mv_f² − ½mv_i² = ΔK.",
      "points": [
        "K = ½mv² = p²/2m.",
        "W_net = ΔK — includes the work of every force.",
        "Equal momenta ⇒ lighter body has more KE."
      ],
      "formulaRefs": [
        "f-kinetic-energy",
        "f-work-energy",
        "f-ke-momentum"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "conservative-forces",
      "heading": "Conservative and non-conservative forces",
      "body": "A force is conservative if the work it does on a body moving between two points depends only on the end points, not on the path taken. Equivalent statements:\n- the work done around any closed path is zero;\n- the work can be \"stored\" and fully recovered, so a potential energy U can be defined.\n\nExamples: gravity, the ideal spring force, the electrostatic force. Non-conservative forces — kinetic friction, air resistance, viscous drag — do path-dependent work; around a closed path friction always does negative work, converting mechanical energy into internal (thermal) energy.\n\nPotential energy is defined only for conservative forces, through the work done by the force:\n\n  ΔU = U_f − U_i = −W_conservative.\n\nSo when gravity does positive work (a body falls), the potential energy decreases. Only differences of U matter; the zero of potential energy can be chosen wherever convenient.\n\nForce from potential energy. For motion along x, dU = −F dx, so\n\n  F = −dU/dx.\n\nThe force points toward decreasing potential energy, and its magnitude is the slope of the U–x graph.",
      "points": [
        "Conservative: path-independent work, zero work round a closed loop.",
        "ΔU = −W_conservative; only differences of U are physical.",
        "F = −dU/dx: force points 'downhill' on the U–x graph.",
        "Friction is non-conservative: no potential energy can be defined for it."
      ],
      "formulaRefs": [
        "f-force-potential"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gravity-pe",
      "heading": "Gravitational potential energy near the Earth",
      "body": "Near the Earth's surface the gravitational force on a body is mg downward and nearly constant. Raising the body through a height h, gravity does work −mgh, whatever path is taken. Hence the gravitational potential energy is\n\n  U = mgh,\n\nmeasured from any chosen reference level (h may be negative below it). For a body that moves from height h₁ to h₂, ΔU = mg(h₂ − h₁).\n\nFor a chain or rope that is lifted, use the height of its centre of mass: pulling a uniform chain of mass M and length L, lying on the floor, to hang vertically requires MgL/2 of work. For a chain with a fraction 1/n hanging over the edge of a table, the work to pull the hanging part back is MgL/(2n²).\n\nFor large heights, g is not constant and the general form U = −GMm/r is used (Chapter 8).",
      "points": [
        "U = mgh relative to a chosen reference level.",
        "Work done by gravity depends only on the change in height.",
        "Extended bodies: use the height of the centre of mass."
      ],
      "formulaRefs": [
        "f-pe-gravity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "spring-pe",
      "heading": "Potential energy of a spring",
      "body": "An ideal spring exerts F = −kx when stretched or compressed by x from its natural length. The force is conservative: it depends only on x. To stretch the spring slowly (without acceleration) an external agent applies kx and does work equal to the triangular area under the F–x graph.\n\n  U = ½ k x².\n\nThe spring's potential energy is the same for an extension x and a compression x. The work done by the spring itself as its deformation changes from x₁ to x₂ is\n\n  W_spring = −(½kx₂² − ½kx₁²) = ½k(x₁² − x₂²).\n\nTypical uses. A block of mass m moving at v hits a spring and compresses it by x_max: ½mv² = ½k x_max² ⇒ x_max = v√(m/k). A block dropped onto a vertical spring: include the change in gravitational PE as well.\n\nCutting and combining springs. Cutting a spring into n equal pieces makes each piece n times stiffer (nk). Springs in series: 1/k = 1/k₁ + 1/k₂; in parallel: k = k₁ + k₂.\n\nDerivation — potential energy stored in a stretched spring\n1. To stretch the spring slowly, the external force at extension x is F = kx (balancing the spring force).\n2. Work by the external force in a further small stretch dx: dW = kx dx.\n3. Total work from x = 0 to x: W = ∫₀ˣ kx dx = ½kx².\n4. This work is stored as potential energy because the spring force is conservative.\nResult: U = ½kx² (the triangular area under the F–x graph).",
      "points": [
        "U = ½kx² for extension or compression x.",
        "Work by the spring from x₁ to x₂: ½k(x₁² − x₂²).",
        "Series 1/k = Σ1/kᵢ; parallel k = Σkᵢ; cutting into n pieces ⇒ nk each."
      ],
      "figures": [
        {
          "id": "fig-d03-spring-work",
          "src": "/content/c11-work-energy-and-power/D03-spring-work.svg",
          "alt": "Graph of the applied force kx against the extension x: a straight line through the origin. The triangle under the line from 0 to x is shaded and labelled U = ½kx². A strip between x₁ and x₂ is outlined to show the extra work ½k(x₂² − x₁²) needed to stretch the spring further.",
          "provenance": {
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
        "f-spring-pe"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "energy-conservation",
      "heading": "Conservation of mechanical energy",
      "body": "Split the net work into the work of conservative forces (W_c = −ΔU) and of non-conservative forces (W_nc). The work–energy theorem becomes\n\n  W_nc = ΔK + ΔU = ΔE,  where E = K + U is the mechanical energy.\n\nConservation of mechanical energy. If only conservative forces do work (W_nc = 0), then\n\n  K + U = constant.\n\nForces that do no work — like the normal force on a fixed smooth surface or the tension in a string fixed at one end — do not spoil conservation.\n\nFreely falling body. A ball dropped from height H: at height h its speed is v² = 2g(H − h), so K = mg(H − h) and U = mgh; the sum is always mgH. Kinetic energy grows exactly as potential energy falls.\n\nWith friction. When friction acts, mechanical energy decreases by the energy converted to heat: E_f = E_i − (work done against friction). Total energy (including internal energy) is always conserved — energy only changes form.\n\nStrategy. Choose a reference level, write E at the two states, include W_nc if any, and solve. Energy methods give speeds, heights and compressions; they do not give time or direction directly.\n\nDerivation — conservation of mechanical energy for a freely falling body\n1. A ball of mass m is released from rest at height H. At the top: K = 0, U = mgH, so E = mgH.\n2. After falling to height h, v² = 0 + 2g(H − h) (equations of motion).\n3. So K = ½mv² = mg(H − h) and U = mgh.\n4. Total E = mg(H − h) + mgh = mgH, the same as at the top; at the ground E = ½mv² = mgH.\nResult: K + U = mgH at every point: mechanical energy is conserved under gravity alone.",
      "points": [
        "E = K + U is constant when only conservative forces do work.",
        "W_nc = ΔE: friction reduces mechanical energy.",
        "Forces that do no work do not affect energy conservation."
      ],
      "figures": [
        {
          "id": "fig-d04-energy-bars",
          "src": "/content/c11-work-energy-and-power/D04-energy-bars.svg",
          "alt": "A ball shown at three heights: H (released from rest), H/2, and ground level. Beside each position is a pair of bars: potential energy (navy) and kinetic energy (gold). At the top the PE bar is full and KE is zero; halfway the two bars are equal; at the ground PE is zero and KE is full. The total height of the two bars is the same at every position, showing that mechanical energy is conserved.",
          "provenance": {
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
        "f-energy-conservation",
        "f-work-nonconservative"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "potential-curves",
      "heading": "Potential-energy curves and equilibrium",
      "body": "A graph of U(x) carries a lot of information about the motion of a particle with total energy E.\n\n- Allowed region: K = E − U ≥ 0, so the particle can only be where U(x) ≤ E.\n- Turning points: where U = E the speed is zero and the particle reverses.\n- Force: F = −dU/dx — the particle is pushed toward lower U.\n\nEquilibrium is where F = 0, i.e. dU/dx = 0:\n- Stable (minimum of U, d²U/dx² > 0): a small displacement produces a restoring force; the particle oscillates about the point.\n- Unstable (maximum of U, d²U/dx² < 0): a small displacement produces a force away from the point.\n- Neutral (U constant nearby): the particle stays wherever it is placed.\n\nA marble at the bottom of a bowl, on top of an upturned bowl, and on a flat table illustrates the three cases. The same analysis is used for molecules (the potential between two atoms has a minimum at the bond length) and in later chapters for oscillations.",
      "points": [
        "Motion only where U ≤ E; turning points where U = E.",
        "Equilibrium: dU/dx = 0; stable at a minimum, unstable at a maximum.",
        "F = −dU/dx: the slope of U gives the force."
      ],
      "figures": [
        {
          "id": "fig-d05-potential-curve",
          "src": "/content/c11-work-energy-and-power/D05-potential-curve.svg",
          "alt": "A smooth potential-energy curve U(x) with a minimum at point A (stable equilibrium) and a maximum at point B (unstable equilibrium), then levelling off to a flat region C (neutral equilibrium). A horizontal line marks a total energy E; it cuts the curve at two turning points x₁ and x₂ on either side of the minimum, between which the particle oscillates.",
          "provenance": {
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
        "f-equilibrium-stability"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "heading": "Power",
      "body": "Power is the rate of doing work (or of transferring energy).\n\n  Average power P_avg = W/t;  instantaneous power P = dW/dt.\n\nBecause dW = F⃗·dr⃗, the instantaneous power delivered by a force is\n\n  P = F⃗·v⃗ = Fv cos θ.\n\nThe SI unit is the watt (1 W = 1 J s⁻¹). One horsepower is 746 W. The kilowatt-hour (kWh) is a unit of energy: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J.\n\nTypical situations.\n- A car moving at constant speed v against a resistive force f needs engine power P = fv.\n- A pump lifting water of mass m per second through height h at negligible speed needs P = mgh per second; if the water also leaves with speed v, add ½mv² per second.\n- An engine of constant power P accelerating a car: F = P/v, so the driving force falls as speed rises.\n- Efficiency = useful output power / input power.",
      "points": [
        "P = dW/dt = F⃗·v⃗; unit watt.",
        "1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J (energy, not power).",
        "Constant power ⇒ driving force P/v decreases as v increases."
      ],
      "formulaRefs": [
        "f-power",
        "f-avg-power"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "vertical-circle",
      "heading": "Motion in a vertical circle",
      "body": "A small bob of mass m on a light string of length R is whirled in a vertical circle. The speed is not constant: gravity speeds the bob up on the way down and slows it on the way up. Energy conservation links the speeds at different points, and the radial second law gives the tension.\n\nAt angle θ measured from the lowest point, with speed v_θ:\n\n  T − mg cos θ = mv_θ²/R,  and  v_θ² = u² − 2gR(1 − cos θ),\n\nwhere u is the speed at the bottom.\n\nCondition to complete the circle (string). The string must stay taut at the top: T_top ≥ 0 ⇒ v_top² ≥ gR. Energy between bottom and top: u² = v_top² + 4gR ⇒\n\n  u ≥ √(5gR),  v_top ≥ √(gR).\n\nAt the critical speed, the tension at the bottom is 6mg and at the top zero. In general T_bottom − T_top = 6mg, whatever the speed.\n\nOther cases.\n- √(2gR) < u < √(5gR): the string slackens somewhere above the horizontal and the bob follows a parabolic path.\n- u ≤ √(2gR): the bob oscillates in the lower semicircle like a pendulum.\n- A rigid rod (or a bead on a ring, or a ball inside a smooth tube) can push as well as pull, so the minimum speed at the top is zero and the minimum at the bottom is √(4gR) = 2√(gR).\n\nDerivation — minimum speed at the lowest point to complete a vertical circle\n1. At the top, the forces toward the centre are T and mg: T + mg = mv_top²/R.\n2. The string stays taut if T ≥ 0, i.e. v_top² ≥ gR.\n3. Energy from bottom to top (height gain 2R): ½mu² = ½mv_top² + mg(2R).\n4. So u² = v_top² + 4gR ≥ gR + 4gR = 5gR.\n5. Tensions: T_bottom = mg + mu²/R and T_top = mu²/R − 5mg, so T_bottom − T_top = 6mg.\nResult: u_min = √(5gR) at the bottom, v_top,min = √(gR); T_bottom − T_top = 6mg.",
      "points": [
        "String: u ≥ √(5gR), v_top ≥ √(gR).",
        "Rod/tube: u ≥ 2√(gR), v_top ≥ 0.",
        "T_bottom − T_top = 6mg for a complete circle on a string.",
        "u ≤ √(2gR): oscillation in the lower half."
      ],
      "figures": [
        {
          "id": "fig-d06-vertical-circle",
          "src": "/content/c11-work-energy-and-power/D06-vertical-circle.svg",
          "alt": "A vertical circle of radius R centred at O. At the lowest point the bob has speed u ≥ √(5gR); tension T_bottom acts up toward O and weight mg acts down. At the highest point the bob has speed v ≥ √(gR); both tension T_top and weight mg act downward toward O. A note states T_bottom − T_top = 6mg.",
          "provenance": {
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
        "f-vertical-circle"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "collisions-1d",
      "heading": "Collisions in one dimension",
      "body": "In a collision two bodies exert large forces on each other for a short time. External forces (gravity, friction) are usually negligible during that time, so linear momentum is conserved in every collision:\n\n  m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.\n\nKinetic energy may or may not be conserved:\n- Elastic collision: total kinetic energy is conserved (approximately true for hard steel balls, exactly for many atomic collisions).\n- Inelastic collision: some kinetic energy becomes heat, sound or deformation.\n- Perfectly inelastic collision: the bodies stick together; the loss of kinetic energy is the maximum allowed by momentum conservation.\n\nCoefficient of restitution. For a head-on collision,\n\n  e = (relative speed of separation)/(relative speed of approach) = (v₂ − v₁)/(u₁ − u₂).\n\ne = 1 for elastic, 0 for perfectly inelastic, 0 < e < 1 otherwise.\n\nElastic collision results.\n  v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂),  v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂).\nSpecial cases (u₂ = 0): equal masses exchange velocities; a light body bouncing off a very heavy one reverses with the same speed; a heavy body hitting a light one at rest barely slows while the light one moves off at nearly 2u₁.\n\nKinetic energy lost in a collision with coefficient e:\n  ΔK = [m₁m₂/(2(m₁ + m₂))] (u₁ − u₂)² (1 − e²).\n\nBouncing ball. A ball dropped from height h onto a floor with coefficient e rebounds to e²h; successive heights form a geometric series.\n\nDerivation — final velocities in a one-dimensional elastic collision\n1. Momentum: m₁(u₁ − v₁) = m₂(v₂ − u₂).\n2. Kinetic energy: m₁(u₁² − v₁²) = m₂(v₂² − u₂²), i.e. m₁(u₁ − v₁)(u₁ + v₁) = m₂(v₂ − u₂)(v₂ + u₂).\n3. Divide the second equation by the first: u₁ + v₁ = v₂ + u₂, i.e. v₂ − v₁ = u₁ − u₂ (e = 1).\n4. Substitute v₂ = v₁ + u₁ − u₂ into the momentum equation and solve for v₁.\nResult: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂), v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂).",
      "points": [
        "Momentum is conserved in every collision; KE only in elastic ones.",
        "e = separation speed/approach speed along the line of impact.",
        "Equal masses, elastic, one at rest ⇒ velocities exchanged.",
        "KE loss = [m₁m₂/2(m₁ + m₂)](u₁ − u₂)²(1 − e²).",
        "Bounce heights: h, e²h, e⁴h, …"
      ],
      "figures": [
        {
          "id": "fig-d07-collision-1d",
          "src": "/content/c11-work-energy-and-power/D07-collision-1d.svg",
          "alt": "Top row (before): ball 1 of mass m₁ moves right with velocity u₁ toward ball 2 of mass m₂ moving with u₂ (u₁ > u₂). Bottom row (after): the balls move with velocities v₁ and v₂. Equations below: momentum m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂ and restitution e = (v₂ − v₁)/(u₁ − u₂).",
          "provenance": {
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
        "f-restitution",
        "f-elastic-1d",
        "f-inelastic-loss"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "collisions-2d",
      "heading": "Collisions in two dimensions",
      "body": "When the bodies do not move along the line joining their centres, the collision is oblique. Momentum is conserved as a vector, giving two component equations:\n\n  m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂,  0 = m₁v₁ sin θ₁ − m₂v₂ sin θ₂\n\n(for body 2 initially at rest, θ's measured from the original direction of body 1).\n\nFor smooth spheres, the impulsive force acts along the line of impact (the line joining the centres at contact). Therefore:\n- velocity components perpendicular to the line of impact are unchanged for each body;\n- along the line of impact, momentum conservation and the restitution equation apply as in one dimension.\n\nEqual masses, elastic, one at rest. Momentum gives u⃗ = v⃗₁ + v⃗₂; energy gives u² = v₁² + v₂². Together they require v⃗₁·v⃗₂ = 0: the two bodies move off at right angles (unless the collision is head-on). This is seen in billiards and in proton–proton collisions.\n\nExplosions are \"collisions in reverse\": momentum is conserved and kinetic energy increases (chemical energy is released). A shell exploding at the top of its path into two equal halves, one of which falls straight down from rest, sends the other half off horizontally at twice the shell's speed.",
      "points": [
        "Oblique collision: conserve momentum in x and y separately.",
        "Smooth spheres: perpendicular components unchanged; apply e along the line of impact.",
        "Equal masses, elastic, one at rest ⇒ move off at 90° (non-head-on).",
        "Explosions conserve momentum but increase KE."
      ],
      "figures": [
        {
          "id": "fig-d08-oblique-collision",
          "src": "/content/c11-work-energy-and-power/D08-oblique-collision.svg",
          "alt": "Ball 1 approaches from the left with velocity u and strikes an identical ball 2 at rest off-centre. After the collision ball 1 moves off at angle θ₁ above the original line with speed v₁ and ball 2 moves off at angle θ₂ below it with speed v₂. The caption states θ₁ + θ₂ = 90°.",
          "provenance": {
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
    }
  ],
  "shortNotes": [
    {
      "id": "sn-001",
      "text": "W = F d cos θ = F⃗·d⃗; scalar, unit joule.",
      "ref": "work-constant",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Normal force on a body sliding on a fixed surface and centripetal tension do no work.",
      "ref": "work-constant",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Holding a load still: no mechanical work, though muscles tire.",
      "ref": "work-constant",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Variable force: W = ∫F dx = signed area under F–x.",
      "ref": "work-variable",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "K = ½mv² = p²/2m; equal momenta ⇒ lighter body has more KE.",
      "ref": "work-energy-theorem",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Work–energy theorem: W_net = ΔK, for all forces, any path.",
      "ref": "work-energy-theorem",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stopping distance on a rough floor: d = u²/(2μg), independent of mass.",
      "ref": "work-energy-theorem",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conservative force: path-independent work, zero round a loop.",
      "ref": "conservative-forces",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ΔU = −W_conservative; F = −dU/dx.",
      "ref": "conservative-forces",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = mgh near Earth; chains: use the centre-of-mass height.",
      "ref": "gravity-pe",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spring: U = ½kx²; work by spring from x₁ to x₂ = ½k(x₁² − x₂²).",
      "ref": "spring-pe",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Block hitting a spring: x_max = v√(m/k).",
      "ref": "spring-pe",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Only conservative forces working ⇒ K + U constant.",
      "ref": "energy-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "W_nc = ΔE; heat by friction = f × sliding distance.",
      "ref": "energy-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U(x) curve: motion only where U ≤ E; turning points at U = E.",
      "ref": "potential-curves",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stable equilibrium at a minimum of U, unstable at a maximum.",
      "ref": "potential-curves",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "P = F⃗·v⃗; constant speed against drag f needs P = fv.",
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
      "id": "sn-018",
      "text": "1 hp = 746 W; 1 kWh = 3.6 MJ (a unit of energy).",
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
      "id": "sn-019",
      "text": "Vertical circle (string): u ≥ √(5gR), v_top ≥ √(gR).",
      "ref": "vertical-circle",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "T_bottom − T_top = 6mg; rod/tube needs only u ≥ 2√(gR).",
      "ref": "vertical-circle",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "u ≤ √(2gR): bob only oscillates in the lower half.",
      "ref": "vertical-circle",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Momentum conserved in every collision; KE only in elastic.",
      "ref": "collisions-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "e = separation speed/approach speed; e = 1 elastic, 0 sticking.",
      "ref": "collisions-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equal masses, elastic, head-on ⇒ exchange velocities.",
      "ref": "collisions-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-025",
      "text": "Bounce heights h, e²h, e⁴h …; KE loss ∝ (1 − e²).",
      "ref": "collisions-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-026",
      "text": "Oblique: perpendicular components unchanged; apply e along line of impact.",
      "ref": "collisions-2d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-027",
      "text": "Equal masses, elastic, one at rest, glancing ⇒ 90° separation.",
      "ref": "collisions-2d",
      "provenance": {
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
      "id": "f-work-constant",
      "label": "Work by a constant force",
      "expression": "W = F⃗·d⃗ = F d cos θ",
      "variables": [
        {
          "symbol": "W",
          "name": "work",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "F",
          "name": "force",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "d",
          "name": "displacement",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "angle between F⃗ and d⃗",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "force constant in magnitude and direction"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using distance instead of displacement of the point of application",
        "dropping the sign of cos θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-work-variable",
      "label": "Work by a variable force",
      "expression": "W = ∫F⃗·dr⃗ = ∫F(x) dx",
      "variables": [
        {
          "symbol": "F(x)",
          "name": "position-dependent force",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "integral along the actual path (path matters for non-conservative forces)"
      ],
      "derivedFrom": "Sum of small works F dx",
      "commonMistakes": [
        "using F at the end point times the displacement"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-kinetic-energy",
      "label": "Kinetic energy",
      "expression": "K = ½mv²",
      "variables": [
        {
          "symbol": "K",
          "name": "kinetic energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "v",
          "name": "speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "non-relativistic speeds"
      ],
      "derivedFrom": "Work–energy theorem from rest",
      "commonMistakes": [
        "giving KE a direction or a negative value"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-work-energy",
      "label": "Work–energy theorem",
      "expression": "W_net = K_f − K_i",
      "variables": [
        {
          "symbol": "W_net",
          "name": "work by all forces",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "inertial frame; includes conservative and non-conservative forces"
      ],
      "derivedFrom": "Integrating F = mv dv/dx",
      "commonMistakes": [
        "forgetting the work of friction or of the normal force on a moving support"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-ke-momentum",
      "label": "KE–momentum relation",
      "expression": "K = p²/2m; p = √(2mK)",
      "variables": [
        {
          "symbol": "p",
          "name": "momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        }
      ],
      "conditions": [
        "single body, non-relativistic"
      ],
      "derivedFrom": "K = ½mv², p = mv",
      "commonMistakes": [
        "assuming equal momenta imply equal KE"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-force-potential",
      "label": "Force from potential energy",
      "expression": "F = −dU/dx; ΔU = −W_conservative",
      "variables": [
        {
          "symbol": "U",
          "name": "potential energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "x",
          "name": "position",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "conservative forces only"
      ],
      "derivedFrom": "Definition of potential energy",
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
      "id": "f-pe-gravity",
      "label": "Gravitational PE near the Earth",
      "expression": "U = mgh",
      "variables": [
        {
          "symbol": "h",
          "name": "height above the reference level",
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
        "h ≪ Earth's radius (g constant)"
      ],
      "derivedFrom": "Work done against gravity",
      "commonMistakes": [
        "using the full length instead of the centre-of-mass height for a chain"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-spring-pe",
      "label": "Spring potential energy",
      "expression": "U = ½kx²",
      "variables": [
        {
          "symbol": "k",
          "name": "spring constant",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        },
        {
          "symbol": "x",
          "name": "extension or compression",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "ideal spring within the elastic limit"
      ],
      "derivedFrom": "∫kx dx",
      "commonMistakes": [
        "using ½k(x₂ − x₁)² for a change in stretch"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-energy-conservation",
      "label": "Conservation of mechanical energy",
      "expression": "K_i + U_i = K_f + U_f",
      "variables": [
        {
          "symbol": "K, U",
          "name": "kinetic and potential energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "only conservative forces do work"
      ],
      "derivedFrom": "W_c = −ΔU in the work–energy theorem",
      "commonMistakes": [
        "applying it when friction acts"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-work-nonconservative",
      "label": "Generalised energy equation",
      "expression": "W_nc = ΔK + ΔU = E_f − E_i",
      "variables": [
        {
          "symbol": "W_nc",
          "name": "work of non-conservative forces (e.g. friction, applied)",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "always valid"
      ],
      "derivedFrom": "Work–energy theorem split into W_c + W_nc",
      "commonMistakes": [
        "counting a conservative force in both W and U"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-equilibrium-stability",
      "label": "Equilibrium and stability from U(x)",
      "expression": "dU/dx = 0; stable if d²U/dx² > 0, unstable if < 0",
      "variables": [
        {
          "symbol": "U(x)",
          "name": "potential energy function",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "one-dimensional conservative motion"
      ],
      "derivedFrom": "F = −dU/dx",
      "commonMistakes": [
        "calling every point with dU/dx = 0 stable"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "label": "Instantaneous power",
      "expression": "P = dW/dt = F⃗·v⃗",
      "variables": [
        {
          "symbol": "P",
          "name": "power",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        },
        {
          "symbol": "v⃗",
          "name": "velocity of the point of application",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "instantaneous values"
      ],
      "derivedFrom": "dW = F⃗·dr⃗",
      "commonMistakes": [
        "using average speed for instantaneous power"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-avg-power",
      "label": "Average power and units",
      "expression": "P_avg = W/t; 1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J",
      "variables": [
        {
          "symbol": "t",
          "name": "time",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "W done over the interval t"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "treating kWh as a unit of power"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-vertical-circle",
      "label": "Vertical circle on a string",
      "expression": "u_min = √(5gR); v_top,min = √(gR); T_bottom − T_top = 6mg",
      "variables": [
        {
          "symbol": "R",
          "name": "radius (string length)",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "u",
          "name": "speed at the lowest point",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "light inextensible string, point bob"
      ],
      "derivedFrom": "T_top ≥ 0 plus energy conservation",
      "commonMistakes": [
        "using v_top = 0 for a string"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-restitution",
      "label": "Coefficient of restitution",
      "expression": "e = (v₂ − v₁)/(u₁ − u₂)",
      "variables": [
        {
          "symbol": "e",
          "name": "coefficient of restitution",
          "unit": "dimensionless",
          "dimension": "[1]"
        },
        {
          "symbol": "u₁, u₂",
          "name": "velocities before impact (along the line of impact)",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "v₁, v₂",
          "name": "velocities after impact",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "components along the line of impact"
      ],
      "derivedFrom": "Definition (separation/approach)",
      "commonMistakes": [
        "using speeds without signs"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-elastic-1d",
      "label": "1D elastic collision",
      "expression": "v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂); v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁ + m₂)",
      "variables": [
        {
          "symbol": "m₁, m₂",
          "name": "masses",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "head-on, elastic"
      ],
      "derivedFrom": "Momentum + KE conservation",
      "commonMistakes": [
        "sign errors for bodies moving in opposite directions"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-inelastic-loss",
      "label": "KE lost in a collision",
      "expression": "ΔK = [m₁m₂/(2(m₁ + m₂))] (u₁ − u₂)² (1 − e²)",
      "variables": [
        {
          "symbol": "ΔK",
          "name": "kinetic energy lost",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "head-on collision"
      ],
      "derivedFrom": "Momentum conservation + definition of e",
      "commonMistakes": [
        "assuming all KE is lost when bodies stick"
      ],
      "provenance": {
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
      "id": "g-work",
      "title": "G1 — Work",
      "formulaIds": [
        "f-work-constant",
        "f-work-variable"
      ]
    },
    {
      "id": "g-energy",
      "title": "G2 — Kinetic and potential energy",
      "formulaIds": [
        "f-kinetic-energy",
        "f-work-energy",
        "f-ke-momentum",
        "f-force-potential",
        "f-pe-gravity",
        "f-spring-pe"
      ]
    },
    {
      "id": "g-conservation",
      "title": "G3 — Energy conservation and equilibrium",
      "formulaIds": [
        "f-energy-conservation",
        "f-work-nonconservative",
        "f-equilibrium-stability"
      ]
    },
    {
      "id": "g-power",
      "title": "G4 — Power",
      "formulaIds": [
        "f-power",
        "f-avg-power"
      ]
    },
    {
      "id": "g-circle",
      "title": "G5 — Vertical circle",
      "formulaIds": [
        "f-vertical-circle"
      ]
    },
    {
      "id": "g-collisions",
      "title": "G6 — Collisions",
      "formulaIds": [
        "f-restitution",
        "f-elastic-1d",
        "f-inelastic-loss"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-work-constant",
    "f-work-variable",
    "f-kinetic-energy",
    "f-work-energy",
    "f-ke-momentum",
    "f-force-potential",
    "f-pe-gravity",
    "f-spring-pe"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "State whether positive, negative or zero work is done in each case: (a) by gravity on a ball thrown upward, while it rises; (b) by the normal force on a book sliding along a level table; (c) by a person's hands on a suitcase carried along a level corridor at constant velocity; (d) by kinetic friction on a sliding box.",
      "steps": [
        "Given: four situations",
        "Required: sign of the work in each",
        "Principle: W = F d cos θ: sign set by the angle between force and displacement. — Work is not 'effort'; only the component of force along the displacement counts.",
        "(a) Gravity down, displacement up: θ = 180°, W < 0.",
        "(b) Normal force vertical, displacement horizontal: W = 0.",
        "(c) Supporting force vertical, displacement horizontal: W = 0 (ideal case).",
        "(d) Friction opposite to sliding: W < 0.",
        "Trap: Saying the person does positive work in (c) because they feel tired."
      ],
      "answer": "(a) negative, (b) zero, (c) zero, (d) negative",
      "answerUnit": "not numerical",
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
      "problem": "A trolley is pulled 10 m along a level floor by a 50 N force directed at 60° above the horizontal. Find the work done by the force.",
      "steps": [
        "Given: F = 50 N; d = 10 m; θ = 60°",
        "Required: W",
        "Principle: W = F d cos θ. — Only the horizontal component of the pull acts along the displacement.",
        "The angle between the pull and the displacement is 60°, so only F cos 60° = 25 N acts along the motion.",
        "W = F d cos θ = 50 × 10 × 0.5 = 250 J.",
        "Trap: Using sin 60° (the vertical component does no work here)."
      ],
      "answer": "250 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-work-constant"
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
      "problem": "A force acting along x rises linearly from 0 to 10 N between x = 0 and 2 m, stays at 10 N up to x = 4 m, then falls linearly to −5 N at x = 7 m (crossing zero at x = 6 m). Find the total work from x = 0 to 7 m.",
      "steps": [
        "Given: F–x graph as described",
        "Required: W",
        "Principle: W = signed area under the F–x graph. — The force is given as a graph, not a formula.",
        "Triangle 0–2 m: ½ × 2 × 10 = 10 J.",
        "Rectangle 2–4 m: 2 × 10 = 20 J.",
        "Triangle 4–6 m: ½ × 2 × 10 = 10 J.",
        "Triangle 6–7 m below the axis: −½ × 1 × 5 = −2.5 J.",
        "Total = 37.5 J.",
        "Trap: Adding the negative area as positive (giving 42.5 J)."
      ],
      "answer": "37.5 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-work-variable"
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
      "problem": "A force F = (3x² − 2x + 1) N acts on a particle along the x-axis. Find the work done as the particle moves from x = 1 m to x = 3 m.",
      "steps": [
        "Given: F(x) = 3x² − 2x + 1 N; x: 1 → 3 m",
        "Required: W",
        "Principle: W = ∫F dx. — The force varies with position.",
        "W = [x³ − x² + x] from 1 to 3.",
        "At 3: 27 − 9 + 3 = 21. At 1: 1 − 1 + 1 = 1.",
        "W = 21 − 1 = 20 J.",
        "Trap: Multiplying F(3) by the displacement."
      ],
      "answer": "20 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-work-variable"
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
      "problem": "A 2 kg block slides on a rough floor (μ_k = 0.4) with initial speed 8 m s⁻¹. Taking g = 10 m s⁻², how far does it slide before stopping?",
      "steps": [
        "Given: m = 2 kg; u = 8 m s⁻¹; μ_k = 0.4",
        "Required: d",
        "Principle: Work–energy theorem: W_friction = ΔK. — No time is asked; energy gives the distance directly.",
        "Friction = μ_k mg = 8 N; its work = −8d.",
        "ΔK = 0 − ½ × 2 × 64 = −64 J.",
        "−8d = −64 ⇒ d = 8 m.",
        "Alternative: Deceleration μg = 4 m s⁻²; d = u²/(2a) = 64/8 = 8 m.",
        "Trap: Including the mass twice; the result u²/(2μg) is mass-independent."
      ],
      "answer": "8 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-work-energy"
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
      "problem": "The kinetic energy of a body increases by 44%. By what percentage does its momentum increase?",
      "steps": [
        "Given: K₂ = 1.44 K₁",
        "Required: % increase in p",
        "Principle: p = √(2mK). — For fixed mass, p ∝ √K.",
        "p₂/p₁ = √1.44 = 1.2.",
        "Increase = 20%.",
        "Trap: Answering 22% (half of 44%), valid only for small changes."
      ],
      "answer": "20%",
      "answerUnit": "%",
      "formulaRefs": [
        "f-ke-momentum"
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
      "level": "board",
      "problem": "A 0.5 kg ball is released from rest at the top of a smooth curved track 5 m high. Taking g = 9.8 m s⁻², find its speed at the bottom. Does the shape of the track matter?",
      "steps": [
        "Given: h = 5 m; smooth; starts at rest",
        "Required: v at the bottom",
        "Principle: Conservation of mechanical energy. — The normal force does no work on a fixed smooth track, so only gravity does work.",
        "Reference level at the bottom: mgh = ½mv².",
        "v = √(2gh) = √(2 × 9.8 × 5) = √98 ≈ 9.9 m s⁻¹.",
        "The shape does not matter (only the height drop does), though it affects the time taken.",
        "Trap: Trying to use equations of motion on a curved track (acceleration is not constant)."
      ],
      "answer": "≈ 9.9 m s⁻¹; shape does not matter",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-energy-conservation",
        "f-pe-gravity"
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
      "problem": "A 1 kg block moving at 4 m s⁻¹ on a smooth floor hits a spring of constant 400 N m⁻¹. Find the maximum compression.",
      "steps": [
        "Given: m = 1 kg; v = 4 m s⁻¹; k = 400 N m⁻¹",
        "Required: x_max",
        "Principle: Energy conservation: KE turns into spring PE. — The spring force varies, so energy is easier than forces.",
        "The floor is smooth, so the block's KE ½ × 1 × 16 = 8 J is all stored in the spring at maximum compression (block momentarily at rest).",
        "½kx² = 8 ⇒ x² = 16/400 ⇒ x = 0.2 m (= v√(m/k)).",
        "Trap: Equating mv to kx (mixing momentum with force)."
      ],
      "answer": "0.2 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-spring-pe"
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
      "problem": "A pump lifts 600 kg of water per minute through a height of 20 m. Taking g = 10 m s⁻² and neglecting the water's exit speed, find the power output. If the pump is 75% efficient, find the input power.",
      "steps": [
        "Given: 600 kg per 60 s; h = 20 m; efficiency 75%",
        "Required: P_out and P_in",
        "Principle: Power = work per unit time. — Work = mgh per minute is converted to watts by dividing by 60 s.",
        "Work per minute = 600 × 10 × 20 = 1.2 × 10⁵ J.",
        "P_out = 1.2 × 10⁵/60 = 2000 W.",
        "P_in = 2000/0.75 ≈ 2667 W.",
        "Trap: Multiplying by the efficiency instead of dividing for the input."
      ],
      "answer": "2000 W output; ≈ 2.67 kW input",
      "answerUnit": "W",
      "formulaRefs": [
        "f-avg-power"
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
      "problem": "A 2 kg block slides from rest down an incline 5 m long inclined at 37° (μ_k = 0.25). Taking g = 10 m s⁻², sin 37° ≈ 0.6, cos 37° ≈ 0.8, find its speed at the bottom and the heat produced.",
      "steps": [
        "Given: m = 2 kg; L = 5 m; θ = 37°; μ_k = 0.25",
        "Required: v and heat",
        "Principle: W_nc = ΔK + ΔU. — Friction does work, so mechanical energy is not conserved.",
        "Height drop h = 5 × 0.6 = 3 m; ΔU = −60 J.",
        "Friction = μmg cos θ = 0.25 × 20 × 0.8 = 4 N; heat = 4 × 5 = 20 J.",
        "½mv² = 60 − 20 = 40 J ⇒ v² = 40 ⇒ v ≈ 6.32 m s⁻¹.",
        "Trap: Using μmg (not μmg cos θ) for the friction."
      ],
      "answer": "≈ 6.32 m s⁻¹; 20 J",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-work-nonconservative"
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
      "problem": "A 2 kg ball moving at 6 m s⁻¹ collides head-on elastically with a 1 kg ball at rest. Find both velocities after the collision.",
      "steps": [
        "Given: m₁ = 2 kg; u₁ = 6 m s⁻¹; m₂ = 1 kg; u₂ = 0",
        "Required: v₁ and v₂",
        "Principle: Elastic 1D formulas (momentum + KE). — Two unknowns need both conservation laws.",
        "v₁ = (m₁ − m₂)u₁/(m₁ + m₂) = 1 × 6/3 = 2 m s⁻¹.",
        "v₂ = 2m₁u₁/(m₁ + m₂) = 24/3 = 8 m s⁻¹.",
        "Check: momentum 12 = 4 + 8 ✓; KE 36 = 4 + 32 ✓.",
        "Trap: Assuming the balls exchange velocities (only true for equal masses)."
      ],
      "answer": "2 m s⁻¹ and 8 m s⁻¹, both forward",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-elastic-1d"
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
      "problem": "A 0.2 kg bob on a 1 m string is given just enough speed at the bottom to complete a vertical circle (g = 10 m s⁻²). Find its speed and the string tension when the string is horizontal.",
      "steps": [
        "Given: m = 0.2 kg; R = 1 m; u = √(5gR)",
        "Required: v and T at θ = 90°",
        "Principle: Energy for speed; radial second law for tension. — Speed varies around the circle; tension depends on local speed and angle.",
        "u² = 5gR = 50.",
        "At the horizontal position (height R): v² = u² − 2gR = 30 ⇒ v ≈ 5.48 m s⁻¹.",
        "There gravity is tangential, so T = mv²/R = 0.2 × 30 = 6 N (= 3mg).",
        "Trap: Including mg in the radial equation at the horizontal position."
      ],
      "answer": "v ≈ 5.48 m s⁻¹; T = 6 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-vertical-circle"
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
      "problem": "A 3 kg block moving at 4 m s⁻¹ collides with a 1 kg block moving at 2 m s⁻¹ in the opposite direction, and they stick together. Find the common velocity and the kinetic energy lost.",
      "steps": [
        "Given: m₁ = 3 kg, u₁ = +4 m s⁻¹; m₂ = 1 kg, u₂ = −2 m s⁻¹",
        "Required: v and ΔK",
        "Principle: Momentum conservation; KE loss formula. — Sticking ⇒ e = 0.",
        "v = (12 − 2)/4 = 2.5 m s⁻¹ (in the direction of the 3 kg block).",
        "K_i = ½·3·16 + ½·1·4 = 24 + 2 = 26 J; K_f = ½·4·6.25 = 12.5 J.",
        "ΔK = 13.5 J. Check: [3 × 1/(2 × 4)] × 6² = 13.5 J.",
        "Trap: Taking the relative velocity as 4 − 2 = 2 m s⁻¹ instead of 6 m s⁻¹."
      ],
      "answer": "2.5 m s⁻¹; 13.5 J lost",
      "answerUnit": "J",
      "formulaRefs": [
        "f-inelastic-loss",
        "f-restitution"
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
      "level": "jee-main",
      "problem": "A 1000 kg car with an engine delivering a constant 40 kW moves on a level road against a constant resistance of 1000 N. Find (a) the maximum speed, (b) the acceleration when the speed is 10 m s⁻¹.",
      "steps": [
        "Given: m = 1000 kg; P = 40 kW; f = 1000 N",
        "Required: v_max and a at 10 m s⁻¹",
        "Principle: Driving force = P/v. — At constant power the force falls as the speed rises.",
        "(a) At top speed driving force = resistance: P/v = f ⇒ v_max = 40000/1000 = 40 m s⁻¹.",
        "(b) At 10 m s⁻¹: F = 4000 N; a = (4000 − 1000)/1000 = 3 m s⁻².",
        "Trap: Assuming the driving force stays constant."
      ],
      "answer": "40 m s⁻¹; 3 m s⁻²",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-power"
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
      "problem": "A particle moves along x with potential energy U(x) = x³ − 6x² + 9x (joules, x in metres). Find the equilibrium positions and their nature, and the force at x = 2 m.",
      "steps": [
        "Given: U = x³ − 6x² + 9x",
        "Required: equilibria, stability, F(2)",
        "Principle: Equilibrium where dU/dx = 0; second derivative decides stability; F = −dU/dx. — The U(x) function contains all the force information.",
        "dU/dx = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0 ⇒ x = 1 m and 3 m.",
        "d²U/dx² = 6x − 12: at x = 1 it is −6 < 0 (unstable); at x = 3 it is +6 > 0 (stable).",
        "F(2) = −(12 − 24 + 9) = 3 N (in +x direction, toward the stable point x = 3).",
        "Trap: Calling both equilibria stable."
      ],
      "answer": "x = 1 m unstable, x = 3 m stable; F(2) = +3 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-equilibrium-stability",
        "f-force-potential"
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
      "problem": "A 2 kg block is dropped from a height of 0.4 m above the top of a vertical spring (k = 1960 N m⁻¹). Taking g = 9.8 m s⁻², find the maximum compression of the spring.",
      "steps": [
        "Given: m = 2 kg; h = 0.4 m; k = 1960 N m⁻¹",
        "Required: x_max",
        "Principle: Energy conservation from release to maximum compression (both at rest). — Gravity keeps doing work during the compression too.",
        "mg(h + x) = ½kx² ⇒ 19.6(0.4 + x) = 980x².",
        "980x² − 19.6x − 7.84 = 0 ⇒ 50x² − x − 0.4 = 0.",
        "x = [1 + √(1 + 80)]/100 = (1 + 9)/100 = 0.1 m.",
        "Trap: Using mgh = ½kx², which ignores the extra fall through x."
      ],
      "answer": "0.1 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-spring-pe",
        "f-pe-gravity"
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
      "problem": "A ball is dropped from a height of 5 m onto a floor with coefficient of restitution 0.5. Taking g = 10 m s⁻², find the total distance travelled and the total time before it comes to rest.",
      "steps": [
        "Given: h = 5 m; e = 0.5",
        "Required: total distance and time",
        "Principle: Each bounce multiplies the speed by e and the height by e². — The motion is an infinite geometric series that converges.",
        "Heights after bounces: e²h, e⁴h, … Distance = h + 2(e²h + e⁴h + …) = h(1 + e²)/(1 − e²) = 5 × 1.25/0.75 ≈ 8.33 m.",
        "First fall time t₀ = √(2h/g) = 1 s. Each round trip after the nth bounce lasts 2eⁿt₀.",
        "Total time = t₀[1 + 2(e + e² + …)] = t₀(1 + e)/(1 − e) = 1 × 1.5/0.5 = 3 s.",
        "Alternative: Sum the series explicitly: rebound heights 1.25 m, 0.3125 m, … add to 1.25/(1 − 0.25) = 1.667 m, each travelled twice: 5 + 2 × 1.667 ≈ 8.33 m.",
        "Trap: Using e instead of e² for the height ratio."
      ],
      "answer": "≈ 8.33 m; 3 s",
      "answerUnit": "m",
      "formulaRefs": [
        "f-restitution"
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
      "question": "The work done by the centripetal force on a body moving in a circle at constant speed during one revolution is",
      "options": [
        "zero",
        "positive",
        "negative",
        "equal to mv²"
      ],
      "correctIndex": 0,
      "solution": "The centripetal force is always perpendicular to the velocity, so F⃗·dr⃗ = 0 at every instant and the total work is zero. This is also why the speed stays constant.",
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
      "question": "A force F⃗ = (3î + 4ĵ) N displaces a particle by d⃗ = (2î − ĵ) m. The work done is",
      "options": [
        "14 J",
        "2 J",
        "10 J",
        "5 J"
      ],
      "correctIndex": 1,
      "solution": "W = F⃗·d⃗ = 3 × 2 + 4 × (−1) = 6 − 4 = 2 J. 10 J would come from adding the magnitudes of the products.",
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
      "question": "A 4 kg body has momentum 20 kg m s⁻¹. Its kinetic energy is",
      "options": [
        "25 J",
        "80 J",
        "50 J",
        "100 J"
      ],
      "correctIndex": 2,
      "solution": "K = p²/2m = 400/8 = 50 J. (Speed 5 m s⁻¹ gives the same: ½ × 4 × 25.)",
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
      "question": "A force is 5 N from x = 0 to x = 4 m and then decreases linearly to zero at x = 6 m. The work done from x = 0 to x = 6 m is",
      "options": [
        "30 J",
        "20 J",
        "15 J",
        "25 J"
      ],
      "correctIndex": 3,
      "solution": "Area under the F–x graph: rectangle 5 × 4 = 20 J plus triangle ½ × 2 × 5 = 5 J; total 25 J.",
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
      "question": "Assertion (A): The work done by friction on a body can be positive.\n\nReason (R): Static friction on a box resting on an accelerating truck acts in the direction of the box's displacement.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The box accelerates with the truck only because static friction pushes it forward; friction and displacement are in the same direction, so the work is positive. Both statements are true and the reason explains the assertion.",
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
      "question": "A spring of constant 200 N m⁻¹ is stretched from an extension of 5 cm to 15 cm. The work done in this process is",
      "options": [
        "3 J",
        "2 J",
        "1 J",
        "4 J"
      ],
      "correctIndex": 1,
      "solution": "W = ½k(x₂² − x₁²) = 100 × (0.0225 − 0.0025) = 2 J. Using ½k(x₂ − x₁)² = 1 J is a common mistake.",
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
      "question": "A ball is dropped from a height of 20 m (g = 10 m s⁻², no air resistance). Its speed when it is 5 m above the ground is",
      "options": [
        "20 m s⁻¹",
        "15 m s⁻¹",
        "17.3 m s⁻¹",
        "10 m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "It has fallen 15 m: v² = 2gh = 300 ⇒ v ≈ 17.3 m s⁻¹. (20 m s⁻¹ is the speed at the ground.)",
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
      "question": "Statement I: The work done by a conservative force around any closed path is zero.\nStatement II: Kinetic friction is a conservative force.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "I is the defining property of a conservative force. II is false: friction always does negative work around a closed path, turning mechanical energy into heat, so no potential energy can be defined for it.",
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
      "question": "A crane lifts a 500 kg load through 20 m at constant speed in 10 s (g = 10 m s⁻²). Its power output is",
      "options": [
        "10 kW",
        "1 kW",
        "100 kW",
        "5 kW"
      ],
      "correctIndex": 0,
      "solution": "P = mgh/t = 500 × 10 × 20/10 = 10 000 W = 10 kW.",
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
      "question": "A ball of mass m moving at v collides head-on and elastically with an identical ball at rest. Just after the collision their velocities are",
      "options": [
        "v and 0",
        "−v and 2v",
        "0 and v",
        "v/2 and v/2"
      ],
      "correctIndex": 2,
      "solution": "For equal masses in a head-on elastic collision the velocities are exchanged: the moving ball stops and the struck ball moves off with v. Momentum mv and kinetic energy ½mv² are both conserved.",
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
      "question": "A stone tied to a 2 m string is whirled in a vertical circle (g = 10 m s⁻²). The minimum speed at the lowest point for it to complete the circle is",
      "options": [
        "20 m s⁻¹",
        "10 m s⁻¹",
        "4.47 m s⁻¹",
        "14.1 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "u_min = √(5gR) = √(5 × 10 × 2) = √100 = 10 m s⁻¹. (4.47 m s⁻¹ = √(gR) is the minimum speed at the top.)",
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
      "question": "A 10 g bullet moving horizontally at 200 m s⁻¹ embeds itself in a 1.99 kg wooden block hanging from a long string. Taking g = 10 m s⁻², the block rises through a height of",
      "options": [
        "5 cm",
        "10 cm",
        "2.5 cm",
        "20 cm"
      ],
      "correctIndex": 0,
      "solution": "Momentum in the impact: 0.01 × 200 = 2v ⇒ v = 1 m s⁻¹. Then energy as it swings up: h = v²/2g = 1/20 m = 5 cm. Energy is not conserved during the impact itself — only afterwards.",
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
      "question": "A 2 kW heater runs for 3 hours. The energy it uses is",
      "options": [
        "2.16 × 10⁴ J",
        "6.0 J",
        "2.16 × 10⁷ J",
        "6 × 10³ J"
      ],
      "correctIndex": 2,
      "solution": "E = Pt = 2 kW × 3 h = 6 kWh = 6 × 3.6 × 10⁶ J = 2.16 × 10⁷ J.",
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
      "question": "A ball dropped from a height of 9 m rebounds to a height of 4 m. The coefficient of restitution between the ball and the floor is",
      "options": [
        "5/9",
        "2/3",
        "4/9",
        "1/3"
      ],
      "correctIndex": 1,
      "solution": "Speeds just before and after the bounce are √(2g × 9) and √(2g × 4). e = √(4/9) = 2/3. 4/9 is the ratio of heights, which equals e².",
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
      "number": 15,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A block slides from rest down a smooth curved track of height 1.8 m and then moves onto a rough horizontal floor (μ_k = 0.3). The distance it travels on the floor before stopping is",
      "options": [
        "6 m",
        "3 m",
        "5.4 m",
        "1.8 m"
      ],
      "correctIndex": 0,
      "solution": "All the potential energy mgh is finally removed by friction: mgh = μmg d ⇒ d = h/μ = 1.8/0.3 = 6 m. Neither g nor m is needed.",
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
      "number": 16,
      "level": "board",
      "label": "Practice question",
      "question": "One watt is equal to",
      "options": [
        "1 J s⁻¹",
        "1 J s",
        "1 N s",
        "1 kg m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "Power is the rate of doing work, so its unit is the joule per second: 1 W = 1 J s⁻¹. N s and kg m s⁻¹ are units of impulse and momentum.",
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
      "question": "A 2 kg body is raised through 5 m (g = 9.8 m s⁻²). The increase in its gravitational potential energy is",
      "options": [
        "49 J",
        "196 J",
        "98 J",
        "10 J"
      ],
      "correctIndex": 2,
      "solution": "Near the Earth's surface ΔU = mgh = 2 × 9.8 × 5 = 98 J, whatever path is used to raise it.",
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
      "number": 18,
      "level": "board",
      "label": "Practice question",
      "question": "A 100 W lamp is used for 10 hours. The energy it consumes is",
      "options": [
        "10 kWh",
        "0.1 kWh",
        "1000 kWh",
        "1 kWh"
      ],
      "correctIndex": 3,
      "solution": "E = Pt = 0.1 kW × 10 h = 1 kWh (= 3.6 × 10⁶ J).",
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
      "question": "A uniform chain of mass 4 kg and length 2 m lies on a smooth table with one quarter of its length hanging over the edge. Taking g = 10 m s⁻², the work needed to pull the hanging part back onto the table is",
      "options": [
        "10 J",
        "1.25 J",
        "2.5 J",
        "5 J"
      ],
      "correctIndex": 2,
      "solution": "The hanging part has mass 1 kg and its centre of mass is 0.25 m below the table top. W = 1 × 10 × 0.25 = 2.5 J (= MgL/2n² with n = 4).",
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
      "question": "A 0.5 kg stone completes a vertical circle on a string (g = 10 m s⁻²). The tension at the lowest point exceeds the tension at the highest point by",
      "options": [
        "60 N",
        "30 N",
        "10 N",
        "20 N"
      ],
      "correctIndex": 1,
      "solution": "T_bottom − T_top = 6mg for any speed that completes the circle: 6 × 0.5 × 10 = 30 N.",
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
      "question": "A 1 kg block is pushed against a spring (k = 400 N m⁻¹), compressing it by 10 cm, on a rough floor (μ_k = 0.2), and released. Taking g = 10 m s⁻², its speed as it leaves the spring (at the natural length) is about",
      "options": [
        "2.0 m s⁻¹",
        "1.4 m s⁻¹",
        "2.8 m s⁻¹",
        "1.9 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Spring energy ½ × 400 × 0.01 = 2 J; friction removes μmg × 0.1 = 0.2 J. ½ × 1 × v² = 1.8 ⇒ v = √3.6 ≈ 1.9 m s⁻¹. Ignoring friction gives 2.0 m s⁻¹.",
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
      "question": "Assertion (A): Of two bodies with equal kinetic energies, the heavier one has the greater momentum.\n\nReason (R): Momentum and kinetic energy are related by p = √(2mK).",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "For equal K, p ∝ √m, so the heavier body has more momentum. Both true, and the relation in the reason is exactly why.",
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
      "question": "The potential energy of a particle is U(x) = 4x² − 16x (joules, x in metres). Its equilibrium position and the nature of the equilibrium are",
      "options": [
        "x = 4 m, stable",
        "x = 0, neutral",
        "x = 2 m, stable",
        "x = 2 m, unstable"
      ],
      "correctIndex": 2,
      "solution": "dU/dx = 8x − 16 = 0 ⇒ x = 2 m. d²U/dx² = 8 > 0, so U is a minimum there: stable equilibrium. (x = 4 m is where U = 0, which has no special significance.)",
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
      "question": "A ball is thrown vertically upward. Neglecting air resistance, the graph of its kinetic energy against its height h during the ascent is",
      "options": [
        "a parabola decreasing with h",
        "a straight line increasing with h",
        "a horizontal line",
        "a straight line decreasing with h"
      ],
      "correctIndex": 3,
      "solution": "Energy conservation: K = K₀ − mgh, which is linear in h with slope −mg. (Against time it would be a parabola, because h is quadratic in t.)",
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
      "question": "Statement I: In a head-on elastic collision between equal masses, one of which is at rest, the bodies exchange velocities.\nStatement II: In every perfectly inelastic collision all of the kinetic energy is lost.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "I is true (from the elastic-collision formulas with m₁ = m₂). II is false: momentum must be conserved, so the combined body keeps the velocity of the centre of mass and its KE ½(m₁ + m₂)v_cm² remains (unless the total momentum is zero).",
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
      "question": "The velocity of a 5 kg body changes from (3î + 4ĵ) m s⁻¹ to (6î + 8ĵ) m s⁻¹. The net work done on it is",
      "options": [
        "312.5 J",
        "125 J",
        "187.5 J",
        "62.5 J"
      ],
      "correctIndex": 2,
      "solution": "Speeds are 5 and 10 m s⁻¹. W = ΔK = ½ × 5 × (100 − 25) = 187.5 J. 62.5 J would be ½m|Δv⃗|², which is not the change in kinetic energy.",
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
      "question": "A 2 kg block is given a speed of 4 m s⁻¹ along the top of a 6 kg plank resting on a smooth floor. Friction between block and plank eventually makes them move together. The heat produced is",
      "options": [
        "16 J",
        "4 J",
        "8 J",
        "12 J"
      ],
      "correctIndex": 3,
      "solution": "Momentum: 2 × 4 = 8v ⇒ v = 1 m s⁻¹. Heat = KE lost = 16 − ½ × 8 × 1 = 12 J. Equivalently [m₁m₂/2(m₁ + m₂)]u² = (12/16) × 16 = 12 J.",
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
      "question": "Assertion (A): During an elastic collision, at the instant of maximum deformation the total kinetic energy is less than the initial kinetic energy.\n\nReason (R): At that instant part of the kinetic energy is stored temporarily as elastic potential energy of deformation.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "At maximum deformation both bodies move with the common velocity of the centre of mass, so some KE is missing — it is stored as elastic energy and fully returned as the bodies separate. Both true; the reason explains the assertion.",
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
      "question": "A body falls freely from rest. The graph of the power delivered to it by gravity against time is",
      "options": [
        "a parabola through the origin",
        "a horizontal line",
        "a straight line with negative slope",
        "a straight line through the origin"
      ],
      "correctIndex": 3,
      "solution": "P = F⃗·v⃗ = mg × gt = mg²t, which is proportional to t: a straight line through the origin with slope mg².",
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
      "text": "Work by constant force; sign of work with examples.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Work by variable force; area under F–x graph (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Work–energy theorem (derivation) and use with friction.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conservative vs non-conservative forces; F = −dU/dx.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spring potential energy (derivation); series/parallel springs.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conservation of mechanical energy for a falling body (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Potential-energy curves and stability.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Power, P = F·v, units hp and kWh.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vertical circle: minimum speeds and tensions (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "1D elastic collision (derivation), e, KE loss; 2D collisions.",
      "provenance": {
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

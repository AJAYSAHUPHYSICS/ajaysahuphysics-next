// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11Kinematics: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-kinematics",
  "cls": "11",
  "slug": "kinematics",
  "title": "Kinematics",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 2 Motion in a Straight Line; Ch. 3 Motion in a Plane (rationalised)",
    "neetUnit": "Unit 2 Kinematics",
    "jeeMainUnit": "Unit 2 Kinematics",
    "jeeAdvancedArea": "Mechanics — kinematics in one and two dimensions, projectiles, relative velocity",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Kinematics describes motion — where a body is, how fast it moves and how its velocity changes — without asking what causes the motion. It is the grammar of mechanics: every later chapter, from Newton's laws to electromagnetic induction, describes something moving, and does it in the language built here. We start on a straight line, where position, velocity and acceleration are signed numbers and graphs make everything visible, derive the equations of uniformly accelerated motion, and learn calculus methods for accelerations that change. We then move to a plane, where the same ideas become vectors: projectiles separate neatly into two independent straight-line motions, and relative velocity explains why rain seems to fall slantwise and how to steer a boat across a river.",
    "learningOutcomes": [
      "Distinguish distance from displacement and speed from velocity, and compute average and instantaneous values.",
      "Use a consistent sign convention for position, velocity and acceleration in one dimension.",
      "Read and sketch x–t, v–t and a–t graphs and extract velocity, acceleration and displacement from slopes and areas.",
      "Derive the equations of uniformly accelerated motion by calculus and by graphs, and apply them, including the distance in the nth second.",
      "Solve free-fall and vertical-projection problems, including bodies released from moving platforms.",
      "Handle non-uniform acceleration given as a function of time, velocity or position.",
      "Apply relative velocity in one and two dimensions to chase, crossing, rain and river problems.",
      "Treat projectile motion as two independent motions and derive the trajectory, time of flight, maximum height and range.",
      "Analyse projectiles launched from a height and on an inclined plane.",
      "Derive the centripetal acceleration of uniform circular motion."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-straight-line",
      "title": "Motion in a Straight Line",
      "ncertChapter": "Class 11, Ch. 2",
      "sectionIds": [
        "position-displacement",
        "speed-velocity",
        "acceleration",
        "motion-graphs",
        "equations-of-motion",
        "free-fall",
        "variable-acceleration",
        "relative-velocity-1d"
      ]
    },
    {
      "id": "part-plane",
      "title": "Motion in a Plane",
      "ncertChapter": "Class 11, Ch. 3",
      "sectionIds": [
        "plane-vectors",
        "projectile",
        "projectile-height-incline",
        "relative-velocity-2d",
        "circular-kinematics"
      ]
    }
  ],
  "notes": [
    {
      "id": "position-displacement",
      "heading": "Frames of reference, position, distance and displacement",
      "body": "Motion is always relative to something. A frame of reference is a chosen origin and set of axes (and a clock) from which positions are measured. A passenger asleep in a moving train is at rest in the train's frame and moving in the ground's frame; both statements are correct. Unless stated otherwise we use the ground as the frame.\n\nIn one dimension we place a number line along the path. The position x of a particle is its coordinate on that line, positive on one side of the origin and negative on the other. A body is treated as a point particle when its size does not matter for the question — a car travelling 100 km, not a car parking.\n\nDisplacement is the change in position, Δx = x₂ − x₁. It is a vector (in 1-D, a signed number): its sign says which way the particle ended up relative to where it started, and its size says how far, measured in a straight line. Distance (path length) is the total length actually travelled, always positive and never less than |Δx|.\n\nExample: walk 5 m east, then 8 m west. Distance = 13 m; displacement = −3 m (3 m west). For a round trip the displacement is zero while the distance is not.\n\nDisplacement depends only on the end points; distance depends on the path. That is why displacement — not distance — is the quantity the laws of motion use.",
      "points": [
        "Frame of reference = origin + axes + clock; motion is relative.",
        "Displacement Δx = x₂ − x₁ is signed; distance is positive and path-dependent.",
        "Distance ≥ |displacement|; equal only for one-way straight-line motion."
      ],
      "figures": [
        {
          "id": "fig-d01-position-displacement",
          "src": "/content/c11-kinematics/D01-position-displacement.svg",
          "alt": "A number line marked from −6 m to +6 m with origin O. A particle starts at A (x = +2 m), moves right to B (x = +5 m), then left to C (x = −1 m). The path is drawn as curved arrows above the line: 3 m right then 6 m left, so the distance is 9 m. A straight gold arrow below the line from A to C shows the displacement of −3 m.",
          "provenance": {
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
        "f-displacement"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "speed-velocity",
      "heading": "Speed and velocity: average and instantaneous",
      "body": "Average velocity over an interval is displacement divided by time, v̄ = Δx/Δt. Average speed is distance divided by time. Since distance ≥ |displacement|, average speed ≥ |average velocity|. For the 5 m east, 8 m west walk taking 13 s, average speed is 1 m s⁻¹ but average velocity is −3/13 ≈ −0.23 m s⁻¹.\n\nInstantaneous velocity is the limit of the average velocity over a vanishing interval:\n\n  v = lim (Δt→0) Δx/Δt = dx/dt,\n\nthe slope of the tangent to the x–t graph. Its magnitude is the instantaneous speed (what a speedometer shows). Instantaneous speed always equals |instantaneous velocity|, because over a tiny interval the path cannot turn back.\n\nAverages over segments. If a car covers equal distances at speeds v₁ and v₂, its average speed is the harmonic mean 2v₁v₂/(v₁ + v₂), not (v₁ + v₂)/2 — it spends longer on the slow half. If it travels for equal times at v₁ and v₂, the average is the arithmetic mean (v₁ + v₂)/2. Always return to the definition: total distance ÷ total time.",
      "points": [
        "v̄ = Δx/Δt (displacement); average speed = distance/time.",
        "v = dx/dt = slope of x–t graph.",
        "Equal distances → harmonic mean 2v₁v₂/(v₁ + v₂); equal times → arithmetic mean."
      ],
      "formulaRefs": [
        "f-avg-velocity",
        "f-inst-velocity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "acceleration",
      "heading": "Acceleration and sign conventions",
      "body": "Acceleration is the rate of change of velocity: average acceleration ā = Δv/Δt, instantaneous acceleration a = dv/dt = d²x/dt². Its SI unit is m s⁻².\n\nSigns. Choose a positive direction once and keep it. Velocity is positive when the particle moves in the positive direction. Acceleration is positive when the velocity is increasing (becoming more positive or less negative). The sign of a alone does not say whether the particle is speeding up:\n- v and a with the same sign → speed increases;\n- v and a with opposite signs → speed decreases (the everyday word \"deceleration\").\n\nA ball thrown upward with the upward direction positive has v > 0 and a = −g on the way up (slowing), v < 0 and a = −g on the way down (speeding up). At the top v = 0 but a = −g — the ball is not \"at rest\" in any useful sense, because its velocity is changing at that instant.\n\nZero velocity does not mean zero acceleration, and zero acceleration does not mean zero velocity. A car cruising at constant 20 m s⁻¹ has a = 0.\n\nUniform acceleration means a is constant in magnitude and direction; the v–t graph is then a straight line. Most textbook problems assume uniform acceleration; real motion often has a varying a (section 7).",
      "points": [
        "a = dv/dt = d²x/dt²; slope of the v–t graph.",
        "Speeding up ⇔ v and a same sign; slowing down ⇔ opposite signs.",
        "At the top of a vertical throw v = 0 but a = −g."
      ],
      "formulaRefs": [
        "f-acceleration"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "motion-graphs",
      "heading": "Motion graphs: x–t, v–t and a–t",
      "body": "Graphs show an entire motion at a glance. The rules come from calculus (Chapter 2): the slope of a graph is the rate of change of the vertical quantity, and the area under it is the accumulated horizontal × vertical product.\n\nGraph · Slope gives · Area under gives\nx–t · velocity v · — (no physical meaning)\nv–t · acceleration a · displacement Δx (signed); distance = total unsigned area\na–t · jerk (rarely used) · change in velocity Δv\n\nReading x–t graphs. A horizontal line: at rest. A straight sloping line: constant velocity. Curving upward (concave up): velocity increasing, a > 0. Curving downward (concave down): a < 0. Where the curve has a turning point (horizontal tangent) the particle momentarily stops and reverses.\n\nReading v–t graphs. A horizontal line: constant velocity. A straight sloping line: uniform acceleration. Where the graph crosses the t-axis, the particle reverses direction. Area above the axis counts as positive displacement, area below as negative; for the distance, add the magnitudes.\n\nImpossible graphs. Time cannot run backwards, so an x–t curve cannot loop back in t; a particle cannot be in two places at once, so a vertical line on an x–t graph is impossible; velocity cannot jump instantly in a real motion, so a vertical segment on a v–t graph means an idealised instant collision; and speed cannot be negative.",
      "points": [
        "Slope of x–t = v; slope of v–t = a.",
        "Area under v–t = displacement (signed); under a–t = Δv.",
        "v–t crossing the t-axis = reversal of direction.",
        "Distance from v–t = total area ignoring sign."
      ],
      "figures": [
        {
          "id": "fig-d02-xt-graphs",
          "src": "/content/c11-kinematics/D02-xt-graphs.svg",
          "alt": "Four small x–t graphs side by side. (a) A horizontal line: the body is at rest. (b) A straight rising line: constant positive velocity. (c) A curve bending upward: velocity increasing, positive acceleration. (d) A curve rising then bending down to a peak and falling: the body slows, stops momentarily at the peak (zero slope) and reverses; acceleration negative.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d03-vt-area",
          "src": "/content/c11-kinematics/D03-vt-area.svg",
          "alt": "A straight v–t line rising from velocity u at t = 0 to v at time t. Its slope is the acceleration a = (v − u)/t. The area beneath is split into a rectangle of height u and width t (area ut) and a triangle of height at and base t (area ½at²); together they give the displacement s = ut + ½at².",
          "provenance": {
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
      "id": "equations-of-motion",
      "heading": "Equations of uniformly accelerated motion",
      "body": "For constant acceleration a, with u the velocity at t = 0 and s the displacement in time t:\n\n  v = u + at   s = ut + ½at²   v² = u² + 2as   s = ½(u + v)t\n\nEach equation leaves out one of the five quantities (u, v, a, s, t): pick the one that omits the quantity you neither know nor need. All quantities are signed with the same convention.\n\nDisplacement in the nth second. The displacement during the interval from t = n − 1 to t = n seconds is\n\n  sₙ = u + (a/2)(2n − 1).\n\nThis formula has units of metres only because \"1 second\" is implicit; check by writing it as sₙ = s(n) − s(n − 1).\n\nValidity. These equations hold only when a is constant throughout the interval. If the acceleration changes partway (e.g. a car accelerates and then brakes), split the motion into stages, carrying the final velocity of one stage as the initial velocity of the next.\n\nStopping distance. A vehicle braking from speed u with deceleration of magnitude a stops in distance u²/(2a): doubling the speed quadruples the stopping distance. Including a reaction time tᵣ, the total distance is utᵣ + u²/(2a).\n\nGraphical derivation. On a v–t graph the line from (0, u) to (t, v) has slope a, so v = u + at. The area beneath is a rectangle ut plus a triangle ½(v − u)t = ½at², giving s = ut + ½at². Eliminating t gives v² = u² + 2as.\n\nDerivation — the three equations by calculus\n1. Start from a = dv/dt with a constant. Separate and integrate: ∫ᵤᵛ dv = ∫₀ᵗ a dt ⇒ v − u = at ⇒ v = u + at.\n2. Velocity is dx/dt = u + at. Integrate from x₀ at t = 0: x − x₀ = ∫₀ᵗ (u + at) dt = ut + ½at², so s = ut + ½at².\n3. Use the chain rule a = dv/dt = (dv/dx)(dx/dt) = v dv/dx. Separate: v dv = a dx.\n4. Integrate: ∫ᵤᵛ v dv = ∫₀ˢ a dx ⇒ ½(v² − u²) = as ⇒ v² = u² + 2as.\n5. Average the first two: s = ut + ½(v − u)t = ½(u + v)t.\nResult: v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u + v)t — valid only for constant a.",
      "points": [
        "Choose the equation that omits the quantity you don't need.",
        "Signs from one fixed positive direction.",
        "sₙ = u + (a/2)(2n − 1).",
        "Stopping distance ∝ u² for fixed deceleration."
      ],
      "formulaRefs": [
        "f-v-u-at",
        "f-s-ut",
        "f-v2-u2",
        "f-s-avg",
        "f-nth-second"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "free-fall",
      "heading": "Free fall and vertical motion",
      "body": "Near Earth's surface, with air resistance neglected, every body accelerates downward at g ≈ 9.8 m s⁻², independent of its mass. Take upward as positive so a = −g throughout the flight — going up, at the top and coming down.\n\nThrown up with speed u from the ground:\n- time to reach the top tᵤ = u/g; maximum height H = u²/(2g);\n- the motion is symmetric: time down = time up, total time 2u/g, and it returns with speed u;\n- at any height h below the top it has the same speed going up as coming down, v = √(u² − 2gh).\n\nDropped from rest: after time t it has fallen ½gt² with speed gt. Distances fallen in successive equal intervals are in the ratio 1 : 3 : 5 : 7 … (odd numbers), because sₙ ∝ (2n − 1).\n\nReleased from a moving platform. A stone released from a balloon rising at 5 m s⁻¹ starts with velocity +5 m s⁻¹ (it shares the balloon's velocity at release), not zero. It first rises, then falls. From a lift moving with constant velocity the same holds; an observer in the lift sees ordinary free fall from rest.\n\nGraphs. For a throw upward: x–t is an inverted parabola; v–t is a straight line of slope −g crossing zero at the top; a–t is a horizontal line at −g.",
      "points": [
        "a = −g for the whole flight (upward positive), including at the top.",
        "H = u²/2g, t_up = u/g, total time 2u/g, returns with speed u.",
        "Fall from rest: distances in successive seconds ∝ 1 : 3 : 5 : …",
        "A body released from a moving platform starts with the platform's velocity."
      ],
      "figures": [
        {
          "id": "fig-d04-vertical-throw-graphs",
          "src": "/content/c11-kinematics/D04-vertical-throw-graphs.svg",
          "alt": "Three graphs against time for a ball thrown up with speed u. Left: height y is an inverted parabola, maximum H at t = u/g, back to zero at 2u/g. Middle: velocity falls in a straight line from +u through zero at t = u/g to −u at 2u/g. Right: acceleration is a horizontal line at −g for the whole flight, including the top.",
          "provenance": {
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
        "f-max-height",
        "f-time-of-ascent"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "variable-acceleration",
      "heading": "Non-uniform acceleration: calculus methods",
      "body": "When the acceleration changes, the constant-a equations fail. Go back to the definitions and integrate. Three cases cover almost every problem:\n\na given as a function of time, a(t). Integrate once for velocity and again for position:\n  v = u + ∫₀ᵗ a dt,  x = x₀ + ∫₀ᵗ v dt.\n\na given as a function of velocity, a(v) — e.g. air drag a = −kv. Separate variables: dv/a(v) = dt, and integrate. For a = −kv: v = u e^(−kt), and the body never quite stops in finite time. To find distance, use a = v dv/dx instead: v dv/dx = −kv ⇒ dv = −k dx ⇒ v = u − kx, so the total distance is u/k (finite).\n\na given as a function of position, a(x) — e.g. a spring, a = −ω²x. Use a = v dv/dx, so ∫v dv = ∫a(x) dx: ½v² − ½u² = ∫ₓ₀ˣ a dx. This gives speed as a function of position directly.\n\nx given as a function of t. Differentiate: v = dx/dt, a = dv/dt. To find the distance (not displacement) over an interval, first find where v = 0, split the interval there, and add the magnitudes of the displacements in each piece.\n\nDerivation — a = v dv/dx\n1. a = dv/dt by definition.\n2. If v is regarded as a function of x, and x of t, the chain rule gives dv/dt = (dv/dx)(dx/dt).\n3. But dx/dt = v.\nResult: a = v dv/dx. Use it whenever the acceleration is given in terms of position, or when distance (not time) is wanted.",
      "points": [
        "a(t): integrate in t twice.",
        "a(v): dv/a = dt for time; v dv/a = dx for distance.",
        "a(x): v dv = a dx.",
        "Distance from x(t): split at the zeros of v."
      ],
      "formulaRefs": [
        "f-a-v-dvdx"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "relative-velocity-1d",
      "heading": "Relative velocity in one dimension",
      "body": "The velocity of A as seen by B is v_AB = v_A − v_B (both measured in the same frame, with the same sign convention). Similarly, relative displacement and relative acceleration are differences: x_AB = x_A − x_B, a_AB = a_A − a_B.\n\nWhy it helps. In B's frame, B is at rest, so a two-body problem becomes a one-body problem. If both bodies have the same acceleration (two balls in free fall), their relative acceleration is zero and they move with constant relative velocity — a stone thrown straight up toward a second stone dropped at the same instant from directly above meets it at a time found from separation ÷ relative speed alone.\n\nOvertaking and crossing. Two trains of lengths L₁ and L₂ moving in the same direction at v₁ > v₂ take (L₁ + L₂)/(v₁ − v₂) to pass completely; moving in opposite directions they take (L₁ + L₂)/(v₁ + v₂).\n\nChase with acceleration. A police car starting from rest with acceleration a chases a speeder moving at constant v who has a head start: write both positions as functions of time and set them equal, or work in the speeder's frame, where the police car starts with velocity −v and acceleration a.",
      "points": [
        "v_AB = v_A − v_B; same for displacement and acceleration.",
        "Equal accelerations ⇒ relative motion is uniform.",
        "Passing time = total length ÷ relative speed."
      ],
      "formulaRefs": [
        "f-rel-velocity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "plane-vectors",
      "heading": "Position, velocity and acceleration as vectors; independence of components",
      "body": "In two dimensions the position is a vector r⃗ = x î + y ĵ. Then\n\n  v⃗ = dr⃗/dt = (dx/dt) î + (dy/dt) ĵ,  a⃗ = dv⃗/dt = (dvₓ/dt) î + (dv_y/dt) ĵ.\n\nThe velocity is always tangent to the path; its magnitude is the speed. The acceleration is generally not along the path: its component along v⃗ changes the speed, and its component perpendicular to v⃗ changes the direction of motion (and points toward the inside of the curve).\n\nIndependence of perpendicular motions. Because vector equations split into component equations, motion along x and motion along y can be treated separately whenever the acceleration components are known: x obeys its own one-dimensional equations with aₓ, y obeys its own with a_y. They share only the time t. This is the key to projectile motion.\n\nConstant acceleration in a plane. With a⃗ constant: v⃗ = u⃗ + a⃗t and r⃗ = r⃗₀ + u⃗t + ½a⃗t², exactly the 1-D equations written as vectors. The path is a straight line only if u⃗ is parallel to a⃗ (or zero); otherwise it is a parabola.",
      "points": [
        "v⃗ = dr⃗/dt is tangent to the path; a⃗ = dv⃗/dt.",
        "a∥ changes speed; a⊥ changes direction.",
        "x and y motions are independent; they share t.",
        "Constant a⃗ not parallel to u⃗ ⇒ parabolic path."
      ],
      "formulaRefs": [
        "f-velocity-vector"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "projectile",
      "heading": "Projectile motion",
      "body": "A projectile is a body thrown into the air and then moving under gravity alone (air resistance neglected). Launch it from the origin with speed u at angle θ above the horizontal. Take x horizontal and y vertically up. Then aₓ = 0 and a_y = −g, and the two motions are independent:\n\n  horizontal: uₓ = u cos θ (constant), x = u cos θ · t\n  vertical:   u_y = u sin θ, v_y = u sin θ − gt, y = u sin θ · t − ½gt²\n\nKey results (landing at the launch level):\n- time of flight T = 2u sin θ/g;\n- maximum height H = u² sin²θ/(2g), reached at t = T/2;\n- horizontal range R = u² sin 2θ/g, maximum R_max = u²/g at θ = 45°;\n- angles θ and (90° − θ) give the same range (sin 2θ is unchanged); the higher one stays in the air longer;\n- at the top the velocity is horizontal, u cos θ, and the acceleration is still g downward;\n- the speed is least at the top, and the projectile lands with the same speed and the mirror angle.\n\nUseful relations: H/R = tan θ/4; T² = 8H/g (independent of θ); for the two complementary angles, R = 4√(H₁H₂) and T₁T₂ = 2R/g.\n\nVelocity at any instant: v = √(u²cos²θ + (u sin θ − gt)²) at angle φ to the horizontal with tan φ = (u sin θ − gt)/(u cos θ). The horizontal component never changes.\n\nDerivation — the trajectory and the range\n1. From the horizontal motion, t = x/(u cos θ).\n2. Substitute into y = u sin θ · t − ½gt²: y = x tan θ − g x²/(2u² cos²θ).\n3. This is of the form y = bx − cx², a parabola opening downward: the trajectory.\n4. The projectile lands when y = 0 again (x ≠ 0): x tan θ = g x²/(2u²cos²θ) ⇒ x = 2u² sin θ cos θ/g.\n5. Use 2 sin θ cos θ = sin 2θ.\nResult: y = x tan θ − gx²/(2u²cos²θ) (= x tan θ (1 − x/R)); R = u² sin 2θ/g, maximum at θ = 45°.",
      "points": [
        "Horizontal: constant velocity u cos θ. Vertical: free fall with initial u sin θ.",
        "T = 2u sin θ/g, H = u² sin²θ/2g, R = u² sin 2θ/g.",
        "θ and 90° − θ give equal ranges; R_max = u²/g at 45°.",
        "At the top: v = u cos θ (horizontal), a = g (down)."
      ],
      "figures": [
        {
          "id": "fig-d05-projectile",
          "src": "/content/c11-kinematics/D05-projectile.svg",
          "alt": "A parabolic path from the origin O to landing point at range R. At launch the velocity u at angle θ is resolved into u cos θ horizontally and u sin θ vertically. At the top, at height H, the velocity is horizontal (u cos θ) and the acceleration g points down. At an intermediate point the velocity is tangent to the path with a constant horizontal component and a smaller vertical component. Labels give T = 2u sin θ/g, H = u² sin²θ/2g, R = u² sin 2θ/g.",
          "provenance": {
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
        "f-trajectory",
        "f-time-of-flight",
        "f-proj-height",
        "f-range"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "projectile-height-incline",
      "heading": "Projectiles launched from a height and on an inclined plane",
      "body": "Horizontal launch from height h. A body projected horizontally with speed u from a cliff of height h: vertical motion is free fall from rest, so the time to land is t = √(2h/g), independent of u. The horizontal distance is x = u√(2h/g). The path is the half-parabola y = −gx²/(2u²) (measured down from the launch point). It lands with speed √(u² + 2gh). A ball dropped and a ball thrown horizontally from the same height reach the ground together.\n\nOblique launch from height h. Write y = h + u sin θ · t − ½gt² = 0 and take the positive root for t; then x = u cos θ · t. The angle for maximum range from a height is less than 45°.\n\nProjectile on an inclined plane. For a slope of angle α, take axes along the incline (x′) and perpendicular to it (y′). Gravity then has components g sin α down the slope and g cos α into the slope. A body launched with speed u at angle β above the incline:\n- time of flight T = 2u sin β/(g cos α) (when y′ returns to zero);\n- range up the incline R = 2u² sin β cos(α + β)/(g cos²α);\n- maximum range up the incline, u²/[g(1 + sin α)], when the launch direction bisects the angle between the incline and the vertical.\n\nFor a launch down the slope, replace α by −α. The choice of tilted axes turns the problem into two uniformly accelerated motions again — the method matters more than the formulas.",
      "points": [
        "Horizontal throw from h: t = √(2h/g) regardless of u; x = u√(2h/g).",
        "On an incline: resolve g along (g sin α) and perpendicular (g cos α) to it.",
        "Time of flight on an incline: 2u sin β/(g cos α)."
      ],
      "figures": [
        {
          "id": "fig-d06-incline-projectile",
          "src": "/content/c11-kinematics/D06-incline-projectile.svg",
          "alt": "An incline at angle α to the horizontal. A projectile is launched from the bottom with speed u at angle β above the incline and lands further up the slope at distance R. Tilted axes are drawn: x′ along the incline and y′ perpendicular to it. Gravity g, pointing vertically down, is resolved into g sin α down the slope and g cos α perpendicular into the slope.",
          "provenance": {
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
        "f-horizontal-throw",
        "f-incline-range"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "relative-velocity-2d",
      "heading": "Relative velocity in two dimensions: rain, rivers and wind",
      "body": "In two dimensions the rule is the same, with vectors: v⃗_AB = v⃗_A − v⃗_B. Draw the vector triangle and solve it with components or trigonometry.\n\nRain and umbrella. Rain falls vertically with v⃗_R; a person walks horizontally with v⃗_P. Relative to the person the rain has v⃗_RP = v⃗_R − v⃗_P, which slants toward the person. To keep dry, the umbrella must be tilted forward at angle φ from the vertical with tan φ = v_P/v_R.\n\nRiver crossing. A boat with speed v (relative to the water) crosses a river of width d flowing at speed w. The boat's velocity relative to the ground is v⃗_boat + w⃗.\n- Shortest time: head straight across (perpendicular to the banks). Time t = d/v; the current carries the boat downstream by drift x = wd/v.\n- Shortest path (zero drift): head upstream at angle θ to the perpendicular with sin θ = w/v, so that the upstream component cancels the current. Time t = d/√(v² − w²). Possible only if v > w. If v < w, zero drift is impossible; the least drift is obtained by heading upstream at sin θ = v/w from the perpendicular (equivalently, at angle cos⁻¹(v/w) to the upstream bank).\n\nAircraft in a wind works the same way: air speed relative to the air plus wind velocity gives ground velocity. To fly due north in an eastward wind, head slightly west of north.\n\nClosest approach. Two bodies moving with constant velocities: in the frame of one, the other moves in a straight line with the relative velocity; the minimum distance is the perpendicular distance from the first to that line.",
      "points": [
        "v⃗_AB = v⃗_A − v⃗_B; draw the triangle.",
        "Umbrella: tan φ = v_person/v_rain, tilted forward.",
        "River, shortest time: head across, t = d/v, drift = wd/v.",
        "River, zero drift: sin θ = w/v upstream, t = d/√(v² − w²) (needs v > w)."
      ],
      "figures": [
        {
          "id": "fig-d07-river-boat",
          "src": "/content/c11-kinematics/D07-river-boat.svg",
          "alt": "Two river diagrams with banks at the top and bottom and current w to the right. Left (shortest time): the boat heads straight across with velocity v relative to the water; its ground velocity is the slanted resultant, so it lands downstream by drift wd/v after time d/v. Right (shortest path): the boat heads upstream at angle θ from the perpendicular with sin θ = w/v, so the resultant points straight across; time is d/√(v² − w²).",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d08-rain-umbrella",
          "src": "/content/c11-kinematics/D08-rain-umbrella.svg",
          "alt": "Rain falls vertically with velocity v_R. A person walks to the right with velocity v_P. The velocity of the rain relative to the person, v_R − v_P, is drawn as the hypotenuse of a right triangle formed by v_R (down) and −v_P (to the left); it slants backward toward the person at angle φ from the vertical with tan φ = v_P/v_R. The umbrella is tilted forward by φ.",
          "provenance": {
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
        "f-river-time",
        "f-river-drift"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "circular-kinematics",
      "heading": "Uniform circular motion (kinematics)",
      "body": "A particle moving on a circle of radius r at constant speed v is still accelerating, because its velocity changes direction. Its angular position θ changes at a constant rate ω = dθ/dt (the angular speed, rad s⁻¹), and v = ωr. The period is T = 2π/ω = 2πr/v and the frequency f = 1/T.\n\nThe acceleration points toward the centre at every instant — centripetal acceleration — with magnitude\n\n  a_c = v²/r = ω²r.\n\nIt is perpendicular to the velocity, so it changes only the direction, never the speed. In non-uniform circular motion there is also a tangential acceleration dv/dt, and the total acceleration is √(a_c² + a_t²). These ideas, and the forces that produce them, are developed fully in Chapter 16 (Circular Motion).\n\nDerivation — the centripetal acceleration v²/r\n1. Let the particle move from P to Q in a short time Δt, turning through a small angle Δθ = ωΔt. The velocity vectors v⃗₁ and v⃗₂ have equal magnitudes v and differ in direction by Δθ.\n2. Drawn tail to tail, they form an isosceles triangle; the third side is Δv⃗, of magnitude |Δv⃗| = 2v sin(Δθ/2) ≈ vΔθ for small Δθ.\n3. Δv⃗ points (in the limit) at right angles to v⃗, i.e. toward the centre.\n4. Divide by Δt: |a⃗| = lim vΔθ/Δt = vω.\n5. With ω = v/r this is v²/r; with v = ωr it is ω²r.\nResult: a_c = v²/r = ω²r, directed toward the centre.",
      "points": [
        "v = ωr, T = 2π/ω.",
        "a_c = v²/r = ω²r toward the centre, ⊥ velocity.",
        "Uniform speed on a curve still means acceleration."
      ],
      "figures": [
        {
          "id": "fig-d09-circular-acceleration",
          "src": "/content/c11-kinematics/D09-circular-acceleration.svg",
          "alt": "Left: a circle of radius r with centre C. At points P and Q, separated by a small angle Δθ, velocity vectors v₁ and v₂ of equal length are drawn tangent to the circle. Right: the two vectors are redrawn tail to tail; the small vector joining their tips is Δv, of magnitude about v Δθ, pointing toward the centre. Hence a = v²/r toward the centre.",
          "provenance": {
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
        "f-centripetal"
      ],
      "provenance": {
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
      "text": "Frame of reference = origin + axes + clock; all motion is relative.",
      "ref": "position-displacement",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Displacement x₂ − x₁ is signed and path-independent; distance ≥ |displacement|.",
      "ref": "position-displacement",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Average velocity = displacement/time; average speed = distance/time.",
      "ref": "speed-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equal distances at v₁, v₂ → average speed 2v₁v₂/(v₁ + v₂).",
      "ref": "speed-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v = dx/dt = slope of x–t; instantaneous speed = |v|.",
      "ref": "speed-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "a = dv/dt; speeding up when v and a have the same sign.",
      "ref": "acceleration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "At the top of a throw: v = 0, a = −g.",
      "ref": "acceleration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Slope of v–t = a; area under v–t = displacement; area under a–t = Δv.",
      "ref": "motion-graphs",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v–t crossing the time axis = reversal; distance = total unsigned area.",
      "ref": "motion-graphs",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Constant a: v = u + at, s = ut + ½at², v² = u² + 2as, s = ½(u + v)t.",
      "ref": "equations-of-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "sₙ = u + (a/2)(2n − 1); stopping distance u²/2a (∝ u²).",
      "ref": "equations-of-motion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vertical throw: H = u²/2g, t_up = u/g, total 2u/g, same speed at same height.",
      "ref": "free-fall",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Free fall from rest: distances in successive seconds 1 : 3 : 5 : 7 …",
      "ref": "free-fall",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Released from a moving balloon/lift: initial velocity = platform's velocity.",
      "ref": "free-fall",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "a = v dv/dx; a(v) → separate variables; a(x) → v dv = a dx.",
      "ref": "variable-acceleration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Distance from x(t): find zeros of v, split, add magnitudes.",
      "ref": "variable-acceleration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v_AB = v_A − v_B; equal accelerations ⇒ uniform relative motion.",
      "ref": "relative-velocity-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Trains passing: (L₁ + L₂)/(v₁ ∓ v₂).",
      "ref": "relative-velocity-1d",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Motion in a plane: x and y independent, linked only by t.",
      "ref": "plane-vectors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Velocity is tangent to the path; a⊥ turns, a∥ changes speed.",
      "ref": "plane-vectors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Projectile: T = 2u sin θ/g, H = u² sin²θ/2g, R = u² sin 2θ/g.",
      "ref": "projectile",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "R_max = u²/g at 45°; θ and 90° − θ give equal ranges.",
      "ref": "projectile",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "H/R = tan θ/4; T² = 8H/g; top: v = u cos θ horizontal.",
      "ref": "projectile",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Trajectory y = x tan θ − gx²/(2u²cos²θ) = x tan θ(1 − x/R).",
      "ref": "projectile",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Horizontal throw from h: t = √(2h/g) for any u; x = u√(2h/g).",
      "ref": "projectile-height-incline",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Incline: resolve g into g sin α (along) and g cos α (normal); T = 2u sin β/(g cos α).",
      "ref": "projectile-height-incline",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Umbrella tilt: tan φ = v_person/v_rain, forward.",
      "ref": "relative-velocity-2d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-028",
      "text": "River: shortest time head across, t = d/v; zero drift sin θ = w/v, t = d/√(v² − w²).",
      "ref": "relative-velocity-2d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-029",
      "text": "Closest approach = perpendicular distance in the relative frame.",
      "ref": "relative-velocity-2d",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-030",
      "text": "Uniform circular motion: a = v²/r = ω²r toward the centre.",
      "ref": "circular-kinematics",
      "provenance": {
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
      "id": "f-displacement",
      "label": "Displacement",
      "expression": "Δx = x₂ − x₁",
      "variables": [
        {
          "symbol": "Δx",
          "name": "displacement (signed)",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "x₁, x₂",
          "name": "initial and final positions",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "one fixed origin and positive direction"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using distance travelled instead"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-avg-velocity",
      "label": "Average velocity and speed",
      "expression": "v̄ = Δx/Δt; average speed = distance/Δt",
      "variables": [
        {
          "symbol": "v̄",
          "name": "average velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "Δt",
          "name": "time interval",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "any motion"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "averaging speeds over equal distances arithmetically"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-inst-velocity",
      "label": "Instantaneous velocity",
      "expression": "v = dx/dt",
      "variables": [
        {
          "symbol": "v",
          "name": "velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "x(t) differentiable"
      ],
      "derivedFrom": "Limit of average velocity",
      "commonMistakes": [
        "computing x/t instead of dx/dt"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-acceleration",
      "label": "Acceleration",
      "expression": "a = dv/dt = d²x/dt²",
      "variables": [
        {
          "symbol": "a",
          "name": "acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "v(t) differentiable"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "assuming negative a means slowing down"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-a-v-dvdx",
      "label": "Acceleration in terms of position",
      "expression": "a = v dv/dx",
      "variables": [
        {
          "symbol": "x",
          "name": "position",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "v as a function of x"
      ],
      "derivedFrom": "Chain rule",
      "commonMistakes": [
        "writing a = dv/dx"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-v-u-at",
      "label": "First equation of motion",
      "expression": "v = u + at",
      "variables": [
        {
          "symbol": "u",
          "name": "initial velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "v",
          "name": "final velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "t",
          "name": "time",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "a constant"
      ],
      "derivedFrom": "Integrating a = dv/dt",
      "commonMistakes": [
        "using it when a varies"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-s-ut",
      "label": "Second equation of motion",
      "expression": "s = ut + ½at²",
      "variables": [
        {
          "symbol": "s",
          "name": "displacement",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "a constant"
      ],
      "derivedFrom": "Integrating v = u + at",
      "commonMistakes": [
        "taking s as distance when the body reverses"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-v2-u2",
      "label": "Third equation of motion",
      "expression": "v² = u² + 2as",
      "variables": [
        {
          "symbol": "s",
          "name": "displacement",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "a constant"
      ],
      "derivedFrom": "Integrating v dv = a dx",
      "commonMistakes": [
        "sign of a when decelerating"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-s-avg",
      "label": "Displacement from average velocity",
      "expression": "s = ½(u + v)t",
      "variables": [
        {
          "symbol": "s",
          "name": "displacement",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "a constant"
      ],
      "derivedFrom": "Area of trapezium under v–t",
      "commonMistakes": [
        "using it for non-uniform acceleration"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-nth-second",
      "label": "Displacement in the nth second",
      "expression": "sₙ = u + (a/2)(2n − 1)",
      "variables": [
        {
          "symbol": "n",
          "name": "ordinal number of the second",
          "unit": "dimensionless",
          "dimension": "[1]"
        },
        {
          "symbol": "sₙ",
          "name": "displacement during the nth second",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "a constant",
        "the '× 1 s' is implicit"
      ],
      "derivedFrom": "s(n) − s(n − 1)",
      "commonMistakes": [
        "confusing with displacement in n seconds"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-max-height",
      "label": "Maximum height of a vertical throw",
      "expression": "H = u²/(2g)",
      "variables": [
        {
          "symbol": "H",
          "name": "maximum height",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "g",
          "name": "free-fall acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "no air resistance",
        "uniform g"
      ],
      "derivedFrom": "v² = u² − 2gH with v = 0",
      "commonMistakes": [
        "using u²/g"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-time-of-ascent",
      "label": "Time of ascent; total flight time",
      "expression": "t_up = u/g; T = 2u/g",
      "variables": [
        {
          "symbol": "t_up",
          "name": "time to the top",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "launch and landing at the same level"
      ],
      "derivedFrom": "v = u − gt = 0",
      "commonMistakes": [
        "forgetting the descent equals the ascent"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-rel-velocity",
      "label": "Relative velocity",
      "expression": "v⃗_AB = v⃗_A − v⃗_B",
      "variables": [
        {
          "symbol": "v⃗_AB",
          "name": "velocity of A relative to B",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "v⃗_A, v⃗_B in the same frame"
      ],
      "derivedFrom": "Differentiating r⃗_AB = r⃗_A − r⃗_B",
      "commonMistakes": [
        "reversing the order",
        "adding instead of subtracting"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-river-time",
      "label": "River crossing: shortest time",
      "expression": "t = d/v; drift x = wd/v",
      "variables": [
        {
          "symbol": "d",
          "name": "river width",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "v",
          "name": "boat speed relative to water",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "w",
          "name": "river speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "head perpendicular to the banks"
      ],
      "derivedFrom": "Independence of perpendicular motions",
      "commonMistakes": [
        "using the resultant speed for the crossing time"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-river-drift",
      "label": "River crossing: zero drift",
      "expression": "sin θ = w/v (upstream of perpendicular); t = d/√(v² − w²)",
      "variables": [
        {
          "symbol": "θ",
          "name": "heading angle from the perpendicular",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "v > w"
      ],
      "derivedFrom": "Upstream component cancels the current",
      "commonMistakes": [
        "using tan θ = w/v"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-velocity-vector",
      "label": "Velocity and acceleration vectors",
      "expression": "v⃗ = dr⃗/dt = vₓî + v_yĵ; a⃗ = dv⃗/dt",
      "variables": [
        {
          "symbol": "r⃗",
          "name": "position vector",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "components treated independently"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "differentiating the magnitude instead of the components"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-trajectory",
      "label": "Trajectory of a projectile",
      "expression": "y = x tan θ − gx²/(2u²cos²θ) = x tan θ (1 − x/R)",
      "variables": [
        {
          "symbol": "x, y",
          "name": "horizontal and vertical coordinates",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "launch angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "launch from origin",
        "no air resistance"
      ],
      "derivedFrom": "Eliminating t",
      "commonMistakes": [
        "using sin²θ in the denominator"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-time-of-flight",
      "label": "Time of flight",
      "expression": "T = 2u sin θ/g",
      "variables": [
        {
          "symbol": "T",
          "name": "time of flight",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "landing at launch level"
      ],
      "derivedFrom": "y = 0 again",
      "commonMistakes": [
        "using cos θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-proj-height",
      "label": "Maximum height of a projectile",
      "expression": "H = u²sin²θ/(2g)",
      "variables": [
        {
          "symbol": "H",
          "name": "maximum height",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "no air resistance"
      ],
      "derivedFrom": "v_y = 0 at the top",
      "commonMistakes": [
        "forgetting the square on sin θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-range",
      "label": "Horizontal range",
      "expression": "R = u² sin 2θ/g; R_max = u²/g at 45°",
      "variables": [
        {
          "symbol": "R",
          "name": "range",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "landing at launch level"
      ],
      "derivedFrom": "uₓ × T",
      "commonMistakes": [
        "using sin θ instead of sin 2θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-horizontal-throw",
      "label": "Horizontal projection from height h",
      "expression": "t = √(2h/g); x = u√(2h/g); v = √(u² + 2gh)",
      "variables": [
        {
          "symbol": "h",
          "name": "launch height",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "u",
          "name": "horizontal launch speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "horizontal launch",
        "flat ground"
      ],
      "derivedFrom": "Vertical free fall from rest",
      "commonMistakes": [
        "thinking a faster throw takes longer to land"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-incline-range",
      "label": "Projectile on an incline (up the slope)",
      "expression": "T = 2u sin β/(g cos α); R = 2u² sin β cos(α + β)/(g cos²α); R_max = u²/[g(1 + sin α)]",
      "variables": [
        {
          "symbol": "α",
          "name": "incline angle",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "β",
          "name": "launch angle above the incline",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "launch up the incline"
      ],
      "derivedFrom": "Axes along and perpendicular to the incline",
      "commonMistakes": [
        "measuring β from the horizontal"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-centripetal",
      "label": "Centripetal acceleration",
      "expression": "a_c = v²/r = ω²r; v = ωr",
      "variables": [
        {
          "symbol": "ω",
          "name": "angular speed",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "r",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "circular path"
      ],
      "derivedFrom": "|Δv⃗| ≈ vΔθ",
      "commonMistakes": [
        "assuming constant speed means zero acceleration"
      ],
      "provenance": {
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
      "id": "g-1d",
      "title": "G1 — Describing motion in one dimension",
      "formulaIds": [
        "f-displacement",
        "f-avg-velocity",
        "f-inst-velocity",
        "f-acceleration",
        "f-a-v-dvdx"
      ]
    },
    {
      "id": "g-suvat",
      "title": "G2 — Uniformly accelerated motion",
      "formulaIds": [
        "f-v-u-at",
        "f-s-ut",
        "f-v2-u2",
        "f-s-avg",
        "f-nth-second"
      ]
    },
    {
      "id": "g-vertical",
      "title": "G3 — Vertical motion under gravity",
      "formulaIds": [
        "f-max-height",
        "f-time-of-ascent"
      ]
    },
    {
      "id": "g-relative",
      "title": "G4 — Relative velocity",
      "formulaIds": [
        "f-rel-velocity",
        "f-river-time",
        "f-river-drift"
      ]
    },
    {
      "id": "g-plane",
      "title": "G5 — Motion in a plane",
      "formulaIds": [
        "f-velocity-vector",
        "f-centripetal"
      ]
    },
    {
      "id": "g-projectile",
      "title": "G6 — Projectile motion",
      "formulaIds": [
        "f-trajectory",
        "f-time-of-flight",
        "f-proj-height",
        "f-range",
        "f-horizontal-throw",
        "f-incline-range"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-avg-velocity",
    "f-inst-velocity",
    "f-acceleration",
    "f-a-v-dvdx",
    "f-v-u-at",
    "f-s-ut",
    "f-v2-u2",
    "f-nth-second"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "An athlete runs exactly half a lap of a circular track of radius 35 m. Find the distance covered and the magnitude of the displacement. (Use π = 22/7.)",
      "steps": [
        "Given: r = 35 m; half a lap",
        "Required: distance and |displacement|",
        "Principle: Distance = path length; displacement = straight line from start to end. — The two quantities differ whenever the path is not a one-way straight line.",
        "Distance = πr = (22/7)(35) = 110 m.",
        "Start and end are diametrically opposite: |displacement| = 2r = 70 m.",
        "Trap: Giving 110 m for both, or zero displacement (that is for a full lap)."
      ],
      "answer": "110 m and 70 m",
      "answerUnit": "m",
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
      "problem": "A particle has velocity −4 m s⁻¹ and acceleration +2 m s⁻² at some instant (rightward positive). Is it speeding up or slowing down, and which way is it moving?",
      "steps": [
        "Given: v = −4 m s⁻¹; a = +2 m s⁻²",
        "Required: speeding up or slowing down",
        "Principle: Speed increases when v and a have the same sign. — The sign of a alone does not decide.",
        "It moves left (v < 0).",
        "v and a have opposite signs, so the speed is decreasing; it will stop after 2 s and then move right.",
        "Trap: Calling a positive acceleration 'speeding up'."
      ],
      "answer": "Moving left and slowing down",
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
      "id": "se-03",
      "level": "neet",
      "problem": "A cyclist rides to a village 12 km away at 24 km h⁻¹ and returns along the same road at 16 km h⁻¹. Find the average speed and the average velocity for the round trip.",
      "steps": [
        "Given: d = 12 km each way; v₁ = 24 km h⁻¹; v₂ = 16 km h⁻¹",
        "Required: average speed and average velocity",
        "Principle: Average speed = total distance/total time. — Equal distances, unequal times: the arithmetic mean is wrong.",
        "Times: 12/24 = 0.5 h and 12/16 = 0.75 h; total 1.25 h.",
        "Average speed = 24 km/1.25 h = 19.2 km h⁻¹ (= 2v₁v₂/(v₁ + v₂)).",
        "Displacement is zero, so average velocity = 0.",
        "Trap: Answering 20 km h⁻¹ (the arithmetic mean)."
      ],
      "answer": "19.2 km h⁻¹; 0",
      "answerUnit": "km h⁻¹",
      "formulaRefs": [
        "f-avg-velocity"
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
      "problem": "A car moving at 72 km h⁻¹ brakes uniformly and stops in 40 m. Find the deceleration and the time taken.",
      "steps": [
        "Given: u = 72 km h⁻¹ = 20 m s⁻¹; v = 0; s = 40 m",
        "Required: a and t",
        "Principle: v² = u² + 2as, then v = u + at. — Time is unknown, so first use the equation without t.",
        "0 = 400 + 2a(40) ⇒ a = −5 m s⁻² (deceleration 5 m s⁻²).",
        "0 = 20 − 5t ⇒ t = 4 s.",
        "Alternative: s = ½(u + v)t ⇒ 40 = 10t ⇒ t = 4 s.",
        "Trap: Forgetting to convert km h⁻¹ to m s⁻¹."
      ],
      "answer": "5 m s⁻² (opposite to motion); 4 s",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-v2-u2",
        "f-v-u-at"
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
      "problem": "A body starts from rest with uniform acceleration and covers 9 m in the 5th second. Find its acceleration and the distance covered in the first 5 s.",
      "steps": [
        "Given: u = 0; s₅ = 9 m",
        "Required: a and s(5)",
        "Principle: sₙ = u + (a/2)(2n − 1). — Directly relates the nth-second distance to a.",
        "9 = (a/2)(9) ⇒ a = 2 m s⁻².",
        "s(5) = ½(2)(25) = 25 m.",
        "Trap: Using s = ½at² with t = 5 for the 5th-second distance."
      ],
      "answer": "a = 2 m s⁻²; 25 m",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-nth-second",
        "f-s-ut"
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
      "problem": "A ball is thrown vertically upward at 19.6 m s⁻¹. Find the maximum height, the time to return, and its velocity 3 s after the throw. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: u = 19.6 m s⁻¹; g = 9.8 m s⁻²",
        "Required: H, total time, v(3 s)",
        "Principle: Uniform acceleration −g (upward positive). — Free flight under gravity.",
        "H = u²/2g = 384.16/19.6 = 19.6 m.",
        "Total time = 2u/g = 4 s.",
        "v(3) = 19.6 − 9.8 × 3 = −9.8 m s⁻¹ (moving down).",
        "Trap: Reporting v(3) as +9.8 m s⁻¹ (direction lost)."
      ],
      "answer": "19.6 m; 4 s; 9.8 m s⁻¹ downward",
      "answerUnit": "m",
      "formulaRefs": [
        "f-max-height",
        "f-time-of-ascent",
        "f-v-u-at"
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
      "problem": "A balloon rises at a steady 10 m s⁻¹. When it is 75 m above the ground a stone is released from it. How long does the stone take to reach the ground, and with what speed does it hit? (g = 10 m s⁻²)",
      "steps": [
        "Given: u = +10 m s⁻¹ (balloon's velocity); s = −75 m; a = −10 m s⁻²",
        "Required: t and impact speed",
        "Principle: The stone starts with the balloon's velocity; then free fall. — Released objects share the velocity of their carrier.",
        "−75 = 10t − 5t² ⇒ t² − 2t − 15 = 0 ⇒ (t − 5)(t + 3) = 0 ⇒ t = 5 s.",
        "v = 10 − 10(5) = −40 m s⁻¹ ⇒ speed 40 m s⁻¹.",
        "Check with v² = u² + 2as: 100 + 1500 = 1600 ✓.",
        "Trap: Taking u = 0, which gives t = √15 ≈ 3.9 s."
      ],
      "answer": "5 s; 40 m s⁻¹",
      "answerUnit": "s",
      "formulaRefs": [
        "f-s-ut"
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
      "problem": "A particle's velocity is v = 6 − 2t (m s⁻¹). Find its displacement and the distance travelled between t = 0 and t = 5 s.",
      "steps": [
        "Given: v = 6 − 2t",
        "Required: displacement, distance on [0, 5] s",
        "Principle: Area under v–t; split at v = 0. — The particle reverses at t = 3 s.",
        "v = 0 at t = 3 s.",
        "0–3 s: area = ½ × 3 × 6 = 9 m. 3–5 s: area = ½ × 2 × (−4) = −4 m.",
        "Displacement = 9 − 4 = 5 m; distance = 9 + 4 = 13 m.",
        "Trap: Reporting 5 m as the distance."
      ],
      "answer": "Displacement 5 m; distance 13 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-s-ut"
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
      "problem": "A ball is kicked at 20 m s⁻¹ at 30° above the horizontal from level ground. Find its time of flight, maximum height and range. (g = 10 m s⁻²)",
      "steps": [
        "Given: u = 20 m s⁻¹; θ = 30°; g = 10 m s⁻²",
        "Required: T, H, R",
        "Principle: Independent horizontal (uniform) and vertical (free-fall) motions. — Ideal projectile.",
        "T = 2u sin θ/g = 2 × 20 × 0.5/10 = 2 s.",
        "H = u² sin²θ/2g = 400 × 0.25/20 = 5 m.",
        "R = u² sin 2θ/g = 400 × 0.866/10 = 34.6 m.",
        "Alternative: R = (u cos θ)T = 17.32 × 2 = 34.6 m.",
        "Trap: Using sin θ instead of sin 2θ for the range."
      ],
      "answer": "T = 2 s, H = 5 m, R ≈ 34.6 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-time-of-flight",
        "f-proj-height",
        "f-range"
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
      "problem": "A stone is thrown horizontally at 15 m s⁻¹ from the top of a 45 m cliff. Find when and how far from the foot of the cliff it lands, and its speed on landing. (g = 10 m s⁻²)",
      "steps": [
        "Given: u = 15 m s⁻¹ (horizontal); h = 45 m",
        "Required: t, x, v",
        "Principle: Vertical: free fall from rest. Horizontal: uniform. — The vertical launch velocity is zero.",
        "t = √(2h/g) = √9 = 3 s.",
        "x = 15 × 3 = 45 m.",
        "v_y = gt = 30 m s⁻¹; v = √(15² + 30²) = √1125 ≈ 33.5 m s⁻¹.",
        "Trap: Assuming a faster horizontal throw takes longer to fall."
      ],
      "answer": "3 s; 45 m; 33.5 m s⁻¹",
      "answerUnit": "s",
      "formulaRefs": [
        "f-horizontal-throw"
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
      "problem": "A river 400 m wide flows at 3 m s⁻¹. A boat moves at 5 m s⁻¹ relative to the water. (a) For the shortest time, how long does the crossing take and how far downstream does the boat land? (b) To land directly opposite, in which direction must it head and how long does it take?",
      "steps": [
        "Given: d = 400 m; w = 3 m s⁻¹; v = 5 m s⁻¹",
        "Required: t and drift (a); heading and t (b)",
        "Principle: Relative velocity; independence of perpendicular components. — The crossing time depends only on the across-component.",
        "(a) Head across: t = 400/5 = 80 s; drift = 3 × 80 = 240 m.",
        "(b) sin θ = w/v = 3/5 ⇒ θ = 37° upstream of the perpendicular.",
        "Across-component = 5 cos 37° = 4 m s⁻¹ ⇒ t = 400/4 = 100 s.",
        "Trap: Using the resultant speed (√34 m s⁻¹) to compute the crossing time in (a)."
      ],
      "answer": "(a) 80 s, 240 m downstream; (b) 37° upstream of perpendicular, 100 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-river-time",
        "f-river-drift"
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
      "problem": "A motorboat switches off its engine at 12 m s⁻¹. The water's drag gives a = −0.2v² (SI units). Find the speed after 5 s and the distance travelled in that time.",
      "steps": [
        "Given: u = 12 m s⁻¹; a = −0.2v²",
        "Required: v(5 s), x(5 s)",
        "Principle: Separate variables in dv/dt = −kv², then integrate v(t). — Acceleration depends on velocity.",
        "dv/v² = −0.2 dt ⇒ 1/v − 1/12 = 0.2t.",
        "At t = 5 s: 1/v = 1/12 + 1 = 13/12 ⇒ v = 12/13 ≈ 0.923 m s⁻¹.",
        "v = 12/(1 + 2.4t) ⇒ x = ∫₀⁵ 12/(1 + 2.4t) dt = (12/2.4) ln(1 + 2.4t) |₀⁵ = 5 ln 13 ≈ 12.8 m.",
        "Alternative: Using a = v dv/dx: dv/v = −0.2 dx ⇒ x = 5 ln(12/v) = 5 ln 13 — same result.",
        "Trap: Applying v = u + at with a 'starting' acceleration."
      ],
      "answer": "v ≈ 0.92 m s⁻¹; x ≈ 12.8 m",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-acceleration"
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
      "problem": "A particle moving along x has acceleration a = −4x (SI units). It passes x = 0 with speed 6 m s⁻¹. Find its speed at x = 1.5 m and the greatest distance it reaches from the origin.",
      "steps": [
        "Given: a = −4x; v = 6 m s⁻¹ at x = 0",
        "Required: v at x = 1.5 m; x_max",
        "Principle: a = v dv/dx ⇒ v dv = a dx. — Acceleration given as a function of position.",
        "∫₆ᵛ v dv = ∫₀ˣ −4x dx ⇒ ½(v² − 36) = −2x² ⇒ v² = 36 − 4x².",
        "At x = 1.5: v² = 36 − 9 = 27 ⇒ v ≈ 5.20 m s⁻¹.",
        "Turning point v = 0 ⇒ x_max = 3 m.",
        "Trap: Treating −4x as a constant acceleration."
      ],
      "answer": "5.2 m s⁻¹; 3 m",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-a-v-dvdx"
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
      "problem": "Rain falls vertically at 8 m s⁻¹. A girl cycles east at 6 m s⁻¹. At what angle and in which direction should she tilt her umbrella, and what is the speed of the rain relative to her?",
      "steps": [
        "Given: v_R = 8 m s⁻¹ down; v_G = 6 m s⁻¹ east",
        "Required: tilt angle φ and |v_RG|",
        "Principle: v⃗_RG = v⃗_R − v⃗_G. — The umbrella must face the rain as she sees it.",
        "v⃗_RG = −8ĵ − 6î: it comes from the east (in front of her), slanting toward her.",
        "tan φ = 6/8 ⇒ φ ≈ 37° from the vertical, tilted forward (east).",
        "|v_RG| = √(64 + 36) = 10 m s⁻¹.",
        "Trap: Tilting the umbrella backward."
      ],
      "answer": "Tilt ≈ 37° forward (east); 10 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-rel-velocity"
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
      "problem": "A ball can be thrown at 25 m s⁻¹ to land 30 m away on level ground at two different angles. Find the two angles, the ratio of the times of flight, and verify R = 4√(H₁H₂). (g = 10 m s⁻²)",
      "steps": [
        "Given: u = 25 m s⁻¹; R = 30 m",
        "Required: θ₁, θ₂, T₁/T₂, check",
        "Principle: R = u² sin 2θ/g; complementary angles. — sin 2θ = sin(180° − 2θ).",
        "sin 2θ = Rg/u² = 300/625 = 0.48 ⇒ 2θ = 28.69° or 151.31° ⇒ θ₁ ≈ 14.3°, θ₂ ≈ 75.7°.",
        "T ∝ sin θ: T₁/T₂ = sin 14.3°/sin 75.7° = tan 14.3° ≈ 0.255.",
        "H₁ = u² sin²θ₁/2g = 31.25 × 0.0612 ≈ 1.91 m; H₂ = 31.25 × 0.9388 ≈ 29.34 m.",
        "4√(H₁H₂) = 4√(56.0) ≈ 29.9 m ≈ 30 m ✓ (exact: 4√(H₁H₂) = 4(u²/2g) sin θ cos θ = R).",
        "Alternative: T₁T₂ = (2u sin θ₁/g)(2u cos θ₁/g) = 2R/g = 6 s².",
        "Trap: Thinking only 45° can give a particular range."
      ],
      "answer": "θ ≈ 14.3° and 75.7°; T₁/T₂ ≈ 0.255",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-range",
        "f-time-of-flight",
        "f-proj-height"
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
      "problem": "A ball is projected from the foot of a 30° incline with speed 20 m s⁻¹ at 60° above the horizontal (i.e. 30° above the incline). Find the time of flight and the distance up the incline where it lands. (g = 10 m s⁻²)",
      "steps": [
        "Given: α = 30°; β = 30° above the incline; u = 20 m s⁻¹",
        "Required: T and R along the incline",
        "Principle: Axes along and perpendicular to the incline; resolve g. — The landing condition is simply y′ = 0.",
        "Along y′ (perpendicular): u sin β = 10 m s⁻¹, acceleration −g cos α = −8.66 m s⁻².",
        "T = 2u sin β/(g cos α) = 20/8.66 ≈ 2.31 s.",
        "Along x′: u cos β = 17.32 m s⁻¹, acceleration −g sin α = −5 m s⁻².",
        "R = 17.32(2.31) − ½(5)(2.31)² = 40.0 − 13.3 = 26.7 m.",
        "Formula check: R = 2u² sin β cos(α + β)/(g cos²α) = 2(400)(0.5)(0.5)/(10 × 0.75) = 26.7 m ✓.",
        "Alternative: Horizontal/vertical axes: land where y = x tan 30°; same result.",
        "Trap: Taking 60° as the angle with the incline."
      ],
      "answer": "T ≈ 2.31 s; R ≈ 26.7 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-incline-range"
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
      "problem": "A car passes a stationary police jeep at a constant 25 m s⁻¹. Two seconds later the jeep starts from rest with acceleration 5 m s⁻². When and where does it catch the car, and what is the greatest separation before that?",
      "steps": [
        "Given: v_car = 25 m s⁻¹; delay 2 s; a_jeep = 5 m s⁻²",
        "Required: catch-up time and position; maximum separation",
        "Principle: Equate positions; separation is maximum when velocities are equal. — Relative velocity is zero at the maximum of separation.",
        "Measure t from the jeep's start. Car: x_c = 25(t + 2) = 25t + 50. Jeep: x_j = 2.5t².",
        "Catch: 2.5t² = 25t + 50 ⇒ t² − 10t − 20 = 0 ⇒ t = 5 + √45 ≈ 11.7 s; x ≈ 2.5(11.7)² ≈ 343 m.",
        "Max separation when 5t = 25 ⇒ t = 5 s: x_c − x_j = 175 − 62.5 = 112.5 m.",
        "Trap: Equating velocities to find the catch-up time (that gives the maximum gap instead)."
      ],
      "answer": "Caught ≈ 11.7 s after the jeep starts, ≈ 343 m from the start; maximum gap 112.5 m",
      "answerUnit": "s",
      "formulaRefs": [
        "f-s-ut",
        "f-rel-velocity"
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
      "question": "A person walks 3 m north and then 4 m east. The magnitude of the displacement is",
      "options": [
        "5 m",
        "7 m",
        "1 m",
        "12 m"
      ],
      "correctIndex": 0,
      "solution": "The two legs are perpendicular: |Δr⃗| = √(3² + 4²) = 5 m. 7 m is the distance (path length), not the displacement.",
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
      "question": "A car covers the first half of a distance at 40 km h⁻¹ and the second half at 60 km h⁻¹. Its average speed is",
      "options": [
        "52 km h⁻¹",
        "48 km h⁻¹",
        "50 km h⁻¹",
        "45 km h⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Equal distances: average speed = 2v₁v₂/(v₁ + v₂) = 2(40)(60)/100 = 48 km h⁻¹. The car spends more time at the lower speed, so the answer is below the arithmetic mean 50.",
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
      "question": "A body starts from rest with a uniform acceleration of 2 m s⁻². The distance it covers in the 4th second is",
      "options": [
        "8 m",
        "9 m",
        "7 m",
        "16 m"
      ],
      "correctIndex": 2,
      "solution": "sₙ = u + (a/2)(2n − 1) = 0 + 1 × 7 = 7 m. Check: s(4) − s(3) = 16 − 9 = 7 m. 16 m is the distance in the first 4 seconds.",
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
      "question": "A stone is dropped from a height of 80 m. Taking g = 10 m s⁻², the time it takes to reach the ground is",
      "options": [
        "8 s",
        "2 s",
        "16 s",
        "4 s"
      ],
      "correctIndex": 3,
      "solution": "h = ½gt² ⇒ t = √(2h/g) = √(160/10) = 4 s.",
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
      "question": "The position–time graph of a body is a straight line with a constant positive slope. The body has",
      "options": [
        "constant velocity and zero acceleration",
        "constant acceleration",
        "increasing velocity",
        "zero velocity"
      ],
      "correctIndex": 0,
      "solution": "Slope of x–t = velocity. A constant slope means constant velocity, and a constant velocity means zero acceleration.",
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
      "question": "A body falls freely from rest. The distances it covers in the 1st, 2nd and 3rd seconds are in the ratio",
      "options": [
        "1 : 1 : 1",
        "1 : 3 : 5",
        "1 : 2 : 3",
        "1 : 4 : 9"
      ],
      "correctIndex": 1,
      "solution": "sₙ = (g/2)(2n − 1) with u = 0, so the distances are proportional to 1, 3, 5. (1 : 4 : 9 is the ratio of distances covered in the first 1, 2, 3 seconds.)",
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
      "question": "A ball is projected at 10 m s⁻¹ at 45° to the horizontal. Taking g = 10 m s⁻², its horizontal range is",
      "options": [
        "20 m",
        "7.07 m",
        "10 m",
        "5 m"
      ],
      "correctIndex": 2,
      "solution": "R = u² sin 2θ/g = 100 × sin 90°/10 = 10 m (the maximum range for this speed).",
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
      "question": "Statement I: At the highest point of its path, the acceleration of a projectile is zero.\nStatement II: At the highest point of its path, the velocity of a projectile is horizontal.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Both statements are false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 3,
      "solution": "The acceleration is g (downward) throughout the flight, including at the top, so I is false. At the top the vertical velocity is zero and only u cos θ remains, so the velocity is horizontal: II is true.",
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
      "question": "Assertion (A): The velocity of one freely falling body relative to another freely falling body is constant.\n\nReason (R): Both bodies have the same acceleration g.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Relative acceleration a_A − a_B = g − g = 0, so the relative velocity cannot change. Both true; the reason explains the assertion.",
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
      "question": "A boat that moves at 5 m s⁻¹ in still water heads straight across a 100 m wide river flowing at 4 m s⁻¹. How far downstream does it land?",
      "options": [
        "60 m",
        "125 m",
        "80 m",
        "100 m"
      ],
      "correctIndex": 2,
      "solution": "Crossing time = d/v = 100/5 = 20 s (only the across-component matters). Drift = w × t = 4 × 20 = 80 m.",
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
      "question": "A ball is thrown at 20 m s⁻¹ at 30° above the horizontal. Its maximum height (g = 10 m s⁻²) is",
      "options": [
        "20 m",
        "5 m",
        "10 m",
        "15 m"
      ],
      "correctIndex": 1,
      "solution": "H = u² sin²θ/(2g) = 400 × 0.25/20 = 5 m.",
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
      "question": "A car accelerates uniformly from rest to 20 m s⁻¹ in 4 s, moves at 20 m s⁻¹ for 6 s, and then decelerates uniformly to rest in 2 s. The total distance covered is",
      "options": [
        "180 m",
        "200 m",
        "160 m",
        "240 m"
      ],
      "correctIndex": 0,
      "solution": "Area under the v–t graph: triangle ½ × 4 × 20 = 40 m, rectangle 6 × 20 = 120 m, triangle ½ × 2 × 20 = 20 m. Total 180 m.",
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
      "question": "A car moving at speed u stops in 20 m when the brakes give a certain constant deceleration. With the same deceleration, the stopping distance at speed 2u is",
      "options": [
        "40 m",
        "20 m",
        "160 m",
        "80 m"
      ],
      "correctIndex": 3,
      "solution": "From v² = u² − 2as with v = 0, s = u²/(2a) ∝ u². Doubling u multiplies s by 4: 80 m.",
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
      "question": "A particle moves on a circle of radius 2 m at a constant speed of 4 m s⁻¹. Its acceleration is",
      "options": [
        "16 m s⁻² along the tangent",
        "zero",
        "8 m s⁻² toward the centre",
        "2 m s⁻² toward the centre"
      ],
      "correctIndex": 2,
      "solution": "Centripetal acceleration v²/r = 16/2 = 8 m s⁻², directed toward the centre. It is not zero: the direction of the velocity changes.",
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
      "question": "The position of a particle is x = 3t² − 2t + 5 (SI units). Its velocity at t = 2 s is",
      "options": [
        "14 m s⁻¹",
        "10 m s⁻¹",
        "12 m s⁻¹",
        "8 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "v = dx/dt = 6t − 2 = 10 m s⁻¹ at t = 2 s.",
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
      "question": "A ball is thrown horizontally at 10 m s⁻¹ from a height of 20 m. Taking g = 10 m s⁻², it lands at a horizontal distance of",
      "options": [
        "20 m",
        "10 m",
        "40 m",
        "14.1 m"
      ],
      "correctIndex": 0,
      "solution": "Time to fall: t = √(2h/g) = √4 = 2 s. Horizontal distance = 10 × 2 = 20 m.",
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
      "question": "The SI unit of acceleration is",
      "options": [
        "m s⁻²",
        "m s⁻¹",
        "m² s⁻¹",
        "s m⁻¹"
      ],
      "correctIndex": 0,
      "solution": "Acceleration = change of velocity (m s⁻¹) per unit time (s): m s⁻².",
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
      "question": "The slope of a velocity–time graph gives",
      "options": [
        "distance",
        "acceleration",
        "displacement",
        "speed"
      ],
      "correctIndex": 1,
      "solution": "Slope = Δv/Δt = acceleration. The area under the graph gives displacement.",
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
      "number": 19,
      "level": "board",
      "label": "Practice question",
      "question": "For a body in uniform (constant-velocity) motion, the velocity–time graph is",
      "options": [
        "a parabola",
        "a straight line parallel to the velocity axis",
        "a straight line parallel to the time axis",
        "a straight line through the origin with positive slope"
      ],
      "correctIndex": 2,
      "solution": "Constant velocity: v does not change with t, so the graph is horizontal. A line through the origin would mean uniform acceleration from rest.",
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
      "number": 20,
      "level": "board",
      "label": "Practice question",
      "question": "For a given launch speed, the horizontal range on level ground is greatest when the angle of projection is",
      "options": [
        "30°",
        "60°",
        "90°",
        "45°"
      ],
      "correctIndex": 3,
      "solution": "R = u² sin 2θ/g is largest when sin 2θ = 1, i.e. θ = 45°.",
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
      "question": "Rain falls vertically at 4 m s⁻¹. A man walks at 3 m s⁻¹. The speed of the rain relative to the man and the way he should hold his umbrella are",
      "options": [
        "7 m s⁻¹; vertical",
        "1 m s⁻¹; tilted forward at tan⁻¹(4/3) to the vertical",
        "5 m s⁻¹; tilted forward at tan⁻¹(3/4) to the vertical",
        "5 m s⁻¹; tilted backward at tan⁻¹(3/4) to the vertical"
      ],
      "correctIndex": 2,
      "solution": "v⃗_rain,man = v⃗_rain − v⃗_man: 4 m s⁻¹ down and 3 m s⁻¹ backward (toward him from the front). Magnitude 5 m s⁻¹, at tan⁻¹(3/4) ≈ 37° from the vertical; the umbrella is tilted forward to meet it.",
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
      "question": "A particle moving in a straight line has acceleration a = −kv (k a positive constant) and initial speed u. Its speed as a function of the distance x covered is",
      "options": [
        "v = √(u² − 2kx)",
        "v = u − kx",
        "v = u e^(−kx)",
        "v = u/(1 + kx)"
      ],
      "correctIndex": 1,
      "solution": "Use a = v dv/dx: v dv/dx = −kv ⇒ dv/dx = −k ⇒ v = u − kx (linear in x; it stops after u/k). The exponential form u e^(−kt) is the speed as a function of time.",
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
      "question": "Assertion (A): A ball thrown horizontally and a ball dropped from rest at the same instant from the same height reach level ground at the same time.\n\nReason (R): The vertical motion of a projectile does not depend on its horizontal velocity.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Both have zero initial vertical velocity and the same vertical acceleration g, so their vertical motions are identical: t = √(2h/g) for both. The reason (independence of perpendicular motions) is the correct explanation.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: For a given launch speed, the range on level ground is greatest when the launch angle is 45°.\nStatement II: For a projectile launched from the top of a cliff onto the ground below, the range is also greatest at 45°.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "On level ground R = u² sin 2θ/g is largest at 45°. From a height the extra fall time favours a flatter launch: the optimum angle is less than 45°. So I is true and II false.",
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
      "id": "xp-p24",
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A particle starts from rest. Its acceleration is +2 m s⁻² from t = 0 to 3 s and −1 m s⁻² from t = 3 s to 5 s. Its velocity at t = 5 s is",
      "options": [
        "2 m s⁻¹",
        "4 m s⁻¹",
        "6 m s⁻¹",
        "8 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Δv = area under the a–t graph = (2)(3) + (−1)(2) = 6 − 2 = 4 m s⁻¹. Starting from rest, v(5) = 4 m s⁻¹.",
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
      "id": "xp-p25",
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Trains of lengths 100 m and 150 m move on parallel tracks in opposite directions at 20 m s⁻¹ and 30 m s⁻¹. The time they take to cross each other completely is",
      "options": [
        "10 s",
        "12.5 s",
        "5 s",
        "25 s"
      ],
      "correctIndex": 2,
      "solution": "Relative speed (opposite directions) = 20 + 30 = 50 m s⁻¹. Relative distance to cover = 100 + 150 = 250 m. Time = 5 s. (25 s would be for the same direction, relative speed 10 m s⁻¹.)",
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
      "question": "A stone is thrown vertically upward at 20 m s⁻¹ from the top of a 25 m tower. Taking g = 10 m s⁻², it reaches the ground after",
      "options": [
        "5 s",
        "4 s",
        "1 s",
        "6 s"
      ],
      "correctIndex": 0,
      "solution": "Upward positive, origin at the top: −25 = 20t − 5t² ⇒ t² − 4t − 5 = 0 ⇒ (t − 5)(t + 1) = 0 ⇒ t = 5 s (reject −1 s). 4 s is the time to return to the top of the tower.",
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
      "id": "xp-p28",
      "number": 8,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "For a projectile launched at 45° on level ground, the ratio of maximum height to range is",
      "options": [
        "4 : 1",
        "1 : 4",
        "1 : 2",
        "1 : 1"
      ],
      "correctIndex": 1,
      "solution": "H/R = (u² sin²θ/2g)/(u² sin 2θ/g) = tan θ/4 = 1/4 at 45°.",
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
      "number": 9,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The path of a projectile (launched from the origin, x horizontal, y vertical, SI units) is y = 2x − x²/10. Its horizontal range is",
      "options": [
        "20 m",
        "10 m",
        "40 m",
        "5 m"
      ],
      "correctIndex": 0,
      "solution": "y = x tan θ (1 − x/R) = 2x(1 − x/20) gives R = 20 m directly (y = 0 at x = 20 m). Also tan θ = 2 and H = y(10) = 10 m.",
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
      "number": 10,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A body moving at 20 m s⁻¹ decelerates with a = −0.5v (SI units). The distance it covers while its speed falls to 10 m s⁻¹ is",
      "options": [
        "40 m",
        "10 m",
        "13.9 m",
        "20 m"
      ],
      "correctIndex": 3,
      "solution": "v dv/dx = −0.5v ⇒ dv/dx = −0.5 ⇒ v = 20 − 0.5x. v = 10 ⇒ x = 20 m. (The time taken is ln 2/0.5 ≈ 1.39 s; 13.9 m is a trap from mixing the two.)",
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
      "number": 11,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): For a particle in uniform circular motion, the average acceleration over half a revolution is not zero.\n\nReason (R): Over half a revolution the velocity reverses direction.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Over half a revolution v⃗ → −v⃗, so |Δv⃗| = 2v and the average acceleration 2v/(πr/v) = 2v²/(πr) ≠ 0. Both true; the reason explains it. (Over a full revolution the average acceleration is zero.)",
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
      "id": "xp-p37",
      "number": 12,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Statement I: If the velocity and acceleration of a particle are perpendicular at some instant, its speed is not changing at that instant.\nStatement II: If the velocity and acceleration are perpendicular at every instant, the path must be a circle.",
      "options": [
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "d(v²)/dt = 2v⃗·a⃗ = 0, so the speed is momentarily constant (I true). Perpendicular acceleration keeps the speed constant but the path's curvature equals a/v², which may vary (e.g. a spiral if |a⃗| changes), so the path need not be a circle (II false).",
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
      "id": "xp-p38",
      "number": 13,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A particle's position is x = 10t − 5t² (SI) for 0 ≤ t ≤ 2 s. Over this interval, its average speed and average velocity are respectively",
      "options": [
        "5 m s⁻¹ and 0",
        "0 and 5 m s⁻¹",
        "10 m s⁻¹ and 0",
        "5 m s⁻¹ and 5 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "v = 10 − 10t, zero at t = 1 s. x goes 0 → 5 m (t = 1 s) → 0 (t = 2 s). Distance = 10 m, displacement = 0. Average speed = 10/2 = 5 m s⁻¹; average velocity = 0.",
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
      "text": "Distance vs displacement; average speed vs average velocity.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sign convention and the meaning of the sign of a.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Reading and sketching x–t, v–t, a–t graphs (slopes, areas, reversals).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Deriving the equations of motion (calculus and graphical).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Displacement in the nth second; stopping distance.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vertical throw and fall, including from moving platforms.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Variable acceleration: a(t), a(v), a(x).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Relative velocity in 1-D: overtaking, chase, two falling bodies.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Projectile: trajectory, T, H, R, velocity at any instant.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Horizontal projection from a height.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Projectile on an incline.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-12",
      "text": "Rain-umbrella and river-crossing problems; closest approach.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-13",
      "text": "Centripetal acceleration derivation.",
      "provenance": {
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

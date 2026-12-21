// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11CircularMotion: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-circular-motion",
  "cls": "11",
  "slug": "circular-motion",
  "title": "Circular Motion",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 3 (uniform circular motion) and Ch. 4 (dynamics of uniform circular motion) (rationalised)",
    "neetUnit": "Unit 2 Kinematics; Unit 3 Laws of Motion",
    "jeeMainUnit": "Unit 2 Kinematics; Unit 3 Laws of Motion",
    "jeeAdvancedArea": "Mechanics — uniform and non-uniform circular motion, centripetal force, vertical circle",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Circular motion is the simplest motion in which the velocity keeps changing direction. This chapter brings together the kinematics and dynamics of motion in a circle: angular displacement, velocity and acceleration; the centripetal acceleration of uniform circular motion and the extra tangential acceleration of non-uniform motion; the forces that supply the centripetal force on flat and banked roads and in a conical pendulum; and motion in a vertical circle, where speed and the required force change round the path.",
    "learningOutcomes": [
      "Define angular displacement, velocity and acceleration and relate them to linear quantities.",
      "Derive the centripetal acceleration v²/r and use it with the tangential acceleration.",
      "Apply the equations of motion for constant angular acceleration.",
      "Identify the real force that supplies the centripetal force in a given situation.",
      "Find the safe speeds on flat and banked curves, with and without friction.",
      "Analyse a conical pendulum.",
      "Analyse motion in a vertical circle, including the minimum speeds for completing the loop.",
      "Find where a body leaves a smooth curved surface."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-kinematics",
      "title": "Kinematics of Circular Motion",
      "sectionIds": [
        "angular-variables",
        "uniform-circular",
        "non-uniform-circular"
      ]
    },
    {
      "id": "part-dynamics",
      "title": "Dynamics of Circular Motion",
      "sectionIds": [
        "centripetal-force",
        "flat-curve",
        "banked-road",
        "conical-pendulum"
      ]
    },
    {
      "id": "part-vertical",
      "title": "Motion in a Vertical Circle",
      "sectionIds": [
        "vertical-circle-string",
        "vertical-circle-rod"
      ]
    }
  ],
  "notes": [
    {
      "id": "angular-variables",
      "heading": "Angular variables",
      "body": "A particle P moving on a circle of radius r is located by the angular position θ, the angle between the radius OP and a fixed reference line, measured in radians. As it moves, the arc length travelled is\n\n  s = rθ (θ in radians).\n\nThe angular velocity is ω = dθ/dt (rad s⁻¹), and the angular acceleration is α = dω/dt (rad s⁻²). Differentiating s = rθ with r constant gives the links with linear quantities:\n\n  v = rω, a_t = rα,\n\nwhere v is the speed along the circle and a_t is the tangential acceleration (the rate of change of speed).\n\nFor uniform motion the period (time for one revolution) is T = 2π/ω = 2πr/v and the frequency is ν = 1/T, so ω = 2πν. A wheel turning at 120 revolutions per minute has ν = 2 Hz and ω = 4π rad s⁻¹.\n\nAngular velocity is a vector along the axis of rotation, given by the right-hand rule (curl the fingers in the sense of rotation; the thumb points along ω⃗). In vector form, v⃗ = ω⃗ × r⃗.",
      "points": [
        "s = rθ; v = rω; a_t = rα (θ in radians).",
        "T = 2π/ω = 2πr/v; ω = 2πν.",
        "ω⃗ along the axis (right-hand rule); v⃗ = ω⃗ × r⃗."
      ],
      "figures": [
        {
          "id": "fig-d01-angular-variables",
          "src": "/content/c11-circular-motion/D01-angular-variables.svg",
          "alt": "A particle P on a circle of radius r centred at O. The radius OP makes angle θ with a fixed reference line; the arc from the reference line to P has length s = rθ. P's velocity v = rω is tangent to the circle.",
          "provenance": {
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
        "f-angular-linear",
        "f-period-frequency-circ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "uniform-circular",
      "heading": "Uniform circular motion and centripetal acceleration",
      "body": "In uniform circular motion the speed is constant but the direction of the velocity changes continuously, so the particle is accelerating. The acceleration points towards the centre of the circle and is called the centripetal acceleration:\n\n  a_c = v²/r = ω²r = vω.\n\nIt is perpendicular to the velocity at every instant, so it changes only the direction of motion, never the speed. Its magnitude is constant but its direction keeps turning, so uniform circular motion is not motion with constant acceleration — the equations of Chapter 3 for constant acceleration do not apply to it.\n\nFor example, the Moon (r = 3.84 × 10⁸ m, T = 27.3 days) has a_c = 4π²r/T² ≈ 2.7 × 10⁻³ m s⁻², which is just what Earth's gravity provides at that distance.\n\nDerivation — Centripetal acceleration a = v²/r\n1. Let P move from A to B on a circle of radius r in time Δt, the radius turning through Δθ. The velocities v⃗_A and v⃗_B have the same magnitude v and are perpendicular to their radii, so the angle between them is also Δθ.\n2. Draw v⃗_A and v⃗_B from a common point: the change Δv⃗ = v⃗_B − v⃗_A closes an isosceles triangle with sides v, v and angle Δθ, so |Δv⃗| ≈ vΔθ for small Δθ.\n3. As Δt → 0, Δv⃗ becomes perpendicular to v⃗, i.e. along the radius towards the centre.\n4. Magnitude: a = |Δv⃗|/Δt = v(Δθ/Δt) = vω = v²/r (using ω = v/r).\nResult: a_c = v²/r = ω²r, directed towards the centre.",
      "points": [
        "a_c = v²/r = ω²r = vω, towards the centre.",
        "Changes direction only, not speed.",
        "Not constant acceleration (its direction rotates)."
      ],
      "figures": [
        {
          "id": "fig-d02-velocity-change",
          "src": "/content/c11-circular-motion/D02-velocity-change.svg",
          "alt": "Left: a particle moves anticlockwise at constant speed from A to B on a circle, its radius turning through Δθ; the velocities at A and B have equal length and are tangent to the circle. Right: the two velocity vectors drawn from a common point make the same angle Δθ; the vector Δv joining their tips points towards the centre of the circle, with magnitude about vΔθ.",
          "provenance": {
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
        "f-centripetal-acc"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "non-uniform-circular",
      "heading": "Non-uniform circular motion",
      "body": "If the speed changes as the particle goes round, the acceleration has two perpendicular components (Fig. D03):\n\n- centripetal (radial) a_c = v²/r towards the centre, which changes the direction of motion;\n- tangential a_t = dv/dt = rα along the velocity (or opposite to it if the particle is slowing), which changes the speed.\n\nThe total acceleration is\n\n  a = √(a_c² + a_t²), at an angle φ to the radius with tan φ = a_t/a_c.\n\nIt no longer points at the centre. In uniform motion a_t = 0; at the instant a particle starts from rest, a_c = 0.\n\nConstant angular acceleration. The equations have the same form as for linear motion with constant acceleration:\n\n  ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.\n\nRemember that θ here is in radians; the number of revolutions is θ/2π.",
      "points": [
        "a_t = dv/dt = rα; a_c = v²/r.",
        "a = √(a_c² + a_t²).",
        "ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ."
      ],
      "figures": [
        {
          "id": "fig-d03-acceleration-components",
          "src": "/content/c11-circular-motion/D03-acceleration-components.svg",
          "alt": "A particle speeding up as it moves anticlockwise round a circle. Its centripetal acceleration a_c points towards the centre and its tangential acceleration a_t points along the velocity. Their resultant a points inside the circle but not at the centre, at angle φ to the radius.",
          "provenance": {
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
        "f-total-acc",
        "f-angular-kinematics"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "centripetal-force",
      "heading": "Centripetal force",
      "body": "By Newton's second law, a body of mass m moving in a circle needs a net force towards the centre\n\n  F_c = mv²/r = mω²r.\n\nThis centripetal force is not a new kind of force. It is the name for whatever combination of real forces points towards the centre: the tension in a string whirling a stone; friction between tyres and road for a car on a flat bend; a component of the normal force on a banked road; gravity for a satellite; the magnetic force on a charged particle.\n\nSolving problems. Draw a free-body diagram; choose one axis along the radius (towards the centre) and one along the tangent; then write\n\n  ΣF (towards centre) = mv²/r, ΣF (tangential) = ma_t.\n\nIf the required centripetal force is not available — the string breaks or the road is too slippery — the body moves off along the tangent, not outward along the radius.\n\nCentrifugal force is a pseudo-force that appears only when the motion is described from a frame rotating with the body. In that frame, a force mω²r directed away from the centre is added so that Newton's laws can be used. Passengers in a turning car \"feel thrown outward\" because their bodies tend to continue in a straight line while the car turns beneath them. In an inertial frame, there is no centrifugal force.",
      "points": [
        "F_c = mv²/r is supplied by real forces.",
        "Radial equation: ΣF_in = mv²/r; tangential: ΣF_t = ma_t.",
        "Without enough force the body leaves along the tangent.",
        "Centrifugal force: pseudo-force in a rotating frame only."
      ],
      "formulaRefs": [
        "f-centripetal-force"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "flat-curve",
      "heading": "Flat curves and turntables",
      "body": "On a level road, the only horizontal force on a car is static friction from the road, which points towards the centre of the bend (Fig. D04). The normal force N = mg, so friction can be at most μ_s mg. Turning safely requires\n\n  mv²/r ≤ μ_s mg ⇒ v ≤ v_max = √(μ_s rg).\n\nThe maximum safe speed does not depend on the mass of the vehicle. It falls on wet or icy roads (smaller μ_s) and on sharper bends (smaller r).\n\nThe same reasoning applies to a coin on a rotating turntable: it stays in place while mω²r ≤ μmg, i.e. ω ≤ √(μg/r). Coins further out slip first.\n\nA cyclist on a level road leans inwards at an angle θ to the vertical so that the resultant of the normal force and friction passes through the centre of mass: tan θ = v²/(rg).",
      "points": [
        "Flat road: friction supplies mv²/r; v_max = √(μrg).",
        "Independent of mass.",
        "Turntable: slips when ω > √(μg/r).",
        "Cyclist leans: tan θ = v²/rg."
      ],
      "figures": [
        {
          "id": "fig-d04-flat-curve",
          "src": "/content/c11-circular-motion/D04-flat-curve.svg",
          "alt": "Rear view of a car on a level road turning left. Its weight mg acts downward and the normal force N upward; the static friction force f from the road acts horizontally towards the centre of the curve and is the only horizontal force, supplying the centripetal force mv²/r.",
          "provenance": {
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
        "f-flat-curve"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "banked-road",
      "heading": "Banked roads",
      "body": "Relying on friction is unsafe, so curves on highways and railway tracks are banked: the outer edge is raised so the road makes an angle θ with the horizontal (Fig. D05). The normal force is then tilted towards the centre and its horizontal component helps supply the centripetal force.\n\nWithout friction. Vertical: N cos θ = mg. Horizontal: N sin θ = mv²/r. Dividing,\n\n  tan θ = v²/(rg).\n\nAt this one speed, v₀ = √(rg tan θ), the car needs no friction at all.\n\nWith friction (coefficient μ). Above v₀ the car tends to slide up and outward, so friction acts down the slope; below v₀ it tends to slide down, and friction acts up the slope. The safe range of speeds is v_min ≤ v ≤ v_max, with\n\n  v_max = √(rg (μ + tan θ)/(1 − μ tan θ)), v_min = √(rg (tan θ − μ)/(1 + μ tan θ)).\n\nIf μ ≥ tan θ, then v_min = 0 and the car can stand still on the bank without sliding.\n\nRailway tracks are banked by raising the outer rail; for track gauge l and height difference h, tan θ ≈ sin θ = h/l.\n\nDerivation — Maximum speed on a banked road with friction\n1. At v_max the car is about to slide up the bank, so friction f = μN acts down the slope.\n2. Vertical: N cos θ − f sin θ = mg ⇒ N(cos θ − μ sin θ) = mg.\n3. Horizontal (towards the centre): N sin θ + f cos θ = mv²/r ⇒ N(sin θ + μ cos θ) = mv²/r.\n4. Divide: v²/(rg) = (sin θ + μ cos θ)/(cos θ − μ sin θ) = (tan θ + μ)/(1 − μ tan θ).\n5. With μ = 0 this reduces to tan θ = v²/rg, the friction-free design speed.\nResult: v_max = √(rg (μ + tan θ)/(1 − μ tan θ)).",
      "points": [
        "No friction: tan θ = v²/rg.",
        "v_max = √(rg(μ + tan θ)/(1 − μ tan θ)).",
        "v_min = √(rg(tan θ − μ)/(1 + μ tan θ)); zero if μ ≥ tan θ.",
        "Railway: tan θ ≈ h/l."
      ],
      "figures": [
        {
          "id": "fig-d05-banked-road",
          "src": "/content/c11-circular-motion/D05-banked-road.svg",
          "alt": "Cross-section of a road banked at angle θ, rising towards the outside of the curve. A car on it feels its weight mg downward and the normal force N perpendicular to the road surface. N has a vertical component N cos θ balancing mg and a horizontal component N sin θ towards the centre of the curve, which supplies the centripetal force.",
          "provenance": {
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
        "f-banking"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "conical-pendulum",
      "heading": "The conical pendulum",
      "body": "A bob of mass m on a string of length L, moving at constant speed in a horizontal circle so that the string sweeps out a cone at angle θ to the vertical, is a conical pendulum (Fig. D06). The radius of the circle is r = L sin θ.\n\nOnly two forces act: tension T along the string and weight mg.\n\n- Vertical: T cos θ = mg (no vertical acceleration).\n- Horizontal: T sin θ = mω²r = mω²L sin θ.\n\nSo T = mω²L and cos θ = g/(ω²L), and the period of revolution is\n\n  T_rev = 2π√(L cos θ/g) = 2π√(h/g),\n\nwhere h = L cos θ is the height of the point of suspension above the plane of the circle. Also tan θ = v²/(rg).\n\nAs ω increases the string rises towards the horizontal, but it can never become exactly horizontal: something must balance the weight. For ω² < g/L there is no conical motion at all; the bob just hangs.",
      "points": [
        "T cos θ = mg; T sin θ = mv²/r.",
        "Period 2π√(L cos θ/g); tension mω²L.",
        "tan θ = v²/rg; string never horizontal."
      ],
      "figures": [
        {
          "id": "fig-d06-conical-pendulum",
          "src": "/content/c11-circular-motion/D06-conical-pendulum.svg",
          "alt": "A bob hangs from a fixed point on a string of length L making angle θ with the vertical and moves in a horizontal circle of radius r = L sin θ, a height h = L cos θ below the support. The forces on the bob are the tension T along the string and its weight mg; the vertical component of T balances mg and the horizontal component supplies the centripetal force.",
          "provenance": {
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
        "f-conical"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "vertical-circle-string",
      "heading": "Vertical circle: string and track",
      "body": "A stone of mass m whirled on a string of length r in a vertical circle does not move at constant speed: gravity slows it on the way up and speeds it on the way down. Two tools solve every problem:\n\n1. Energy conservation (tension does no work, being perpendicular to the motion): v² = u² − 2gr(1 − cos θ), where u is the speed at the bottom and θ is measured from the lowest point.\n2. Radial equation: T − mg cos θ = mv²/r.\n\nAt the bottom: T_bottom = mg + mu²/r. At the top: T_top = mv_top²/r − mg.\n\nA string can only pull, so T ≥ 0 everywhere. The tension is least at the top; the condition to complete the circle is T_top ≥ 0, which gives\n\n  v_top ≥ √(gr), and therefore u ≥ √(5gr) at the bottom.\n\nWith exactly the minimum speed, T_top = 0 and T_bottom = 6mg. In general, T_bottom − T_top = 6mg, whatever the speed.\n\nIf u is less than √(5gr), there are two cases:\n- u ≤ √(2gr): the stone rises no higher than the level of the centre and swings back like a pendulum (tension stays positive);\n- √(2gr) < u < √(5gr): the string goes slack somewhere above the centre level and the stone then follows a parabola.\n\nThe same results apply to a bead or car moving inside a smooth vertical loop, with the normal force N in place of T: a roller coaster must enter the bottom of a loop at at least √(5gr).\n\nDerivation — Minimum speeds for a complete vertical circle (string)\n1. At the top, both T and mg point down towards the centre: T_top + mg = mv_top²/r.\n2. The string must stay taut: T_top ≥ 0 ⇒ v_top² ≥ gr.\n3. Energy from bottom to top (height gain 2r): u² = v_top² + 4gr ≥ 5gr ⇒ u ≥ √(5gr).\n4. At the bottom: T_bottom = mg + mu²/r. With u² = v_top² + 4gr: T_bottom − T_top = (mg + mu²/r) − (mv_top²/r − mg) = 2mg + 4mg = 6mg.\nResult: v_top,min = √(gr); u_min = √(5gr); T_bottom − T_top = 6mg.",
      "points": [
        "Energy: v² = u² − 2gr(1 − cos θ).",
        "Radial: T − mg cos θ = mv²/r.",
        "String: v_top ≥ √(gr); u ≥ √(5gr).",
        "T_bottom − T_top = 6mg.",
        "u ≤ √(2gr): oscillates; √(2gr) < u < √(5gr): slackens."
      ],
      "figures": [
        {
          "id": "fig-d07-vertical-circle",
          "src": "/content/c11-circular-motion/D07-vertical-circle.svg",
          "alt": "A stone on a string moves in a vertical circle of radius r about O. At the top, the tension T_top and the weight mg both point down towards O, and the speed must be at least √(gr). At the bottom, the tension T_bottom points up towards O and the weight down; the speed there must be at least √(5gr) for the stone to complete the circle.",
          "provenance": {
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
      "id": "vertical-circle-rod",
      "heading": "Vertical circle: rod and leaving a surface",
      "body": "Light rigid rod (or a bead threaded on a circular wire, or a body in a closed tube). A rod can push as well as pull, so the only requirement is that the body reaches the top with v_top ≥ 0:\n\n  u ≥ √(4gr) = 2√(gr).\n\nAt the top, the rod pushes outward (compression) if v_top² < gr and pulls if v_top² > gr.\n\nMoving over a convex surface. A car going over a hump of radius r: at the top, mg − N = mv²/r, so N = m(g − v²/r). The car loses contact (N = 0) if v ≥ √(gr).\n\nSliding off a smooth hemisphere. A small block starts from rest at the top of a smooth fixed hemisphere of radius R and slides down (Fig. D08). At angle θ from the vertical:\n\n- Energy: v² = 2gR(1 − cos θ).\n- Radial: mg cos θ − N = mv²/R.\n\nIt leaves the surface when N = 0: mg cos θ = 2mg(1 − cos θ), so\n\n  cos θ = 2/3, θ ≈ 48.2°,\n\nat a height 2R/3 above the centre. The result does not depend on the mass or on g. If the block starts with speed v₀ at the top, it leaves where cos θ = (2 + v₀²/(gR))/3, and if v₀ ≥ √(gR) it leaves immediately.\n\nDerivation — Where a block leaves a smooth hemisphere\n1. Energy from the top (rest) to angle θ: ½mv² = mgR(1 − cos θ).\n2. Radial equation (towards the centre): mg cos θ − N = mv²/R = 2mg(1 − cos θ).\n3. So N = mg(3 cos θ − 2).\n4. Contact is lost when N = 0: cos θ = 2/3, at height R cos θ = 2R/3 above the centre.\nResult: Leaves the surface at cos θ = 2/3 (θ ≈ 48.2°), independent of m and g.",
      "points": [
        "Rod/tube: u ≥ 2√(gr) (v_top ≥ 0).",
        "Over a hump: N = m(g − v²/r); airborne if v ≥ √(gr).",
        "Smooth hemisphere from rest: leaves at cos θ = 2/3."
      ],
      "figures": [
        {
          "id": "fig-d08-hemisphere",
          "src": "/content/c11-circular-motion/D08-hemisphere.svg",
          "alt": "A small block starts from rest at the top of a smooth fixed hemisphere of radius R and slides down its surface. At angle θ from the vertical, where cos θ = 2/3 (a height 2R/3 above the centre), the normal force falls to zero and the block leaves the surface, following a parabolic path that lands beyond the hemisphere.",
          "provenance": {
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
        "f-leaving-sphere"
      ],
      "provenance": {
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
      "text": "s = rθ, v = rω, a_t = rα (radians).",
      "ref": "angular-variables",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "T = 2π/ω = 2πr/v; ω = 2πν.",
      "ref": "angular-variables",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "a_c = v²/r = ω²r towards the centre.",
      "ref": "uniform-circular",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Uniform circular motion is accelerated, not constant-acceleration motion.",
      "ref": "uniform-circular",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "a = √(a_c² + a_t²); a_t = dv/dt.",
      "ref": "non-uniform-circular",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.",
      "ref": "non-uniform-circular",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F_c = mv²/r is supplied by real forces.",
      "ref": "centripetal-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Centrifugal force exists only in a rotating frame.",
      "ref": "centripetal-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Level curve: v_max = √(μrg), independent of mass.",
      "ref": "flat-curve",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Banking: tan θ = v²/rg; with friction v_max = √(rg(μ + tan θ)/(1 − μ tan θ)).",
      "ref": "banked-road",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conical pendulum: period 2π√(L cos θ/g).",
      "ref": "conical-pendulum",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "String: v_top ≥ √(gr), u ≥ √(5gr).",
      "ref": "vertical-circle-string",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "T_bottom − T_top = 6mg.",
      "ref": "vertical-circle-string",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod/tube: u ≥ 2√(gr).",
      "ref": "vertical-circle-rod",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Smooth hemisphere from rest: leaves at cos θ = 2/3.",
      "ref": "vertical-circle-rod",
      "provenance": {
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
      "id": "f-angular-linear",
      "label": "Angular and linear quantities",
      "expression": "s = rθ; v = rω; a_t = rα",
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
        },
        {
          "symbol": "r",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "θ in radians",
        "fixed radius"
      ],
      "derivedFrom": "Definition of the radian",
      "commonMistakes": [
        "using degrees in s = rθ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-period-frequency-circ",
      "label": "Period and frequency of revolution",
      "expression": "T = 2π/ω = 2πr/v; ω = 2πν",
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
        }
      ],
      "conditions": [
        "uniform circular motion"
      ],
      "derivedFrom": "One revolution = 2π rad",
      "commonMistakes": [
        "forgetting to convert rpm to rad s⁻¹ (× 2π/60)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-angular-kinematics",
      "label": "Constant angular acceleration",
      "expression": "ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ",
      "variables": [
        {
          "symbol": "ω₀",
          "name": "initial angular velocity",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "α constant"
      ],
      "derivedFrom": "Integrate α = dω/dt",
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
      "id": "f-centripetal-acc",
      "label": "Centripetal acceleration",
      "expression": "a_c = v²/r = ω²r = vω (towards the centre)",
      "variables": [
        {
          "symbol": "a_c",
          "name": "centripetal acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "circular path of radius r"
      ],
      "derivedFrom": "|Δv⃗| = vΔθ",
      "commonMistakes": [
        "treating uniform circular motion as constant acceleration"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-total-acc",
      "label": "Acceleration in non-uniform circular motion",
      "expression": "a = √(a_c² + a_t²); tan φ = a_t/a_c",
      "variables": [
        {
          "symbol": "a_t",
          "name": "tangential acceleration dv/dt",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "speed changing"
      ],
      "derivedFrom": "Perpendicular components",
      "commonMistakes": [
        "adding a_c and a_t as scalars"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-centripetal-force",
      "label": "Centripetal force",
      "expression": "F_c = mv²/r = mω²r",
      "variables": [
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "F_c",
          "name": "net force towards the centre",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "supplied by real forces"
      ],
      "derivedFrom": "F = ma with a = v²/r",
      "commonMistakes": [
        "adding 'centripetal force' as an extra force on a free-body diagram"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-flat-curve",
      "label": "Maximum speed on a level curve",
      "expression": "v_max = √(μ_s rg); cyclist lean tan θ = v²/rg",
      "variables": [
        {
          "symbol": "μ_s",
          "name": "coefficient of static friction",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "g",
          "name": "acceleration due to gravity",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "friction supplies the centripetal force"
      ],
      "derivedFrom": "mv²/r ≤ μmg",
      "commonMistakes": [
        "including the mass"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-banking",
      "label": "Banked road",
      "expression": "tan θ = v²/rg; v_max = √(rg(μ + tan θ)/(1 − μ tan θ)); v_min = √(rg(tan θ − μ)/(1 + μ tan θ))",
      "variables": [
        {
          "symbol": "θ",
          "name": "banking angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "circular bend of radius r"
      ],
      "derivedFrom": "Resolve N and f vertically and horizontally",
      "commonMistakes": [
        "using the friction direction for v_max at v_min"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-conical",
      "label": "Conical pendulum",
      "expression": "T cos θ = mg; T sin θ = mv²/r; period = 2π√(L cos θ/g)",
      "variables": [
        {
          "symbol": "L",
          "name": "string length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "angle of string with vertical",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "steady horizontal circle"
      ],
      "derivedFrom": "Vertical balance + horizontal centripetal equation",
      "commonMistakes": [
        "using r instead of L cos θ in the period"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "label": "Vertical circle (string)",
      "expression": "v_top ≥ √(gr); u_bottom ≥ √(5gr); T_bottom − T_top = 6mg",
      "variables": [
        {
          "symbol": "u",
          "name": "speed at the bottom",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "string or inside a smooth track"
      ],
      "derivedFrom": "Energy conservation + T_top ≥ 0",
      "commonMistakes": [
        "using the rod condition for a string"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-leaving-sphere",
      "label": "Leaving a smooth hemisphere",
      "expression": "from rest at the top: cos θ = 2/3; with speed v₀: cos θ = (2 + v₀²/gR)/3",
      "variables": [
        {
          "symbol": "R",
          "name": "radius of hemisphere",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "smooth fixed surface"
      ],
      "derivedFrom": "N = mg(3 cos θ − 2) = 0",
      "commonMistakes": [
        "setting v = 0 instead of N = 0"
      ],
      "provenance": {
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
      "id": "g-kinematics",
      "title": "G1 — Kinematics of circular motion",
      "formulaIds": [
        "f-angular-linear",
        "f-period-frequency-circ",
        "f-angular-kinematics",
        "f-centripetal-acc",
        "f-total-acc"
      ]
    },
    {
      "id": "g-dynamics",
      "title": "G2 — Centripetal force, curves, conical pendulum",
      "formulaIds": [
        "f-centripetal-force",
        "f-flat-curve",
        "f-banking",
        "f-conical"
      ]
    },
    {
      "id": "g-vertical",
      "title": "G3 — Vertical circle and leaving a surface",
      "formulaIds": [
        "f-vertical-circle",
        "f-leaving-sphere"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-angular-linear",
    "f-angular-kinematics",
    "f-centripetal-acc",
    "f-centripetal-force",
    "f-flat-curve",
    "f-banking",
    "f-vertical-circle"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A wheel of radius 0.5 m turns at 300 revolutions per minute. Find its angular velocity and the speed of a point on its rim.",
      "steps": [
        "Given: r = 0.5 m; 300 rpm",
        "Required: ω, v",
        "Principle: ω = 2πν; v = rω. — Each revolution is 2π rad.",
        "ν = 300/60 = 5 rev s⁻¹ ⇒ ω = 2π × 5 = 10π ≈ 31.4 rad s⁻¹.",
        "v = rω = 0.5 × 31.4 ≈ 15.7 m s⁻¹.",
        "Alternative: v = 2πr × (revolutions per second) = π × 5 ≈ 15.7 m s⁻¹.",
        "Trap: Using 300 directly as ω."
      ],
      "answer": "15.7 m s⁻¹; ω ≈ 31.4 rad s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-angular-linear",
        "f-period-frequency-circ"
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
      "problem": "A car moves at a steady 20 m s⁻¹ round a curve of radius 50 m. Find its acceleration.",
      "steps": [
        "Given: v = 20 m s⁻¹; r = 50 m",
        "Required: a_c",
        "Principle: a_c = v²/r. — Constant speed, changing direction.",
        "a_c = 20²/50 = 400/50.",
        "a_c = 8 m s⁻², towards the centre of the curve.",
        "Alternative: ω = v/r = 0.4 rad s⁻¹; a = ω²r = 0.16 × 50 = 8 m s⁻².",
        "Trap: Answering 0 because the speed is constant."
      ],
      "answer": "8 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-centripetal-acc"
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
      "problem": "A 0.2 kg stone on a string 0.5 m long is whirled in a horizontal circle at 3 revolutions per second (ignore gravity). Find the tension.",
      "steps": [
        "Given: m = 0.2 kg; r = 0.5 m; ν = 3 Hz",
        "Required: T",
        "Principle: T = mω²r. — The string supplies the centripetal force.",
        "ω = 2π × 3 = 6π ≈ 18.85 rad s⁻¹.",
        "T = 0.2 × (18.85)² × 0.5 ≈ 35.5 N.",
        "Alternative: v = ωr ≈ 9.42 m s⁻¹; T = mv²/r = 0.2 × 88.8/0.5 ≈ 35.5 N.",
        "Trap: Using ν instead of ω."
      ],
      "answer": "35.5 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-centripetal-force"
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
      "problem": "A particle moves on a circle of radius 2 m. At an instant its speed is 4 m s⁻¹ and is increasing at 3 m s⁻². Find the magnitude of its acceleration.",
      "steps": [
        "Given: r = 2 m; v = 4 m s⁻¹; a_t = 3 m s⁻²",
        "Required: a",
        "Principle: a = √(a_c² + a_t²). — The two components are perpendicular.",
        "a_c = 16/2 = 8 m s⁻².",
        "a = √(8² + 3²) = √73 ≈ 8.54 m s⁻².",
        "Alternative: Direction: tan φ = 3/8, φ ≈ 20.6° from the radius.",
        "Trap: Adding 8 + 3 = 11 m s⁻²."
      ],
      "answer": "8.54 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-total-acc",
        "f-centripetal-acc"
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
      "problem": "A fan starts from rest and reaches 600 rpm in 5 s with constant angular acceleration. Find its angular acceleration and the number of revolutions it makes in that time.",
      "steps": [
        "Given: ω₀ = 0; ω = 600 rpm; t = 5 s",
        "Required: α, revolutions",
        "Principle: ω = ω₀ + αt; θ = ½αt². — Constant angular acceleration.",
        "ω = 600 × 2π/60 = 20π ≈ 62.8 rad s⁻¹ ⇒ α = 20π/5 = 4π ≈ 12.6 rad s⁻².",
        "θ = ½ × 4π × 25 = 50π rad = 25 revolutions.",
        "Alternative: Average angular speed 300 rpm = 5 rev s⁻¹ for 5 s ⇒ 25 revolutions.",
        "Trap: Mixing rpm with seconds without converting."
      ],
      "answer": "25 revolutions; α ≈ 12.6 rad s⁻²",
      "answerUnit": "rev",
      "formulaRefs": [
        "f-angular-kinematics"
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
      "problem": "The coefficient of static friction between tyres and a level road is 0.5. Find the maximum speed at which a car can round a curve of radius 40 m. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: μ = 0.5; r = 40 m",
        "Required: v_max",
        "Principle: v_max = √(μrg). — Friction supplies the centripetal force.",
        "v_max = √(0.5 × 40 × 9.8) = √196.",
        "v_max = 14 m s⁻¹ (about 50 km h⁻¹).",
        "Alternative: On a wet road with μ = 0.2: √78.4 ≈ 8.9 m s⁻¹.",
        "Trap: Including the car's mass."
      ],
      "answer": "14 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-flat-curve"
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
      "problem": "At what angle should a curve of radius 100 m be banked so that cars at 72 km h⁻¹ need no friction? (g = 10 m s⁻²)",
      "steps": [
        "Given: r = 100 m; v = 20 m s⁻¹",
        "Required: θ",
        "Principle: tan θ = v²/rg. — The normal force alone supplies the centripetal force.",
        "tan θ = 20²/(100 × 10) = 0.4.",
        "θ = tan⁻¹ 0.4 ≈ 21.8°.",
        "Alternative: The design speed does not depend on the vehicle's mass.",
        "Trap: Using 72 instead of 20 m s⁻¹."
      ],
      "answer": "21.8°",
      "answerUnit": "°",
      "formulaRefs": [
        "f-banking"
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
      "problem": "A curve of radius 50 m is banked at 30°, and μ = 0.2. Find the maximum and minimum safe speeds. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: r = 50 m; θ = 30°; μ = 0.2",
        "Required: v_max, v_min",
        "Principle: v² = rg(tan θ ± μ)/(1 ∓ μ tan θ). — Friction acts down the slope at v_max, up the slope at v_min.",
        "tan 30° = 0.577; rg = 490 m² s⁻².",
        "v_max² = 490 × 0.777/0.885 ≈ 430.7 ⇒ v_max ≈ 20.8 m s⁻¹.",
        "v_min² = 490 × 0.377/1.115 ≈ 165.8 ⇒ v_min ≈ 12.9 m s⁻¹.",
        "Alternative: The friction-free design speed √(rg tan θ) ≈ 16.8 m s⁻¹ lies between them.",
        "Trap: Taking friction up the slope for v_max."
      ],
      "answer": "20.8 m s⁻¹ (v_max); v_min ≈ 12.9 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-banking"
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
      "id": "se-09",
      "level": "jee-main",
      "problem": "A 0.2 kg bob on a 1.0 m string moves in a horizontal circle with the string at 60° to the vertical. Find the tension and the period. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: m = 0.2 kg; L = 1.0 m; θ = 60°",
        "Required: T, period",
        "Principle: T cos θ = mg; period = 2π√(L cos θ/g). — Vertical balance; horizontal centripetal force.",
        "T = mg/cos 60° = 0.2 × 9.8/0.5 = 3.92 N.",
        "Period = 2π√(1.0 × 0.5/9.8) = 2π × 0.226 ≈ 1.42 s.",
        "Alternative: T = mω²L ⇒ ω² = 3.92/0.2 = 19.6 ⇒ ω ≈ 4.43 rad s⁻¹ ⇒ period 1.42 s.",
        "Trap: Using L instead of L cos θ in the period."
      ],
      "answer": "1.42 s; tension 3.92 N",
      "answerUnit": "s",
      "formulaRefs": [
        "f-conical"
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
      "problem": "A stone on a 1.0 m string is whirled in a vertical circle. Find the minimum speed at the top and at the bottom for it to complete the circle. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: r = 1.0 m",
        "Required: v_top, u",
        "Principle: v_top = √(gr); u = √(5gr). — The string must stay taut at the top.",
        "v_top = √(9.8 × 1.0) ≈ 3.13 m s⁻¹.",
        "u = √(5 × 9.8 × 1.0) = √49 = 7 m s⁻¹.",
        "Alternative: Energy check: u² = v_top² + 4gr = 9.8 + 39.2 = 49.",
        "Trap: Setting the speed at the top to zero."
      ],
      "answer": "7 m s⁻¹ at the bottom; 3.13 m s⁻¹ at the top",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-vertical-circle"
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
      "problem": "A 0.5 kg stone on a 0.8 m string is given 6 m s⁻¹ at the bottom of a vertical circle. Show that it cannot complete the circle and find the height above the bottom at which the string goes slack. (g = 10 m s⁻²)",
      "steps": [
        "Given: u = 6 m s⁻¹; r = 0.8 m; g = 10 m s⁻²",
        "Required: height where T = 0",
        "Principle: Energy + radial equation with T = 0. — A string cannot push.",
        "√(5gr) = √40 ≈ 6.32 m s⁻¹ > 6 m s⁻¹, so it cannot complete the circle; √(2gr) = 4 m s⁻¹ < 6, so the string goes slack above the centre.",
        "With θ from the bottom, T = 0 when u² − 2gr(1 − cos θ) = −gr cos θ ⇒ cos θ = (2gr − u²)/(3gr) = (16 − 36)/24 ≈ −0.833.",
        "Height = r(1 − cos θ) = 0.8 × 1.833 ≈ 1.47 m above the bottom.",
        "Alternative: Tension at the bottom: 5 + 0.5 × 36/0.8 = 27.5 N.",
        "Trap: Assuming the stone falls straight down at once — it moves as a projectile from that point."
      ],
      "answer": "1.47 m above the bottom",
      "answerUnit": "m",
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
      "id": "se-12",
      "level": "neet",
      "problem": "A car goes over a hump-backed bridge whose top is an arc of radius 20 m. Find the greatest speed at which it stays in contact with the road at the top. (g = 10 m s⁻²)",
      "steps": [
        "Given: r = 20 m",
        "Required: v_max",
        "Principle: mg − N = mv²/r with N ≥ 0. — Gravity provides the centripetal force at the top.",
        "N = 0 when v² = gr = 200.",
        "v_max = √200 ≈ 14.1 m s⁻¹.",
        "Alternative: At 10 m s⁻¹ a 1000 kg car presses on the road with N = 1000(10 − 5) = 5000 N, half its weight.",
        "Trap: Writing N − mg = mv²/r (as at the bottom of a dip)."
      ],
      "answer": "14.1 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-leaving-sphere",
        "f-centripetal-force"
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
      "level": "jee-advanced",
      "problem": "A small block starts from rest at the top of a smooth hemisphere of radius 0.9 m. Find its height above the centre and its speed when it leaves the surface. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: R = 0.9 m; starts from rest",
        "Required: h, v",
        "Principle: Leaves where cos θ = 2/3. — N = mg(3 cos θ − 2) becomes zero.",
        "h = R cos θ = 2R/3 = 0.6 m above the centre.",
        "v² = 2gR(1 − cos θ) = 2gR/3 = 5.88 ⇒ v ≈ 2.42 m s⁻¹.",
        "Alternative: Check: at leaving, g cos θ = v²/R ⇒ 9.8 × 2/3 = 6.53 = 5.88/0.9 ✓.",
        "Trap: Setting v = 0 instead of N = 0."
      ],
      "answer": "2.42 m s⁻¹; leaves 0.6 m above the centre",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-leaving-sphere"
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
      "problem": "A ball is fixed to the end of a light rigid rod 0.5 m long that can turn freely in a vertical plane about the other end. Find the least speed at the bottom for the ball to go right round. (g = 10 m s⁻²)",
      "steps": [
        "Given: r = 0.5 m",
        "Required: u_min",
        "Principle: Rod can push: need only v_top ≥ 0. — Unlike a string, a rod can support the ball at the top.",
        "u² = v_top² + 4gr ≥ 4gr = 20.",
        "u_min = √20 ≈ 4.47 m s⁻¹.",
        "Alternative: Compare a string: √(5gr) = 5 m s⁻¹.",
        "Trap: Using √(5gr) for a rod."
      ],
      "answer": "4.47 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-vertical-circle"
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
      "level": "jee-advanced",
      "problem": "A coin sits 10 cm from the axis of a turntable; μ_s = 0.4. Find the largest angular speed at which it does not slip. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: r = 0.10 m; μ = 0.4",
        "Required: ω_max",
        "Principle: mω²r ≤ μmg. — Static friction supplies the centripetal force.",
        "ω_max = √(μg/r) = √(0.4 × 9.8/0.1) = √39.2.",
        "ω_max ≈ 6.26 rad s⁻¹ ≈ 59.8 rpm.",
        "Alternative: A coin 20 cm out would slip at √19.6 ≈ 4.43 rad s⁻¹ — the outer coin slips first.",
        "Trap: Thinking a heavier coin slips at a different speed."
      ],
      "answer": "6.26 rad s⁻¹ (≈ 59.8 rpm)",
      "answerUnit": "rad s⁻¹",
      "formulaRefs": [
        "f-flat-curve",
        "f-centripetal-force"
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
      "level": "jee-main",
      "problem": "A pendulum bob on a 1.0 m string is released from rest with the string horizontal. Find the magnitude of its acceleration when the string makes 60° with the vertical. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: L = 1.0 m; released at 90°; θ = 60°",
        "Required: a",
        "Principle: a_c = v²/L; a_t = g sin θ. — Speed from energy; tangential part from gravity.",
        "Drop in height = L cos 60° = 0.5 m ⇒ v² = 2 × 9.8 × 0.5 = 9.8 ⇒ a_c = 9.8 m s⁻².",
        "a_t = g sin 60° ≈ 8.49 m s⁻².",
        "a = √(9.8² + 8.49²) ≈ 13.0 m s⁻².",
        "Alternative: Tension there: T = mg cos 60° + mv²/L = 1.5mg.",
        "Trap: Taking only the centripetal part."
      ],
      "answer": "13.0 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-total-acc",
        "f-centripetal-acc"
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
      "problem": "A small block slides without friction down a ramp and into a vertical loop of radius 0.4 m. From what least height above the bottom of the loop must it start from rest to go round the loop, and what is then the normal force at the bottom (in units of mg)?",
      "steps": [
        "Given: R = 0.4 m; smooth track",
        "Required: h_min, N_bottom",
        "Principle: Need v_top² ≥ gR; energy conservation. — The track, like a string, can only push inward.",
        "At the top: v_top² = gR. Energy from start: mg(h − 2R) = ½mgR ⇒ h = 2.5R = 1.0 m.",
        "At the bottom: v² = 2gh = 5gR ⇒ N − mg = m(5gR)/R ⇒ N = 6mg.",
        "Alternative: The result h = 2.5R does not depend on g or m.",
        "Trap: Answering h = 2R (just enough height to reach the top with zero speed)."
      ],
      "answer": "1.0 m; N_bottom = 6mg",
      "answerUnit": "m",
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
    }
  ],
  "dpp": [
    {
      "id": "dpp-p01",
      "number": 1,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "In uniform circular motion, the acceleration of the particle is directed",
      "options": [
        "away from the centre",
        "along the axis of rotation",
        "towards the centre of the circle",
        "along the tangent"
      ],
      "correctIndex": 2,
      "solution": "The speed is constant, so there is no tangential acceleration; the only acceleration, v²/r, changes the direction of the velocity and points towards the centre.",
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
      "question": "A particle moves at 10 m s⁻¹ on a circle of radius 5 m. Its centripetal acceleration is",
      "options": [
        "2 m s⁻²",
        "50 m s⁻²",
        "0.5 m s⁻²",
        "20 m s⁻²"
      ],
      "correctIndex": 3,
      "solution": "The centripetal acceleration is a_c = v²/r = 100/5 = 20 m s⁻², directed towards the centre.",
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
      "question": "The angular velocity of the second hand of a clock is",
      "options": [
        "π/30 rad s⁻¹",
        "π/60 rad s⁻¹",
        "2π rad s⁻¹",
        "π/1800 rad s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "The second hand turns 2π rad in 60 s: ω = 2π/60 = π/30 ≈ 0.105 rad s⁻¹.",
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
      "question": "A body moves in a circle of fixed radius. If its speed is doubled, the centripetal force needed becomes",
      "options": [
        "unchanged",
        "4 times",
        "2 times",
        "half"
      ],
      "correctIndex": 1,
      "solution": "F = mv²/r ∝ v² at fixed r and m: doubling v multiplies F by 4.",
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
      "question": "Assertion (A): Uniform circular motion is accelerated motion.\n\nReason (R): In uniform circular motion the direction of the velocity changes continuously.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Acceleration is the rate of change of velocity, a vector. Even at constant speed, the changing direction means the velocity changes. Both true; the reason explains the assertion.",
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
      "question": "The maximum speed at which a car can round a level curve of radius 10 m, if μ_s = 0.4, is (g = 10 m s⁻²)",
      "options": [
        "4 m s⁻¹",
        "40 m s⁻¹",
        "2 m s⁻¹",
        "6.3 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v_max = √(μrg) = √(0.4 × 10 × 10) = √40 ≈ 6.3 m s⁻¹.",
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
      "question": "For a road banked at angle θ with no friction, the speed v at which a vehicle can take a curve of radius r satisfies",
      "options": [
        "tan θ = v²/rg",
        "sin θ = v²/rg",
        "cos θ = v²/rg",
        "tan θ = rg/v²"
      ],
      "correctIndex": 0,
      "solution": "N cos θ = mg and N sin θ = mv²/r; dividing gives tan θ = v²/(rg).",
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
      "question": "A stone on a string 0.9 m long is whirled in a vertical circle. The least speed at the lowest point for it to complete the circle is (g = 10 m s⁻²)",
      "options": [
        "4.2 m s⁻¹",
        "6.7 m s⁻¹",
        "3.0 m s⁻¹",
        "6.0 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "u_min = √(5gr) = √(5 × 10 × 0.9) = √45 ≈ 6.7 m s⁻¹. (3.0 m s⁻¹ is the minimum at the top; 6.0 m s⁻¹ is the rod value.)",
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
      "question": "A 0.1 kg stone on a string moves in a vertical circle. The difference between the tensions at the lowest and highest points is (g = 10 m s⁻²)",
      "options": [
        "5 N",
        "1 N",
        "6 N",
        "2 N"
      ],
      "correctIndex": 2,
      "solution": "T_bottom − T_top = 6mg = 6 × 0.1 × 10 = 6 N, whatever the speed (provided the circle is completed).",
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
      "question": "A wheel turning at 10 rad s⁻¹ is brought uniformly to rest in 5 s. The number of revolutions it makes while stopping is",
      "options": [
        "25",
        "50",
        "about 8",
        "about 4"
      ],
      "correctIndex": 3,
      "solution": "θ = (average ω) × t = (10/2) × 5 = 25 rad = 25/2π ≈ 4 revolutions.",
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
      "question": "Statement I: In uniform circular motion the speed is constant.\nStatement II: In uniform circular motion the acceleration is constant.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "The speed is constant by definition: I is true. The acceleration has constant magnitude but its direction keeps turning towards the centre, so it is not constant: II is false.",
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
      "question": "The greatest speed at which a car can cross the top of a hump of radius 40 m without losing contact is (g = 10 m s⁻²)",
      "options": [
        "400 m s⁻¹",
        "20 m s⁻¹",
        "40 m s⁻¹",
        "10 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "At the top mg − N = mv²/r; N = 0 when v = √(gr) = √400 = 20 m s⁻¹.",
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
      "question": "A conical pendulum's string makes 45° with the vertical and the bob moves on a circle of radius 0.4 m. The speed of the bob is (g = 10 m s⁻²)",
      "options": [
        "2 m s⁻¹",
        "4 m s⁻¹",
        "0.4 m s⁻¹",
        "1 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "tan θ = v²/(rg) ⇒ v² = rg tan 45° = 0.4 × 10 × 1 = 4 ⇒ v = 2 m s⁻¹.",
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
      "question": "Assertion (A): A passenger in a bus turning sharply feels pushed towards the outside of the turn.\n\nReason (R): In the ground frame, a centrifugal force acts on the passenger directed away from the centre.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "The sensation is real: the passenger's body tends to continue straight while the bus turns (assertion true). But in the ground (inertial) frame there is no centrifugal force; it appears only as a pseudo-force in the rotating frame. The reason is false.",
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
      "question": "The centripetal acceleration of a point on the equator due to the Earth's rotation is about (R = 6.4 × 10⁶ m)",
      "options": [
        "0.34 m s⁻²",
        "3.4 × 10⁻⁴ m s⁻²",
        "0.034 m s⁻²",
        "9.8 m s⁻²"
      ],
      "correctIndex": 2,
      "solution": "ω = 2π/86 400 ≈ 7.27 × 10⁻⁵ rad s⁻¹; a = ω²R ≈ 5.29 × 10⁻⁹ × 6.4 × 10⁶ ≈ 0.034 m s⁻² — about 0.3% of g.",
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
      "question": "The SI unit of angular velocity is",
      "options": [
        "rad s⁻²",
        "rev",
        "rad s⁻¹",
        "m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "Angular velocity is angle turned per unit time: radians per second.",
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
      "question": "Roads are banked on curves mainly so that",
      "options": [
        "a component of the normal force helps supply the centripetal force",
        "vehicles can go faster on straight roads",
        "rainwater drains off",
        "the road uses less material"
      ],
      "correctIndex": 0,
      "solution": "Banking tilts the normal force towards the centre, so less (or no) friction is needed to supply mv²/r.",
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
      "question": "For a particle in uniform circular motion, which quantity is NOT constant?",
      "options": [
        "its velocity",
        "its speed",
        "its kinetic energy",
        "the magnitude of its acceleration"
      ],
      "correctIndex": 0,
      "solution": "Speed, kinetic energy and |a| = v²/r are all constant, but the velocity vector keeps changing direction.",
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
      "question": "If the mass of a car is doubled, the maximum speed at which it can safely round a given level curve",
      "options": [
        "doubles",
        "halves",
        "increases by √2",
        "is unchanged"
      ],
      "correctIndex": 3,
      "solution": "v_max = √(μrg): both the friction available (μmg) and the force needed (mv²/r) are proportional to m, so m cancels.",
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
      "question": "Assertion (A): A stone on a string can complete a vertical circle with a speed at the top of less than √(gr).\n\nReason (R): At the top of the circle, the tension and the weight both act towards the centre.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "At the top T + mg = mv²/r; with T ≥ 0 this requires v ≥ √(gr), so the assertion is false. The reason is a true statement of the force directions at the top.",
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
      "question": "A ball on a light rigid rod of length 1.6 m is to go round a vertical circle. The least speed it needs at the lowest point is (g = 10 m s⁻²)",
      "options": [
        "8 m s⁻¹",
        "8.9 m s⁻¹",
        "5.7 m s⁻¹",
        "4 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "A rod can push, so only v_top ≥ 0 is needed: u² ≥ 4gr = 64 ⇒ u ≥ 8 m s⁻¹. (8.9 m s⁻¹ = √(5gr) is the string value.)",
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
      "question": "Statement I: For a stone on a string in a vertical circle, the speed is greatest at the lowest point.\nStatement II: The tension in the string is the same at every point of the circle.",
      "options": [
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "The stone has least potential energy at the bottom, so its speed is greatest there: I is true. T = mv²/r + mg cos θ varies round the circle (largest at the bottom): II is false.",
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
      "question": "A small block slides from rest at the top of a smooth fixed hemisphere. It leaves the surface when the radius to it makes an angle θ with the vertical, where θ is",
      "options": [
        "cos⁻¹(1/3)",
        "60°",
        "90°",
        "cos⁻¹(2/3)"
      ],
      "correctIndex": 3,
      "solution": "N = mg(3 cos θ − 2) from the radial equation with v² = 2gR(1 − cos θ). N = 0 at cos θ = 2/3 (θ ≈ 48°).",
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
      "question": "Two conical pendulums of different string lengths revolve with their bobs in horizontal circles at the same depth h below the common point of suspension. Their periods are",
      "options": [
        "in the ratio of the square roots of their lengths",
        "in the ratio of their radii",
        "equal",
        "in the ratio of their lengths"
      ],
      "correctIndex": 2,
      "solution": "Period = 2π√(L cos θ/g) = 2π√(h/g), which depends only on h.",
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
      "question": "Assertion (A): For the same radius and coefficient of friction, the maximum safe speed on a banked curve is greater than on a level curve.\n\nReason (R): On a banked curve, a component of the normal force also points towards the centre of the curve.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "On a level road only friction (≤ μmg) supplies mv²/r. On a bank, N sin θ adds to the inward force and N itself is larger, so v_max rises. Both true; the reason explains the assertion.",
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
      "text": "Angular displacement, velocity, acceleration; relation to linear.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Centripetal acceleration (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Non-uniform circular motion; total acceleration.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equations for constant angular acceleration.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Centripetal force; centrifugal pseudo-force.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Level curves, turntables, cyclist leaning.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Banking with and without friction (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conical pendulum.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vertical circle with a string or track (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vertical circle with a rod; leaving a hemisphere (derivation).",
      "provenance": {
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

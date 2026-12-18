// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11LawsOfMotion: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-laws-of-motion",
  "cls": "11",
  "slug": "laws-of-motion",
  "title": "Laws of Motion",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 4 Laws of Motion (rationalised)",
    "neetUnit": "Unit 3 Laws of Motion",
    "jeeMainUnit": "Unit 3 Laws of Motion",
    "jeeAdvancedArea": "Mechanics — Newton's laws, friction, inertial and uniformly accelerated frames",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Kinematics described motion; dynamics explains it. Newton's three laws connect the motion of a body to the forces acting on it, and together with the free-body diagram they form the single most powerful problem-solving method in school physics. This chapter builds the laws from the idea of momentum, shows why momentum is conserved, introduces the everyday forces — weight, normal reaction, tension, spring force and friction — and applies them to connected bodies, inclined planes, lifts, accelerating frames and vehicles on curves.",
    "learningOutcomes": [
      "State Newton's laws, explain inertia and identify inertial frames.",
      "Express the second law as F = dp/dt, define impulse and use the impulse–momentum theorem.",
      "Identify action–reaction pairs correctly and distinguish them from balanced forces.",
      "Derive conservation of linear momentum and apply it to recoil and explosions.",
      "Draw correct free-body diagrams and write equations of motion for one or several bodies.",
      "Solve connected-body problems with strings and pulleys, using constraint relations.",
      "State the laws of friction, distinguish static and kinetic friction, and use the angle of friction and angle of repose.",
      "Solve inclined-plane and block-on-block problems with friction.",
      "Use pseudo forces in accelerating frames, including apparent weight in lifts.",
      "Find the speed limits for vehicles on level and banked curved roads."
    ],
    "provenance": {
      "origin": "original",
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
      "title": "Newton's Laws and Momentum",
      "sectionIds": [
        "first-law",
        "second-law",
        "third-law",
        "momentum-conservation",
        "free-body-diagrams",
        "common-forces"
      ]
    },
    {
      "id": "part-applications",
      "title": "Applications: Connected Bodies, Friction and Accelerating Frames",
      "sectionIds": [
        "connected-bodies",
        "constraints",
        "friction",
        "incline-block-on-block",
        "pseudo-force",
        "circular-roads"
      ]
    }
  ],
  "notes": [
    {
      "id": "first-law",
      "heading": "Force, inertia and Newton's first law",
      "body": "A force is an interaction that can change a body's state of motion (or shape). Before Galileo it was believed that a force is needed to keep a body moving. Galileo's experiments with smooth inclines showed instead that a moving body slows down only because of friction and air resistance; with these removed it would continue for ever.\n\nNewton's first law. A body continues in its state of rest or of uniform motion in a straight line unless an external net force acts on it.\n\nThe property that makes a body resist changes in its velocity is inertia; mass is its measure. Familiar consequences: passengers lurch forward when a bus brakes (their bodies keep moving), dust leaves a carpet when it is beaten (the carpet moves, the dust does not), a coin on a card drops into a glass when the card is flicked away.\n\nInertial frames. The first law does not hold in every frame. In a car that suddenly accelerates, a ball on the seat rolls backward although no horizontal force acts on it. A frame in which the first law holds is called inertial; any frame moving with constant velocity relative to an inertial frame is also inertial. The ground is very nearly inertial for most purposes (Earth's rotation causes only small effects). Frames that accelerate are non-inertial; section 11 shows how to use them.\n\nThe first law therefore does two jobs: it defines what \"no net force\" looks like (constant velocity), and it defines the frames in which Newton's laws are to be applied.",
      "points": [
        "No net force ⇔ constant velocity (including zero).",
        "Inertia is resistance to change of velocity; mass measures it.",
        "Newton's laws hold in inertial frames; accelerating frames are non-inertial."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "second-law",
      "heading": "Momentum, the second law and impulse",
      "body": "Linear momentum p⃗ = mv⃗ combines how much matter moves and how fast. It is a vector in the direction of the velocity (SI unit kg m s⁻¹).\n\nNewton's second law. The rate of change of momentum of a body equals the net external force on it and takes place in the direction of that force:\n\n  F⃗_net = dp⃗/dt.\n\nFor constant mass, dp⃗/dt = m dv⃗/dt, giving the familiar F⃗ = ma⃗. The SI unit of force, the newton, is defined by it: 1 N = 1 kg m s⁻². The law is a vector equation, so in practice we use components: ΣFₓ = maₓ, ΣF_y = ma_y.\n\nImportant points:\n- the force on the left is the net external force — internal forces between parts of the same body cancel;\n- F⃗ = ma⃗ is a local relation: the acceleration at an instant depends on the force at that instant, not on past forces;\n- the first law is the special case F⃗ = 0 ⇒ a⃗ = 0.\n\nImpulse. If a force acts for a time interval, its impulse is J⃗ = ∫F⃗ dt, equal to the area under the F–t graph. Integrating the second law gives the impulse–momentum theorem: J⃗ = Δp⃗. For a large force acting briefly (a bat hitting a ball) we rarely know F(t), but we can find the average force F_avg = Δp/Δt. Spreading the same change of momentum over a longer time reduces the force: this is why fielders draw their hands back, why cars have crumple zones, and why it hurts less to land on sand than on concrete.\n\nDerivation — impulse–momentum theorem from the second law\n1. Write the second law as F⃗ = dp⃗/dt.\n2. Multiply by dt and integrate from t₁ to t₂: ∫F⃗ dt = ∫dp⃗.\n3. The right side integrates exactly to p⃗₂ − p⃗₁.\n4. Define the average force by F⃗_avg (t₂ − t₁) = ∫F⃗ dt.\nResult: J⃗ = ∫F⃗ dt = Δp⃗, and F⃗_avg = Δp⃗/Δt.",
      "points": [
        "F⃗_net = dp⃗/dt; for constant m, F⃗ = ma⃗.",
        "1 N = 1 kg m s⁻².",
        "Impulse = area under F–t = Δp.",
        "Longer contact time ⇒ smaller average force for the same Δp."
      ],
      "formulaRefs": [
        "f-momentum",
        "f-newton-2",
        "f-impulse"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "third-law",
      "heading": "Newton's third law",
      "body": "Newton's third law. Whenever body A exerts a force on body B, body B exerts a force on A that is equal in magnitude and opposite in direction: F⃗_AB = −F⃗_BA.\n\nThe two forces of a pair:\n- act on different bodies — so they never cancel each other in an equation of motion for one body;\n- are of the same kind (both gravitational, both contact, both magnetic…);\n- act simultaneously — there is no \"action first, reaction later\".\n\nA classic confusion. A book rests on a table. Its weight W (Earth pulls book) and the normal force N (table pushes book) are equal and opposite, but they are not a third-law pair: both act on the book, and they are of different kinds. They balance because the book is in equilibrium (first/second law). The third-law partner of the weight is the book's gravitational pull on Earth; the partner of the normal force is the book's push on the table.\n\nWhy can a horse pull a cart? The horse pulls the cart forward and the cart pulls the horse back with an equal force — but the horse accelerates forward because the ground pushes it forward (friction on its hooves) more than the cart pulls it back. Each body's motion is decided by the forces on that body.\n\nWalking, swimming, rowing, rocket propulsion and the recoil of a gun all depend on the third law: we push something backward and it pushes us forward.",
      "points": [
        "Action–reaction: equal, opposite, same kind, on different bodies, simultaneous.",
        "Weight and normal force on a resting book are NOT a third-law pair.",
        "A body's acceleration depends only on forces acting on that body."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "momentum-conservation",
      "heading": "Conservation of linear momentum",
      "body": "Law. If the net external force on a system is zero, the total linear momentum of the system remains constant. The law applies component by component: if there is no external force along x, the x-component of momentum is conserved even if forces act along y.\n\nRecoil of a gun. Before firing, gun (mass M) and bullet (mass m) are at rest: total momentum zero. After firing, mv + MV = 0, so the gun recoils with V = −mv/M. Its speed is much smaller because its mass is much larger, but its momentum is equal and opposite. The kinetic energies are not equal: the lighter bullet carries most of the energy.\n\nExplosions. A shell at rest bursting into pieces must have total momentum zero after the burst: for two pieces they fly apart along one line with momenta equal and opposite; for three pieces the momenta form a closed triangle. A shell exploding in flight keeps the total momentum it had just before the explosion (gravity acts, but during a very short burst its impulse is negligible).\n\nRocket propulsion (qualitative). A rocket pushes exhaust gas backward at high speed; the gas pushes the rocket forward. Over a short time the momentum given to the gas equals the momentum gained by the rocket. The thrust equals (exhaust speed relative to the rocket) × (rate of mass ejection), F = u|dm/dt|.\n\nWhy conservation follows from the third law. Internal forces come in equal and opposite pairs, so they change the momenta of the parts by equal and opposite amounts; only external forces can change the total.\n\nDerivation — conservation of momentum for two interacting bodies\n1. Let bodies 1 and 2 interact with no external force. By the third law, F⃗₁₂ = −F⃗₂₁ at every instant.\n2. By the second law, dp⃗₁/dt = F⃗₁₂ and dp⃗₂/dt = F⃗₂₁.\n3. Add: d(p⃗₁ + p⃗₂)/dt = F⃗₁₂ + F⃗₂₁ = 0.\n4. A quantity whose rate of change is zero is constant.\nResult: p⃗₁ + p⃗₂ = constant; for many bodies Σp⃗ = constant when ΣF⃗_ext = 0.",
      "points": [
        "ΣF⃗_ext = 0 ⇒ Σp⃗ = constant (per component).",
        "Gun recoil: MV = −mv; KE mostly goes to the bullet.",
        "Explosion from rest: fragments' momenta add to zero.",
        "Rocket thrust F = u_rel |dm/dt|."
      ],
      "formulaRefs": [
        "f-momentum-conservation",
        "f-recoil"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "free-body-diagrams",
      "heading": "Free-body diagrams and equilibrium",
      "body": "A free-body diagram (FBD) shows one chosen body (or system) on its own, with every external force acting on it drawn as an arrow from the point of application. It is the indispensable first step of every dynamics problem.\n\nMethod.\n1. Choose the body (or bodies, each separately).\n2. Draw every force on it: weight; a contact force at each surface touched (normal and friction); tension in each attached string; spring forces; any applied force. Forces the body exerts on others do not belong on its FBD.\n3. Choose axes — usually along and perpendicular to the expected acceleration (along an incline, for example).\n4. Write ΣFₓ = maₓ and ΣF_y = ma_y. For several bodies, write one set per body and add constraint equations linking their accelerations.\n5. Solve, then check: signs, limiting cases (θ → 0, m → 0), units.\n\nEquilibrium. A particle is in equilibrium when ΣF⃗ = 0: it is at rest or moving at constant velocity. Concurrent forces in equilibrium can be handled by components or, for exactly three forces, by Lami's theorem (Chapter 2). Note that \"at rest at an instant\" is not equilibrium: a ball at the top of its flight is momentarily at rest but has a net force mg.\n\nA body on an incline. On a smooth incline of angle θ the forces are weight mg and normal force N. Along the incline: mg sin θ = ma ⇒ a = g sin θ. Perpendicular: N = mg cos θ. The normal force is not always mg — it is whatever the surface must provide to prevent the bodies interpenetrating.",
      "points": [
        "FBD: one body, all forces ON it, nothing it exerts.",
        "Axes along the acceleration simplify the algebra.",
        "Equilibrium ⇔ ΣF⃗ = 0 (rest OR constant velocity).",
        "Smooth incline: a = g sin θ, N = mg cos θ."
      ],
      "figures": [
        {
          "id": "fig-d01-fbd-incline",
          "src": "/content/c11-laws-of-motion/D01-fbd-incline.svg",
          "alt": "Left: a block resting on an incline of angle θ. Right: its free-body diagram as a dot with three forces: weight mg vertically down, normal force N perpendicular to the incline surface, and static friction f up the slope. Tilted axes along and perpendicular to the incline are drawn; mg is resolved into mg sin θ down the slope and mg cos θ into the surface.",
          "provenance": {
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
        "f-equilibrium"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "common-forces",
      "heading": "Common forces: weight, normal reaction, tension and spring force",
      "body": "Weight W = mg is the gravitational pull of Earth, acting at the centre of gravity, vertically downward.\n\nNormal reaction N is the component of a contact force perpendicular to the surfaces in contact. It is a reaction force: it adjusts itself to prevent the bodies from pressing into each other, and becomes zero when they lose contact. That is the condition used to find when a body leaves a surface.\n\nTension T is the pulling force transmitted by a string, rope or chain. For an ideal string (massless, inextensible): the tension is the same throughout its length, and it can only pull, never push. For a massless string passing over a massless, frictionless pulley, the tension is also the same on both sides. If the string has mass, the tension varies along it: in a uniform rope of mass M and length L pulled by a force F on a smooth floor, the tension at distance x from the free end is F x/L.\n\nSpring force. An ideal spring stretched or compressed by x from its natural length exerts F = −kx (Hooke's law), always toward the natural length; k is the spring constant (N m⁻¹). A spring's force cannot change instantaneously (it depends on extension, which takes time to change), whereas a string's tension can — this matters in \"string is cut\" problems: just after cutting a string, a spring still exerts its old force.\n\nApparent weight is what a weighing scale reads: the normal force it provides, not mg (section 11).",
      "points": [
        "Normal force adjusts; N = 0 ⇒ loss of contact.",
        "Ideal string: same tension throughout, pulls only.",
        "Spring: F = −kx; cannot change instantly.",
        "Heavy rope: tension varies along its length."
      ],
      "formulaRefs": [
        "f-spring"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "connected-bodies",
      "heading": "Connected bodies and pulleys",
      "body": "When bodies are connected by strings or pushed together, they share an acceleration (or their accelerations are related by a constraint). Two routes always work: (i) treat the whole system as one body to find the common acceleration from the external forces, then (ii) draw an FBD of one part to find an internal force (tension or contact force).\n\nBlocks in contact. A force F pushes blocks m₁ and m₂ in contact on a smooth floor. Whole system: a = F/(m₁ + m₂). FBD of m₂ alone: the only horizontal force on it is the contact force N from m₁, so N = m₂a = m₂F/(m₁ + m₂). Pushing from the other side gives N = m₁F/(m₁ + m₂): the contact force depends on which block is pushed.\n\nBlocks pulled by a string. Similarly, a force F pulling m₂, which drags m₁ by a light string: T = m₁F/(m₁ + m₂).\n\nAtwood machine. Masses m₁ > m₂ hang on either side of a light frictionless pulley. Each block has acceleration a of the same magnitude (m₁ down, m₂ up). Equations: m₁g − T = m₁a, T − m₂g = m₂a. Hence\n\n  a = (m₁ − m₂)g/(m₁ + m₂),  T = 2m₁m₂g/(m₁ + m₂).\n\nThe tension lies between the two weights; the force on the pulley's axle is 2T (not (m₁ + m₂)g, because the system accelerates).\n\nBlock on a table pulled by a hanging mass. Block m₁ on a smooth table is joined over an edge pulley to hanging m₂: a = m₂g/(m₁ + m₂), T = m₁m₂g/(m₁ + m₂).\n\nDerivation — acceleration and tension in an Atwood machine\n1. Take each block's own direction of motion as positive: m₁ downward, m₂ upward. The light, inextensible string forces both to have the same magnitude a.\n2. FBD of m₁: weight m₁g down, tension T up ⇒ m₁g − T = m₁a.\n3. FBD of m₂: tension T up, weight m₂g down ⇒ T − m₂g = m₂a.\n4. Add the equations: (m₁ − m₂)g = (m₁ + m₂)a ⇒ a = (m₁ − m₂)g/(m₁ + m₂).\n5. Substitute back: T = m₂(g + a) = m₂g[1 + (m₁ − m₂)/(m₁ + m₂)] = 2m₁m₂g/(m₁ + m₂).\nResult: a = (m₁ − m₂)g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂); check: m₁ = m₂ ⇒ a = 0, T = mg.",
      "points": [
        "System approach for a; single-body FBD for internal forces.",
        "Contact force = (mass being pushed) × a.",
        "Atwood: a = (m₁ − m₂)g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂).",
        "Force on pulley axle = 2T (for vertical strands)."
      ],
      "figures": [
        {
          "id": "fig-d02-atwood",
          "src": "/content/c11-laws-of-motion/D02-atwood.svg",
          "alt": "A light pulley fixed to a ceiling with a light string over it. Mass m₁ hangs on the left and the smaller mass m₂ on the right. Arrows show m₁ accelerating down and m₂ accelerating up with the same magnitude a. Beside each block its free-body diagram shows tension T upward and weight downward: m₁g for the left block and m₂g for the right.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d03-blocks-contact",
          "src": "/content/c11-laws-of-motion/D03-blocks-contact.svg",
          "alt": "Two blocks side by side on a smooth floor: m₁ on the left and m₂ on the right. A force F pushes m₁ to the right. Below, separate free-body diagrams: m₁ has F to the right and contact force N to the left; m₂ has N to the right. Both accelerate at a = F/(m₁ + m₂), so N = m₂F/(m₁ + m₂).",
          "provenance": {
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
        "f-atwood"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "constraints",
      "heading": "Constraint relations for strings and pulleys",
      "body": "When pulleys move, the accelerations of the bodies are no longer equal; they are related by the fixed length of each string. The method:\n\n1. Choose position coordinates for every moving body and pulley, measured from a fixed reference, positive in a chosen direction.\n2. Write the length of each string in terms of these coordinates (fixed parts are constants).\n3. Differentiate twice with respect to time: the constants vanish and you obtain a relation between accelerations.\n\nMovable pulley. A string fixed to the ceiling passes under a movable pulley (carrying block A) and over a fixed pulley to block B. With x_A and x_B measured downward from the fixed pulley, the string length is 2x_A + x_B = constant ⇒ 2a_A + a_B = 0: when B goes down by 2 cm, A rises by 1 cm. Also, the tension in the string pulling up on the movable pulley appears twice (both strands), so the light pulley's equation is 2T = force on it.\n\nPower (virtual work) check. For ideal strings, the total power delivered by the tension on all bodies is zero: ΣT·v = 0. In the example: T v_B (down) and 2T v_A (up) ⇒ v_B = 2v_A ✓. This is often the quickest way to write a constraint.\n\nOther constraints. A block sliding on a wedge stays in contact: the components of their accelerations perpendicular to the contact surface must be equal. A rod sliding against a wall: its length fixes the relation between the two ends' positions.",
      "points": [
        "Write string length in coordinates; differentiate twice.",
        "Movable pulley: 2a_A = a_B in magnitude (block on pulley moves half as far).",
        "ΣT·v = 0 for ideal strings.",
        "Contact constraint: equal normal components of acceleration."
      ],
      "figures": [
        {
          "id": "fig-d08-movable-pulley",
          "src": "/content/c11-laws-of-motion/D08-movable-pulley.svg",
          "alt": "A string fixed to the ceiling passes down and under a movable pulley that carries block A, up and over a fixed pulley, and down to block B. Coordinates x_A and x_B are measured downward from the ceiling. The string length 2x_A + x_B is constant, so 2a_A + a_B = 0: when B moves down a distance d, A rises d/2. Tension T acts in each strand; the movable pulley is pulled up by 2T.",
          "provenance": {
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
      "id": "friction",
      "heading": "Friction",
      "body": "Friction is the component of the contact force parallel to the surfaces, opposing relative motion (or its tendency) between them. It arises from the interlocking and momentary bonding of microscopic irregularities.\n\nStatic friction acts when there is no relative sliding. It is self-adjusting: it takes whatever value (up to a limit) is needed to prevent slipping. Its maximum, limiting friction, is f_s,max = μ_s N, where μ_s is the coefficient of static friction. So f_s ≤ μ_s N — use the equality only when slipping is about to start.\n\nKinetic friction acts once sliding occurs: f_k = μ_k N, roughly independent of speed and of the apparent area of contact, with μ_k < μ_s. That is why it is harder to start pushing a heavy box than to keep it moving.\n\nThe friction–applied force graph. As a horizontal push F on a resting block increases from zero, static friction equals F (block stays at rest) until F reaches μ_s N; the block then starts to slide and friction drops to μ_k N and stays there.\n\nDirection. Friction opposes relative motion of the surfaces in contact — not necessarily the motion of the body. When you walk, friction on your foot points forward. For a box on the floor of an accelerating truck, friction on the box points forward, providing its acceleration.\n\nAngle of friction. The resultant of N and limiting friction makes angle λ with the normal, where tan λ = μ_s.\n\nAngle of repose. If an incline is tilted slowly, a block on it starts to slide when tan θ = μ_s. This angle, the angle of repose, equals the angle of friction.\n\nRolling friction (resistance to rolling) is much smaller than sliding friction, which is why wheels and ball bearings are used. Lubricants reduce friction; but friction is also essential — for walking, braking and holding a pen.\n\nDerivation — the angle of repose\n1. Block of mass m on an incline of angle θ, on the verge of sliding: forces are mg, N and limiting friction μ_s N up the slope.\n2. Perpendicular to the incline: N = mg cos θ.\n3. Along the incline (equilibrium just before slipping): mg sin θ = μ_s N = μ_s mg cos θ.\n4. Divide: tan θ = μ_s.\nResult: tan θ_repose = μ_s = tan λ: the angle of repose equals the angle of friction, independent of mass.",
      "points": [
        "Static: f_s ≤ μ_s N (self-adjusting). Kinetic: f_k = μ_k N, μ_k < μ_s.",
        "Friction opposes relative sliding, not necessarily motion.",
        "Angle of repose: tan θ = μ_s.",
        "Rolling friction ≪ sliding friction."
      ],
      "figures": [
        {
          "id": "fig-d04-friction-graph",
          "src": "/content/c11-laws-of-motion/D04-friction-graph.svg",
          "alt": "Graph of friction force against applied horizontal force. From the origin the friction rises along a straight line of slope 1 (static friction equals the applied force) up to the limiting value μ_s N. At that point the block starts to slide and friction drops to the constant kinetic value μ_k N, shown as a horizontal line. Regions are labelled static (no motion) and kinetic (sliding).",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d05-angle-of-repose",
          "src": "/content/c11-laws-of-motion/D05-angle-of-repose.svg",
          "alt": "A block on an incline whose angle θ is being increased. Forces on the block: weight mg down, normal force N = mg cos θ perpendicular to the surface, and limiting friction μ_s N up the slope. Sliding begins when mg sin θ equals μ_s mg cos θ, that is when tan θ = μ_s.",
          "provenance": {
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
        "f-static-friction",
        "f-kinetic-friction",
        "f-angle-repose"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "incline-block-on-block",
      "heading": "Inclines and block-on-block systems with friction",
      "body": "Block on a rough incline (angle θ, coefficients μ_s, μ_k):\n- it stays at rest without help if tan θ ≤ μ_s;\n- if it slides down, a = g(sin θ − μ_k cos θ);\n- if it is projected up the slope, while moving up a = −g(sin θ + μ_k cos θ) (friction and gravity both act down the slope); after stopping it stays only if tan θ ≤ μ_s;\n- the force F along the slope needed to push it up at constant speed is mg(sin θ + μ_k cos θ); to hold it from sliding down, at least mg(sin θ − μ_s cos θ).\n\nMinimum force to move a block on level ground. Pulling at angle φ above the horizontal reduces the normal force: F = μmg/(cos φ + μ sin φ), least when tan φ = μ, giving F_min = μmg/√(1 + μ²).\n\nBlock on block. Block A (mass m) rests on block B (mass M) on a smooth floor; μ between them. A force F pulls B.\n1. Assume no slipping: both move with a = F/(m + M). The friction on A must supply ma = mF/(m + M).\n2. Check: this is possible only if mF/(m + M) ≤ μ_s mg, i.e. F ≤ μ_s g(m + M).\n3. If F is larger, A slips: kinetic friction μ_k mg acts forward on A (a_A = μ_k g) and backward on B (a_B = (F − μ_k mg)/M).\n\nThis \"assume no slip, then check\" procedure works for every friction problem where you do not know whether slipping occurs.",
      "points": [
        "Rough incline sliding down: a = g(sin θ − μ cos θ).",
        "Projected up: deceleration g(sin θ + μ cos θ).",
        "F_min on level ground = μmg/√(1 + μ²) at tan φ = μ.",
        "Block on block: assume common a, check friction needed ≤ μN."
      ],
      "figures": [
        {
          "id": "fig-d09-block-on-block",
          "src": "/content/c11-laws-of-motion/D09-block-on-block.svg",
          "alt": "Block A of mass m sits on block B of mass M, which rests on a smooth floor. A force F pulls B to the right. Friction between the blocks acts forward (right) on A and backward (left) on B. If the blocks move together, a = F/(m + M) and the friction needed on A is mF/(m + M); they move together only while this is at most μ_s m g, i.e. F ≤ μ_s(m + M)g.",
          "provenance": {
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
        "f-incline-friction"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "pseudo-force",
      "heading": "Non-inertial frames, pseudo force and apparent weight",
      "body": "In a frame that accelerates with a⃗₀ relative to an inertial frame, Newton's second law can still be used if we add to each body a pseudo force −ma⃗₀ (mass times the frame's acceleration, directed opposite to it). It is not an interaction — it has no third-law partner — but it correctly accounts for the frame's acceleration.\n\nApparent weight in a lift. A person of mass m stands on a scale in a lift with upward acceleration a. In the ground frame: N − mg = ma ⇒ N = m(g + a). The scale reads N, the apparent weight. In the lift frame the person is at rest under N, mg and the pseudo force ma downward — same result.\n- accelerating up (or moving down and slowing): N = m(g + a) > mg — feel heavier;\n- accelerating down (or moving up and slowing): N = m(g − a) < mg — feel lighter;\n- free fall (a = g): N = 0 — apparent weightlessness, as in an orbiting spacecraft;\n- moving at constant velocity: N = mg.\n\nPendulum in an accelerating vehicle. A bob hanging in a car accelerating horizontally with a hangs at angle θ from the vertical with tan θ = a/g, and the string tension is m√(g² + a²). In the car frame this is simply equilibrium under mg, T and the pseudo force ma.\n\nEffective gravity. In a frame accelerating with a⃗₀, all bodies behave as if gravity were g⃗_eff = g⃗ − a⃗₀. A pendulum's period in a lift accelerating upward becomes 2π√(L/(g + a)).",
      "points": [
        "Pseudo force = −m a⃗_frame, only in non-inertial frames.",
        "Lift: N = m(g + a) going up-accelerating; m(g − a) down-accelerating; 0 in free fall.",
        "Bob in accelerating car: tan θ = a/g.",
        "g⃗_eff = g⃗ − a⃗_frame."
      ],
      "figures": [
        {
          "id": "fig-d06-lift",
          "src": "/content/c11-laws-of-motion/D06-lift.svg",
          "alt": "Three lifts, each with a person standing on a weighing scale. Left: lift accelerating upward with a; scale reads N = m(g + a), more than mg. Middle: lift at rest or moving at constant velocity; N = mg. Right: lift accelerating downward with a; N = m(g − a), less than mg; in free fall (a = g) N = 0.",
          "provenance": {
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
        "f-pseudo",
        "f-apparent-weight"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "circular-roads",
      "heading": "Dynamics of circular motion: level and banked roads",
      "body": "A body moving on a circle needs a net force toward the centre, F = mv²/r — the centripetal force. This is not a new kind of force: it is whatever real force (tension, friction, gravity, normal reaction or a component of them) points toward the centre.\n\nLevel road. A car rounding a flat curve of radius r relies on static friction for its centripetal force: mv²/r ≤ μ_s mg, so the maximum safe speed is v_max = √(μ_s r g). On ice (μ small) the safe speed drops sharply; the speed limit is independent of the car's mass.\n\nBanked road. If the road is tilted inward at angle θ, the horizontal component of the normal force helps provide the centripetal force. Without friction, the one speed at which the car needs no friction is\n\n  v₀ = √(r g tan θ)  (the design speed).\n\nWith friction μ, the range of safe speeds is from v_min to v_max with\n\n  v_max = √[r g (μ + tan θ)/(1 − μ tan θ)],  v_min = √[r g (tan θ − μ)/(1 + μ tan θ)].\n\nAbove v₀ friction acts down the slope; below it, up the slope.\n\nCyclist leaning. A cyclist on a curve leans inward by angle θ with tan θ = v²/(rg) — the same geometry as the frictionless banked road.\n\nDerivation — maximum speed on a banked road with friction\n1. At the maximum speed the car tends to slide outward, so limiting friction μN acts down the slope. Forces: weight mg (down), normal N (perpendicular to the road), friction μN (down the slope).\n2. Vertical: N cos θ − μN sin θ − mg = 0 ⇒ N(cos θ − μ sin θ) = mg.\n3. Horizontal (toward the centre): N sin θ + μN cos θ = mv²/r ⇒ N(sin θ + μ cos θ) = mv²/r.\n4. Divide: v²/(rg) = (sin θ + μ cos θ)/(cos θ − μ sin θ) = (tan θ + μ)/(1 − μ tan θ).\n5. With μ = 0 this reduces to v₀² = rg tan θ.\nResult: v_max = √[rg(μ + tan θ)/(1 − μ tan θ)]; design speed v₀ = √(rg tan θ).",
      "points": [
        "Centripetal force is the net inward component of real forces.",
        "Level road: v_max = √(μrg).",
        "Banked, no friction: v₀ = √(rg tan θ).",
        "Banked with friction: v_max = √[rg(μ + tan θ)/(1 − μ tan θ)]."
      ],
      "figures": [
        {
          "id": "fig-d07-banked-road",
          "src": "/content/c11-laws-of-motion/D07-banked-road.svg",
          "alt": "Cross-section of a road banked at angle θ, with the centre of the curve to the left. A car on the road experiences weight mg vertically down, normal force N perpendicular to the road surface (tilted toward the centre), and friction μN acting down the slope (toward the centre) because at maximum speed the car tends to slide outward. The horizontal components of N and friction provide mv²/r toward the centre.",
          "provenance": {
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
        "f-centripetal-force",
        "f-level-road",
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
    }
  ],
  "shortNotes": [
    {
      "id": "sn-001",
      "text": "First law: no net force ⇔ constant velocity; defines inertial frames.",
      "ref": "first-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Inertia = resistance to change of velocity; measured by mass.",
      "ref": "first-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F⃗_net = dp⃗/dt = ma⃗; only external forces count.",
      "ref": "second-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Impulse J = ∫F dt = Δp = area under F–t; longer contact → smaller force.",
      "ref": "second-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rebound: Δp = m(v + u) — directions matter.",
      "ref": "second-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Third law: equal and opposite forces on DIFFERENT bodies, same kind, simultaneous.",
      "ref": "third-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Weight and normal force on a resting book are not an action–reaction pair.",
      "ref": "third-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ΣF_ext = 0 ⇒ Σp⃗ constant; can hold for one component only.",
      "ref": "momentum-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gun recoil V = −mv/M; KE shared unequally (bullet gets most).",
      "ref": "momentum-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rocket thrust = u_rel |dm/dt|.",
      "ref": "momentum-conservation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "FBD: isolate one body, draw all forces on it, choose axes along a.",
      "ref": "free-body-diagrams",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Smooth incline: a = g sin θ, N = mg cos θ.",
      "ref": "free-body-diagrams",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Normal force adjusts; N = 0 at loss of contact.",
      "ref": "common-forces",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ideal string: uniform tension, pulls only; spring force can't change instantly.",
      "ref": "common-forces",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Contact force between pushed blocks = (mass ahead) × a.",
      "ref": "connected-bodies",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Atwood: a = (m₁ − m₂)g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂); axle force 2T.",
      "ref": "connected-bodies",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Constraint: string length in coordinates, differentiate twice; ΣT·v = 0.",
      "ref": "constraints",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Movable pulley: load moves half as far (and half as fast) as the free end.",
      "ref": "constraints",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Static friction self-adjusts up to μ_s N; kinetic friction = μ_k N; μ_k < μ_s.",
      "ref": "friction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Friction opposes relative sliding — can point along the motion (walking).",
      "ref": "friction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Angle of repose: tan θ = μ_s = tan(angle of friction).",
      "ref": "friction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rough incline: down a = g(sin θ − μ cos θ); up-going deceleration g(sin θ + μ cos θ).",
      "ref": "incline-block-on-block",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Least pull on level ground: μmg/√(1 + μ²) at tan φ = μ.",
      "ref": "incline-block-on-block",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Block on block: assume no slip, find friction needed, compare with μN.",
      "ref": "incline-block-on-block",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pseudo force −ma⃗₀ only in accelerating frames; no reaction partner.",
      "ref": "pseudo-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lift: N = m(g ± a); free fall ⇒ apparent weightlessness.",
      "ref": "pseudo-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Bob in accelerating car: tan θ = a/g; g_eff = g⃗ − a⃗₀.",
      "ref": "pseudo-force",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Centripetal force = net inward component of real forces (mv²/r).",
      "ref": "circular-roads",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Level curve: v_max = √(μrg); banked: v₀ = √(rg tan θ).",
      "ref": "circular-roads",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Banked with friction: v_max = √[rg(μ + tan θ)/(1 − μ tan θ)].",
      "ref": "circular-roads",
      "provenance": {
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
      "id": "f-momentum",
      "label": "Linear momentum",
      "expression": "p⃗ = mv⃗",
      "variables": [
        {
          "symbol": "p⃗",
          "name": "momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        },
        {
          "symbol": "m",
          "name": "mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "v⃗",
          "name": "velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "non-relativistic speeds"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "treating momentum as a scalar"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-newton-2",
      "label": "Newton's second law",
      "expression": "F⃗_net = dp⃗/dt = ma⃗ (constant m)",
      "variables": [
        {
          "symbol": "F⃗_net",
          "name": "net external force",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "a⃗",
          "name": "acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "inertial frame",
        "F⃗_net is the vector sum of EXTERNAL forces"
      ],
      "derivedFrom": "Newton's second law",
      "commonMistakes": [
        "including internal forces",
        "using it in an accelerating frame without a pseudo force"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-impulse",
      "label": "Impulse–momentum theorem",
      "expression": "J⃗ = ∫F⃗ dt = Δp⃗; F_avg = Δp/Δt",
      "variables": [
        {
          "symbol": "J⃗",
          "name": "impulse",
          "unit": "N s",
          "dimension": "[M L T-1]"
        },
        {
          "symbol": "Δt",
          "name": "contact time",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "any force; F_avg defined over the interval"
      ],
      "derivedFrom": "Integrating F = dp/dt",
      "commonMistakes": [
        "forgetting the change of direction in Δp (rebound: Δp = m(v + u))"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-momentum-conservation",
      "label": "Conservation of linear momentum",
      "expression": "ΣF⃗_ext = 0 ⇒ Σp⃗ = constant",
      "variables": [
        {
          "symbol": "Σp⃗",
          "name": "total momentum of the system",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        }
      ],
      "conditions": [
        "no net external force (or negligible impulse, e.g. during a brief explosion)",
        "can hold for one component only"
      ],
      "derivedFrom": "Second + third laws",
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
      "id": "f-recoil",
      "label": "Recoil velocity",
      "expression": "V = −mv/M",
      "variables": [
        {
          "symbol": "V",
          "name": "recoil velocity of gun",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "m, v",
          "name": "bullet mass and velocity",
          "unit": "kg, m s⁻¹",
          "dimension": "M; L T-1"
        },
        {
          "symbol": "M",
          "name": "gun mass",
          "unit": "kg",
          "dimension": "[M]"
        }
      ],
      "conditions": [
        "system initially at rest",
        "no external horizontal impulse"
      ],
      "derivedFrom": "Momentum conservation",
      "commonMistakes": [
        "equating kinetic energies"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-equilibrium",
      "label": "Equilibrium of a particle",
      "expression": "ΣFₓ = 0, ΣF_y = 0 (ΣF_z = 0)",
      "variables": [
        {
          "symbol": "Fₓ, F_y",
          "name": "force components",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "at rest OR constant velocity"
      ],
      "derivedFrom": "Second law with a = 0",
      "commonMistakes": [
        "treating 'momentarily at rest' as equilibrium"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-spring",
      "label": "Spring force (Hooke's law)",
      "expression": "F = −kx",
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
        "within the elastic limit",
        "ideal massless spring"
      ],
      "derivedFrom": "Experimental law",
      "commonMistakes": [
        "assuming a spring force changes instantly when a string is cut"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-atwood",
      "label": "Atwood machine",
      "expression": "a = (m₁ − m₂)g/(m₁ + m₂); T = 2m₁m₂g/(m₁ + m₂)",
      "variables": [
        {
          "symbol": "m₁, m₂",
          "name": "hanging masses (m₁ > m₂)",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "T",
          "name": "string tension",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "light inextensible string",
        "light frictionless fixed pulley"
      ],
      "derivedFrom": "FBD of each mass",
      "commonMistakes": [
        "taking T = m₁g"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-static-friction",
      "label": "Static friction",
      "expression": "f_s ≤ μ_s N; f_s,max = μ_s N",
      "variables": [
        {
          "symbol": "μ_s",
          "name": "coefficient of static friction",
          "unit": "dimensionless",
          "dimension": "[1]"
        },
        {
          "symbol": "N",
          "name": "normal force",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "no relative sliding"
      ],
      "derivedFrom": "Empirical laws of friction",
      "commonMistakes": [
        "always writing f = μN even when the body is not about to slip"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-kinetic-friction",
      "label": "Kinetic friction",
      "expression": "f_k = μ_k N",
      "variables": [
        {
          "symbol": "μ_k",
          "name": "coefficient of kinetic friction",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "surfaces sliding relative to each other"
      ],
      "derivedFrom": "Empirical laws of friction",
      "commonMistakes": [
        "using μ_s for a sliding body"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-angle-repose",
      "label": "Angle of friction / angle of repose",
      "expression": "tan λ = μ_s; tan θ_repose = μ_s",
      "variables": [
        {
          "symbol": "θ_repose",
          "name": "steepest incline on which the block rests",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "block on the verge of slipping"
      ],
      "derivedFrom": "mg sin θ = μ_s mg cos θ",
      "commonMistakes": [
        "using sin θ = μ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-incline-friction",
      "label": "Rough incline accelerations",
      "expression": "down: a = g(sin θ − μ_k cos θ); up (moving up): a = −g(sin θ + μ_k cos θ)",
      "variables": [
        {
          "symbol": "θ",
          "name": "incline angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "block sliding"
      ],
      "derivedFrom": "FBD along the incline",
      "commonMistakes": [
        "friction direction when the block moves up"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pseudo",
      "label": "Pseudo force",
      "expression": "F⃗_pseudo = −m a⃗₀",
      "variables": [
        {
          "symbol": "a⃗₀",
          "name": "acceleration of the frame",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "only in a non-inertial (accelerating) frame"
      ],
      "derivedFrom": "Transforming F = ma to an accelerating frame",
      "commonMistakes": [
        "adding a pseudo force while working in the ground frame"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-apparent-weight",
      "label": "Apparent weight in a lift",
      "expression": "N = m(g + a) (a upward); N = m(g − a) (a downward)",
      "variables": [
        {
          "symbol": "N",
          "name": "scale reading (normal force)",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "a",
          "name": "lift's acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "a is the acceleration, not the velocity"
      ],
      "derivedFrom": "Second law for the person",
      "commonMistakes": [
        "using the direction of velocity instead of acceleration"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
          "symbol": "r",
          "name": "radius",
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
        "circular path"
      ],
      "derivedFrom": "F = ma with a = v²/r",
      "commonMistakes": [
        "drawing 'centripetal force' as an extra force on an FBD"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-level-road",
      "label": "Maximum speed on a level curve",
      "expression": "v_max = √(μ_s r g)",
      "variables": [
        {
          "symbol": "μ_s",
          "name": "tyre–road static friction coefficient",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "flat road",
        "friction alone provides the centripetal force"
      ],
      "derivedFrom": "mv²/r = μ_s mg",
      "commonMistakes": [
        "using kinetic friction"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "expression": "v₀ = √(rg tan θ); v_max = √[rg(μ + tan θ)/(1 − μ tan θ)]; v_min = √[rg(tan θ − μ)/(1 + μ tan θ)]",
      "variables": [
        {
          "symbol": "θ",
          "name": "banking angle",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "μ",
          "name": "friction coefficient",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "circular path of radius r on a road banked at θ"
      ],
      "derivedFrom": "Resolve N and friction vertically and toward the centre",
      "commonMistakes": [
        "friction direction above/below the design speed"
      ],
      "provenance": {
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
      "title": "G1 — Newton's laws, momentum and common forces",
      "formulaIds": [
        "f-momentum",
        "f-newton-2",
        "f-impulse",
        "f-momentum-conservation",
        "f-recoil",
        "f-equilibrium",
        "f-spring"
      ]
    },
    {
      "id": "g-connected",
      "title": "G2 — Connected bodies",
      "formulaIds": [
        "f-atwood"
      ]
    },
    {
      "id": "g-friction",
      "title": "G3 — Friction",
      "formulaIds": [
        "f-static-friction",
        "f-kinetic-friction",
        "f-angle-repose",
        "f-incline-friction"
      ]
    },
    {
      "id": "g-frames",
      "title": "G4 — Accelerating frames",
      "formulaIds": [
        "f-pseudo",
        "f-apparent-weight"
      ]
    },
    {
      "id": "g-circular",
      "title": "G5 — Circular motion on roads",
      "formulaIds": [
        "f-centripetal-force",
        "f-level-road",
        "f-banking"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-momentum",
    "f-newton-2",
    "f-impulse",
    "f-momentum-conservation",
    "f-recoil",
    "f-spring",
    "f-atwood",
    "f-static-friction"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A book rests on a table. List the forces on the book and state the reaction partner of each. Is the normal force the reaction to the book's weight?",
      "steps": [
        "Given: book at rest on a table",
        "Required: forces on the book and their third-law partners",
        "Principle: Third law: the partner of 'A pushes/pulls B' is 'B pushes/pulls A' — same type, on the other body. — Pairs are recognised by swapping the two bodies, not by being equal and opposite on one body.",
        "Weight: the Earth pulls the book down. Partner: the book pulls the Earth up (gravitational).",
        "Normal force: the table pushes the book up. Partner: the book pushes the table down (contact).",
        "N and mg act on the SAME body and are of different kinds, so they are not a third-law pair; they balance only because the book is in equilibrium.",
        "Trap: Calling N and mg an action–reaction pair; in an accelerating lift they are not even equal."
      ],
      "answer": "No — N and mg are balanced by the first/second law, not paired by the third law",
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
      "problem": "The momentum of a 2 kg cart changes uniformly from 4 kg m s⁻¹ to 16 kg m s⁻¹ in 3 s. Find the net force and the cart's acceleration.",
      "steps": [
        "Given: m = 2 kg; p₁ = 4 kg m s⁻¹; p₂ = 16 kg m s⁻¹; Δt = 3 s",
        "Required: F and a",
        "Principle: F = Δp/Δt; a = F/m. — Momentum data are given directly, so the momentum form of the second law is quickest.",
        "F = (16 − 4)/3 = 4 N.",
        "a = F/m = 4/2 = 2 m s⁻² (check: Δv = 6 m s⁻¹ in 3 s).",
        "Trap: Dividing momentum by mass and forgetting to divide by time."
      ],
      "answer": "4 N; 2 m s⁻²",
      "answerUnit": "N",
      "formulaRefs": [
        "f-newton-2",
        "f-momentum"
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
      "problem": "A 0.2 kg ball hits a wall horizontally at 15 m s⁻¹ and rebounds along the same line at 10 m s⁻¹. Contact lasts 0.05 s. Find the average force exerted by the wall.",
      "steps": [
        "Given: m = 0.2 kg; u = 15 m s⁻¹ (toward wall); v = 10 m s⁻¹ (away); Δt = 0.05 s",
        "Required: F_avg",
        "Principle: Impulse–momentum theorem: F_avg Δt = Δp. — The force during the collision is unknown in detail; only its average is needed.",
        "Take 'away from the wall' as positive: u = −15 m s⁻¹, v = +10 m s⁻¹.",
        "Δp = 0.2(10 − (−15)) = 5 kg m s⁻¹.",
        "F_avg = 5/0.05 = 100 N, directed away from the wall.",
        "Trap: Using Δv = 15 − 10 = 5 m s⁻¹ and getting 20 N."
      ],
      "answer": "100 N away from the wall",
      "answerUnit": "N",
      "formulaRefs": [
        "f-impulse"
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
      "problem": "A 4 kg gun fires a 20 g bullet horizontally at 400 m s⁻¹. Find the recoil velocity of the gun and compare the kinetic energies of gun and bullet.",
      "steps": [
        "Given: M = 4 kg; m = 0.02 kg; v = 400 m s⁻¹",
        "Required: V and KE ratio",
        "Principle: Conservation of momentum (system initially at rest, no horizontal external force). — The explosive forces are internal; total momentum stays zero.",
        "0 = mv + MV ⇒ V = −(0.02)(400)/4 = −2 m s⁻¹ (opposite to the bullet).",
        "KE_bullet = ½(0.02)(400²) = 1600 J; KE_gun = ½(4)(2²) = 8 J.",
        "Equal momenta ⇒ KE = p²/2m, so the lighter bullet gets 200 times more energy.",
        "Trap: Assuming equal kinetic energies."
      ],
      "answer": "2 m s⁻¹ backward; KE_bullet : KE_gun = 200 : 1",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-recoil",
        "f-momentum-conservation"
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
      "problem": "A 5 kg block slides down a smooth incline of 30°. Taking g = 9.8 m s⁻², find its acceleration and the normal force.",
      "steps": [
        "Given: m = 5 kg; θ = 30°; smooth",
        "Required: a and N",
        "Principle: Second law along and perpendicular to the incline. — Tilted axes make the acceleration lie along one axis.",
        "Along the incline: mg sin θ = ma ⇒ a = 9.8 × 0.5 = 4.9 m s⁻².",
        "Perpendicular: N = mg cos θ = 5 × 9.8 × 0.866 ≈ 42.4 N.",
        "Trap: Taking N = mg = 49 N."
      ],
      "answer": "4.9 m s⁻²; ≈ 42.4 N",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-newton-2"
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
      "problem": "Blocks of 3 kg and 2 kg are in contact on a smooth floor. A 15 N horizontal force pushes the 3 kg block. Find the acceleration and the contact force. What changes if the same force pushes the 2 kg block instead?",
      "steps": [
        "Given: m₁ = 3 kg; m₂ = 2 kg; F = 15 N; smooth floor",
        "Required: a and contact force N",
        "Principle: System method for a; single-body FBD for the internal force. — The contact force is internal to the pair and only appears when one block is isolated.",
        "a = F/(m₁ + m₂) = 15/5 = 3 m s⁻².",
        "N = (mass ahead) × a = 2 × 3 = 6 N.",
        "Pushing the 2 kg block: a is still 3 m s⁻², but now N = 3 × 3 = 9 N.",
        "Trap: Assuming the contact force equals the applied force."
      ],
      "answer": "6 N contact force (a = 3 m s⁻²); 9 N if the 2 kg block is pushed instead",
      "answerUnit": "N",
      "formulaRefs": [
        "f-newton-2"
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
      "problem": "Masses of 5 kg and 3 kg hang over a light frictionless pulley. Taking g = 10 m s⁻², find the acceleration, the tension, and the force on the pulley's support.",
      "steps": [
        "Given: m₁ = 5 kg; m₂ = 3 kg; g = 10 m s⁻²",
        "Required: a, T and force on support",
        "Principle: Second law for each mass; same |a| (inextensible string). — Two unknowns (a, T) need two equations.",
        "5g − T = 5a; T − 3g = 3a.",
        "Adding: 2g = 8a ⇒ a = 2.5 m s⁻².",
        "T = 3(10 + 2.5) = 37.5 N.",
        "Support force = 2T = 75 N (less than the total weight 80 N, because the system's centre of mass accelerates downward).",
        "Alternative: Use the formula directly: a = (5 − 3)(10)/8, T = 2(5)(3)(10)/8.",
        "Trap: Taking T = 50 N (the weight of the heavier mass)."
      ],
      "answer": "37.5 N tension (a = 2.5 m s⁻²; support force 75 N)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-atwood"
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
      "level": "board",
      "problem": "A 10 kg box rests on a floor with μ_s = 0.5 and μ_k = 0.4. Taking g = 10 m s⁻², find the friction force when a horizontal push of (a) 30 N, (b) 60 N is applied, and the acceleration in each case.",
      "steps": [
        "Given: m = 10 kg; μ_s = 0.5; μ_k = 0.4; g = 10 m s⁻²",
        "Required: friction and a for both pushes",
        "Principle: Static friction matches the push up to μ_s N; beyond that kinetic friction μ_k N acts. — Writing f = μN blindly gives the wrong answer in case (a).",
        "N = 100 N; f_s,max = 50 N; f_k = 40 N.",
        "(a) 30 N < 50 N: the box stays at rest, f = 30 N, a = 0.",
        "(b) 60 N > 50 N: it slides, f = 40 N, a = (60 − 40)/10 = 2 m s⁻².",
        "Trap: Answering f = 50 N in case (a)."
      ],
      "answer": "(a) 30 N, a = 0; (b) 40 N, a = 2 m s⁻²",
      "answerUnit": "N",
      "formulaRefs": [
        "f-static-friction",
        "f-kinetic-friction"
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
      "problem": "A 60 kg person stands on a scale in a lift. Taking g = 10 m s⁻², find the scale reading (in N) when the lift (a) accelerates upward at 2 m s⁻², (b) moves down at constant speed, (c) accelerates downward at 2 m s⁻².",
      "steps": [
        "Given: m = 60 kg; a = 2 m s⁻²",
        "Required: N in each case",
        "Principle: The scale reads the normal force: N − mg = ma (up positive). — The acceleration, not the velocity, decides the reading.",
        "(a) N = 60(10 + 2) = 720 N.",
        "(b) a = 0 ⇒ N = 600 N.",
        "(c) N = 60(10 − 2) = 480 N.",
        "Alternative: In the lift frame add the pseudo force −ma⃗₀ and use equilibrium.",
        "Trap: Answering 480 N for (b) because the lift is moving down."
      ],
      "answer": "720 N; 600 N; 480 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-apparent-weight"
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
      "problem": "A block just begins to slide when an incline is raised to 37°. Find μ_s. If μ_k = 0.5, find the block's acceleration at that angle (g = 10 m s⁻², sin 37° ≈ 0.6, cos 37° ≈ 0.8).",
      "steps": [
        "Given: θ = 37°; μ_k = 0.5",
        "Required: μ_s and a",
        "Principle: On the verge of slipping, mg sin θ = μ_s mg cos θ. — At the threshold friction is at its limiting value.",
        "μ_s = tan 37° ≈ 0.75.",
        "Once sliding: a = g(sin θ − μ_k cos θ) = 10(0.6 − 0.4) = 2 m s⁻².",
        "Trap: Using μ_s instead of μ_k once the block is moving (which would give a = 0)."
      ],
      "answer": "μ_s ≈ 0.75; a = 2 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-angle-repose",
        "f-incline-friction"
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
      "problem": "A car takes an unbanked curve of radius 50 m. The tyre–road coefficient of static friction is 0.4. Taking g = 10 m s⁻², find the maximum safe speed in m s⁻¹ and km h⁻¹.",
      "steps": [
        "Given: r = 50 m; μ_s = 0.4",
        "Required: v_max",
        "Principle: Friction provides the centripetal force: mv²/r ≤ μ_s mg. — Friction is the only horizontal force on a level road.",
        "v_max = √(μ_s r g) = √(0.4 × 50 × 10) = √200 ≈ 14.1 m s⁻¹.",
        "≈ 14.1 × 3.6 ≈ 51 km h⁻¹ — independent of the car's mass.",
        "Trap: Adding a separate 'centripetal force' to the FBD."
      ],
      "answer": "≈ 14.1 m s⁻¹ (≈ 51 km h⁻¹)",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-level-road",
        "f-centripetal-force"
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
      "problem": "A 10 kg block on a rough floor (μ_k = 0.5) is pulled by a 50 N force at 37° above the horizontal. Find its acceleration (g = 10 m s⁻², sin 37° ≈ 0.6, cos 37° ≈ 0.8).",
      "steps": [
        "Given: m = 10 kg; F = 50 N at 37°; μ_k = 0.5",
        "Required: a",
        "Principle: Vertical equilibrium fixes N; horizontal second law with f = μ_k N. — The upward pull component reduces N and hence the friction.",
        "Vertical: N + F sin 37° = mg ⇒ N = 100 − 30 = 70 N.",
        "Friction (sliding, since F cos 37° = 40 N > μ_s N for any μ_s ≤ 0.57): f = 0.5 × 70 = 35 N.",
        "a = (40 − 35)/10 = 0.5 m s⁻².",
        "Alternative: Pushing at 37° below the horizontal would increase N to 130 N and the friction to 65 N, which exceeds 40 N — the block would not even move.",
        "Trap: Using N = mg = 100 N, which gives a negative acceleration."
      ],
      "answer": "0.5 m s⁻²",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-kinetic-friction",
        "f-incline-friction"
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
      "problem": "A 4 kg block on a rough horizontal table (μ_s = μ_k = 0.25) is connected by a light string over a smooth pulley at the edge to a hanging 2 kg block. Taking g = 10 m s⁻², find the acceleration and the tension.",
      "steps": [
        "Given: M = 4 kg (table); m = 2 kg (hanging); μ_s = μ_k = 0.25",
        "Required: a and T",
        "Principle: Second law for each block; common |a|. — Friction acts only on the table block.",
        "Check motion: the pull mg = 20 N exceeds the limiting friction 0.25 × 40 = 10 N, so the system moves.",
        "Hanging: 20 − T = 2a. Table: T − 10 = 4a.",
        "Adding: 10 = 6a ⇒ a = 5/3 ≈ 1.67 m s⁻².",
        "T = 10 + 4(5/3) = 50/3 ≈ 16.7 N.",
        "Trap: Taking T = 20 N (the hanging weight)."
      ],
      "answer": "a ≈ 1.67 m s⁻²; T ≈ 16.7 N",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-kinetic-friction",
        "f-newton-2"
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
      "problem": "In the arrangement of the movable-pulley figure, block B (2 kg) hangs from the free end of the string and block A (4 kg) hangs from the movable pulley. Pulleys and string are light and smooth. Taking g = 10 m s⁻², find the accelerations of A and B.",
      "steps": [
        "Given: m_A = 4 kg; m_B = 2 kg; 2a_A + a_B = 0 (downward positive)",
        "Required: a_A and a_B",
        "Principle: Second law for each body plus the string constraint. — Three unknowns (a_A, a_B, T) need the constraint as the third equation.",
        "Downward positive. B: 2g − T = 2a_B. A (pulled up by 2T): 4g − 2T = 4a_A.",
        "Constraint: a_B = −2a_A.",
        "From B: T = 20 + 4a_A. Substitute in A: 40 − 40 − 8a_A = 4a_A ⇒ a_A = 0.",
        "So a_B = 0 and T = 20 N: the system is in equilibrium (2T = 40 N supports A exactly).",
        "Alternative: Virtual work: equilibrium needs m_A g = 2 m_B g, which holds (40 N = 2 × 20 N).",
        "Trap: Using a_A = a_B, which predicts motion that does not happen."
      ],
      "answer": "Both accelerations are zero; T = 20 N",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-newton-2"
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
      "problem": "A 2 kg block A rests on an 8 kg block B; the floor is smooth and μ_s = 0.3 between A and B. A horizontal force F is applied to B. Taking g = 10 m s⁻², find the largest F for which the blocks move together, and the accelerations when F = 40 N.",
      "steps": [
        "Given: m = 2 kg; M = 8 kg; μ_s = 0.3 (take μ_k = 0.3)",
        "Required: F_max and accelerations at 40 N",
        "Principle: Assume no slip; compare the friction needed by A with μ_s mg. — Only friction can accelerate A, so A's maximum acceleration is μ_s g.",
        "A's maximum acceleration = μ_s g = 3 m s⁻².",
        "Together: F_max = (m + M)(3) = 30 N.",
        "At F = 40 N they slip: a_A = μ_k g = 3 m s⁻².",
        "For B: 40 − μ_k mg = 8a_B ⇒ a_B = (40 − 6)/8 = 4.25 m s⁻².",
        "Trap: Applying F_max = μ_s(m + M)g when the force is on the TOP block (then F_max = μ_s mg(m + M)/M)."
      ],
      "answer": "F_max = 30 N; a_A = 3 m s⁻², a_B = 4.25 m s⁻²",
      "answerUnit": "N",
      "formulaRefs": [
        "f-static-friction"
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
      "problem": "A curve of radius 100 m is banked at 37°. Taking g = 10 m s⁻², tan 37° ≈ 0.75, find (a) the speed for no friction, (b) the maximum speed if μ_s = 0.25.",
      "steps": [
        "Given: r = 100 m; θ = 37°; μ = 0.25",
        "Required: v₀ and v_max",
        "Principle: Resolve N and friction vertically (equilibrium) and horizontally (centripetal). — At v_max friction acts down the slope and adds to the inward force.",
        "(a) v₀ = √(rg tan θ) = √(100 × 10 × 0.75) = √750 ≈ 27.4 m s⁻¹.",
        "(b) v_max² = rg(μ + tan θ)/(1 − μ tan θ) = 1000 × 1/(1 − 0.1875) = 1230.8.",
        "v_max ≈ 35.1 m s⁻¹.",
        "Trap: Taking friction up the slope at the maximum speed."
      ],
      "answer": "≈ 27.4 m s⁻¹; ≈ 35.1 m s⁻¹",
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
      "id": "se-17",
      "level": "jee-advanced",
      "problem": "(a) A bob hangs from the roof of a car accelerating horizontally at 7.5 m s⁻² (g = 10 m s⁻²). Find the string's steady angle with the vertical and the tension per kg of bob. (b) Show that the least force needed to drag a block of weight W along a rough floor (coefficient μ) is μW/√(1 + μ²), and evaluate it for W = 100 N, μ = 0.75.",
      "steps": [
        "Given: a₀ = 7.5 m s⁻²; W = 100 N; μ = 0.75",
        "Required: θ, T/m, F_min",
        "Principle: (a) Pseudo force in the car frame; (b) minimise F(φ) = μW/(cos φ + μ sin φ). — (a) In the car frame the bob is in equilibrium under g⃗_eff = g⃗ − a⃗₀. (b) Pulling slightly upward reduces N and friction.",
        "(a) tan θ = a₀/g = 0.75 ⇒ θ ≈ 37°, bob swung backward.",
        "T/m = √(g² + a₀²) = √(100 + 56.25) = 12.5 N kg⁻¹.",
        "(b) Pull at φ above horizontal: F cos φ = μ(W − F sin φ) ⇒ F = μW/(cos φ + μ sin φ).",
        "The denominator's maximum is √(1 + μ²) at tan φ = μ, so F_min = μW/√(1 + μ²).",
        "F_min = 75/√1.5625 = 75/1.25 = 60 N, at φ ≈ 37°.",
        "Alternative: (b) Combine N and friction into one total contact force tilted at the angle of friction λ (tan λ = μ); the pull is least when perpendicular to it, giving W sin λ = 100 × 0.6 = 60 N.",
        "Trap: Assuming horizontal pulling is always best (it needs 75 N)."
      ],
      "answer": "(a) ≈ 37°, 12.5 N kg⁻¹; (b) 60 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-pseudo",
        "f-incline-friction"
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
      "question": "A standing passenger tends to fall backward when a bus starts suddenly. This is explained by",
      "options": [
        "inertia of rest",
        "inertia of direction",
        "the third law of motion",
        "conservation of energy"
      ],
      "correctIndex": 0,
      "solution": "The feet move forward with the bus (friction acts on them) while the upper body tends to stay at rest because of its inertia, so the body leans backward relative to the bus.",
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
      "question": "A constant force of 10 N acts for 3 s on a 2 kg body initially at rest on a smooth surface. Its final speed is",
      "options": [
        "60 m s⁻¹",
        "15 m s⁻¹",
        "5 m s⁻¹",
        "30 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Impulse = FΔt = 30 N s = Δp, so v = 30/2 = 15 m s⁻¹. (Equivalently a = 5 m s⁻² for 3 s.)",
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
      "question": "The force on a ball during a kick rises linearly from 0 to 20 N in 0.2 s and falls linearly back to 0 in the next 0.2 s (a triangle on the F–t graph). The impulse delivered is",
      "options": [
        "2 N s",
        "0.4 N s",
        "4 N s",
        "8 N s"
      ],
      "correctIndex": 2,
      "solution": "Impulse = area under the F–t graph = ½ × base × height = ½ × 0.4 × 20 = 4 N s.",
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
      "question": "A 5 kg gun fires a 25 g bullet at 300 m s⁻¹. The recoil speed of the gun is",
      "options": [
        "0.15 m s⁻¹",
        "3 m s⁻¹",
        "15 m s⁻¹",
        "1.5 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "Momentum is conserved (initially zero): MV = mv ⇒ V = 0.025 × 300/5 = 1.5 m s⁻¹, opposite to the bullet.",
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
      "question": "Assertion (A): A passenger standing in a moving bus falls forward when the bus brakes suddenly.\n\nReason (R): The feet stop with the bus, but the upper body tends to continue moving because of its inertia of motion.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Both statements are true, and the reason is exactly why the passenger falls forward: friction stops the feet, while nothing acts quickly enough on the upper body.",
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
      "question": "A 50 kg person stands on a weighing scale in a lift accelerating downward at 2 m s⁻² (g = 10 m s⁻²). The scale reads",
      "options": [
        "0 N",
        "400 N",
        "600 N",
        "500 N"
      ],
      "correctIndex": 1,
      "solution": "Taking down as positive, mg − N = ma ⇒ N = m(g − a) = 50 × 8 = 400 N. The scale reads the normal force.",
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
      "question": "Masses of 3 kg and 1 kg hang from the two ends of a light string over a smooth fixed pulley (g = 10 m s⁻²). The acceleration of the masses is",
      "options": [
        "2.5 m s⁻²",
        "7.5 m s⁻²",
        "5 m s⁻²",
        "10 m s⁻²"
      ],
      "correctIndex": 2,
      "solution": "a = (m₁ − m₂)g/(m₁ + m₂) = 2 × 10/4 = 5 m s⁻².",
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
      "question": "Statement I: The static friction on a body at rest is always equal to μ_s N.\nStatement II: The kinetic friction between two surfaces is usually less than the limiting static friction.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Both statements are false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 3,
      "solution": "Static friction adjusts to whatever value is needed, up to μ_s N; it equals μ_s N only when the body is about to slip. So I is false. II is true: μ_k is normally less than μ_s.",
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
      "question": "A block slides down a rough incline of angle 30° with μ_k = 1/(2√3). Taking g = 10 m s⁻², its acceleration is",
      "options": [
        "2.5 m s⁻²",
        "5 m s⁻²",
        "7.5 m s⁻²",
        "1.25 m s⁻²"
      ],
      "correctIndex": 0,
      "solution": "a = g(sin θ − μ cos θ) = 10(0.5 − (1/(2√3))(√3/2)) = 10(0.5 − 0.25) = 2.5 m s⁻².",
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
      "question": "Blocks of 2 kg and 4 kg are in contact on a smooth floor. A 12 N horizontal force pushes the 2 kg block. The force exerted by the 2 kg block on the 4 kg block is",
      "options": [
        "12 N",
        "6 N",
        "8 N",
        "4 N"
      ],
      "correctIndex": 2,
      "solution": "a = 12/6 = 2 m s⁻². The 4 kg block is accelerated only by the contact force: N = 4 × 2 = 8 N.",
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
      "question": "A car rounds a level curve of radius 50 m. If μ_s between the tyres and the road is 0.2 (g = 10 m s⁻²), the maximum safe speed is",
      "options": [
        "20 m s⁻¹",
        "10 m s⁻¹",
        "100 m s⁻¹",
        "5 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Friction supplies the centripetal force: v_max = √(μ_s r g) = √(0.2 × 50 × 10) = 10 m s⁻¹.",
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
      "question": "A 2 kg block at rest on a rough floor (μ_k = 0.25) receives a horizontal impulse of 10 N s. Taking g = 10 m s⁻², the distance it slides before stopping is",
      "options": [
        "5 m",
        "10 m",
        "2.5 m",
        "20 m"
      ],
      "correctIndex": 0,
      "solution": "Initial speed v = J/m = 5 m s⁻¹. Deceleration = μ_k g = 2.5 m s⁻². Distance = v²/(2a) = 25/5 = 5 m.",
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
      "question": "A road of radius 90 m is banked at 45°. The speed at which a car needs no friction to take the curve (g = 10 m s⁻²) is",
      "options": [
        "15 m s⁻¹",
        "45 m s⁻¹",
        "30 m s⁻¹",
        "900 m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "v₀ = √(rg tan θ) = √(90 × 10 × 1) = 30 m s⁻¹.",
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
      "question": "A 3 kg body at rest explodes into pieces of 1 kg and 2 kg. The 1 kg piece moves off at 8 m s⁻¹. The kinetic energy of the 2 kg piece is",
      "options": [
        "8 J",
        "16 J",
        "32 J",
        "64 J"
      ],
      "correctIndex": 1,
      "solution": "Momentum: 1 × 8 = 2 × v ⇒ v = 4 m s⁻¹ (opposite). KE = ½ × 2 × 16 = 16 J. The pieces' kinetic energies are not equal; the lighter piece gets more (32 J).",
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
      "question": "A 5 kg block rests on the floor of a lift that accelerates upward at 2 m s⁻². The coefficient of static friction is 0.5 (g = 10 m s⁻²). The least horizontal force that will start the block sliding relative to the floor is",
      "options": [
        "30 N",
        "25 N",
        "20 N",
        "35 N"
      ],
      "correctIndex": 0,
      "solution": "In the lift the normal force is N = m(g + a) = 5 × 12 = 60 N, so the limiting friction is 0.5 × 60 = 30 N. 25 N would be the answer in a stationary lift.",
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
      "question": "The SI unit of impulse is",
      "options": [
        "N s",
        "N s⁻¹",
        "N m",
        "kg m s⁻²"
      ],
      "correctIndex": 0,
      "solution": "Impulse = force × time, so its unit is N s, which equals kg m s⁻¹, the unit of momentum. kg m s⁻² is the newton.",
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
      "number": 17,
      "level": "board",
      "label": "Practice question",
      "question": "Which of the following is NOT an action–reaction pair?",
      "options": [
        "A gun pushing a bullet forward and the bullet pushing the gun backward",
        "The weight of a book on a table and the normal force of the table on the book",
        "The Earth's pull on the Moon and the Moon's pull on the Earth",
        "A swimmer pushing water backward and the water pushing the swimmer forward"
      ],
      "correctIndex": 1,
      "solution": "An action–reaction pair acts on two different bodies and is the same kind of force. The weight and the normal force both act on the book and are of different kinds (gravitational and contact), so they are not a pair.",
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
      "question": "A high-jumper lands on a thick foam mattress rather than on hard ground mainly because the mattress",
      "options": [
        "reduces the change of momentum of the jumper",
        "reduces the jumper's weight",
        "increases the jumper's momentum",
        "increases the stopping time, reducing the average force for the same change of momentum"
      ],
      "correctIndex": 3,
      "solution": "The change in momentum (from the landing speed to rest) is the same either way. The mattress makes it happen over a longer time, so F_avg = Δp/Δt is smaller.",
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
      "question": "Block A (2 kg) hangs from the ceiling by a string. Block B (3 kg) hangs below A from a light spring. The string is suddenly cut. Taking g = 10 m s⁻², the accelerations of A and B just after the cut are",
      "options": [
        "0 and 10 m s⁻²",
        "15 m s⁻² and 0",
        "25 m s⁻² and 0",
        "10 m s⁻² and 10 m s⁻²"
      ],
      "correctIndex": 2,
      "solution": "Before the cut the spring force is 3g = 30 N. A spring cannot change its length instantly, so just after the cut B still has 30 N up and 30 N down: a_B = 0. A has its weight 20 N plus the spring's 30 N, both downward: a_A = 50/2 = 25 m s⁻².",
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
      "question": "Blocks of 1 kg, 2 kg and 3 kg lie in a line on a smooth floor, joined by light strings in that order. A 12 N force pulls the 3 kg block away from the others. The tension in the string joining the 2 kg and 3 kg blocks is",
      "options": [
        "10 N",
        "6 N",
        "2 N",
        "12 N"
      ],
      "correctIndex": 1,
      "solution": "a = 12/6 = 2 m s⁻². The string between the 2 kg and 3 kg blocks pulls the 1 kg and 2 kg blocks together: T = (1 + 2) × 2 = 6 N. The other string carries 1 × 2 = 2 N.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A block is projected up a rough incline of 45°. The time it takes to slide back down to the starting point is twice the time it took to go up. The coefficient of kinetic friction is",
      "options": [
        "0.75",
        "0.5",
        "0.25",
        "0.6"
      ],
      "correctIndex": 3,
      "solution": "Up: deceleration a₁ = g(sin θ + μ cos θ); down: a₂ = g(sin θ − μ cos θ). Same distance: ½a₁t₁² = ½a₂t₂² with t₂ = 2t₁ ⇒ a₁ = 4a₂. So sin θ + μ cos θ = 4 sin θ − 4μ cos θ ⇒ μ = (3/5) tan θ = 0.6.",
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
      "question": "Assertion (A): It is easier to push a lawn roller than to pull it with the same force applied at the same angle to the horizontal.\n\nReason (R): When pulling, the vertical component of the applied force is upward, which reduces the normal force and hence the friction.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Pushing at an angle adds a downward component that increases N; pulling subtracts it. Friction is proportional to N, so pulling, not pushing, is easier. The assertion is false and the reason is true.",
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
      "question": "A bob hangs from the roof of a car that accelerates horizontally at 10 m s⁻² (g = 10 m s⁻²). In steady state, the string makes an angle with the vertical of",
      "options": [
        "60°",
        "0°",
        "45°",
        "30°"
      ],
      "correctIndex": 2,
      "solution": "In the car frame the bob is in equilibrium under mg (down), the pseudo force ma (backward) and tension. tan θ = a/g = 1 ⇒ θ = 45°, with the bob swung backward.",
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
      "question": "The velocity–time graph of a 2 kg body is a straight line from (0, 0) to (4 s, 12 m s⁻¹) and then stays horizontal. The net force on the body during the first 4 s and afterwards is",
      "options": [
        "24 N and 0",
        "3 N and 0",
        "0 and 6 N",
        "6 N and 0"
      ],
      "correctIndex": 3,
      "solution": "The slope of the v–t graph is the acceleration: 3 m s⁻² for the first 4 s, then 0. F = ma = 2 × 3 = 6 N, then 0.",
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
      "question": "Statement I: In an Atwood machine with unequal masses, the force on the pulley's support is less than the total weight of the two masses.\nStatement II: The centre of mass of the two hanging masses accelerates downward.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "The support force is 2T = 4m₁m₂g/(m₁ + m₂), which is less than (m₁ + m₂)g unless the masses are equal. This happens because the heavier mass goes down and the lighter goes up, so the system's centre of mass accelerates downward. Both statements are true.",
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
      "question": "A 2 kg block rests on an incline of 30° with μ_s = 0.8 (g = 10 m s⁻²). The friction force acting on it is",
      "options": [
        "17.3 N",
        "8 N",
        "10 N",
        "13.9 N"
      ],
      "correctIndex": 2,
      "solution": "The block is at rest, so static friction just balances the down-slope component: f = mg sin 30° = 10 N. The limiting value μ_s mg cos 30° ≈ 13.9 N is not reached.",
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
      "question": "A 2 kg block rests on an 8 kg block on a smooth floor; μ_s = 0.3 between them (g = 10 m s⁻²). A horizontal force F acts on the TOP block. The largest F for which the blocks move together is",
      "options": [
        "6 N",
        "30 N",
        "24 N",
        "7.5 N"
      ],
      "correctIndex": 3,
      "solution": "Now the lower block is driven only by friction, at most μmg = 6 N, so its largest acceleration is 6/8 = 0.75 m s⁻². Together: F_max = (2 + 8) × 0.75 = 7.5 N. 6 N is the friction limit, not the largest force; 30 N is the answer when F acts on the lower block.",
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
      "question": "Assertion (A): A helium balloon tied by a string to the floor of a car leans forward when the car accelerates forward.\n\nReason (R): In the car's frame the effective gravity g⃗ − a⃗₀ points down and backward, and buoyancy acts opposite to the effective gravity.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The air in the car behaves as if gravity were g⃗_eff = g⃗ − a⃗₀ (down and backward), so the pressure is higher at the back. Buoyancy acts opposite to g⃗_eff, i.e. up and forward, and the balloon leans forward. Both are true and the reason explains the assertion.",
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
      "question": "A horizontal force F = kt (k constant) is applied to a block resting on a rough floor with μ_s > μ_k. Which describes the acceleration–time graph of the block?",
      "options": [
        "A straight line through the origin",
        "Zero until t₀ = μ_s mg/k, then a linear increase starting from zero",
        "A constant positive value from t = 0",
        "Zero until t₀ = μ_s mg/k, then a sudden jump to a positive value, then a linear increase"
      ],
      "correctIndex": 3,
      "solution": "Static friction balances kt until kt = μ_s mg, so a = 0 up to t₀. Then friction drops to μ_k mg, so a = (kt − μ_k mg)/m jumps to (μ_s − μ_k)g at t₀ and then grows linearly with slope k/m. The jump exists only because μ_s > μ_k.",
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
      "text": "State the three laws; explain inertia with examples.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Second law in momentum form; impulse and average force.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Identify action–reaction pairs correctly.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Derive conservation of momentum; recoil and explosions.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Draw FBDs for single and connected bodies.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Atwood machine and table–pulley systems (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Constraint relations with movable pulleys.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Friction laws, friction graph, angle of repose (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rough incline: up/down motion; least force at an angle.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Block-on-block slipping condition.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pseudo force, apparent weight, pendulum in an accelerating car.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Level and banked roads with and without friction (derivation).",
      "provenance": {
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

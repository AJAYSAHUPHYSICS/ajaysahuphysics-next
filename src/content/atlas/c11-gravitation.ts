// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11Gravitation: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-gravitation",
  "cls": "11",
  "slug": "gravitation",
  "title": "Gravitation",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 7 Gravitation (rationalised)",
    "neetUnit": "Unit 6 Gravitation",
    "jeeMainUnit": "Unit 6 Gravitation",
    "jeeAdvancedArea": "Mechanics — law of gravitation, gravitational potential and field, acceleration due to gravity, motion of planets and satellites in circular orbits, escape velocity",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "The same force that makes an apple fall keeps the Moon in orbit and holds galaxies together. This chapter develops Newton's law of universal gravitation, the gravitational field and potential of points and spheres, the variation of g with height, depth and latitude, gravitational potential energy and escape speed, the motion of satellites in circular orbits, and Kepler's laws of planetary motion — showing how a single inverse-square law explains them all.",
    "learningOutcomes": [
      "State and apply Newton's law of gravitation, including superposition.",
      "Use the shell theorem for the field of spherical bodies inside and outside.",
      "Derive and use the variation of g with height, depth and latitude.",
      "Define gravitational field, potential and potential energy, and relate them.",
      "Derive escape speed and the speed, period and energy of a satellite in a circular orbit.",
      "State Kepler's laws and derive the second law from angular momentum conservation and the third for circular orbits.",
      "Explain geostationary and polar satellites and weightlessness in orbit."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-law-field",
      "title": "The Law, Field and g",
      "sectionIds": [
        "universal-law",
        "shell-theorem",
        "g-surface",
        "g-variation",
        "gravitational-field"
      ]
    },
    {
      "id": "part-energy-orbits",
      "title": "Potential, Energy and Orbits",
      "sectionIds": [
        "gravitational-potential",
        "gravitational-pe",
        "escape-speed",
        "satellites",
        "kepler",
        "geostationary",
        "orbit-energy"
      ]
    }
  ],
  "notes": [
    {
      "id": "universal-law",
      "heading": "Newton's law of universal gravitation",
      "body": "Every particle in the universe attracts every other particle with a force directed along the line joining them, proportional to the product of their masses and inversely proportional to the square of the distance between them:\n\n  F = G m₁m₂/r².\n\nG = 6.67 × 10⁻¹¹ N m² kg⁻² is a universal constant (dimensions M⁻¹ L³ T⁻²), first measured in the laboratory with a torsion balance by Cavendish. Its small value is why gravitational forces between everyday objects are imperceptible: two 1 kg masses 1 m apart attract with only 6.67 × 10⁻¹¹ N.\n\nFeatures.\n- Always attractive; acts along the line of centres (a central force).\n- Forms an action–reaction pair: the apple pulls the Earth up as hard as the Earth pulls the apple down.\n- Independent of the medium between the bodies (no \"shielding\").\n- Superposition: the net force on a mass due to several others is the vector sum of the individual forces.\n\nExample. Three equal masses m at the corners of an equilateral triangle of side a: each feels two forces Gm²/a² at 60° to each other, with resultant √3 Gm²/a² directed toward the centre.",
      "points": [
        "F = Gm₁m₂/r²; G = 6.67 × 10⁻¹¹ N m² kg⁻².",
        "Central, attractive, mutual (third-law pair), medium-independent.",
        "Net force = vector sum (superposition)."
      ],
      "figures": [
        {
          "id": "fig-d01-superposition",
          "src": "/content/c11-gravitation/D01-superposition.svg",
          "alt": "Three equal masses m at the corners of an equilateral triangle of side a. On the top mass, two forces of magnitude Gm²/a² point toward the two lower masses, 60° apart. Their resultant √3 Gm²/a² points straight down toward the centre of the triangle.",
          "provenance": {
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
        "f-newton-gravitation"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "shell-theorem",
      "heading": "Shell theorem: spheres act like points",
      "body": "Newton proved two results for a uniform thin spherical shell of mass M and radius R:\n\n1. For a point outside the shell, the shell attracts as if all its mass were at its centre.\n2. For a point inside the shell, the net gravitational force is zero — the pulls of the near and far parts cancel exactly.\n\nA uniform (or spherically symmetric) solid sphere is a set of nested shells. Hence:\n- Outside a sphere: field E = GM/r², as for a point mass.\n- Inside a uniform solid sphere at distance r from the centre, only the mass within radius r, M(r³/R³), attracts: E = GMr/R³ — growing linearly from zero at the centre to GM/R² at the surface.\n\nThis justifies treating the Earth, Sun and planets as point masses for objects outside them, and explains why a body dropped down a tunnel through the Earth would execute simple harmonic motion (Chapter 14).",
      "points": [
        "Outside a spherical shell or sphere: acts like a point mass at the centre.",
        "Inside a thin shell: zero field.",
        "Inside a uniform solid sphere: E = GMr/R³ (∝ r)."
      ],
      "figures": [
        {
          "id": "fig-d08-shell-inside",
          "src": "/content/c11-gravitation/D08-shell-inside.svg",
          "alt": "A thin uniform spherical shell (circle) with a point P inside, off-centre. Two narrow cones from P intercept small patches of the shell on opposite sides: a near, small patch and a far, larger patch. The patch areas grow as the square of the distance while the attraction falls as the inverse square, so the two pulls cancel and the field at P is zero.",
          "provenance": {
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
        "f-field"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "g-surface",
      "heading": "Acceleration due to gravity",
      "body": "A body of mass m at the Earth's surface feels GMm/R², so its free-fall acceleration is\n\n  g = GM/R².\n\nIt does not depend on m (all bodies fall alike in a vacuum). With g ≈ 9.8 m s⁻², R ≈ 6.4 × 10⁶ m and G known, the Earth's mass follows: M = gR²/G ≈ 6.0 × 10²⁴ kg — \"weighing the Earth\".\n\nWriting M = (4/3)πR³ρ gives g = (4/3)πGρR, so for planets of equal density g ∝ R. A planet with twice the Earth's radius and the same density has twice the surface gravity.\n\ng on other bodies. For a planet of mass M_p and radius R_p, g_p/g = (M_p/M)(R/R_p)². The Moon's g is about one sixth of the Earth's.",
      "points": [
        "g = GM/R² — independent of the falling body's mass.",
        "M_Earth = gR²/G ≈ 6 × 10²⁴ kg.",
        "g = (4/3)πGρR: equal density ⇒ g ∝ R."
      ],
      "formulaRefs": [
        "f-g-surface"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "g-variation",
      "heading": "Variation of g with height, depth and latitude",
      "body": "Height h above the surface.\n\n  g_h = GM/(R + h)² = g R²/(R + h)² ≈ g(1 − 2h/R)  for h ≪ R.\n\nDepth d below the surface (Earth taken as a uniform sphere): only the inner sphere of radius R − d attracts, so\n\n  g_d = g(1 − d/R),\n\nwhich falls linearly to zero at the centre. Near the surface, g decreases about twice as fast with height as with depth: g(1 − 2h/R) vs g(1 − d/R).\n\nRotation and latitude. A body on the rotating Earth at latitude λ moves in a circle of radius R cos λ. Part of gravity supplies the centripetal force, and the effective value along the local vertical is approximately\n\n  g′ = g − ω²R cos²λ.\n\nAt the equator (λ = 0) the reduction is ω²R ≈ 0.034 m s⁻²; at the poles there is none. The Earth's equatorial bulge reduces g at the equator further. If the Earth spun with ω = √(g/R) (a day of about 1.4 h), bodies at the equator would be weightless.\n\nDerivation — g at depth d inside a uniform Earth\n1. At depth d the point is at r = R − d from the centre. The outer shell (thickness d) exerts no net force.\n2. Mass of the inner sphere: M′ = M(R − d)³/R³ (uniform density).\n3. g_d = GM′/(R − d)² = GM(R − d)/R³.\n4. Since GM/R² = g, g_d = g(R − d)/R.\nResult: g_d = g(1 − d/R): zero at the centre, maximum at the surface.",
      "points": [
        "Height: g_h = gR²/(R + h)² ≈ g(1 − 2h/R).",
        "Depth: g_d = g(1 − d/R); zero at the centre.",
        "Latitude: g′ = g − ω²R cos²λ; least at the equator.",
        "g is maximum at the Earth's surface."
      ],
      "figures": [
        {
          "id": "fig-d02-g-vs-r",
          "src": "/content/c11-gravitation/D02-g-vs-r.svg",
          "alt": "Graph of g against distance r from the Earth's centre. Inside the Earth (0 to R), g rises linearly from zero at the centre to g₀ at the surface. Outside (beyond R), g falls off as 1/r², reaching g₀/4 at r = 2R.",
          "provenance": {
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
        "f-g-height",
        "f-g-depth",
        "f-g-rotation"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gravitational-field",
      "heading": "Gravitational field",
      "body": "The gravitational field (intensity) at a point is the force per unit mass on a small test mass placed there:\n\n  E⃗ = F⃗/m.\n\nIt is a vector field measured in N kg⁻¹ (= m s⁻²). For a point mass M it is GM/r² directed toward M. Fields from several masses add vectorially.\n\nField of a ring on its axis. A uniform ring of mass M and radius R, at a distance x along its axis: components perpendicular to the axis cancel by symmetry, leaving\n\n  E = GMx/(R² + x²)^(3/2),  directed toward the centre.\n\nE = 0 at the centre (x = 0) and far away; it is maximum at x = R/√2.\n\nInside a cavity. If a spherical cavity is cut from a uniform sphere, the field inside the cavity is uniform: E⃗ = −(4/3)πGρ d⃗, where d⃗ is the vector from the sphere's centre to the cavity's centre — magnitude (4/3)πGρd, directed parallel to the line from the cavity's centre toward the sphere's centre (superpose the full sphere with a negative-density small sphere).",
      "points": [
        "E⃗ = F⃗/m (N kg⁻¹); point mass: GM/r².",
        "Ring on axis: E = GMx/(R² + x²)^(3/2); maximum at x = R/√2.",
        "Cavity in a uniform sphere: uniform field −(4/3)πGρd⃗ (d⃗ from the sphere's centre to the cavity's centre)."
      ],
      "formulaRefs": [
        "f-field-ring"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gravitational-potential",
      "heading": "Gravitational potential",
      "body": "The gravitational potential at a point is the work done per unit mass by an external agent in bringing a test mass slowly from infinity to that point, or equivalently the potential energy per unit mass:\n\n  V = U/m (J kg⁻¹).\n\nFor a point mass M (or outside a sphere): V = −GM/r. The negative sign reflects the attraction — work must be done to pull a mass back out to infinity, where V = 0.\n\nField from potential. E = −dV/dr; the field points toward decreasing potential.\n\nUniform solid sphere.\n- Outside (r ≥ R): V = −GM/r.\n- Inside (r ≤ R): V = −GM(3R² − r²)/(2R³).\nAt the centre V = −1.5 GM/R, the deepest point of the \"potential well\".\n\nThin shell. Outside V = −GM/r; inside, V is constant at −GM/R (zero field ⇔ constant potential).\n\nPotentials are scalars and simply add.",
      "points": [
        "V = −GM/r outside a sphere; zero at infinity.",
        "E = −dV/dr.",
        "Solid sphere inside: V = −GM(3R² − r²)/2R³; centre −1.5 GM/R.",
        "Inside a shell: V constant (field zero)."
      ],
      "figures": [
        {
          "id": "fig-d03-potential-vs-r",
          "src": "/content/c11-gravitation/D03-potential-vs-r.svg",
          "alt": "Graph of potential V against distance r from the centre of a uniform solid sphere. V is negative everywhere. Inside, it follows a parabola from −1.5GM/R at the centre up to −GM/R at the surface; outside it rises as −GM/r toward zero at large distance.",
          "provenance": {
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
        "f-potential"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gravitational-pe",
      "heading": "Gravitational potential energy",
      "body": "The gravitational potential energy of two masses separated by r, with zero at infinite separation, is\n\n  U = −GMm/r.\n\nDerivation idea. Moving m from r to infinity against the attraction requires work ∫ᵣ^∞ GMm/x² dx = GMm/r. Since U(∞) = 0, U(r) = −GMm/r.\n\nRelation to mgh. Raising m from the surface (r = R) to height h:\n\n  ΔU = GMm[1/R − 1/(R + h)] = mgh/(1 + h/R) ≈ mgh  for h ≪ R.\n\nSo mgh is the small-height approximation of the general expression, which must be used for heights comparable to the Earth's radius. For example, raising m to h = R needs ΔU = mgR/2, not mgR.\n\nFor a system of several masses, U is the sum over all pairs: U = −G Σ mᵢmⱼ/rᵢⱼ. Three equal masses at the corners of an equilateral triangle of side a: U = −3Gm²/a.\n\nDerivation — gravitational potential energy of two point masses\n1. Force on m at distance x from M: GMm/x² toward M.\n2. Work by an external agent to move m slowly from r to ∞: W = ∫ᵣ^∞ GMm/x² dx = GMm/r.\n3. This work equals U(∞) − U(r) = 0 − U(r).\nResult: U(r) = −GMm/r; and ΔU ≈ mgh for small heights near the surface.",
      "points": [
        "U = −GMm/r (zero at infinity).",
        "ΔU (surface to h) = mgh/(1 + h/R) ≈ mgh for h ≪ R.",
        "Systems: sum −Gmᵢmⱼ/rᵢⱼ over all pairs."
      ],
      "formulaRefs": [
        "f-gpe"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "escape-speed",
      "heading": "Escape speed",
      "body": "The escape speed is the least speed with which a body must be projected from the surface so that it never returns — it just reaches infinity with zero speed (ignoring air resistance and other bodies).\n\nEnergy at the surface: ½mv² − GMm/R. Energy at infinity (just escaping): 0. Hence\n\n  v_e = √(2GM/R) = √(2gR) ≈ 11.2 km s⁻¹ for the Earth.\n\n- It does not depend on the mass of the body or on the direction of projection (as long as the path does not hit the planet).\n- For the Moon, v_e ≈ 2.4 km s⁻¹; gas molecules in the Moon's thin atmosphere easily exceed this, which is why the Moon has essentially no atmosphere.\n- v_e = √2 × (orbital speed close to the surface).\n\nFrom height h: v_e = √(2GM/(R + h)).\n\nProjected with speed v < v_e vertically: the maximum height H satisfies ½mv² = GMm[1/R − 1/(R + H)], giving H = R v²/(2gR − v²).\n\nA body projected horizontally (tangentially) just above the surface with a speed between √(gR) and √(2gR) moves along an ellipse; at exactly v_e along a parabola; above v_e along a hyperbola.\n\nDerivation — escape speed from the surface of a planet\n1. Total energy at the surface: E = ½mv² − GMm/R.\n2. To just escape, the body reaches r → ∞ with zero speed: E = 0.\n3. ½mv_e² = GMm/R ⇒ v_e² = 2GM/R.\n4. Using GM = gR²: v_e² = 2gR.\nResult: v_e = √(2GM/R) = √(2gR) ≈ 11.2 km s⁻¹ (Earth).",
      "points": [
        "v_e = √(2GM/R) = √(2gR) ≈ 11.2 km s⁻¹.",
        "Independent of the body's mass and the launch direction.",
        "v_e = √2 × near-surface orbital speed."
      ],
      "figures": [
        {
          "id": "fig-d07-launch-paths",
          "src": "/content/c11-gravitation/D07-launch-paths.svg",
          "alt": "The Earth with a body launched horizontally from a point above its surface at increasing speeds. Below the circular-orbit speed it falls back to Earth along part of an ellipse; at √(GM/r) it follows a circle; between that and the escape speed it follows a larger ellipse; at the escape speed a parabola; above it a hyperbola.",
          "provenance": {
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
        "f-escape"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "satellites",
      "heading": "Satellites in circular orbits",
      "body": "A satellite of mass m in a circular orbit of radius r = R + h around a planet of mass M is held in its path by gravity, which provides the centripetal force:\n\n  GMm/r² = mv²/r  ⇒  v_o = √(GM/r).\n\n- Near the surface (r ≈ R): v_o = √(gR) ≈ 7.9 km s⁻¹.\n- The orbital speed decreases with radius and is independent of the satellite's mass.\n\nPeriod: T = 2πr/v_o = 2π√(r³/GM). Near the Earth's surface T ≈ 84 min.\n\nEnergy:\n  K = ½mv_o² = GMm/(2r), U = −GMm/r, E = K + U = −GMm/(2r).\n\nSo K = −E and U = 2E. The total energy is negative (the satellite is bound). The binding energy GMm/2r is the energy needed to free it completely.\n\nMoving to a higher orbit makes E less negative (energy must be supplied), but K decreases — a higher orbit is slower. Conversely, a satellite losing energy to air drag spirals inward and speeds up.\n\nDerivation — speed, period and energy of a satellite in a circular orbit\n1. Gravity provides the centripetal force: GMm/r² = mv²/r ⇒ v² = GM/r.\n2. Period T = 2πr/v = 2π√(r³/GM).\n3. K = ½mv² = GMm/2r; U = −GMm/r.\n4. E = K + U = GMm/2r − GMm/r = −GMm/2r.\nResult: v_o = √(GM/r); T = 2π√(r³/GM); E = −GMm/2r = −K = U/2.",
      "points": [
        "v_o = √(GM/r); near the surface √(gR) ≈ 7.9 km s⁻¹.",
        "T = 2π√(r³/GM) ≈ 84 min near the surface.",
        "E = −GMm/2r; K = −E; U = 2E.",
        "Losing energy ⇒ lower orbit ⇒ faster."
      ],
      "figures": [
        {
          "id": "fig-d04-satellite-orbit",
          "src": "/content/c11-gravitation/D04-satellite-orbit.svg",
          "alt": "The Earth of radius R at the centre and a satellite of mass m in a circular orbit of radius r = R + h. The gravitational force GMm/r² points from the satellite toward the Earth's centre and provides the centripetal force; the satellite's velocity v_o is tangent to the orbit.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d06-energy-vs-r",
          "src": "/content/c11-gravitation/D06-energy-vs-r.svg",
          "alt": "Graph of energy against orbit radius r for a satellite. Kinetic energy K = GMm/2r is positive and decreases with r. Potential energy U = −GMm/r is negative and rises toward zero. Total energy E = −GMm/2r is negative, lying halfway between, and equal to −K.",
          "provenance": {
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
        "f-orbital-speed",
        "f-orbital-period",
        "f-orbital-energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "kepler",
      "heading": "Kepler's laws of planetary motion",
      "body": "From Tycho Brahe's careful observations, Kepler found three empirical laws, all later explained by Newton's gravitation:\n\n1. Law of orbits: each planet moves in an ellipse with the Sun at one focus.\n2. Law of areas: the line from the Sun to a planet sweeps out equal areas in equal times. A planet therefore moves fastest at perihelion (closest point) and slowest at aphelion.\n3. Law of periods: the square of the period is proportional to the cube of the semi-major axis: T² ∝ a³.\n\nThe second law is angular momentum conservation. Gravity is a central force, so L = mr²(dθ/dt) is constant. The area swept in time dt is dA = ½r² dθ, so dA/dt = L/(2m) = constant. At perihelion and aphelion the velocity is perpendicular to the radius, so m v_p r_p = m v_a r_a.\n\nThe third law for circular orbits. From T = 2π√(r³/GM): T² = (4π²/GM) r³. The constant depends only on the central mass, so the third law lets us find the mass of the Sun (from any planet's orbit) or of Jupiter (from its moons). For ellipses, r is replaced by the semi-major axis a.\n\nDerivation — Kepler's second law from angular momentum\n1. Gravity on the planet points toward the Sun, so its torque about the Sun is zero: L = r⃗ × mv⃗ is constant.\n2. In time dt the radius vector turns through dθ and sweeps a thin triangle of area dA = ½r(r dθ).\n3. dA/dt = ½r² dθ/dt = ½r²ω.\n4. L = mr²ω ⇒ dA/dt = L/(2m) = constant.\nResult: Areal velocity dA/dt = L/2m is constant; v_p r_p = v_a r_a.",
      "points": [
        "Orbits are ellipses with the Sun at a focus.",
        "Equal areas in equal times ⇔ angular momentum conserved; v_p r_p = v_a r_a.",
        "T² = (4π²/GM)a³ — the constant depends on the central mass only."
      ],
      "figures": [
        {
          "id": "fig-d05-kepler-ellipse",
          "src": "/content/c11-gravitation/D05-kepler-ellipse.svg",
          "alt": "An elliptical orbit with the Sun at one focus. Two shaded sectors of equal area are swept by the line from the Sun to the planet in equal times: a short, wide sector near perihelion (closest point), where the planet moves fast, and a long, narrow sector near aphelion, where it moves slowly.",
          "provenance": {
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
        "f-kepler-third",
        "f-areal-velocity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "geostationary",
      "heading": "Geostationary and polar satellites; weightlessness",
      "body": "A geostationary (geosynchronous equatorial) satellite stays above the same point on the equator. It must:\n- orbit in the equatorial plane,\n- move in the same sense as the Earth's rotation,\n- have a period equal to one sidereal day (≈ 24 h).\n\nFrom T² = 4π²r³/GM this gives r ≈ 4.22 × 10⁷ m, i.e. a height of about 36 000 km. Such satellites are used for communication and weather monitoring: a ground antenna can point at a fixed direction.\n\nPolar satellites pass over (or near) both poles at heights of roughly 500–800 km with periods of about 100 min. As the Earth turns beneath them, they scan successive strips and can survey the whole surface — ideal for remote sensing and mapping.\n\nWeightlessness. An astronaut in an orbiting spacecraft is not free of gravity (g at 400 km is still about 8.7 m s⁻²). Both the astronaut and the craft are in free fall with the same acceleration, so the floor exerts no normal force — the apparent weight is zero. Objects float relative to the cabin, water forms spheres, and a pendulum does not swing.",
      "points": [
        "Geostationary: equatorial, eastward, T = 24 h, height ≈ 36 000 km.",
        "Polar: low orbit (~500–800 km), T ≈ 100 min, scans the whole Earth.",
        "Weightlessness = free fall (no normal force), not absence of gravity."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "orbit-energy",
      "heading": "Energy changes in orbits and launches",
      "body": "Many problems are solved by comparing total energies E = K + U.\n\nLaunching into orbit. To place a satellite of mass m in a circular orbit of radius r from the Earth's surface (ignoring rotation and air):\n\n  W = E_orbit − E_surface = −GMm/2r − (−GMm/R) = GMm(1/R − 1/2r).\n\nFor r = 2R (height R): W = 3GMm/4R = (3/4)mgR.\n\nChanging orbits. Moving from radius r₁ to r₂ requires ΔE = (GMm/2)(1/r₁ − 1/r₂).\n\nEscape from orbit. A satellite already in orbit needs only its binding energy GMm/2r to escape; its speed must increase from √(GM/r) to √(2GM/r) — by a factor √2.\n\nElliptical orbits. For an ellipse of semi-major axis a, E = −GMm/(2a). Combined with v_p r_p = v_a r_a, this gives the speeds at perigee and apogee.",
      "points": [
        "Energy to put m in orbit r from the surface: GMm(1/R − 1/2r).",
        "Orbit change: ΔE = (GMm/2)(1/r₁ − 1/r₂).",
        "Escape from a circular orbit: increase speed by √2.",
        "Ellipse: E = −GMm/2a."
      ],
      "provenance": {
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
      "text": "F = Gm₁m₂/r²; G = 6.67 × 10⁻¹¹ N m² kg⁻².",
      "ref": "universal-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gravity is central, attractive, mutual and medium-independent; forces superpose.",
      "ref": "universal-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Outside a sphere: point-mass behaviour; inside a shell: zero field.",
      "ref": "shell-theorem",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Inside a uniform solid sphere: E = GMr/R³ ∝ r.",
      "ref": "shell-theorem",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "g = GM/R² = (4/3)πGρR; independent of the falling mass.",
      "ref": "g-surface",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Height: g(1 − 2h/R); depth: g(1 − d/R); g = 0 at the centre.",
      "ref": "g-variation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Latitude: g′ = g − ω²R cos²λ; least at the equator.",
      "ref": "g-variation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ring on axis: E = GMx/(R² + x²)^(3/2), maximum at x = R/√2.",
      "ref": "gravitational-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Cavity in a sphere: uniform field −(4/3)πGρd⃗ inside it (d⃗ from the sphere's centre to the cavity's centre).",
      "ref": "gravitational-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "V = −GM/r outside; centre of solid sphere −1.5GM/R; inside shell constant.",
      "ref": "gravitational-potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E = −dV/dr; potentials add as scalars.",
      "ref": "gravitational-potential",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = −GMm/r; ΔU(surface → h) = mgh/(1 + h/R).",
      "ref": "gravitational-pe",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Raising m to height R needs mgR/2, not mgR.",
      "ref": "gravitational-pe",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v_e = √(2gR) ≈ 11.2 km s⁻¹; independent of mass and direction.",
      "ref": "escape-speed",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v_o = √(GM/r); near surface √(gR) ≈ 7.9 km s⁻¹; v_e = √2 v_o.",
      "ref": "satellites",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "T = 2π√(r³/GM); near surface ≈ 84 min.",
      "ref": "satellites",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E = −GMm/2r = −K = U/2; higher orbit ⇒ slower.",
      "ref": "satellites",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Kepler: ellipses; equal areas (L conserved); T² ∝ a³.",
      "ref": "kepler",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v_p r_p = v_a r_a (perihelion/aphelion).",
      "ref": "kepler",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Geostationary: equatorial, T = 24 h, h ≈ 36 000 km.",
      "ref": "geostationary",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Weightlessness in orbit = free fall, not zero gravity.",
      "ref": "geostationary",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Orbit change energy: (GMm/2)(1/r₁ − 1/r₂).",
      "ref": "orbit-energy",
      "provenance": {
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
      "id": "f-newton-gravitation",
      "label": "Newton's law of gravitation",
      "expression": "F = Gm₁m₂/r²",
      "variables": [
        {
          "symbol": "G",
          "name": "gravitational constant 6.67 × 10⁻¹¹",
          "unit": "N m² kg⁻²",
          "dimension": "[M-1 L3 T-2]"
        },
        {
          "symbol": "m₁, m₂",
          "name": "masses",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "r",
          "name": "distance between centres",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "point masses or spherically symmetric bodies (outside)"
      ],
      "derivedFrom": "Empirical law",
      "commonMistakes": [
        "using surface-to-surface distance"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-g-surface",
      "label": "g at the surface",
      "expression": "g = GM/R² = (4/3)πGρR",
      "variables": [
        {
          "symbol": "M",
          "name": "planet mass",
          "unit": "kg",
          "dimension": "[M]"
        },
        {
          "symbol": "R",
          "name": "planet radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "ρ",
          "name": "mean density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        }
      ],
      "conditions": [
        "spherical planet, rotation ignored"
      ],
      "derivedFrom": "mg = GMm/R²",
      "commonMistakes": [
        "thinking g depends on the falling body's mass"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-g-height",
      "label": "g at height h",
      "expression": "g_h = gR²/(R + h)² ≈ g(1 − 2h/R)",
      "variables": [
        {
          "symbol": "h",
          "name": "height above the surface",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "approximation valid for h ≪ R"
      ],
      "derivedFrom": "g ∝ 1/r²",
      "commonMistakes": [
        "using the approximation for h comparable to R"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-g-depth",
      "label": "g at depth d",
      "expression": "g_d = g(1 − d/R)",
      "variables": [
        {
          "symbol": "d",
          "name": "depth below the surface",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "uniform-density Earth"
      ],
      "derivedFrom": "Shell theorem: only inner mass attracts",
      "commonMistakes": [
        "using the height formula for depth"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-g-rotation",
      "label": "Effect of rotation (latitude λ)",
      "expression": "g′ = g − ω²R cos²λ",
      "variables": [
        {
          "symbol": "ω",
          "name": "Earth's angular velocity",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "λ",
          "name": "latitude",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "approximate (ω²R ≪ g)"
      ],
      "derivedFrom": "Centripetal requirement on the rotating Earth",
      "commonMistakes": [
        "using cos λ instead of cos²λ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-field",
      "label": "Field of a sphere",
      "expression": "E = GM/r² (r ≥ R); E = GMr/R³ (r ≤ R, solid); E = 0 inside a shell",
      "variables": [
        {
          "symbol": "E",
          "name": "gravitational field",
          "unit": "N kg⁻¹",
          "dimension": "[L T-2]"
        }
      ],
      "conditions": [
        "uniform sphere or shell"
      ],
      "derivedFrom": "Shell theorem",
      "commonMistakes": [
        "using GM/r² inside a solid sphere"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-field-ring",
      "label": "Field on the axis of a ring",
      "expression": "E = GMx/(R² + x²)^(3/2)",
      "variables": [
        {
          "symbol": "x",
          "name": "distance along the axis from the centre",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "uniform thin ring"
      ],
      "derivedFrom": "Integrate axial components",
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
      "id": "f-potential",
      "label": "Gravitational potential",
      "expression": "V = −GM/r (outside); V = −GM(3R² − r²)/2R³ (inside solid sphere); E = −dV/dr",
      "variables": [
        {
          "symbol": "V",
          "name": "gravitational potential",
          "unit": "J kg⁻¹",
          "dimension": "[L2 T-2]"
        }
      ],
      "conditions": [
        "zero at infinity"
      ],
      "derivedFrom": "Work per unit mass from infinity",
      "commonMistakes": [
        "giving the potential a positive sign"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-gpe",
      "label": "Gravitational potential energy",
      "expression": "U = −GMm/r; ΔU(surface → h) = mgh/(1 + h/R)",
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
      "derivedFrom": "∫GMm/x² dx from r to ∞",
      "commonMistakes": [
        "using mgh for h comparable to R"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-escape",
      "label": "Escape speed",
      "expression": "v_e = √(2GM/R) = √(2gR)",
      "variables": [
        {
          "symbol": "v_e",
          "name": "escape speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "no air resistance; from the surface"
      ],
      "derivedFrom": "½mv² − GMm/R = 0",
      "commonMistakes": [
        "thinking it depends on the launch angle or mass"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-orbital-speed",
      "label": "Orbital speed",
      "expression": "v_o = √(GM/r); near surface √(gR)",
      "variables": [
        {
          "symbol": "r",
          "name": "orbit radius R + h",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "circular orbit"
      ],
      "derivedFrom": "GMm/r² = mv²/r",
      "commonMistakes": [
        "thinking heavier satellites need more speed"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-orbital-period",
      "label": "Orbital period",
      "expression": "T = 2π√(r³/GM)",
      "variables": [
        {
          "symbol": "T",
          "name": "period",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "circular orbit"
      ],
      "derivedFrom": "T = 2πr/v_o",
      "commonMistakes": [
        "using h instead of r = R + h"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-orbital-energy",
      "label": "Energy of a satellite",
      "expression": "K = GMm/2r; U = −GMm/r; E = −GMm/2r",
      "variables": [
        {
          "symbol": "E",
          "name": "total energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "circular orbit"
      ],
      "derivedFrom": "K from v_o; U from −GMm/r",
      "commonMistakes": [
        "assuming a higher orbit means more kinetic energy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-kepler-third",
      "label": "Kepler's third law",
      "expression": "T² = (4π²/GM)a³",
      "variables": [
        {
          "symbol": "a",
          "name": "semi-major axis (radius for a circle)",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "bodies orbiting the same central mass M ≫ m"
      ],
      "derivedFrom": "Circular-orbit period",
      "commonMistakes": [
        "comparing orbits around different central bodies with one constant"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-areal-velocity",
      "label": "Kepler's second law",
      "expression": "dA/dt = L/2m = constant; v_p r_p = v_a r_a",
      "variables": [
        {
          "symbol": "L",
          "name": "angular momentum about the Sun",
          "unit": "kg m² s⁻¹",
          "dimension": "[M L2 T-1]"
        }
      ],
      "conditions": [
        "central force"
      ],
      "derivedFrom": "Angular momentum conservation",
      "commonMistakes": [
        "using v_p r_p = v_a r_a at points where v is not perpendicular to r"
      ],
      "provenance": {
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
      "id": "g-law",
      "title": "G1 — Universal law and surface g",
      "formulaIds": [
        "f-newton-gravitation",
        "f-g-surface"
      ]
    },
    {
      "id": "g-variation",
      "title": "G2 — Variation of g",
      "formulaIds": [
        "f-g-height",
        "f-g-depth",
        "f-g-rotation"
      ]
    },
    {
      "id": "g-field",
      "title": "G3 — Gravitational field",
      "formulaIds": [
        "f-field",
        "f-field-ring"
      ]
    },
    {
      "id": "g-energy",
      "title": "G4 — Potential, potential energy and escape",
      "formulaIds": [
        "f-potential",
        "f-gpe",
        "f-escape"
      ]
    },
    {
      "id": "g-orbits",
      "title": "G5 — Orbits and Kepler's laws",
      "formulaIds": [
        "f-orbital-speed",
        "f-orbital-period",
        "f-orbital-energy",
        "f-kepler-third",
        "f-areal-velocity"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-newton-gravitation",
    "f-g-surface",
    "f-g-height",
    "f-g-depth",
    "f-g-rotation",
    "f-field",
    "f-potential",
    "f-gpe"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Two uniform lead spheres of masses 20 kg and 5 kg have their centres 0.2 m apart. Find the gravitational force between them.",
      "steps": [
        "Given: m₁ = 20 kg; m₂ = 5 kg; r = 0.2 m; G = 6.67 × 10⁻¹¹ N m² kg⁻²",
        "Required: F",
        "Principle: F = Gm₁m₂/r². — Uniform spheres act as point masses at their centres for points outside them.",
        "F = 6.67 × 10⁻¹¹ × 20 × 5/0.04.",
        "F = 6.67 × 10⁻¹¹ × 2500 ≈ 1.67 × 10⁻⁷ N.",
        "Alternative: Order-of-magnitude check: G ~ 10⁻¹⁰ and m₁m₂/r² ~ 10³ give ~10⁻⁷ N, a tiny force.",
        "Trap: Squaring 0.2 wrongly or forgetting to square r."
      ],
      "answer": "1.67 × 10⁻⁷ N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-newton-gravitation"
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
      "problem": "Three equal masses of 2 kg are placed at the corners of an equilateral triangle of side 1 m. Find the net gravitational force on any one of them.",
      "steps": [
        "Given: m = 2 kg; a = 1 m",
        "Required: F_net",
        "Principle: Forces superpose as vectors. — Each pair interacts independently.",
        "Each pull: F = Gm²/a² = 6.67 × 10⁻¹¹ × 4 = 2.668 × 10⁻¹⁰ N.",
        "The two pulls are 60° apart: F_net = 2F cos 30° = √3 F ≈ 4.62 × 10⁻¹⁰ N, toward the centroid.",
        "Alternative: Resolve: horizontal components cancel; vertical components add to 2F cos 30°.",
        "Trap: Adding the magnitudes to get 2F."
      ],
      "answer": "4.62 × 10⁻¹⁰ N toward the centroid",
      "answerUnit": "N",
      "formulaRefs": [
        "f-newton-gravitation"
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
      "problem": "Using g = 9.8 m s⁻² and R = 6.4 × 10⁶ m, estimate the mass and mean density of the Earth.",
      "steps": [
        "Given: g = 9.8 m s⁻²; R = 6.4 × 10⁶ m",
        "Required: M and ρ",
        "Principle: g = GM/R²; ρ = 3g/(4πGR). — Weighing the Earth only needs g, R and G.",
        "M = gR²/G = 9.8 × 4.096 × 10¹³/6.67 × 10⁻¹¹ ≈ 6.02 × 10²⁴ kg.",
        "ρ = 3g/(4πGR) = 29.4/(4π × 6.67 × 10⁻¹¹ × 6.4 × 10⁶) ≈ 5.48 × 10³ kg m⁻³.",
        "Alternative: ρ = M/(4πR³/3) gives the same density.",
        "Trap: Using R in km."
      ],
      "answer": "6.02 × 10²⁴ kg; ≈ 5480 kg m⁻³",
      "answerUnit": "kg",
      "formulaRefs": [
        "f-g-surface"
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
      "problem": "At what height above the Earth's surface does g fall to 64% of its surface value? (R = 6400 km)",
      "steps": [
        "Given: g_h = 0.64g; R = 6400 km",
        "Required: h",
        "Principle: g_h = gR²/(R + h)². — The change is large, so the approximation g(1 − 2h/R) cannot be used.",
        "R/(R + h) = √0.64 = 0.8.",
        "R + h = R/0.8 = 8000 km ⇒ h = 1600 km.",
        "Alternative: The approximation would give h = 0.18R = 1152 km — wrong by about 30%.",
        "Trap: Using g(1 − 2h/R) for a 36% change."
      ],
      "answer": "1600 km",
      "answerUnit": "km",
      "formulaRefs": [
        "f-g-height"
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
      "problem": "Find the depth below the surface at which g is the same as at a height of 32 km above the surface (R = 6400 km; use the small-height approximation).",
      "steps": [
        "Given: h = 32 km; R = 6400 km",
        "Required: d",
        "Principle: g(1 − 2h/R) = g(1 − d/R). — Both changes are small, so both linear formulas apply.",
        "Equate: 2h/R = d/R.",
        "d = 2h = 64 km.",
        "Alternative: Fractional drop 2h/R = 0.01 for both; d = 0.01R = 64 km.",
        "Trap: Equating h and d."
      ],
      "answer": "64 km",
      "answerUnit": "km",
      "formulaRefs": [
        "f-g-height",
        "f-g-depth"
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
      "problem": "Find the decrease in the apparent g at the equator due to the Earth's rotation, and the angular speed at which a body on the equator would feel weightless. (R = 6.4 × 10⁶ m, g = 9.8 m s⁻²)",
      "steps": [
        "Given: T = 86 400 s; R = 6.4 × 10⁶ m",
        "Required: Δg and ω for weightlessness",
        "Principle: g′ = g − ω²R cos²λ; λ = 0. — Part of gravity provides the centripetal acceleration.",
        "ω = 2π/86 400 = 7.27 × 10⁻⁵ rad s⁻¹.",
        "Δg = ω²R = (7.27 × 10⁻⁵)² × 6.4 × 10⁶ ≈ 0.0338 m s⁻².",
        "Weightless when ω²R = g: ω = √(9.8/6.4 × 10⁶) ≈ 1.24 × 10⁻³ rad s⁻¹ (a day of about 1.4 h).",
        "Alternative: At the poles cos λ = 0, so rotation has no effect there.",
        "Trap: Using cos λ rather than cos²λ at other latitudes."
      ],
      "answer": "0.0338 m s⁻²; 1.24 × 10⁻³ rad s⁻¹",
      "answerUnit": "m s⁻²",
      "formulaRefs": [
        "f-g-rotation"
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
      "level": "board",
      "problem": "How much energy is needed to raise a 100 kg body from the Earth's surface to a height equal to the Earth's radius? (g = 9.8 m s⁻², R = 6.4 × 10⁶ m)",
      "steps": [
        "Given: m = 100 kg; h = R",
        "Required: ΔU",
        "Principle: ΔU = GMm(1/R − 1/2R) = mgR/2. — g is not constant over such a height.",
        "ΔU = −GMm/2R − (−GMm/R) = GMm/2R.",
        "With GM = gR²: ΔU = mgR/2 = 100 × 9.8 × 6.4 × 10⁶/2 ≈ 3.14 × 10⁹ J.",
        "Alternative: Use ΔU = mgh/(1 + h/R) with h = R: mgR/2.",
        "Trap: Writing mgh = mgR (twice the true value)."
      ],
      "answer": "3.14 × 10⁹ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-gpe"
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
      "level": "neet",
      "problem": "A planet has twice the Earth's radius and the same mean density. Find its escape speed, if the Earth's is 11.2 km s⁻¹.",
      "steps": [
        "Given: R_p = 2R_e; ρ_p = ρ_e; v_e(Earth) = 11.2 km s⁻¹",
        "Required: v_e(planet)",
        "Principle: v_e = √(2GM/R) = R√(8πGρ/3). — For equal density, v_e ∝ R.",
        "v_e ∝ R at fixed ρ.",
        "v_e = 2 × 11.2 = 22.4 km s⁻¹.",
        "Alternative: M ∝ R³ (8 times), so 2GM/R grows 4 times and v_e twice.",
        "Trap: Assuming the same mass, which gives 11.2/√2."
      ],
      "answer": "22.4 km s⁻¹",
      "answerUnit": "km s⁻¹",
      "formulaRefs": [
        "f-escape"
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
      "level": "neet",
      "problem": "A satellite orbits the Earth at a height of 600 km. Find its orbital speed and period. (GM = 4.0 × 10¹⁴ m³ s⁻², R = 6400 km)",
      "steps": [
        "Given: h = 600 km; GM = 4.0 × 10¹⁴ m³ s⁻²",
        "Required: v_o and T",
        "Principle: v_o = √(GM/r); T = 2πr/v_o. — Gravity supplies the centripetal force.",
        "r = 7.0 × 10⁶ m.",
        "v_o = √(4.0 × 10¹⁴/7.0 × 10⁶) = √(5.71 × 10⁷) ≈ 7.56 × 10³ m s⁻¹.",
        "T = 2π × 7.0 × 10⁶/7559 ≈ 5.82 × 10³ s ≈ 97 min.",
        "Alternative: T = 2π√(r³/GM) directly.",
        "Trap: Using h instead of r = R + h."
      ],
      "answer": "7.56 km s⁻¹; about 97 min",
      "answerUnit": "km s⁻¹",
      "formulaRefs": [
        "f-orbital-speed",
        "f-orbital-period"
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
      "problem": "Find the orbital radius and height of a geostationary satellite. (GM = 4.0 × 10¹⁴ m³ s⁻², T = 86 400 s, R = 6400 km)",
      "steps": [
        "Given: T = 86 400 s",
        "Required: r and h",
        "Principle: r³ = GMT²/4π². — Its period must equal the Earth's rotation period.",
        "r³ = 4.0 × 10¹⁴ × 7.465 × 10⁹/39.48 ≈ 7.56 × 10²² m³.",
        "r ≈ 4.23 × 10⁷ m ≈ 42 300 km; h ≈ 35 900 km.",
        "Alternative: Kepler III against a near-surface orbit (r = R, T ≈ 84 min): r = R(1440/84)^(2/3) ≈ 6.6R.",
        "Trap: Quoting r as the height."
      ],
      "answer": "4.23 × 10⁷ m; h ≈ 35 900 km",
      "answerUnit": "m",
      "formulaRefs": [
        "f-orbital-period",
        "f-kepler-third"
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
      "problem": "A 200 kg satellite is moved from a circular orbit of radius 2R to one of radius 4R. Find the energy needed. (g = 10 m s⁻², R = 6.4 × 10⁶ m)",
      "steps": [
        "Given: m = 200 kg; r₁ = 2R; r₂ = 4R",
        "Required: ΔE",
        "Principle: E = −GMm/2r. — The total mechanical energy fixes a circular orbit.",
        "ΔE = (GMm/2)(1/2R − 1/4R) = GMm/8R = mgR/8.",
        "ΔE = 200 × 10 × 6.4 × 10⁶/8 = 1.6 × 10⁹ J.",
        "Alternative: Its kinetic energy falls by mgR/8 while its PE rises by mgR/4; the net input is mgR/8.",
        "Trap: Using the change in PE alone (mgR/4)."
      ],
      "answer": "1.6 × 10⁹ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-orbital-energy"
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
      "level": "neet",
      "problem": "A planet's orbital radius is 4 times the Earth's. How long is its year?",
      "steps": [
        "Given: r_p = 4r_e; T_e = 1 year",
        "Required: T_p",
        "Principle: T² ∝ r³. — Both orbit the same Sun.",
        "T_p/T_e = (4)^(3/2) = 8.",
        "T_p = 8 years.",
        "Alternative: Each doubling of r multiplies T by 2√2: 2√2 × 2√2 = 8.",
        "Trap: Writing T ∝ r (4 years) or T ∝ r² (16 years)."
      ],
      "answer": "8 years",
      "answerUnit": "year",
      "formulaRefs": [
        "f-kepler-third"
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
      "level": "jee-main",
      "problem": "A comet's distance from the Sun is 1.0 × 10¹¹ m at perihelion and 5.0 × 10¹² m at aphelion. Its speed at perihelion is 60 km s⁻¹. Find its speed at aphelion.",
      "steps": [
        "Given: r_p = 1.0 × 10¹¹ m; r_a = 5.0 × 10¹² m; v_p = 60 km s⁻¹",
        "Required: v_a",
        "Principle: Angular momentum conservation: v_p r_p = v_a r_a. — The Sun's force is central, so it exerts no torque about the Sun.",
        "At perihelion and aphelion v ⊥ r, so L = mvr.",
        "v_a = 60 × 10¹¹/(5 × 10¹²) = 1.2 km s⁻¹.",
        "Alternative: Equal areal velocity: ½r_pv_p = ½r_av_a.",
        "Trap: Using energy alone without knowing GM, or using v r at a point where v is not perpendicular to r."
      ],
      "answer": "1.2 km s⁻¹",
      "answerUnit": "km s⁻¹",
      "formulaRefs": [
        "f-areal-velocity"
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
      "level": "jee-main",
      "problem": "With what speed must a body be projected vertically upward from the Earth's surface to reach a height equal to the Earth's radius? (g = 9.8 m s⁻², R = 6.4 × 10⁶ m)",
      "steps": [
        "Given: h = R",
        "Required: u",
        "Principle: Energy conservation with U = −GMm/r. — g varies over a height of R.",
        "½mu² − GMm/R = −GMm/2R.",
        "u² = GM/R = gR ⇒ u = √(9.8 × 6.4 × 10⁶) ≈ 7.92 × 10³ m s⁻¹.",
        "Alternative: General result u² = 2gh/(1 + h/R) with h = R gives gR.",
        "Trap: Using u² = 2gh = 2gR, which is the escape condition."
      ],
      "answer": "7.92 km s⁻¹",
      "answerUnit": "km s⁻¹",
      "formulaRefs": [
        "f-gpe",
        "f-escape"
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
      "problem": "A thin uniform ring of mass M and radius R. Find the distance along its axis at which the field is greatest, and the potential at that point.",
      "steps": [
        "Given: ring M, R",
        "Required: x for E_max and V there",
        "Principle: E = GMx/(R² + x²)^(3/2); V = −GM/√(R² + x²). — Every element is the same distance from an axial point.",
        "dE/dx = 0 ⇒ (R² + x²) − 3x² = 0 ⇒ x = R/√2 ≈ 0.707R.",
        "At x = R/√2: √(R² + x²) = R√1.5, so V = −GM/(1.225R) ≈ −0.816GM/R.",
        "E_max = GM(R/√2)/(1.5R²)^(3/2) = 2GM/(3√3R²) ≈ 0.385GM/R².",
        "Alternative: E = −dV/dx with V = −GM/√(R² + x²) gives the same field.",
        "Trap: Putting x = R."
      ],
      "answer": "0.707R; V ≈ −0.816GM/R",
      "answerUnit": "R",
      "formulaRefs": [
        "f-field-ring",
        "f-potential"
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
      "problem": "A straight tunnel is bored through the centre of a uniform Earth. A body is released from rest at one end. Show that it performs SHM and find its speed at the centre. (g = 9.8 m s⁻², R = 6.4 × 10⁶ m)",
      "steps": [
        "Given: uniform Earth",
        "Required: Nature of motion and v at the centre",
        "Principle: Inside: g(r) = gr/R, directed toward the centre. — The restoring force is proportional to displacement.",
        "F = −(mg/R)r ⇒ SHM with ω = √(g/R).",
        "T = 2π√(R/g) ≈ 2π × 808 s ≈ 84.4 min (same as a near-surface orbit).",
        "v_max = ωR = √(gR) ≈ 7.92 × 10³ m s⁻¹.",
        "Alternative: Energy: ½mv² = V(surface) − V(centre) per unit mass × m = (−GM/R + 1.5GM/R)m = mgR/2 ⇒ v = √(gR).",
        "Trap: Using constant g, which gives √(2gR)."
      ],
      "answer": "7.92 km s⁻¹ at the centre (SHM, T ≈ 84 min)",
      "answerUnit": "km s⁻¹",
      "formulaRefs": [
        "f-g-depth",
        "f-field"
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
      "problem": "A satellite moves in a circular orbit of radius r₀ with speed v₀. A rocket burn suddenly raises its speed to 1.2v₀ without changing its direction. Find the greatest distance it then reaches from the planet's centre, in units of r₀.",
      "steps": [
        "Given: v = 1.2v₀ at r₀; v₀² = GM/r₀",
        "Required: r_max/r₀",
        "Principle: Conservation of energy and angular momentum. — After the burn only gravity (a central force) acts.",
        "Angular momentum: 1.2v₀r₀ = v r (v ⊥ r at both ends) ⇒ v = 1.2v₀/x where x = r/r₀.",
        "Energy: ½(1.44v₀²) − v₀² = ½(1.44v₀²/x²) − v₀²/x.",
        "Multiply by 2x²/v₀²: −0.56x² + 2x − 1.44 = 0 ⇒ x = [2 ± √(4 − 3.2256)]/1.12 = (2 ± 0.88)/1.12.",
        "Roots: x = 1 (the burn point) and x = 2.57.",
        "Alternative: Use the ellipse result: r_max/r₀ = k²/(2 − k²) with k = 1.2: 1.44/0.56 = 2.57.",
        "Trap: Forgetting that the far point needs angular momentum as well as energy."
      ],
      "answer": "2.57 r₀",
      "answerUnit": "r₀",
      "formulaRefs": [
        "f-orbital-speed",
        "f-areal-velocity",
        "f-orbital-energy"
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
      "question": "If the distance between two point masses is halved, the gravitational force between them becomes",
      "options": [
        "4 times",
        "2 times",
        "half",
        "one quarter"
      ],
      "correctIndex": 0,
      "solution": "F ∝ 1/r². Halving r multiplies F by 1/(1/2)² = 4.",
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
      "question": "The SI unit of the gravitational constant G is",
      "options": [
        "m s⁻²",
        "N m² kg⁻²",
        "N m kg⁻¹",
        "N kg² m⁻²"
      ],
      "correctIndex": 1,
      "solution": "G = Fr²/(m₁m₂), so its unit is N m² kg⁻² (dimensions M⁻¹L³T⁻²).",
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
      "question": "The height above the Earth's surface at which g becomes one-quarter of its surface value is (R = Earth's radius)",
      "options": [
        "2R",
        "R/4",
        "R",
        "R/2"
      ],
      "correctIndex": 2,
      "solution": "g′/g = R²/(R + h)² = 1/4 ⇒ R + h = 2R ⇒ h = R.",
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
      "question": "At a depth of 1600 km below the Earth's surface (R = 6400 km, g = 10 m s⁻²), g is",
      "options": [
        "5 m s⁻²",
        "2.5 m s⁻²",
        "6.4 m s⁻²",
        "7.5 m s⁻²"
      ],
      "correctIndex": 3,
      "solution": "g_d = g(1 − d/R) = 10(1 − 0.25) = 7.5 m s⁻².",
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
      "question": "Assertion (A): The value of g is greatest at the Earth's surface.\n\nReason (R): g decreases with height as 1/r² and decreases with depth linearly in r for a uniform Earth.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Outside, g = GM/r² falls with r; inside, g = GMr/R³ falls toward the centre. Both sides decrease away from r = R, so the maximum is at the surface. Both true; the reason explains it.",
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
      "question": "The escape speed from the Earth is 11.2 km s⁻¹. A body is projected from the surface at 45° to the horizontal. Its escape speed is",
      "options": [
        "5.6 km s⁻¹",
        "11.2 km s⁻¹",
        "15.8 km s⁻¹",
        "7.9 km s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Escape speed comes from ½mv² = GMm/R, which contains no angle. It is 11.2 km s⁻¹ in any direction that clears the Earth.",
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
      "question": "Two satellites orbit the Earth at radii r and 4r. The ratio of their orbital speeds v₁ : v₂ is",
      "options": [
        "4 : 1",
        "1 : 4",
        "2 : 1",
        "1 : 2"
      ],
      "correctIndex": 2,
      "solution": "v = √(GM/r) ∝ r^(−1/2). v₁/v₂ = √(4r/r) = 2.",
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
      "question": "Two planets orbit a star at radii in the ratio 1 : 4. The ratio of their periods is",
      "options": [
        "1 : 4",
        "1 : 16",
        "1 : 2",
        "1 : 8"
      ],
      "correctIndex": 3,
      "solution": "T ∝ r^(3/2): (1/4)^(3/2) = 1/8.",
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
      "question": "Statement I: An astronaut in an orbiting space station feels weightless because the Earth's gravity there is zero.\nStatement II: The space station and the astronaut are both in free fall with the same acceleration.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "At 400 km height g is still about 89% of its surface value, so I is false. Weightlessness arises because both fall with the same acceleration and no contact force acts between them: II is true.",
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
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "A satellite of mass m orbits the Earth (mass M) at radius r. Its kinetic energy is K. Its total energy is",
      "options": [
        "−2K",
        "2K",
        "−K",
        "K"
      ],
      "correctIndex": 2,
      "solution": "K = GMm/2r and U = −GMm/r = −2K, so E = K + U = −K. Choosing −2K (that is U) is the usual slip.",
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
      "question": "The work needed to take a body of mass m from the Earth's surface to infinity is (R = radius, g at surface)",
      "options": [
        "infinite",
        "mgR",
        "mgR/2",
        "2mgR"
      ],
      "correctIndex": 1,
      "solution": "W = 0 − (−GMm/R) = GMm/R = mgR, using GM = gR².",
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
      "question": "A planet has half the Earth's mass and half its radius. If g on Earth is 10 m s⁻², g on the planet is",
      "options": [
        "20 m s⁻²",
        "10 m s⁻²",
        "5 m s⁻²",
        "40 m s⁻²"
      ],
      "correctIndex": 0,
      "solution": "g ∝ M/R² = (1/2)/(1/4) = 2, so g = 20 m s⁻².",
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
      "question": "A satellite orbits close to the surface of a planet of mean density ρ. Its period depends on",
      "options": [
        "both ρ and the radius",
        "the satellite's mass",
        "ρ only",
        "the planet's radius only"
      ],
      "correctIndex": 2,
      "solution": "T = 2π√(R³/GM) with M = (4/3)πR³ρ gives T = √(3π/Gρ): only ρ appears. The radius cancels and the satellite's mass never enters.",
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
      "question": "The near-surface orbital speed of a planet is 4 km s⁻¹. Its escape speed is",
      "options": [
        "2.83 km s⁻¹",
        "5.66 km s⁻¹",
        "8 km s⁻¹",
        "4 km s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "v_e = √2 v_o = 1.414 × 4 ≈ 5.66 km s⁻¹.",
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
      "question": "Assertion (A): A geostationary satellite can be placed in an orbit directly above Delhi.\n\nReason (R): A geostationary satellite must have a period of 24 hours.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "The orbit must be centred on the Earth's centre, so a satellite that stays over one point must be in the equatorial plane. Delhi is not on the equator, so the assertion is false. The reason (24 h period) is true.",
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
      "question": "Kepler's second law (law of areas) is a consequence of the conservation of",
      "options": [
        "angular momentum",
        "linear momentum",
        "energy",
        "mass"
      ],
      "correctIndex": 0,
      "solution": "The Sun's pull is central, so it exerts no torque about the Sun. Angular momentum is conserved, which means the radius sweeps equal areas in equal times (dA/dt = L/2m).",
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
      "question": "The gravitational potential energy of a body is taken as zero",
      "options": [
        "at the Earth's centre",
        "at a height equal to the Earth's radius",
        "at infinite distance from the Earth",
        "at the Earth's surface"
      ],
      "correctIndex": 2,
      "solution": "In U = −GMm/r the reference is r → ∞, where U = 0. That is why U is negative at every finite distance. (mgh uses the surface as a local reference.)",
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
      "question": "If the Earth stopped rotating, the value of g at the equator would",
      "options": [
        "stay the same",
        "increase by ω²R cos²45°",
        "increase by ω²R",
        "decrease by ω²R"
      ],
      "correctIndex": 2,
      "solution": "At the equator g′ = g − ω²R. With ω = 0 the term vanishes, so g rises by ω²R (about 0.034 m s⁻²). At the poles nothing would change.",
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
      "question": "Four particles, each of mass m, are at the corners of a square of side a. The gravitational potential at the centre is",
      "options": [
        "zero",
        "−4√2 Gm/a",
        "−4Gm/a",
        "−2√2 Gm/a"
      ],
      "correctIndex": 1,
      "solution": "Each corner is a/√2 from the centre. V = 4 × (−Gm√2/a) = −4√2 Gm/a. The field there is zero by symmetry, but the potential is not (potentials add as scalars).",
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
      "question": "The gravitational field at a point inside a uniform solid sphere of mass M and radius R, at distance R/2 from its centre, is",
      "options": [
        "GM/R²",
        "4GM/R²",
        "zero",
        "GM/2R²"
      ],
      "correctIndex": 3,
      "solution": "Inside: E = GMr/R³ = GM(R/2)/R³ = GM/2R². Only the inner mass M/8 attracts: G(M/8)/(R/2)² = GM/2R².",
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
      "question": "Assertion (A): A satellite in a low orbit, slowed by air drag, gradually moves to lower orbits and speeds up.\n\nReason (R): Air drag reduces the satellite's angular momentum but leaves its total energy unchanged.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Drag removes energy, making E = −GMm/2r more negative, so r falls and v = √(GM/r) rises: the assertion is true. The reason is false, because drag does negative work and so the total energy decreases.",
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
      "question": "The gravitational potential at the centre of a uniform solid sphere of mass M and radius R is",
      "options": [
        "−GM/2R",
        "zero",
        "−3GM/2R",
        "−GM/R"
      ],
      "correctIndex": 2,
      "solution": "Inside, V = −GM(3R² − r²)/2R³. At r = 0, V = −3GM/2R. 'Zero' confuses field with potential; −GM/R is the surface value (and the value inside a shell).",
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
      "id": "xp-p27",
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: A planet moves fastest when it is closest to the Sun.\nStatement II: The areal velocity of a planet is constant because the Sun's force has no torque about the Sun.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "Constant areal velocity (L conserved, since a central force has no torque about the centre) means v r is fixed where v ⊥ r, so v is greatest at the smallest r. Both statements are true.",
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
      "question": "A planet has twice the Earth's mass and the same mean density. Its escape speed compared with the Earth's is",
      "options": [
        "2 times",
        "2^(2/3) times",
        "2^(1/3) times",
        "√2 times"
      ],
      "correctIndex": 2,
      "solution": "Same ρ: R ∝ M^(1/3), so R increases by 2^(1/3). v_e² ∝ M/R ∝ 2/2^(1/3) = 2^(2/3), so v_e ∝ 2^(1/3).",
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
      "question": "A body of mass m is released from rest on the axis of a fixed thin ring (mass M, radius R) at distance √3 R from the centre. Its speed on passing through the centre is",
      "options": [
        "√(2GM/R)",
        "√(GM/2R)",
        "zero",
        "√(GM/R)"
      ],
      "correctIndex": 3,
      "solution": "V(x) = −GM/√(R² + x²). Start: −GM/2R; centre: −GM/R. ½v² = GM/R − GM/2R = GM/2R ⇒ v = √(GM/R).",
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
      "question": "Assertion (A): The extra speed needed for a satellite in a circular orbit to escape is (√2 − 1) times its orbital speed.\n\nReason (R): The escape speed from the Earth's surface is about 11.2 km s⁻¹.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "At radius r, v_esc = √(2GM/r) = √2 v_o, so the extra speed needed along the motion is (√2 − 1)v_o: the assertion is true. The reason is also true, but it is a single surface value and does not explain the ratio at an arbitrary orbit radius.",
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
      "text": "Universal law, G, superposition.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shell theorem results.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "g at surface; mass of the Earth.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "g with height and depth (derivations) and latitude.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Field of point, sphere, ring; cavity.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Potential of point and sphere; E = −dV/dr.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gravitational PE (derivation) and its link to mgh.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Escape speed (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Orbital speed, period, energy (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Kepler's laws; second law from L conservation (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Geostationary and polar satellites; weightlessness.",
      "provenance": {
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

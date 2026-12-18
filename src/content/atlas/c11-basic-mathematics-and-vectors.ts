// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11BasicMathematicsAndVectors: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-basic-mathematics-and-vectors",
  "cls": "11",
  "slug": "basic-mathematics-and-vectors",
  "title": "Basic Mathematics and Vectors",
  "syllabus": {
    "ncertChapter": "Mathematical tools (Class 11 Physics, Ch. 2 Appendix-style content) and vectors in Ch. 3 Motion in a Plane (rationalised NCERT numbering; to confirm)",
    "neetUnit": "Unit 2 Kinematics (scalars and vectors, vector products) — calculus used throughout",
    "jeeMainUnit": "Unit 2 Kinematics (vectors); mathematical tools used across units",
    "jeeAdvancedArea": "General Physics / Mechanics (vectors and calculus as tools)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Physics describes nature with two languages at once: words for ideas, and mathematics for precision. This chapter collects the mathematical tools that every later chapter uses without stopping to explain them — approximations, trigonometry, graphs, derivatives, integrals — and then builds the most important of them for physics: the vector. A vector carries a size and a direction together, so that a single symbol can describe a displacement, a velocity, a force or a field. Once vector addition, components, the dot product and the cross product feel natural, the rest of mechanics and electromagnetism becomes far easier to read.",
    "learningOutcomes": [
      "Use binomial, small-angle and logarithmic approximations correctly and state when they are valid.",
      "Work in radians, apply standard trigonometric identities and sketch sine and cosine graphs.",
      "Read slope, intercept and area from physical graphs and recognise linear, parabolic and hyperbolic relations.",
      "Differentiate polynomial, trigonometric, exponential and logarithmic functions, use the product, quotient and chain rules, and locate maxima and minima.",
      "Integrate standard functions, evaluate definite integrals as areas and compute average values.",
      "Distinguish scalars from vectors and use unit vectors, position vectors and displacement vectors.",
      "Add and subtract vectors graphically and analytically, and derive the magnitude and direction of a resultant.",
      "Resolve vectors into rectangular components and use direction cosines in three dimensions.",
      "Evaluate scalar (dot) and vector (cross) products, interpret them geometrically and apply them to work, projection, area and torque.",
      "Solve equilibrium problems for concurrent forces, including Lami's theorem."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-basic-maths",
      "title": "Mathematical Tools for Physics",
      "sectionIds": [
        "algebra-tools",
        "trigonometry",
        "graphs",
        "differentiation",
        "integration"
      ]
    },
    {
      "id": "part-vectors",
      "title": "Vectors",
      "ncertChapter": "Class 11, Motion in a Plane (vector sections)",
      "sectionIds": [
        "scalars-vectors",
        "vector-addition",
        "components",
        "dot-product",
        "cross-product",
        "equilibrium-lami"
      ]
    }
  ],
  "notes": [
    {
      "id": "algebra-tools",
      "heading": "Algebra tools: quadratics, binomial approximation and logarithms",
      "body": "Quadratic equations. Many physical questions reduce to ax² + bx + c = 0 — for example, the time at which a thrown ball reaches a given height. Its roots are x = [−b ± √(b² − 4ac)]/(2a). The discriminant D = b² − 4ac tells you what kind of answer exists: D > 0 gives two real roots (the ball passes that height twice, going up and coming down), D = 0 gives one repeated root (the height is exactly the maximum height) and D < 0 gives no real root (the ball never reaches that height). Always ask which root is physical: a negative time or a negative length is usually rejected, but check — a negative root sometimes describes the motion extrapolated back in time.\n\nThe sum and product of the roots are −b/a and c/a. These are useful checks.\n\nBinomial approximation. For any real n and |x| ≪ 1,\n\n  (1 + x)ⁿ ≈ 1 + nx.\n\nThe next term is n(n − 1)x²/2, so the error is of order x². If x = 0.01 the neglected term is about 10⁻⁴ — far below the precision of most data. Physics uses this constantly: the variation of g with small height h, g(h) = g(1 + h/R)⁻² ≈ g(1 − 2h/R); the period of a pendulum whose length changes slightly; the relativistic energy at low speed; the percentage-error rules of Chapter 1. To use it, first force the expression into the form (1 + small)ⁿ: for example √(R² + x²) = R(1 + x²/R²)^½ ≈ R(1 + x²/2R²) when x ≪ R.\n\nLogarithms and exponentials. If y = aˣ then x = logₐ y. Physics mostly uses the natural base e ≈ 2.718 (written ln) and base 10 (written log). The rules log(AB) = log A + log B, log(A/B) = log A − log B and log Aⁿ = n log A turn products into sums — the reason decibels, pH and magnitudes are logarithmic. Two conversions are worth remembering: ln x = 2.303 log₁₀ x, and log₁₀ 2 ≈ 0.301. Exponential laws (radioactive decay, capacitor discharge, absorption of light) have the form N = N₀e^(−λt); taking ln of both sides gives a straight line, ln N = ln N₀ − λt, which is how such data are analysed.",
      "points": [
        "Discriminant decides whether a physical situation is possible (real roots) or impossible.",
        "(1 + x)ⁿ ≈ 1 + nx needs |x| ≪ 1; first factor out the large term.",
        "ln x = 2.303 log₁₀ x; exponential decay becomes a straight line on a ln-scale."
      ],
      "formulaRefs": [
        "f-quadratic-roots",
        "f-binomial-approx",
        "f-log-rules"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "trigonometry",
      "heading": "Trigonometry in radians, identities and graphs",
      "body": "Radian measure. An angle in radians is the ratio of arc length to radius, θ = s/r. Because it is a ratio of two lengths it is dimensionless, but the word \"radian\" reminds you which measure is meant. A full turn is 2π rad = 360°, so 1 rad ≈ 57.3°. Every formula in physics that contains an angle not inside a trig function — s = rθ, ω = dθ/dt, the small-angle approximations — requires radians.\n\nTrigonometric ratios on the unit circle. Draw a circle of radius 1 and a radius making angle θ with the +x axis (measured anticlockwise). The coordinates of the point where the radius meets the circle are (cos θ, sin θ), and tan θ = sin θ/cos θ is the slope of the radius. This picture defines the ratios for every angle, not just acute ones, and immediately gives the signs in each quadrant: all positive in the first; only sin in the second; only tan in the third; only cos in the fourth.\n\nUseful values. sin 0 = 0, sin 30° = ½, sin 45° = 1/√2, sin 60° = √3/2, sin 90° = 1; the cosines run the same list backwards. Also sin 37° ≈ 3/5 and sin 53° ≈ 4/5 (from the 3-4-5 triangle) — handy approximations that many problems use; state when you use them.\n\nIdentities. From Pythagoras on the unit circle, sin²θ + cos²θ = 1; dividing by cos²θ gives 1 + tan²θ = sec²θ. The compound-angle formulas\n\n  sin(A ± B) = sin A cos B ± cos A sin B,  cos(A ± B) = cos A cos B ∓ sin A sin B\n\nproduce the double-angle results sin 2θ = 2 sin θ cos θ and cos 2θ = cos²θ − sin²θ = 1 − 2sin²θ. The projectile range R = (u² sin 2θ)/g, the maximum of which occurs at θ = 45°, comes straight from sin 2θ. Allied angles follow from the unit circle: sin(90° − θ) = cos θ, sin(180° − θ) = sin θ, cos(180° − θ) = −cos θ, sin(−θ) = −sin θ, cos(−θ) = cos θ.\n\nGraphs. y = sin x and y = cos x are waves of period 2π and amplitude 1; cos x is sin x shifted left by π/2. A general sinusoid y = A sin(ωt + φ) has amplitude A, angular frequency ω (period 2π/ω) and phase φ — this is exactly the form of simple harmonic motion and of alternating current.\n\nSmall-angle approximations. For θ in radians and θ ≪ 1: sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2. At θ = 0.1 rad (5.7°) the error in sin θ ≈ θ is only 0.17 %. These give the simple pendulum period, the angular width of fringes and the parallax distance formula.",
      "points": [
        "θ (rad) = s/r; 180° = π rad; small-angle formulas need radians.",
        "Signs by quadrant: All–Sin–Tan–Cos (I, II, III, IV).",
        "sin 2θ = 2 sin θ cos θ; cos 2θ = 1 − 2sin²θ.",
        "A sin(ωt + φ): amplitude A, period 2π/ω, phase φ."
      ],
      "figures": [
        {
          "id": "fig-d01-unit-circle",
          "src": "/content/c11-basic-mathematics-and-vectors/D01-unit-circle.svg",
          "alt": "A circle of radius 1 centred at the origin. A radius at angle θ above the +x axis meets the circle at P. Dashed lines drop from P to the axes: the horizontal distance is cos θ and the vertical distance is sin θ. The four quadrants are labelled with the ratios that are positive there: All (I), Sin (II), Tan (III), Cos (IV).",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d02-sine-cosine-graphs",
          "src": "/content/c11-basic-mathematics-and-vectors/D02-sine-cosine-graphs.svg",
          "alt": "Graph of y = sin x (solid gold) and y = cos x (dashed blue) for x from 0 to 2π. Both oscillate between −1 and +1 with period 2π. sin x starts at 0 and peaks at π/2; cos x starts at 1 and is a copy of sin x shifted left by π/2.",
          "provenance": {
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
        "f-radian",
        "f-pythag-identity",
        "f-compound-angle",
        "f-small-angle"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "graphs",
      "heading": "Graphs in physics: slope, intercept, area and standard curves",
      "body": "A graph is a compact physical statement. Three features carry meaning.\n\nSlope. For a straight line y = mx + c, the slope m = Δy/Δx = tan θ, where θ is the angle the line makes with the +x axis when both axes use the same scale. In physics the axes usually carry different units, so the slope carries units too: the slope of a position–time graph is velocity (m s⁻¹), of a velocity–time graph is acceleration (m s⁻²), of a V–I graph is resistance (Ω). Never compute a physical slope as tan of a measured angle on paper — use Δy/Δx with units.\n\nIntercept. The y-intercept c is the value of y when x = 0: the initial velocity on a v–t graph, the e.m.f. on a terminal-voltage–current graph, −φ/e (minus the work function divided by e) on a stopping-potential–frequency graph.\n\nArea. The area between a graph and the x-axis, taken with sign, has the units of y × x: the area under v–t is displacement; under F–x is work; under a–t is change of velocity; under P–V is work done by a gas. Areas below the axis count as negative.\n\nStandard shapes to recognise.\n\nRelation · Shape · Physics example\ny = mx · straight line through origin · Ohm's law V = IR, Hooke's law F = kx\ny = mx + c · straight line with intercept · v = u + at\ny = kx² · parabola through origin, opening up · s = ½at² (u = 0), kinetic energy vs speed\nxy = k · rectangular hyperbola · Boyle's law pV = constant\ny = k/x² · falls steeply, never reaches 0 · Coulomb's or Newton's force vs distance\nx² + y² = r² · circle · uniform circular path\nx²/a² + y²/b² = 1 · ellipse · planetary orbit; v–x graph of SHM (with suitable scales)\ny = y₀e^(−kx) · exponential decay · radioactive decay, RC discharge\n\nLinearising. If you suspect T ∝ √L, plot T² against L: a straight line through the origin confirms it and its slope gives the constant. Converting curves into straight lines is the standard way to test a relation and extract constants from data.",
      "points": [
        "Slope of a physical graph = Δy/Δx with units, not tan of a drawn angle.",
        "Signed area under the curve = integral of y dx (displacement, work, impulse…).",
        "Plot the variable combination that should give a straight line."
      ],
      "formulaRefs": [
        "f-straight-line"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "differentiation",
      "heading": "Differential calculus: rates of change, rules, maxima and minima",
      "body": "The derivative as a rate. If a quantity y depends on x, the average rate of change over an interval is Δy/Δx — the slope of the chord (secant) joining two points on the graph. Shrinking the interval, the chord turns into the tangent at a point; the limit\n\n  dy/dx = lim (Δx→0) [y(x + Δx) − y(x)]/Δx\n\nis the derivative, the instantaneous rate of change and the slope of the tangent. Velocity is v = dx/dt, acceleration is a = dv/dt, current is I = dq/dt, force is F = dp/dt. Whenever a physical law says \"rate\", a derivative is hiding.\n\nRules. Derivatives of combinations follow from the definition:\n- constant multiple: d(ky)/dx = k dy/dx; sum: d(u + v)/dx = du/dx + dv/dx;\n- product: d(uv)/dx = u dv/dx + v du/dx;\n- quotient: d(u/v)/dx = (v du/dx − u dv/dx)/v²;\n- chain: if y = f(u) and u = g(x), dy/dx = (dy/du)(du/dx).\n\nStandard derivatives. d(xⁿ)/dx = nxⁿ⁻¹ (any real n); d(sin x)/dx = cos x; d(cos x)/dx = −sin x; d(tan x)/dx = sec²x; d(eˣ)/dx = eˣ; d(ln x)/dx = 1/x. With the chain rule, d[sin(ωt + φ)]/dt = ω cos(ωt + φ) and d(e^(−kt))/dt = −k e^(−kt).\n\nMaxima and minima. At a smooth maximum or minimum the tangent is horizontal, so dy/dx = 0. The second derivative tells which: d²y/dx² < 0 for a maximum (the slope is decreasing — the curve bends down), > 0 for a minimum. Physics uses this to find the angle of maximum range, the load resistance for maximum power transfer (R = r), the position of stable equilibrium (minimum potential energy) and the time of closest approach.\n\nDerivative as a small change. For small changes, Δy ≈ (dy/dx) Δx. This gives the error-propagation rules: if y = xⁿ, Δy/y ≈ n Δx/x.\n\nDerivation — the power rule d(xⁿ)/dx = nxⁿ⁻¹ for a positive integer n, from first principles\n1. Start from the definition: dy/dx = lim (Δx→0) [(x + Δx)ⁿ − xⁿ]/Δx.\n2. Expand by the binomial theorem: (x + Δx)ⁿ = xⁿ + n xⁿ⁻¹ Δx + [n(n − 1)/2] xⁿ⁻² (Δx)² + … .\n3. Subtract xⁿ and divide by Δx: n xⁿ⁻¹ + [n(n − 1)/2] xⁿ⁻² Δx + (terms with higher powers of Δx).\n4. Every term after the first still contains Δx, so it vanishes as Δx → 0.\nResult: d(xⁿ)/dx = n xⁿ⁻¹. (The result also holds for negative and fractional n, which can be shown with the chain rule.)",
      "points": [
        "dy/dx = slope of the tangent = instantaneous rate of change.",
        "Chain rule: differentiate the outside, multiply by the derivative of the inside.",
        "Stationary point: dy/dx = 0; maximum if d²y/dx² < 0, minimum if > 0."
      ],
      "figures": [
        {
          "id": "fig-d03-slope-tangent",
          "src": "/content/c11-basic-mathematics-and-vectors/D03-slope-tangent.svg",
          "alt": "A rising curve y(x). Two points P and Q are joined by a dashed grey chord whose slope is Δy/Δx, the average rate of change. A gold tangent line touches the curve at P; its slope is dy/dx, the limit of the chord slope as Q approaches P.",
          "provenance": {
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
        "f-derivative-def",
        "f-power-rule",
        "f-product-chain",
        "f-std-derivatives"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "integration",
      "heading": "Integral calculus: antiderivatives, definite integrals and average values",
      "body": "Integration reverses differentiation. If dF/dx = f(x), then F is an antiderivative of f, written ∫ f(x) dx = F(x) + C. The constant C appears because every constant differentiates to zero; in physics it is fixed by an initial condition (where the particle was at t = 0, for example).\n\nStandard integrals. ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫ dx/x = ln|x| + C; ∫ sin x dx = −cos x + C; ∫ cos x dx = sin x + C; ∫ eˣ dx = eˣ + C; ∫ e^(kx) dx = e^(kx)/k + C. For a linear inside function, ∫ f(ax + b) dx = F(ax + b)/a + C.\n\nDefinite integral as area. Divide the interval from x = a to x = b into many thin strips of width dx. Each strip has area ≈ f(x) dx; adding all of them and letting the width shrink gives\n\n  ∫ₐᵇ f(x) dx = F(b) − F(a),\n\nthe signed area under the curve. This is why the area under a v–t graph is displacement: x(t₂) − x(t₁) = ∫ v dt. Work by a variable force is W = ∫ F dx; the charge passing in a time interval is q = ∫ I dt.\n\nAverage value. The average of f over [a, b] is f̄ = [1/(b − a)] ∫ₐᵇ f dx — the height of the rectangle with the same area. The average of sin²(ωt) over a full period is ½, the origin of the factor 1/√2 in rms values of alternating current. The time-average of v is total displacement/total time; it is not, in general, the mean of the initial and final velocities (the two are guaranteed to agree only when the acceleration is constant).\n\nDerivation — displacement under constant acceleration as an integral\n1. Constant acceleration a means dv/dt = a. Integrate from 0 to t: v − u = at, so v = u + at, where u is the velocity at t = 0.\n2. Velocity is dx/dt, so x(t) − x(0) = ∫₀ᵗ (u + at′) dt′.\n3. Evaluate: ∫₀ᵗ u dt′ = ut and ∫₀ᵗ at′ dt′ = ½at².\n4. Hence the displacement s = x(t) − x(0) = ut + ½at², which is the area of the trapezium under the v–t line (a rectangle ut plus a triangle ½·t·at).\nResult: s = ut + ½at² — the same result whether read as an integral or as an area.",
      "points": [
        "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C except n = −1, where the answer is ln|x|.",
        "∫ₐᵇ f dx = F(b) − F(a) = signed area.",
        "Average value = area ÷ interval width; ⟨sin²⟩ over a period = ½."
      ],
      "figures": [
        {
          "id": "fig-d04-area-under-curve",
          "src": "/content/c11-basic-mathematics-and-vectors/D04-area-under-curve.svg",
          "alt": "A curve f(x) above the x-axis. The region under it between x = a and x = b is shaded and divided into thin vertical strips; one highlighted strip of width dx and height f(x) has area f(x) dx. Adding all strips gives the integral from a to b of f(x) dx.",
          "provenance": {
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
        "f-std-integrals",
        "f-definite-integral",
        "f-average-value"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "scalars-vectors",
      "heading": "Scalars, vectors and their representation",
      "body": "A scalar is fully described by a number with a unit: mass, time, temperature, energy, charge, speed, distance. A vector needs a direction as well, and combines with other vectors by the triangle law: displacement, velocity, acceleration, force, momentum, electric field. The second condition matters. Electric current has a direction along a wire, but two currents meeting at a junction simply add as numbers — current is a scalar. A finite rotation has an axis and an angle, but two finite rotations do not combine by the triangle law (the result depends on the order) — finite rotations are not vectors, although infinitesimal rotations and angular velocity are.\n\nNotation. A vector is printed bold (A) or written with an arrow (A⃗); its magnitude is |A⃗| or simply A, always non-negative. Geometrically a vector is an arrow whose length (to scale) is the magnitude and whose orientation is the direction.\n\nKinds of vectors.\n- Equal vectors have the same magnitude and the same direction; a vector may be slid parallel to itself without changing it (free vector).\n- The negative of A⃗ has the same magnitude and the opposite direction.\n- The zero (null) vector 0⃗ has zero magnitude and no definite direction; A⃗ + (−A⃗) = 0⃗. The displacement for a round trip is the zero vector.\n- A unit vector Â = A⃗/|A⃗| has magnitude 1 and only carries direction. The Cartesian unit vectors î, ĵ, k̂ point along +x, +y, +z.\n- Collinear vectors lie along the same line (parallel or antiparallel); coplanar vectors lie in one plane.\n\nPosition and displacement vectors. The position of a point P(x, y, z) relative to the origin is r⃗ = x î + y ĵ + z k̂. If a particle moves from P₁ to P₂, its displacement is Δr⃗ = r⃗₂ − r⃗₁ — it depends only on the end points, not on the path. The distance travelled is a scalar and is never less than |Δr⃗|.\n\nMultiplying by a scalar. λA⃗ is a vector of magnitude |λ|A, in the direction of A⃗ if λ > 0 and opposite if λ < 0. If λ carries units, the product is a different physical quantity: mass × velocity = momentum.",
      "points": [
        "Vector = magnitude + direction + triangle-law addition.",
        "Current and finite rotation have direction but are not vectors.",
        "Â = A⃗/A; î, ĵ, k̂ are the Cartesian unit vectors.",
        "Displacement r⃗₂ − r⃗₁ is path-independent; distance ≥ |displacement|."
      ],
      "formulaRefs": [
        "f-unit-vector"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "vector-addition",
      "heading": "Vector addition and subtraction; the resultant formula",
      "body": "Triangle law. To add B⃗ to A⃗, place the tail of B⃗ at the head of A⃗; the sum R⃗ = A⃗ + B⃗ runs from the tail of A⃗ to the head of B⃗. Parallelogram law (equivalent): draw A⃗ and B⃗ from a common point and complete the parallelogram; the diagonal from that point is R⃗. For many vectors, the polygon law chains them head-to-tail; if they close into a polygon the resultant is zero.\n\nProperties. Vector addition is commutative (A⃗ + B⃗ = B⃗ + A⃗) and associative ((A⃗ + B⃗) + C⃗ = A⃗ + (B⃗ + C⃗)). Subtraction is addition of the negative: A⃗ − B⃗ = A⃗ + (−B⃗). Subtraction is not commutative: B⃗ − A⃗ = −(A⃗ − B⃗).\n\nMagnitude of the resultant. If the angle between A⃗ and B⃗ (tail to tail) is θ, then\n\n  R = √(A² + B² + 2AB cos θ),\n\nand the angle α that R⃗ makes with A⃗ is given by tan α = B sin θ/(A + B cos θ).\n\nLimiting cases. θ = 0: R = A + B (maximum). θ = 180°: R = |A − B| (minimum). θ = 90°: R = √(A² + B²). So |A − B| ≤ R ≤ A + B for any two vectors — three forces can be in equilibrium only if each lies between the difference and the sum of the other two. For two equal vectors of magnitude A, R = 2A cos(θ/2) and R⃗ bisects the angle; R = A exactly when θ = 120°.\n\nThe difference. |A⃗ − B⃗| = √(A² + B² − 2AB cos θ). Change in velocity Δv⃗ = v⃗₂ − v⃗₁ is the most common use: a particle moving at constant speed v that turns through angle θ has |Δv⃗| = 2v sin(θ/2), not zero.\n\nDerivation — magnitude and direction of the resultant of two vectors\n1. Draw A⃗ = OP along the x-axis and B⃗ = PQ from its head at angle θ to the x-axis; R⃗ = OQ (triangle law). Drop a perpendicular QN from Q onto the extended x-axis.\n2. In the right triangle PNQ: PN = B cos θ and QN = B sin θ.\n3. In the right triangle ONQ: OQ² = ON² + QN² = (A + B cos θ)² + (B sin θ)².\n4. Expand: R² = A² + 2AB cos θ + B²cos²θ + B²sin²θ = A² + B² + 2AB cos θ, using sin²θ + cos²θ = 1.\n5. The direction of R⃗ relative to A⃗: tan α = QN/ON = B sin θ/(A + B cos θ).\nResult: R = √(A² + B² + 2AB cos θ), tan α = B sin θ/(A + B cos θ).",
      "points": [
        "Use the angle between the vectors placed tail to tail.",
        "|A − B| ≤ |A⃗ + B⃗| ≤ A + B.",
        "Two equal vectors at θ: R = 2A cos(θ/2); at 120° the resultant equals each.",
        "|Δv⃗| for a turn through θ at constant speed = 2v sin(θ/2)."
      ],
      "figures": [
        {
          "id": "fig-d05-parallelogram-law",
          "src": "/content/c11-basic-mathematics-and-vectors/D05-parallelogram-law.svg",
          "alt": "Vector A along OP on the x-axis and vector B drawn from P at angle θ to the x-axis, ending at Q. The resultant R runs from O to Q, making angle α with A. A dashed perpendicular from Q meets the extended x-axis at N; PN = B cos θ and QN = B sin θ. The completed parallelogram is shown with dotted lines.",
          "provenance": {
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
        "f-resultant",
        "f-resultant-direction",
        "f-difference"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "components",
      "heading": "Resolution into components; vectors in three dimensions",
      "body": "Resolution. Any vector can be replaced by two (or three) vectors along chosen directions whose sum is the original. Along perpendicular axes this is especially simple: a vector A⃗ at angle θ to the +x axis has\n\n  Aₓ = A cos θ,  A_y = A sin θ,  A⃗ = Aₓ î + A_y ĵ,\n\nand conversely A = √(Aₓ² + A_y²), tan θ = A_y/Aₓ (choose the quadrant from the signs of the components, not from the calculator alone). Components are scalars that can be negative; the vector components are Aₓî and A_yĵ.\n\nChoosing axes. The physics does not depend on the axes, so choose them to make the algebra easy. On an incline of angle θ, take axes along and perpendicular to the surface: the weight mg then has components mg sin θ down the slope and mg cos θ into the surface. A frequent error is to swap sin and cos; check with θ → 0 (flat ground: no component along the surface) and θ → 90° (vertical wall: all of the weight along the surface).\n\nAdding by components. To add any number of vectors, add the x-components and the y-components separately: Rₓ = ΣAᵢₓ, R_y = ΣAᵢ_y. This is far more reliable than repeated use of the cosine formula and is the method of choice for three or more vectors.\n\nThree dimensions. A⃗ = Aₓî + A_yĵ + A_zk̂ has magnitude A = √(Aₓ² + A_y² + A_z²). If α, β, γ are the angles A⃗ makes with the x, y, z axes, the direction cosines are l = cos α = Aₓ/A, m = cos β = A_y/A, n = cos γ = A_z/A, and l² + m² + n² = 1. The unit vector along A⃗ is Â = l î + m ĵ + n k̂.\n\nComponents along an arbitrary direction. The component of A⃗ along any unit vector n̂ is A⃗·n̂ (next section). Components along non-perpendicular directions exist too (use the parallelogram in reverse), but they are rarely needed.",
      "points": [
        "Aₓ = A cos θ, A_y = A sin θ with θ from the +x axis.",
        "On an incline: mg sin θ along, mg cos θ perpendicular.",
        "Add many vectors by summing components.",
        "Direction cosines satisfy l² + m² + n² = 1."
      ],
      "figures": [
        {
          "id": "fig-d06-components",
          "src": "/content/c11-basic-mathematics-and-vectors/D06-components.svg",
          "alt": "Left: vector A at angle θ to the +x axis, with dashed projections giving the x-component A cos θ and the y-component A sin θ. Right: a block on an incline of angle θ; its weight mg points vertically down and is resolved into mg sin θ along the incline (down the slope) and mg cos θ perpendicular to the incline (into the surface).",
          "provenance": {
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
        "f-components",
        "f-magnitude-3d",
        "f-direction-cosines"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dot-product",
      "heading": "Scalar (dot) product",
      "body": "Definition. A⃗·B⃗ = AB cos θ, where θ (0 ≤ θ ≤ π) is the angle between the vectors. The result is a scalar. Geometrically it is A times the projection of B⃗ on A⃗ (or B times the projection of A⃗ on B⃗).\n\nProperties. Commutative: A⃗·B⃗ = B⃗·A⃗. Distributive: A⃗·(B⃗ + C⃗) = A⃗·B⃗ + A⃗·C⃗. A⃗·A⃗ = A². The sign tells you about the angle: positive for acute θ, zero for perpendicular vectors, negative for obtuse θ. For the unit vectors: î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0.\n\nComponent form. A⃗·B⃗ = AₓBₓ + A_yB_y + A_zB_z. Combined with the definition, this gives the angle between two vectors: cos θ = A⃗·B⃗/(AB). Two non-zero vectors are perpendicular exactly when their dot product is zero.\n\nProjection. The scalar component of A⃗ along B⃗ is A cos θ = A⃗·B̂ = A⃗·B⃗/B. The vector projection is (A⃗·B̂) B̂.\n\nPhysics uses. Work W = F⃗·s⃗ (only the force component along the displacement does work); power P = F⃗·v⃗; magnetic flux Φ = B⃗·A⃗; the potential energy of a dipole −p⃗·E⃗.\n\nDerivation — the component form A⃗·B⃗ = AₓBₓ + A_yB_y + A_zB_z\n1. Write both vectors in components: A⃗·B⃗ = (Aₓî + A_yĵ + A_zk̂)·(Bₓî + B_yĵ + B_zk̂).\n2. Expand using the distributive property: nine terms of the form (AᵢBⱼ)(ê_i·ê_j).\n3. The unit vectors are mutually perpendicular and of unit length, so î·î = ĵ·ĵ = k̂·k̂ = cos 0 = 1 and every mixed product (î·ĵ etc.) = cos 90° = 0.\n4. Only the three 'like' terms survive.\nResult: A⃗·B⃗ = AₓBₓ + A_yB_y + A_zB_z, so cos θ = (AₓBₓ + A_yB_y + A_zB_z)/(AB).",
      "points": [
        "A⃗·B⃗ = AB cos θ = AₓBₓ + A_yB_y + A_zB_z (a scalar).",
        "A⃗·B⃗ = 0 with both non-zero ⇔ perpendicular.",
        "Component of A⃗ along B⃗ = A⃗·B⃗/B.",
        "W = F⃗·s⃗, P = F⃗·v⃗, Φ = B⃗·A⃗."
      ],
      "figures": [
        {
          "id": "fig-d07-dot-cross-geometry",
          "src": "/content/c11-basic-mathematics-and-vectors/D07-dot-cross-geometry.svg",
          "alt": "Left: vectors A and B from a common point with angle θ between them; a dashed perpendicular from the tip of B to A shows the projection B cos θ along A, so A·B = A × (B cos θ). Right: the parallelogram with sides A and B is shaded; its height is B sin θ, so its area is AB sin θ = |A × B|.",
          "provenance": {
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
        "f-dot",
        "f-dot-components",
        "f-projection"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "cross-product",
      "heading": "Vector (cross) product",
      "body": "Definition. A⃗ × B⃗ = AB sin θ n̂, where θ (0 ≤ θ ≤ π) is the angle between the vectors and n̂ is the unit vector perpendicular to the plane of A⃗ and B⃗ given by the right-hand rule: curl the fingers of the right hand from A⃗ towards B⃗ through the smaller angle; the thumb points along n̂. The result is a vector perpendicular to both A⃗ and B⃗.\n\nProperties. Anticommutative: B⃗ × A⃗ = −A⃗ × B⃗. Distributive over addition. A⃗ × A⃗ = 0⃗ (and the cross product of any two parallel or antiparallel vectors is zero). For the Cartesian unit vectors taken cyclically, î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ; reversing the order gives the negative; î × î = 0⃗.\n\nComponent (determinant) form.\n\n  A⃗ × B⃗ = (A_yB_z − A_zB_y) î + (A_zBₓ − AₓB_z) ĵ + (AₓB_y − A_yBₓ) k̂,\n\nwhich is the expansion of the 3 × 3 determinant with rows (î ĵ k̂), (Aₓ A_y A_z), (Bₓ B_y B_z).\n\nGeometric meaning. |A⃗ × B⃗| = AB sin θ is the area of the parallelogram with sides A⃗ and B⃗; the triangle on the same sides has half that area. A⃗ × B⃗ is a vector area, normal to the parallelogram.\n\nPhysics uses. Torque τ⃗ = r⃗ × F⃗; angular momentum L⃗ = r⃗ × p⃗; the magnetic force on a moving charge F⃗ = q v⃗ × B⃗; velocity in rotation v⃗ = ω⃗ × r⃗. Because the cross product is anticommutative, the order in each formula matters.\n\nTelling the products apart. |A⃗·B⃗| is greatest for parallel vectors; |A⃗ × B⃗| for perpendicular ones. If |A⃗·B⃗| = |A⃗ × B⃗| then tan θ = 1 and θ = 45° (or 135°). Also (A⃗·B⃗)² + |A⃗ × B⃗|² = A²B².",
      "points": [
        "|A⃗ × B⃗| = AB sin θ; direction by the right-hand rule, ⊥ to both.",
        "B⃗ × A⃗ = −A⃗ × B⃗; parallel vectors give 0⃗.",
        "î × ĵ = k̂ (cyclic); reverse order gives a minus sign.",
        "|A⃗ × B⃗| = parallelogram area; triangle = half.",
        "τ⃗ = r⃗ × F⃗, F⃗ = q v⃗ × B⃗ — keep the order."
      ],
      "figures": [
        {
          "id": "fig-d08-right-hand-rule",
          "src": "/content/c11-basic-mathematics-and-vectors/D08-right-hand-rule.svg",
          "alt": "Left: right-handed coordinate axes with unit vectors î (x, drawn towards the lower left, out of the page), ĵ (y, to the right) and k̂ (z, upwards). Right: î, ĵ and k̂ placed clockwise on a circle with arrows; going round in the arrow direction gives a positive product (î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ), going against the arrows gives a negative product (ĵ × î = −k̂).",
          "provenance": {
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
        "f-cross",
        "f-cross-components",
        "f-area-cross"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "equilibrium-lami",
      "heading": "Equilibrium of concurrent forces and Lami's theorem",
      "body": "A particle (or a body whose forces all pass through one point) is in translational equilibrium when the vector sum of the forces on it is zero: ΣF⃗ = 0⃗. In components this is two (or three) scalar equations, ΣFₓ = 0 and ΣF_y = 0, which is how almost every statics problem is solved.\n\nGraphical view. Forces in equilibrium, drawn head to tail, form a closed polygon. For three forces this is a closed triangle, which leads to a compact result.\n\nLami's theorem. If three coplanar, concurrent forces F₁, F₂, F₃ keep a body in equilibrium, each force is proportional to the sine of the angle between the other two:\n\n  F₁/sin α = F₂/sin β = F₃/sin γ,\n\nwhere α is the angle between F⃗₂ and F⃗₃, β between F⃗₃ and F⃗₁, and γ between F⃗₁ and F⃗₂ (all measured between the forces as drawn from the common point, so α + β + γ = 360°).\n\nWhen to use it. Lami's theorem is quickest for a weight hanging from two strings. With more than three forces, or when angles are awkward, resolve into components instead — it always works. Note that three forces can only be in equilibrium if they are coplanar and concurrent (or parallel), and each must lie between the sum and difference of the other two.\n\nDerivation — Lami's theorem from the closed triangle of forces\n1. Since F⃗₁ + F⃗₂ + F⃗₃ = 0⃗, the three vectors placed head to tail form a closed triangle with sides F₁, F₂, F₃.\n2. At each vertex of this triangle the interior angle is the supplement of the angle between the two forces at the common point: the interior angle opposite F₁ is 180° − α, opposite F₂ is 180° − β, opposite F₃ is 180° − γ.\n3. Apply the sine rule to the triangle: F₁/sin(180° − α) = F₂/sin(180° − β) = F₃/sin(180° − γ).\n4. Use sin(180° − x) = sin x.\nResult: F₁/sin α = F₂/sin β = F₃/sin γ, with each angle the one between the other two forces.",
      "points": [
        "Equilibrium: ΣFₓ = 0, ΣF_y = 0 (ΣF_z = 0 in 3-D).",
        "Lami: F/sin(angle between the other two) is the same for all three forces.",
        "With more than three forces, use components."
      ],
      "figures": [
        {
          "id": "fig-d09-lami",
          "src": "/content/c11-basic-mathematics-and-vectors/D09-lami.svg",
          "alt": "A small ring at O held by two strings: F1 pulls up and to the left at 135° from the +x axis, F2 pulls up and to the right at 30° from the +x axis, and the weight F3 acts straight down. The angle between F2 and F3 is α = 120°, between F3 and F1 is β = 135°, and between F1 and F2 is γ = 105°. Lami's theorem: F1/sin α = F2/sin β = F3/sin γ.",
          "provenance": {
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
        "f-lami"
      ],
      "provenance": {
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
      "text": "Quadratic roots x = [−b ± √(b² − 4ac)]/2a; discriminant < 0 means the event never happens.",
      "ref": "algebra-tools",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Binomial: (1 + x)ⁿ ≈ 1 + nx for |x| ≪ 1 — factor out the big term first.",
      "ref": "algebra-tools",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ln x = 2.303 log x; exponential decay N₀e^(−λt) becomes a straight line ln N vs t of slope −λ.",
      "ref": "algebra-tools",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Radian = arc/radius; 1 rad ≈ 57.3°; π rad = 180°.",
      "ref": "trigonometry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Unit circle: P = (cos θ, sin θ); signs All–Sin–Tan–Cos in quadrants I–IV.",
      "ref": "trigonometry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "sin 2θ = 2 sin θ cos θ; cos 2θ = 1 − 2 sin²θ; sin 37° ≈ 0.6, sin 53° ≈ 0.8 (approximate).",
      "ref": "trigonometry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Small angles (radians): sin θ ≈ tan θ ≈ θ, cos θ ≈ 1 − θ²/2.",
      "ref": "trigonometry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Slope of a physical graph = Δy/Δx with units; area under it = ∫y dx with units.",
      "ref": "graphs",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shapes: y ∝ x line, y ∝ x² parabola, xy = k hyperbola, y ∝ e^(−kx) decay.",
      "ref": "graphs",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Linearise: plot T² vs L, ln N vs t, 1/v vs 1/u … to test a law.",
      "ref": "graphs",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "dy/dx = tangent slope = instantaneous rate; v = dx/dt, a = dv/dt, I = dq/dt.",
      "ref": "differentiation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "(xⁿ)′ = nxⁿ⁻¹; (sin x)′ = cos x; (cos x)′ = −sin x; (eᵏˣ)′ = keᵏˣ; (ln x)′ = 1/x.",
      "ref": "differentiation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Max/min: dy/dx = 0; d²y/dx² < 0 maximum, > 0 minimum.",
      "ref": "differentiation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "∫xⁿdx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫dx/x = ln|x|; fix C from initial conditions.",
      "ref": "integration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "∫ₐᵇ f dx = F(b) − F(a) = signed area; area under v–t = displacement.",
      "ref": "integration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Average value = (1/(b − a))∫f dx; ⟨sin²⟩ = ½ over a period.",
      "ref": "integration",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vector: magnitude + direction + triangle-law addition (current is a scalar).",
      "ref": "scalars-vectors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Unit vector Â = A⃗/A; displacement r⃗₂ − r⃗₁ is path-independent.",
      "ref": "scalars-vectors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "R = √(A² + B² + 2AB cos θ); tan α = B sin θ/(A + B cos θ); θ tail-to-tail.",
      "ref": "vector-addition",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "|A − B| ≤ R ≤ A + B; two equal vectors: R = 2A cos(θ/2); R = A at 120°.",
      "ref": "vector-addition",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "|Δv⃗| for a turn θ at constant speed = 2v sin(θ/2).",
      "ref": "vector-addition",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Aₓ = A cos θ, A_y = A sin θ; incline: mg sin θ along, mg cos θ normal.",
      "ref": "components",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "3-D: |A⃗| = √(Aₓ² + A_y² + A_z²); direction cosines l² + m² + n² = 1.",
      "ref": "components",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "A⃗·B⃗ = AB cos θ = ΣAᵢBᵢ (scalar); zero ⇔ perpendicular.",
      "ref": "dot-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Projection of A⃗ on B⃗ = A⃗·B⃗/B; W = F⃗·s⃗, P = F⃗·v⃗.",
      "ref": "dot-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "A⃗ × B⃗ = AB sin θ n̂ (right-hand rule); B⃗ × A⃗ = −A⃗ × B⃗.",
      "ref": "cross-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ; parallel vectors → 0⃗.",
      "ref": "cross-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "|A⃗ × B⃗| = parallelogram area; triangle ½; τ⃗ = r⃗ × F⃗; F⃗ = qv⃗ × B⃗.",
      "ref": "cross-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "(A⃗·B⃗)² + |A⃗ × B⃗|² = A²B²; equal magnitudes ⇒ θ = 45° (or 135°).",
      "ref": "cross-product",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Equilibrium: ΣF⃗ = 0⃗ ⇒ ΣFₓ = 0, ΣF_y = 0; forces form a closed polygon.",
      "ref": "equilibrium-lami",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "sn-031",
      "text": "Lami: F₁/sin α = F₂/sin β = F₃/sin γ, angle between the other two forces.",
      "ref": "equilibrium-lami",
      "provenance": {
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
      "id": "f-quadratic-roots",
      "label": "Roots of a quadratic",
      "expression": "ax² + bx + c = 0 ⇒ x = [−b ± √(b² − 4ac)]/(2a)",
      "variables": [
        {
          "symbol": "a, b, c",
          "name": "coefficients",
          "unit": "as required",
          "dimension": "consistent"
        },
        {
          "symbol": "x",
          "name": "unknown",
          "unit": "any",
          "dimension": "any"
        }
      ],
      "conditions": [
        "a ≠ 0",
        "real roots only if b² − 4ac ≥ 0"
      ],
      "derivedFrom": "Completing the square",
      "commonMistakes": [
        "keeping an unphysical (negative-time) root without comment",
        "dropping the ± sign"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-binomial-approx",
      "label": "Binomial approximation",
      "expression": "(1 + x)ⁿ ≈ 1 + nx",
      "variables": [
        {
          "symbol": "x",
          "name": "small number",
          "unit": "dimensionless",
          "dimension": "[1]"
        },
        {
          "symbol": "n",
          "name": "any real power",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "|x| ≪ 1",
        "error ≈ n(n − 1)x²/2"
      ],
      "derivedFrom": "Binomial theorem, keeping the linear term",
      "commonMistakes": [
        "applying it before factoring out the large term",
        "using it when x is not small (e.g. x = 0.5)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-log-rules",
      "label": "Logarithm rules",
      "expression": "log(AB) = log A + log B; log(A/B) = log A − log B; log Aⁿ = n log A; ln x = 2.303 log₁₀ x",
      "variables": [
        {
          "symbol": "A, B",
          "name": "positive numbers",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "A, B > 0"
      ],
      "derivedFrom": "Definition of the logarithm as inverse of the exponential",
      "commonMistakes": [
        "log(A + B) ≠ log A + log B",
        "forgetting the factor 2.303 between ln and log"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-radian",
      "label": "Radian measure",
      "expression": "θ = s/r; π rad = 180°",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "s",
          "name": "arc length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "r",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "θ in radians whenever it appears outside a trig function"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using degrees in s = rθ or in small-angle formulas"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pythag-identity",
      "label": "Pythagorean identities",
      "expression": "sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ",
      "variables": [
        {
          "symbol": "θ",
          "name": "any angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "all θ"
      ],
      "derivedFrom": "Pythagoras on the unit circle",
      "commonMistakes": [
        "writing sin θ² for sin²θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-compound-angle",
      "label": "Compound and double angles",
      "expression": "sin(A ± B) = sin A cos B ± cos A sin B; cos(A ± B) = cos A cos B ∓ sin A sin B; sin 2θ = 2 sin θ cos θ; cos 2θ = 1 − 2 sin²θ",
      "variables": [
        {
          "symbol": "A, B, θ",
          "name": "angles",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "all angles"
      ],
      "derivedFrom": "Geometry of rotations / unit circle",
      "commonMistakes": [
        "sign error: cos(A + B) has a minus sign"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-small-angle",
      "label": "Small-angle approximations",
      "expression": "sin θ ≈ θ, tan θ ≈ θ, cos θ ≈ 1 − θ²/2",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "θ in radians",
        "θ ≪ 1 (error < 1 % for θ < 0.24 rad ≈ 14° in sin θ)"
      ],
      "derivedFrom": "Taylor series of sin, tan, cos about 0",
      "commonMistakes": [
        "using degrees",
        "writing cos θ ≈ 1 when the θ² term is what matters"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-straight-line",
      "label": "Straight-line graph",
      "expression": "y = mx + c; m = Δy/Δx",
      "variables": [
        {
          "symbol": "m",
          "name": "slope",
          "unit": "unit of y / unit of x",
          "dimension": "dimension of y/x"
        },
        {
          "symbol": "c",
          "name": "y-intercept",
          "unit": "unit of y",
          "dimension": "dimension of y"
        }
      ],
      "conditions": [
        "linear relation"
      ],
      "derivedFrom": "Definition of slope",
      "commonMistakes": [
        "computing a physical slope as tan of a drawn angle"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-derivative-def",
      "label": "Derivative (definition)",
      "expression": "dy/dx = lim (Δx→0) [y(x + Δx) − y(x)]/Δx",
      "variables": [
        {
          "symbol": "y",
          "name": "function of x",
          "unit": "any",
          "dimension": "dimension of y"
        },
        {
          "symbol": "x",
          "name": "variable",
          "unit": "any",
          "dimension": "dimension of x"
        }
      ],
      "conditions": [
        "y smooth at x"
      ],
      "derivedFrom": "Limit of the chord slope",
      "commonMistakes": [
        "confusing average rate (chord) with instantaneous rate (tangent)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-power-rule",
      "label": "Power rule",
      "expression": "d(xⁿ)/dx = n xⁿ⁻¹",
      "variables": [
        {
          "symbol": "n",
          "name": "real constant",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "any real n (x > 0 for non-integer n)"
      ],
      "derivedFrom": "First principles with the binomial theorem",
      "commonMistakes": [
        "d(1/x)/dx is −1/x², not ln x"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-product-chain",
      "label": "Product, quotient and chain rules",
      "expression": "(uv)′ = uv′ + vu′; (u/v)′ = (vu′ − uv′)/v²; dy/dx = (dy/du)(du/dx)",
      "variables": [
        {
          "symbol": "u, v",
          "name": "functions of x",
          "unit": "any",
          "dimension": "any"
        }
      ],
      "conditions": [
        "u, v differentiable",
        "v ≠ 0 for the quotient"
      ],
      "derivedFrom": "Definition of the derivative",
      "commonMistakes": [
        "forgetting the inner derivative in the chain rule (e.g. d sin 3t/dt = 3 cos 3t)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-std-derivatives",
      "label": "Standard derivatives",
      "expression": "(sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (eˣ)′ = eˣ; (ln x)′ = 1/x",
      "variables": [
        {
          "symbol": "x",
          "name": "variable (rad for trig)",
          "unit": "rad or as given",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "trig arguments in radians"
      ],
      "derivedFrom": "First principles",
      "commonMistakes": [
        "sign of the derivative of cos x"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-std-integrals",
      "label": "Standard integrals",
      "expression": "∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫dx/x = ln|x| + C; ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫e^(kx) dx = e^(kx)/k + C",
      "variables": [
        {
          "symbol": "C",
          "name": "constant of integration",
          "unit": "as integrand × x",
          "dimension": "as required"
        }
      ],
      "conditions": [
        "n ≠ −1 for the power rule"
      ],
      "derivedFrom": "Reverse of differentiation",
      "commonMistakes": [
        "omitting C",
        "using the power rule for n = −1"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-definite-integral",
      "label": "Definite integral (area)",
      "expression": "∫ₐᵇ f(x) dx = F(b) − F(a)",
      "variables": [
        {
          "symbol": "F",
          "name": "antiderivative of f",
          "unit": "unit of f × unit of x",
          "dimension": "dimension of f·x"
        }
      ],
      "conditions": [
        "f continuous on [a, b]",
        "area below the axis counts negative"
      ],
      "derivedFrom": "Limit of a sum of strips",
      "commonMistakes": [
        "adding areas below the axis as positive when a signed quantity (displacement) is wanted"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-average-value",
      "label": "Average value of a function",
      "expression": "f̄ = [1/(b − a)] ∫ₐᵇ f(x) dx",
      "variables": [
        {
          "symbol": "f̄",
          "name": "average of f over [a, b]",
          "unit": "unit of f",
          "dimension": "dimension of f"
        }
      ],
      "conditions": [
        "average with respect to x (time-average ≠ distance-average in general)"
      ],
      "derivedFrom": "Equal-area rectangle",
      "commonMistakes": [
        "taking (v₁ + v₂)/2 as the average velocity when acceleration is not constant"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-unit-vector",
      "label": "Unit vector",
      "expression": "Â = A⃗/|A⃗|",
      "variables": [
        {
          "symbol": "Â",
          "name": "unit vector along A⃗",
          "unit": "dimensionless",
          "dimension": "[1]"
        },
        {
          "symbol": "A⃗",
          "name": "any non-zero vector",
          "unit": "unit of A",
          "dimension": "dimension of A"
        }
      ],
      "conditions": [
        "A⃗ ≠ 0⃗"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "forgetting to divide by the magnitude"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-resultant",
      "label": "Resultant of two vectors",
      "expression": "R = √(A² + B² + 2AB cos θ)",
      "variables": [
        {
          "symbol": "R",
          "name": "magnitude of A⃗ + B⃗",
          "unit": "unit of A",
          "dimension": "dimension of A"
        },
        {
          "symbol": "θ",
          "name": "angle between A⃗ and B⃗ (tail to tail)",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "A⃗, B⃗ same physical quantity"
      ],
      "derivedFrom": "Parallelogram law and Pythagoras",
      "commonMistakes": [
        "using the angle between head and tail instead of tail to tail"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-resultant-direction",
      "label": "Direction of the resultant",
      "expression": "tan α = B sin θ/(A + B cos θ)",
      "variables": [
        {
          "symbol": "α",
          "name": "angle of R⃗ from A⃗",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "α measured from A⃗ towards B⃗"
      ],
      "derivedFrom": "Parallelogram construction",
      "commonMistakes": [
        "measuring α from B⃗ while using this formula"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-difference",
      "label": "Magnitude of a difference",
      "expression": "|A⃗ − B⃗| = √(A² + B² − 2AB cos θ)",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle between A⃗ and B⃗",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "θ between the original vectors"
      ],
      "derivedFrom": "A⃗ − B⃗ = A⃗ + (−B⃗); angle with −B⃗ is π − θ",
      "commonMistakes": [
        "using +2AB cos θ for the difference"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-components",
      "label": "Rectangular components",
      "expression": "Aₓ = A cos θ, A_y = A sin θ; A = √(Aₓ² + A_y²), tan θ = A_y/Aₓ",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle from +x axis",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "Aₓ, A_y",
          "name": "components (may be negative)",
          "unit": "unit of A",
          "dimension": "dimension of A"
        }
      ],
      "conditions": [
        "θ measured from the +x axis anticlockwise"
      ],
      "derivedFrom": "Right-triangle trigonometry",
      "commonMistakes": [
        "choosing the wrong quadrant from tan⁻¹",
        "swapping sin and cos on an incline"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-magnitude-3d",
      "label": "Magnitude in 3-D",
      "expression": "|A⃗| = √(Aₓ² + A_y² + A_z²)",
      "variables": [
        {
          "symbol": "Aₓ, A_y, A_z",
          "name": "components",
          "unit": "unit of A",
          "dimension": "dimension of A"
        }
      ],
      "conditions": [
        "orthogonal axes"
      ],
      "derivedFrom": "Pythagoras applied twice",
      "commonMistakes": [
        "adding components instead of squares"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-direction-cosines",
      "label": "Direction cosines",
      "expression": "l = Aₓ/A, m = A_y/A, n = A_z/A; l² + m² + n² = 1",
      "variables": [
        {
          "symbol": "l, m, n",
          "name": "cosines of the angles with x, y, z axes",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "A⃗ ≠ 0⃗"
      ],
      "derivedFrom": "Components divided by magnitude",
      "commonMistakes": [
        "expecting α + β + γ = 180°"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dot",
      "label": "Scalar product",
      "expression": "A⃗·B⃗ = AB cos θ",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle between the vectors (0 to π)",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "result is a scalar"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "writing a vector result"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dot-components",
      "label": "Scalar product in components; angle between vectors",
      "expression": "A⃗·B⃗ = AₓBₓ + A_yB_y + A_zB_z; cos θ = A⃗·B⃗/(AB)",
      "variables": [
        {
          "symbol": "Aᵢ, Bᵢ",
          "name": "components",
          "unit": "units of A, B",
          "dimension": "dimensions of A, B"
        }
      ],
      "conditions": [
        "orthonormal axes"
      ],
      "derivedFrom": "Distributivity with î·î = 1, î·ĵ = 0",
      "commonMistakes": [
        "multiplying mixed components (AₓB_y)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-projection",
      "label": "Projection (component) of A⃗ along B⃗",
      "expression": "A cos θ = A⃗·B⃗/B",
      "variables": [
        {
          "symbol": "A cos θ",
          "name": "scalar projection",
          "unit": "unit of A",
          "dimension": "dimension of A"
        }
      ],
      "conditions": [
        "B⃗ ≠ 0⃗"
      ],
      "derivedFrom": "A⃗·B̂",
      "commonMistakes": [
        "dividing by A instead of B"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-cross",
      "label": "Vector product",
      "expression": "A⃗ × B⃗ = AB sin θ n̂ (right-hand rule)",
      "variables": [
        {
          "symbol": "n̂",
          "name": "unit normal to the plane of A⃗, B⃗",
          "unit": "dimensionless",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "0 ≤ θ ≤ π"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "reversing the order",
        "using the left hand"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-cross-components",
      "label": "Vector product in components",
      "expression": "A⃗ × B⃗ = (A_yB_z − A_zB_y) î + (A_zBₓ − AₓB_z) ĵ + (AₓB_y − A_yBₓ) k̂",
      "variables": [
        {
          "symbol": "Aᵢ, Bᵢ",
          "name": "components",
          "unit": "units of A, B",
          "dimension": "dimensions of A, B"
        }
      ],
      "conditions": [
        "right-handed axes"
      ],
      "derivedFrom": "Distributivity with î × ĵ = k̂ (cyclic)",
      "commonMistakes": [
        "sign of the ĵ term"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-area-cross",
      "label": "Area from the cross product",
      "expression": "parallelogram = |A⃗ × B⃗|; triangle = ½|A⃗ × B⃗|",
      "variables": [
        {
          "symbol": "A⃗, B⃗",
          "name": "adjacent side vectors (or diagonals: area = ½|d⃗₁ × d⃗₂|)",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "sides as vectors from a common vertex"
      ],
      "derivedFrom": "|A⃗ × B⃗| = base × height",
      "commonMistakes": [
        "forgetting the ½ for a triangle or for diagonals"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-lami",
      "label": "Lami's theorem",
      "expression": "F₁/sin α = F₂/sin β = F₃/sin γ",
      "variables": [
        {
          "symbol": "F₁, F₂, F₃",
          "name": "three concurrent coplanar forces in equilibrium",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "α, β, γ",
          "name": "angle between the OTHER two forces",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "exactly three forces",
        "coplanar and concurrent",
        "equilibrium"
      ],
      "derivedFrom": "Sine rule on the closed force triangle",
      "commonMistakes": [
        "using the angle adjacent to the force instead of the one opposite"
      ],
      "provenance": {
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
      "id": "g-algebra-trig",
      "title": "G1 — Algebra, trigonometry and graphs",
      "formulaIds": [
        "f-quadratic-roots",
        "f-binomial-approx",
        "f-log-rules",
        "f-radian",
        "f-pythag-identity",
        "f-compound-angle",
        "f-small-angle",
        "f-straight-line"
      ]
    },
    {
      "id": "g-calculus",
      "title": "G2 — Calculus",
      "formulaIds": [
        "f-derivative-def",
        "f-power-rule",
        "f-product-chain",
        "f-std-derivatives",
        "f-std-integrals",
        "f-definite-integral",
        "f-average-value"
      ]
    },
    {
      "id": "g-vector-algebra",
      "title": "G3 — Vector addition and components",
      "formulaIds": [
        "f-unit-vector",
        "f-resultant",
        "f-resultant-direction",
        "f-difference",
        "f-components",
        "f-magnitude-3d",
        "f-direction-cosines"
      ]
    },
    {
      "id": "g-products",
      "title": "G4 — Products of vectors and equilibrium",
      "formulaIds": [
        "f-dot",
        "f-dot-components",
        "f-projection",
        "f-cross",
        "f-cross-components",
        "f-area-cross",
        "f-lami"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-binomial-approx",
    "f-radian",
    "f-compound-angle",
    "f-small-angle",
    "f-straight-line",
    "f-power-rule",
    "f-product-chain",
    "f-std-derivatives"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Classify as scalar or vector, giving a reason for each: (a) electric current, (b) angular velocity, (c) work, (d) momentum.",
      "steps": [
        "Given: four physical quantities",
        "Required: scalar or vector for each",
        "Principle: A vector needs magnitude, direction AND triangle-law addition. — Direction alone does not make a quantity a vector; the addition rule decides.",
        "(a) Currents meeting at a junction add algebraically (Kirchhoff), not by the triangle law → scalar.",
        "(b) Angular velocity has an axis direction (right-hand rule) and adds vectorially → vector.",
        "(c) Work = F⃗·s⃗ is a dot product → scalar.",
        "(d) Momentum = m v⃗ (scalar × vector) → vector.",
        "Trap: Calling current a vector because it 'flows in a direction'."
      ],
      "answer": "(a) scalar, (b) vector, (c) scalar, (d) vector",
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
      "problem": "Two forces of 5 N and 12 N act at a point. Which of these can be their resultant: 6 N, 7 N, 13 N, 18 N?",
      "steps": [
        "Given: A = 5 N; B = 12 N",
        "Required: possible values of R",
        "Principle: |A − B| ≤ R ≤ A + B for any angle. — R varies continuously from the antiparallel to the parallel case.",
        "Minimum R = 12 − 5 = 7 N (θ = 180°).",
        "Maximum R = 12 + 5 = 17 N (θ = 0).",
        "So 7 N and 13 N are possible; 6 N and 18 N are not.",
        "Alternative: 13 N occurs at θ = 90° since √(25 + 144) = 13.",
        "Trap: Thinking the minimum is zero for unequal vectors."
      ],
      "answer": "7 N and 13 N only",
      "answerUnit": "N",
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
      "problem": "For A⃗ = 2î − 3ĵ + 6k̂, find |A⃗|, the unit vector Â and the cosine of the angle A⃗ makes with the z-axis.",
      "steps": [
        "Given: Aₓ = 2, A_y = −3, A_z = 6",
        "Required: |A⃗|, Â, cos γ",
        "Principle: |A⃗| = √(ΣAᵢ²); Â = A⃗/A; n = A_z/A. — Definitions of magnitude and direction cosines.",
        "|A⃗| = √(4 + 9 + 36) = √49 = 7.",
        "Â = (2î − 3ĵ + 6k̂)/7.",
        "cos γ = 6/7 ≈ 0.857.",
        "Trap: Dividing only one component by the magnitude."
      ],
      "answer": "|A⃗| = 7; Â = (2î − 3ĵ + 6k̂)/7; cos γ = 6/7",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-magnitude-3d",
        "f-unit-vector",
        "f-direction-cosines"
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
      "problem": "Forces of 3 N and 5 N act at a point with 60° between them. Find the magnitude of the resultant and its angle with the 3 N force.",
      "steps": [
        "Given: A = 3 N; B = 5 N; θ = 60°",
        "Required: R and α",
        "Principle: Parallelogram law: R² = A² + B² + 2AB cos θ; tan α = B sin θ/(A + B cos θ). — Two vectors with a known angle between them.",
        "R² = 9 + 25 + 2·3·5·½ = 49 ⇒ R = 7 N.",
        "tan α = 5 sin 60°/(3 + 5 cos 60°) = 4.330/5.5 = 0.787.",
        "α = tan⁻¹(0.787) ≈ 38.2°.",
        "Alternative: Components: Rₓ = 3 + 2.5 = 5.5, R_y = 4.33 ⇒ R = √(30.25 + 18.75) = 7.",
        "Trap: Measuring α from the 5 N force while using this formula."
      ],
      "answer": "R = 7 N at about 38° to the 3 N force",
      "answerUnit": "N",
      "formulaRefs": [
        "f-resultant",
        "f-resultant-direction"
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
      "problem": "Estimate sin 3° using the small-angle approximation and find the percentage error compared with the exact value 0.052 336.",
      "steps": [
        "Given: θ = 3°",
        "Required: approximate sin θ and error",
        "Principle: sin θ ≈ θ for θ ≪ 1 in radians. — 3° is small.",
        "θ = 3 × π/180 = 0.052 360 rad.",
        "sin 3° ≈ 0.052 360.",
        "Error = (0.052 360 − 0.052 336)/0.052 336 ≈ 0.046 %.",
        "Trap: Writing sin 3° ≈ 3."
      ],
      "answer": "sin 3° ≈ 0.0524, error ≈ 0.05 %",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-small-angle",
        "f-radian"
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
      "problem": "A particle's position is x(t) = 2t³ − 9t² + 12t + 1 (x in m, t in s). Find its velocity and acceleration at t = 3 s, and the times at which it is momentarily at rest.",
      "steps": [
        "Given: x(t) = 2t³ − 9t² + 12t + 1",
        "Required: v(3), a(3), times when v = 0",
        "Principle: v = dx/dt, a = dv/dt. — Instantaneous rates are derivatives.",
        "v = 6t² − 18t + 12 m s⁻¹; v(3) = 54 − 54 + 12 = 12 m s⁻¹.",
        "a = 12t − 18 m s⁻²; a(3) = 18 m s⁻².",
        "v = 0 ⇒ t² − 3t + 2 = 0 ⇒ t = 1 s or 2 s.",
        "Trap: Substituting t into x and dividing by t to get velocity (that is average velocity from the origin, not instantaneous)."
      ],
      "answer": "v = 12 m s⁻¹, a = 18 m s⁻², at rest at t = 1 s and t = 2 s",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-power-rule",
        "f-quadratic-roots"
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
      "problem": "A force F⃗ = (3î + 4ĵ − 5k̂) N moves a body through s⃗ = (2î − ĵ + 2k̂) m. Find the work done and the angle between F⃗ and s⃗.",
      "steps": [
        "Given: F⃗ = 3î + 4ĵ − 5k̂ N; s⃗ = 2î − ĵ + 2k̂ m",
        "Required: W, θ",
        "Principle: W = F⃗·s⃗; cos θ = F⃗·s⃗/(Fs). — Work is the scalar product.",
        "F⃗·s⃗ = 6 − 4 − 10 = −8 J.",
        "F = √(9 + 16 + 25) = √50 = 7.071 N; s = √(4 + 1 + 4) = 3 m.",
        "cos θ = −8/(7.071 × 3) = −0.377 ⇒ θ ≈ 112°.",
        "Trap: Dropping the negative sign: negative work means the force opposes the displacement (θ > 90°)."
      ],
      "answer": "W = −8 J; θ ≈ 112°",
      "answerUnit": "J",
      "formulaRefs": [
        "f-dot-components"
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
      "problem": "Find the area of the triangle with vertices A(1, 0, 0), B(0, 2, 0) and C(0, 0, 3) (coordinates in m).",
      "steps": [
        "Given: A(1, 0, 0), B(0, 2, 0), C(0, 0, 3)",
        "Required: area of triangle ABC",
        "Principle: Area = ½|AB⃗ × AC⃗|. — Cross-product magnitude is the parallelogram area.",
        "AB⃗ = −î + 2ĵ, AC⃗ = −î + 3k̂.",
        "AB⃗ × AC⃗ = (2·3 − 0·0)î + (0·(−1) − (−1)·3)ĵ + ((−1)·0 − 2·(−1))k̂ = 6î + 3ĵ + 2k̂.",
        "|…| = √(36 + 9 + 4) = 7 ⇒ area = 3.5 m².",
        "Trap: Forgetting the factor ½ for a triangle."
      ],
      "answer": "3.5 m²",
      "answerUnit": "m²",
      "formulaRefs": [
        "f-cross-components",
        "f-area-cross"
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
      "problem": "A 4.0 kg box rests on a frictionless ramp inclined at 30°. Using g = 9.8 m s⁻², find the components of its weight along and perpendicular to the ramp.",
      "steps": [
        "Given: m = 4.0 kg; θ = 30°; g = 9.8 m s⁻²",
        "Required: mg sin θ, mg cos θ",
        "Principle: Resolve along axes parallel and perpendicular to the incline. — Motion is along the incline; this choice leaves only one unknown direction.",
        "mg = 39.2 N.",
        "Along the ramp: mg sin 30° = 19.6 N (down the slope).",
        "Perpendicular: mg cos 30° = 33.9 N (into the ramp).",
        "Trap: Swapping sin and cos; check θ → 0 gives no component along a flat floor."
      ],
      "answer": "19.6 N along, 33.9 N perpendicular",
      "answerUnit": "N",
      "formulaRefs": [
        "f-components"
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
      "problem": "A particle's velocity is v(t) = 3t² − 2t (m s⁻¹). Find the displacement between t = 1 s and t = 3 s, and the average velocity over that interval.",
      "steps": [
        "Given: v = 3t² − 2t",
        "Required: Δx and v̄ on [1, 3] s",
        "Principle: Δx = ∫v dt; v̄ = Δx/Δt. — Displacement is the area under v–t.",
        "∫(3t² − 2t) dt = t³ − t².",
        "Δx = (27 − 9) − (1 − 1) = 18 m.",
        "v̄ = 18/2 = 9 m s⁻¹.",
        "Alternative: (v(1) + v(3))/2 = (1 + 21)/2 = 11 m s⁻¹ is WRONG here because the acceleration is not constant.",
        "Trap: Averaging the end velocities for non-uniform acceleration."
      ],
      "answer": "Δx = 18 m, v̄ = 9 m s⁻¹",
      "answerUnit": "m",
      "formulaRefs": [
        "f-std-integrals",
        "f-definite-integral",
        "f-average-value"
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
      "problem": "A 60 N weight hangs from a ring held by two strings making 30° and 60° with the horizontal on either side. Find the tensions.",
      "steps": [
        "Given: W = 60 N; strings at 30° and 60° to the horizontal",
        "Required: T₁ (30° string), T₂ (60° string)",
        "Principle: Lami's theorem. — Exactly three concurrent forces in equilibrium.",
        "The strings point at 150° and 60° from +x (T₁ on the left, T₂ on the right); the weight at 270°.",
        "Angles between the force directions (each ≤ 180°): T₂ and W: 150°; W and T₁: 120°; T₁ and T₂: 90° (they add to 360°).",
        "T₁/sin 150° = T₂/sin 120° = 60/sin 90°.",
        "T₁ = 60 × 0.5 = 30 N; T₂ = 60 × 0.866 = 52.0 N.",
        "Alternative: Components: T₁cos30 = T₂cos60 and T₁sin30 + T₂sin60 = 60 give the same result.",
        "Trap: The steeper string carries the larger tension; using the adjacent angle gives the tensions swapped."
      ],
      "answer": "T₁ = 30 N (30° string), T₂ ≈ 52 N (60° string)",
      "answerUnit": "N",
      "formulaRefs": [
        "f-lami"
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
      "problem": "The horizontal range of a projectile is R(θ) = (u²/g) sin 2θ. Show by calculus that R is maximum at 45° and find R_max for u = 20 m s⁻¹, g = 10 m s⁻².",
      "steps": [
        "Given: R(θ) = (u²/g) sin 2θ; u = 20 m s⁻¹; g = 10 m s⁻²",
        "Required: θ for maximum R, R_max",
        "Principle: dR/dθ = 0 and d²R/dθ² < 0 at a maximum. — Optimisation of a smooth function.",
        "dR/dθ = (2u²/g) cos 2θ = 0 ⇒ 2θ = 90° ⇒ θ = 45°.",
        "d²R/dθ² = −(4u²/g) sin 2θ < 0 at 45° → maximum.",
        "R_max = u²/g = 400/10 = 40 m.",
        "Trap: Forgetting the chain-rule factor 2 in d(sin 2θ)/dθ = 2 cos 2θ. Here it does not change θ = 45° or the sign of d²R/dθ², but it halves the value of dR/dθ whenever the rate itself is needed."
      ],
      "answer": "θ = 45°, R_max = 40 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-std-derivatives",
        "f-product-chain"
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
      "problem": "g at height h is g(h) = g₀ R²/(R + h)². Use the binomial approximation to find the height at which g falls by 1 %. Take R = 6400 km.",
      "steps": [
        "Given: g(h) = g₀(1 + h/R)⁻²; R = 6400 km; fractional fall 0.01",
        "Required: h",
        "Principle: (1 + x)ⁿ ≈ 1 + nx for x ≪ 1. — h ≪ R is expected for a 1 % change.",
        "g(h) ≈ g₀(1 − 2h/R).",
        "Fractional fall 2h/R = 0.01 ⇒ h = 0.005 R.",
        "h = 0.005 × 6400 km = 32 km (h/R = 0.005 ≪ 1, so the approximation is justified).",
        "Alternative: Exact: (1 + h/R)² = 1/0.99 ⇒ h = R(1/√0.99 − 1) = 32.24 km — the binomial estimate is lower by about 0.75 %.",
        "Trap: Using n = +2 instead of −2."
      ],
      "answer": "h ≈ 32 km",
      "answerUnit": "m",
      "formulaRefs": [
        "f-binomial-approx"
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
      "problem": "A car moving at a constant speed of 20 m s⁻¹ goes round a bend, turning through 60° in 4.0 s. Find the magnitude of the change in velocity and of the average acceleration.",
      "steps": [
        "Given: v = 20 m s⁻¹; turn θ = 60°; Δt = 4.0 s",
        "Required: |Δv⃗|, |a⃗_avg|",
        "Principle: |v⃗₂ − v⃗₁| = 2v sin(θ/2) for equal magnitudes. — Velocity is a vector; equal speeds can still differ.",
        "|Δv⃗| = 2 × 20 × sin 30° = 20 m s⁻¹.",
        "|a⃗_avg| = |Δv⃗|/Δt = 20/4.0 = 5.0 m s⁻².",
        "Trap: Saying Δv = 0 because the speed did not change."
      ],
      "answer": "|Δv⃗| = 20 m s⁻¹; average acceleration 5.0 m s⁻²",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-difference"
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
      "problem": "Two vectors satisfy |A⃗ × B⃗| = √3 (A⃗·B⃗), with A = 4 and B = 3 (arbitrary units). Find the angle between them and |A⃗ + B⃗|.",
      "steps": [
        "Given: AB sin θ = √3 AB cos θ; A = 4, B = 3",
        "Required: θ and |A⃗ + B⃗|",
        "Principle: tan θ = |A⃗ × B⃗|/(A⃗·B⃗); resultant formula. — Ratio of the two products isolates the angle.",
        "tan θ = √3 and A⃗·B⃗ > 0 (it equals a positive magnitude ÷ √3) ⇒ θ = 60°.",
        "|A⃗ + B⃗|² = 16 + 9 + 2·4·3·½ = 37.",
        "|A⃗ + B⃗| = √37 ≈ 6.08.",
        "Trap: Ignoring the sign information: if A⃗·B⃗ were negative, θ would be 120°."
      ],
      "answer": "θ = 60°, |A⃗ + B⃗| = √37 ≈ 6.08",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-dot",
        "f-cross",
        "f-resultant"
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
      "problem": "A force F⃗ = (2xy î + x² ĵ) N (x, y in m) acts on a particle that moves from the origin to the point (2, 3) m along the straight line y = 1.5x. Find the work done. Then show the answer is the same along the path y = 0.75x², and explain why.",
      "steps": [
        "Given: F⃗ = 2xy î + x² ĵ; path y = 1.5x from (0,0) to (2,3)",
        "Required: W along both paths",
        "Principle: W = ∫F⃗·dr⃗ = ∫(Fₓ dx + F_y dy). — Force varies with position: integrate along the path.",
        "Along y = 1.5x: dy = 1.5 dx. Fₓ dx + F_y dy = 2x(1.5x) dx + x²(1.5 dx) = 4.5x² dx.",
        "W = ∫₀² 4.5x² dx = 1.5x³ |₀² = 12 J.",
        "Along y = 0.75x²: dy = 1.5x dx. Integrand = 2x(0.75x²) dx + x²(1.5x) dx = 3x³ dx ⇒ W = ¾x⁴ |₀² = 12 J.",
        "Both equal x²y evaluated at the end points (2² × 3 = 12): F⃗ is the gradient of the function φ = x²y (∂φ/∂x = 2xy, ∂φ/∂y = x²), i.e. F⃗ = −∇U with potential energy U = −x²y, so the work is path-independent — the hallmark of a conservative force.",
        "Alternative: Directly: W = φ(2, 3) − φ(0, 0) with φ = x²y.",
        "Trap: Treating y as a constant while integrating over x; on a path, y depends on x."
      ],
      "answer": "W = 12 J along both paths",
      "answerUnit": "J",
      "formulaRefs": [
        "f-std-integrals",
        "f-definite-integral"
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
      "problem": "Ship A is 10 km due west of ship B. A sails east at 30 km h⁻¹ while B sails north at 40 km h⁻¹ (both start at the same instant). Find the minimum distance between them and when it occurs.",
      "steps": [
        "Given: initial separation 10 km (A west of B); v_A = 30 km h⁻¹ east; v_B = 40 km h⁻¹ north",
        "Required: d_min and t",
        "Principle: Minimise d² = (separation along x)² + (separation along y)² using d(d²)/dt = 0. — Minimising d² avoids the square root and gives the same t.",
        "Place B at the origin initially and A at (−10, 0). At time t: A = (−10 + 30t, 0), B = (0, 40t).",
        "d² = (10 − 30t)² + (40t)² = 100 − 600t + 2500t².",
        "d(d²)/dt = −600 + 5000t = 0 ⇒ t = 0.12 h = 7.2 min.",
        "d²_min = 100 − 72 + 36 = 64 ⇒ d_min = 8 km.",
        "Alternative: Relative velocity of A w.r.t. B is (30, −40) km h⁻¹ (speed 50); the minimum distance is the perpendicular from B to A's relative path: 10 × sin(angle) = 10 × 40/50 = 8 km.",
        "Trap: Setting d itself to zero; the ships never meet."
      ],
      "answer": "d_min = 8 km at t = 0.12 h (7.2 min)",
      "answerUnit": "m",
      "formulaRefs": [
        "f-power-rule"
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
      "question": "Which of the following is a vector quantity?",
      "options": [
        "Impulse",
        "Electric current",
        "Speed",
        "Work"
      ],
      "correctIndex": 0,
      "solution": "Impulse = change in momentum = F⃗Δt, which has direction and adds by the triangle law. Speed and work are scalars; current has a sense along a wire but adds algebraically at junctions, so it is a scalar.",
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
      "question": "Two forces, each of magnitude F, act at a point with an angle of 120° between them. The magnitude of their resultant is",
      "options": [
        "F/2",
        "F",
        "2F",
        "√3 F"
      ],
      "correctIndex": 1,
      "solution": "For equal magnitudes R = 2F cos(θ/2) = 2F cos 60° = F. (Check: R² = F² + F² + 2F² cos 120° = F².)",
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
      "question": "A vector of magnitude 10 units makes an angle of 30° with the +x axis in the xy-plane. Its y-component is",
      "options": [
        "10 units",
        "0.5 units",
        "5 units",
        "8.66 units"
      ],
      "correctIndex": 2,
      "solution": "A_y = A sin θ = 10 × sin 30° = 5 units. (8.66 is the x-component, A cos 30°.)",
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
      "question": "The scalar product (2î + 3ĵ)·(4î − ĵ) equals",
      "options": [
        "11",
        "8",
        "−3",
        "5"
      ],
      "correctIndex": 3,
      "solution": "Multiply like components and add: (2)(4) + (3)(−1) = 8 − 3 = 5.",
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
      "question": "Statement I: î × ĵ = k̂.\nStatement II: ĵ × î = k̂.\nChoose the correct option.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "In a right-handed system the cyclic order î → ĵ → k̂ gives î × ĵ = +k̂. Reversing the order reverses the sign: ĵ × î = −k̂. So I is true and II is false.",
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
      "question": "For what value of a are the vectors 2î + aĵ + k̂ and 3î − 2ĵ + 4k̂ perpendicular?",
      "options": [
        "3",
        "5",
        "−5",
        "2"
      ],
      "correctIndex": 1,
      "solution": "Perpendicular ⇔ dot product zero: 2·3 + a(−2) + 1·4 = 0 ⇒ 10 − 2a = 0 ⇒ a = 5.",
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
      "question": "The unit vector along 3î + 4ĵ is",
      "options": [
        "(3î + 4ĵ)/25",
        "3î/5 − 4ĵ/5",
        "(3î + 4ĵ)/5",
        "(3î + 4ĵ)/7"
      ],
      "correctIndex": 2,
      "solution": "|3î + 4ĵ| = √(9 + 16) = 5, so the unit vector is (3î + 4ĵ)/5 = 0.6î + 0.8ĵ. The option 3î/5 − 4ĵ/5 has the wrong sign on ĵ.",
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
      "question": "Assertion (A): The magnitude of the resultant of two vectors can be smaller than the magnitude of either vector.\n\nReason (R): R = √(A² + B² + 2AB cos θ), and cos θ is negative for obtuse angles.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Both are true. With an obtuse angle the 2AB cos θ term is negative and can make R smaller than both A and B (e.g. A = B, θ = 150° gives R ≈ 0.52A). The reason is exactly why the assertion holds.",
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
      "question": "The velocity–time graph of a body is a straight line from (0 s, 4 m s⁻¹) to (5 s, 14 m s⁻¹). The displacement in these 5 s is",
      "options": [
        "45 m",
        "70 m",
        "50 m",
        "35 m"
      ],
      "correctIndex": 0,
      "solution": "Displacement = area under the v–t graph = area of a trapezium = ½(4 + 14) × 5 = 45 m. (70 m would be 14 × 5, ignoring that the body started slower.)",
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
      "question": "The magnitude of (î + ĵ) × (î − ĵ) is",
      "options": [
        "√2",
        "1",
        "2",
        "0"
      ],
      "correctIndex": 2,
      "solution": "(î + ĵ) × (î − ĵ) = î×î − î×ĵ + ĵ×î − ĵ×ĵ = 0 − k̂ − k̂ − 0 = −2k̂. Magnitude 2. Check: the vectors are perpendicular, each of length √2, so |product| = √2 × √2 × sin 90° = 2.",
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
      "question": "The position of a particle is x = 5 sin 2t (x in m, t in s). Its maximum speed is",
      "options": [
        "20 m s⁻¹",
        "10 m s⁻¹",
        "5 m s⁻¹",
        "2.5 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "v = dx/dt = 10 cos 2t (chain rule: derivative of the inside, 2t, is 2). The maximum of |cos| is 1, so v_max = 10 m s⁻¹.",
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
      "question": "The value of ∫₀^π sin x dx is",
      "options": [
        "2",
        "0",
        "1",
        "π"
      ],
      "correctIndex": 0,
      "solution": "∫ sin x dx = −cos x. Evaluate: (−cos π) − (−cos 0) = 1 + 1 = 2. (0 would be the answer over a full period 0 to 2π.)",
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
      "question": "A 100 N weight hangs from two strings, each making 60° with the vertical. The tension in each string is",
      "options": [
        "50 N",
        "57.7 N",
        "200 N",
        "100 N"
      ],
      "correctIndex": 3,
      "solution": "Vertical balance: 2T cos 60° = 100 ⇒ T = 100 N. (Lami: the strings are 120° apart, and each makes 120° with the weight, so all three forces are equal.)",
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
      "question": "Using the binomial approximation, (1.02)⁵ is closest to",
      "options": [
        "1.02",
        "1.25",
        "1.10",
        "1.01"
      ],
      "correctIndex": 2,
      "solution": "(1 + x)ⁿ ≈ 1 + nx = 1 + 5(0.02) = 1.10. (Exact value 1.104 — the approximation is good because x = 0.02 ≪ 1.)",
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
      "question": "The angle between A⃗ = î + ĵ and B⃗ = î is",
      "options": [
        "90°",
        "45°",
        "30°",
        "60°"
      ],
      "correctIndex": 1,
      "solution": "cos θ = A⃗·B⃗/(AB) = 1/(√2 × 1) = 1/√2 ⇒ θ = 45°.",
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
      "question": "A force acting on a body along x rises linearly from 0 at x = 0 to 20 N at x = 4 m and then stays at 20 N up to x = 6 m. The work done by the force from x = 0 to x = 6 m is",
      "options": [
        "80 J",
        "120 J",
        "40 J",
        "60 J"
      ],
      "correctIndex": 0,
      "solution": "Work = area under F–x = triangle ½ × 4 × 20 = 40 J plus rectangle 2 × 20 = 40 J, total 80 J. (Multi-concept: graph area + work.)",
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
      "question": "An angle of 90° expressed in radians is",
      "options": [
        "π/2",
        "π",
        "π/4",
        "2π"
      ],
      "correctIndex": 0,
      "solution": "π rad = 180°, so 90° = π/2 rad.",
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
      "question": "Which pair of vectors has a zero scalar product?",
      "options": [
        "ĵ and −ĵ",
        "î and k̂",
        "î and î",
        "î + ĵ and î"
      ],
      "correctIndex": 1,
      "solution": "î and k̂ are perpendicular, so î·k̂ = cos 90° = 0. The others give 1, 1 and −1.",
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
      "question": "The magnitude of î + ĵ + k̂ is",
      "options": [
        "1",
        "√2",
        "√3",
        "3"
      ],
      "correctIndex": 2,
      "solution": "|î + ĵ + k̂| = √(1² + 1² + 1²) = √3.",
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
      "question": "Two unit vectors have a sum that is also a unit vector. The angle between them is",
      "options": [
        "60°",
        "90°",
        "45°",
        "120°"
      ],
      "correctIndex": 3,
      "solution": "For equal magnitudes R = 2 cos(θ/2). R = 1 ⇒ cos(θ/2) = ½ ⇒ θ/2 = 60° ⇒ θ = 120°.",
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
      "id": "xp-p17",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "If |A⃗ + B⃗| = |A⃗ − B⃗| for non-zero vectors, the angle between A⃗ and B⃗ is",
      "options": [
        "0°",
        "180°",
        "45°",
        "90°"
      ],
      "correctIndex": 3,
      "solution": "Square both sides: A² + B² + 2A⃗·B⃗ = A² + B² − 2A⃗·B⃗ ⇒ A⃗·B⃗ = 0 ⇒ θ = 90°.",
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
      "id": "xp-p19",
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Three forces act at a point: 10 N due east, 10 N due north and 10√2 N towards the south-west. The magnitude of their resultant is",
      "options": [
        "20 N",
        "0",
        "10 N",
        "10√2 N"
      ],
      "correctIndex": 1,
      "solution": "South-west at 10√2 N has components 10 N west and 10 N south. East–west: 10 − 10 = 0; north–south: 10 − 10 = 0. Resultant = 0 (the three forces form a closed triangle).",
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
      "id": "xp-p21",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The diagonals of a parallelogram are d⃗₁ = 3î + ĵ − 2k̂ and d⃗₂ = î − 3ĵ + 4k̂. Its area is",
      "options": [
        "5√2",
        "15",
        "5√3",
        "10√3"
      ],
      "correctIndex": 2,
      "solution": "Area = ½|d⃗₁ × d⃗₂|. d⃗₁ × d⃗₂ = (1·4 − (−2)(−3))î + ((−2)(1) − 3·4)ĵ + (3(−3) − 1·1)k̂ = −2î − 14ĵ − 10k̂. Magnitude √(4 + 196 + 100) = √300 = 10√3. Area = 5√3 ≈ 8.66.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): The scalar product of two vectors can be negative.\n\nReason (R): The magnitude of a vector is never negative.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "Both statements are true. A⃗·B⃗ = AB cos θ is negative for obtuse θ — the sign comes from cos θ, not from the magnitudes. The reason is true but does not explain the assertion (it would, if anything, suggest the opposite).",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: d(e^(−2x))/dx = −2e^(−2x).\nStatement II: ∫ e^(−2x) dx = −2e^(−2x) + C.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "I: chain rule gives the factor −2 — true. II: integrating divides by the factor: ∫e^(−2x)dx = −½e^(−2x) + C, so II is false. (Differentiate −2e^(−2x) to check: you get 4e^(−2x), not e^(−2x).)",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Using the small-angle approximation, tan 0.5° is approximately",
      "options": [
        "0.873",
        "0.00873",
        "0.5",
        "0.0873"
      ],
      "correctIndex": 1,
      "solution": "Convert to radians: 0.5 × π/180 = 0.008 73 rad; for small angles tan θ ≈ θ (in radians).",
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
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The position–time graph of a particle is the parabola x = 2t² (x in m, t in s). The slope of the tangent to the graph at t = 3 s is",
      "options": [
        "6 m s⁻¹",
        "4 m s⁻¹",
        "12 m s⁻¹",
        "18 m s⁻¹"
      ],
      "correctIndex": 2,
      "solution": "The slope of an x–t graph is the instantaneous velocity dx/dt = 4t = 12 m s⁻¹ at t = 3 s. (18 is the value of x at t = 3 s, not the slope; 6 m s⁻¹ is the average velocity over 0–3 s.)",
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
      "number": 8,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The velocity of a particle is v⃗ = (2t î + 3t² ĵ) m s⁻¹. The magnitude of its acceleration at t = 1 s is",
      "options": [
        "6.32 m s⁻²",
        "6.0 m s⁻²",
        "2.0 m s⁻²",
        "8.0 m s⁻²"
      ],
      "correctIndex": 0,
      "solution": "a⃗ = dv⃗/dt = 2î + 6t ĵ; at t = 1 s, a⃗ = 2î + 6ĵ, |a⃗| = √(4 + 36) = √40 ≈ 6.32 m s⁻². Differentiate each component separately, then take the magnitude.",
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
      "number": 9,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A unit vector perpendicular to both î + ĵ and ĵ + k̂ is",
      "options": [
        "(î − ĵ − k̂)/√3",
        "(î + ĵ − k̂)/√3",
        "(î − ĵ + k̂)/√3",
        "(î + ĵ + k̂)/√3"
      ],
      "correctIndex": 2,
      "solution": "(î + ĵ) × (ĵ + k̂) = (1·1 − 0·1)î + (0·0 − 1·1)ĵ + (1·1 − 1·0)k̂ = î − ĵ + k̂, magnitude √3. Check: (î − ĵ + k̂)·(î + ĵ) = 0 and ·(ĵ + k̂) = 0. (Its negative is also a valid answer but is not offered.)",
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
      "number": 10,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The maximum value of y = x e^(−x) for x > 0 is",
      "options": [
        "0.368",
        "1",
        "2.718",
        "0.5"
      ],
      "correctIndex": 0,
      "solution": "dy/dx = e^(−x)(1 − x) = 0 ⇒ x = 1; d²y/dx² = e^(−x)(x − 2) < 0 at x = 1, a maximum. y(1) = 1/e ≈ 0.368.",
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
      "number": 11,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A 2.0 kg block rests on a floor with coefficient of friction 0.75. A force F pulls it at angle θ above the horizontal. The force needed to just start sliding is F = μmg/(cos θ + μ sin θ). Taking g = 10 m s⁻², the smallest such force (over all θ) is",
      "options": [
        "15 N",
        "9 N",
        "16 N",
        "12 N"
      ],
      "correctIndex": 3,
      "solution": "Minimise F ⇔ maximise cos θ + μ sin θ. Its maximum is √(1 + μ²) (at tan θ = μ, θ ≈ 37°). F_min = μmg/√(1 + μ²) = 0.75 × 20/1.25 = 12 N. (15 N is the horizontal pull, θ = 0.)",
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
      "number": 12,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): If a particle moves with constant speed, its acceleration is always perpendicular to its velocity (or zero).\n\nReason (R): d(v⃗·v⃗)/dt = 2 v⃗·a⃗.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Constant speed ⇒ v⃗·v⃗ = v² is constant ⇒ its derivative 2v⃗·a⃗ = 0 ⇒ a⃗ ⊥ v⃗ (or a⃗ = 0). The reason is true and is exactly the proof of the assertion.",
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
      "number": 13,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Statement I: A finite rotation of a rigid body about an axis is a vector quantity.\nStatement II: Angular velocity is a vector quantity.",
      "options": [
        "Both statements are false",
        "Statement I is false and Statement II is true",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 1,
      "solution": "Two finite rotations about different axes give different final orientations depending on their order, so they do not add commutatively by the triangle law: not a vector. Infinitesimal rotations do commute, so angular velocity (rate of rotation) is a vector.",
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
      "number": 14,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A displacement–time graph of the form y = A sin(ωt + φ) passes through y = A/2 at t = 0 and is increasing there. The phase φ (in the range −π to π) is",
      "options": [
        "5π/6",
        "π/3",
        "−π/6",
        "π/6"
      ],
      "correctIndex": 3,
      "solution": "y(0) = A sin φ = A/2 ⇒ φ = π/6 or 5π/6. Increasing means dy/dt = Aω cos φ > 0 ⇒ cos φ > 0 ⇒ φ = π/6. (5π/6 also gives A/2 but the graph would be falling.)",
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
      "text": "I can solve a quadratic and decide which root is physical.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can apply the binomial approximation after factoring out the large term.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can convert degrees ↔ radians and recall sin/cos of standard angles.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can use compound and double-angle formulas without sign errors.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can find slope, intercept and area of a physical graph with units.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can differentiate polynomials, sin, cos, eᵏˣ, ln x and use the chain rule.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can locate and classify maxima and minima.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can integrate standard functions and evaluate definite integrals.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can compute average values, including ⟨sin²⟩ = ½.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can tell scalars from vectors (including the current and rotation exceptions).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can derive and use R = √(A² + B² + 2AB cos θ) and its direction.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can resolve vectors, including weight on an incline, and add by components.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I can find magnitude, unit vector and direction cosines of a 3-D vector.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-14",
      "text": "I can compute dot products, angles and projections.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-15",
      "text": "I can compute cross products by determinant and use them for area and torque.",
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "rev-16",
      "text": "I can solve a three-force equilibrium with Lami's theorem and with components.",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11MechanicalPropertiesOfFluids: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-mechanical-properties-of-fluids",
  "cls": "11",
  "slug": "mechanical-properties-of-fluids",
  "title": "Mechanical Properties of Fluids",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 9 Mechanical Properties of Fluids (rationalised)",
    "neetUnit": "Unit 7 Properties of Solids and Liquids",
    "jeeMainUnit": "Unit 7 Properties of Solids and Liquids",
    "jeeAdvancedArea": "Mechanics — pressure in a fluid, Pascal's law, buoyancy, surface energy and surface tension, capillary rise, viscosity, Stokes' law, terminal velocity, streamline flow, continuity, Bernoulli's theorem and applications",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Liquids and gases flow: they cannot resist a steady shear. This chapter treats fluids at rest — pressure and its variation with depth, Pascal's law and hydraulic machines, buoyancy — and fluids in motion: streamline flow, the equation of continuity and Bernoulli's principle, with applications from Torricelli's efflux to the venturi meter and aerodynamic lift. It then turns to the internal friction of real fluids (viscosity, Stokes' law, terminal velocity, Reynolds number) and to the properties of liquid surfaces (surface tension, surface energy, excess pressure in drops and bubbles, contact angle and capillary rise).",
    "learningOutcomes": [
      "Define pressure and derive its variation with depth; distinguish absolute and gauge pressure.",
      "State Pascal's law and analyse hydraulic machines.",
      "Apply Archimedes' principle to floating and submerged bodies.",
      "Use the equation of continuity and Bernoulli's equation, and derive Torricelli's law.",
      "Explain applications: venturi meter, dynamic lift, atomiser.",
      "Define viscosity; use Stokes' law to obtain terminal velocity; interpret Reynolds number.",
      "Define surface tension and surface energy; derive excess pressure in drops and bubbles.",
      "Explain contact angle and derive the capillary rise formula."
    ],
    "provenance": {
      "origin": "original",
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
      "title": "Fluids at Rest",
      "sectionIds": [
        "pressure",
        "pressure-depth",
        "pascal",
        "buoyancy"
      ]
    },
    {
      "id": "part-dynamics",
      "title": "Fluids in Motion",
      "sectionIds": [
        "continuity",
        "bernoulli",
        "bernoulli-applications",
        "viscosity",
        "stokes-terminal",
        "reynolds"
      ]
    },
    {
      "id": "part-surface",
      "title": "Surface Tension",
      "sectionIds": [
        "surface-tension",
        "excess-pressure",
        "capillarity"
      ]
    }
  ],
  "notes": [
    {
      "id": "pressure",
      "heading": "Pressure",
      "body": "A fluid at rest exerts a force perpendicular to any surface in contact with it — it cannot exert a tangential force without flowing. The pressure at a point is the normal force per unit area on a small surface there:\n\n  p = F/A  (unit pascal, Pa = N m⁻²; dimensions M L⁻¹ T⁻²).\n\nOther units: 1 atm = 1.013 × 10⁵ Pa; 1 bar = 10⁵ Pa; 1 torr = 1 mm of mercury ≈ 133 Pa.\n\nPressure is a scalar: at a given point in a fluid at rest it is the same in all directions. This is why a small submerged plate feels the same pressure however it is oriented.\n\nDensity ρ = m/V. Liquids are nearly incompressible, so ρ is practically constant with depth; gases are compressible.",
      "points": [
        "p = F/A acting normally; scalar, same in all directions at a point.",
        "1 atm = 1.013 × 10⁵ Pa = 760 mm Hg.",
        "Liquids: ρ nearly constant."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "pressure-depth",
      "heading": "Variation of pressure with depth",
      "body": "Consider a vertical cylinder of liquid of cross-section A and height h. For it to be in equilibrium, the upward force on its base must balance the downward force on its top plus its weight:\n\n  pA = p₀A + ρAhg  ⇒  p = p₀ + ρgh.\n\nPressure increases linearly with depth and is the same at all points at the same depth in a connected body of liquid at rest — whatever the shape of the container (the hydrostatic paradox).\n\nAbsolute and gauge pressure. p is the absolute pressure; p − p_atm = ρgh is the gauge pressure, which tyre gauges and blood-pressure monitors read.\n\nBarometer and manometer. A mercury barometer supports a column of height h with vacuum above it: p_atm = ρ_Hg g h ≈ 13 600 × 9.8 × 0.76 ≈ 1.01 × 10⁵ Pa. An open-tube manometer measures a gauge pressure as the difference in levels of a liquid in a U-tube.\n\nAccelerating containers. In a container accelerating upward at a, the effective gravity is g + a, so p = p₀ + ρ(g + a)h. If it accelerates horizontally at a, the free surface tilts at tan θ = a/g.\n\nDerivation — Pressure at depth h\n1. Take a vertical cylinder of liquid, cross-section A, top at the surface (pressure p₀) and base at depth h (pressure p).\n2. Horizontal forces on its curved surface cancel by symmetry.\n3. Vertical equilibrium: pA − p₀A − mg = 0, with m = ρAh.\n4. Hence p = p₀ + ρgh.\nResult: p = p₀ + ρgh; gauge pressure ρgh.",
      "points": [
        "p = p₀ + ρgh; same at equal depths (shape irrelevant).",
        "Gauge = absolute − atmospheric.",
        "Barometer: p_atm = ρgh (≈ 76 cm Hg).",
        "Accelerating up: g → g + a; horizontally: surface tilts, tan θ = a/g."
      ],
      "figures": [
        {
          "id": "fig-d01-pressure-depth",
          "src": "/content/c11-mechanical-properties-of-fluids/D01-pressure-depth.svg",
          "alt": "Left: an open tank of liquid with a point at depth h below the surface; the atmosphere presses on the surface with p₀. Right: a graph of pressure p against depth h, a straight line starting at p₀ when h = 0 with slope ρg.",
          "provenance": {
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
        "f-pressure-depth"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "pascal",
      "heading": "Pascal's law and hydraulic machines",
      "body": "Pascal's law: a change in pressure applied to an enclosed incompressible fluid is transmitted undiminished to every part of the fluid and the walls of its container.\n\nHydraulic lift. Two pistons of areas A₁ (small) and A₂ (large) close a fluid-filled system. A force F₁ on the small piston raises the pressure by F₁/A₁ everywhere, so the large piston feels\n\n  F₂ = F₁ A₂/A₁.\n\nThe force is multiplied, but energy is not created: the fluid volume is conserved, so the small piston moves a distance d₁ = d₂A₂/A₁, and F₁d₁ = F₂d₂.\n\nHydraulic brakes in vehicles work the same way: a modest push on the pedal is transmitted through brake fluid to larger pistons at each wheel.",
      "points": [
        "Applied pressure transmitted undiminished.",
        "F₂/F₁ = A₂/A₁ (same level).",
        "Work in = work out: d₁/d₂ = A₂/A₁."
      ],
      "figures": [
        {
          "id": "fig-d02-hydraulic-lift",
          "src": "/content/c11-mechanical-properties-of-fluids/D02-hydraulic-lift.svg",
          "alt": "A hydraulic lift: a narrow cylinder with a small piston of area A₁ and a wide cylinder with a large piston of area A₂ are joined at the bottom and filled with liquid. A small downward force F₁ on the small piston produces a large upward force F₂ = F₁A₂/A₁ on the large piston, which supports a load.",
          "provenance": {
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
        "f-pascal-hydraulic"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "buoyancy",
      "heading": "Buoyancy and Archimedes' principle",
      "body": "A body immersed in a fluid experiences an upward force because the pressure on its lower surface exceeds that on its upper surface. Archimedes' principle: the buoyant force equals the weight of the fluid displaced,\n\n  F_B = ρ_f V_sub g,\n\nacting at the centre of buoyancy (the centroid of the displaced volume).\n\nApparent weight. A body of density ρ fully immersed weighs W_app = W(1 − ρ_f/ρ). The loss of weight equals the weight of the fluid displaced; comparing W and W_app gives the body's relative density: ρ/ρ_water = W/(W − W_app).\n\nFloating. A body floats when its weight equals the buoyant force on its submerged part: ρV = ρ_f V_sub, so the fraction submerged is V_sub/V = ρ/ρ_f. Ice (ρ ≈ 917 kg m⁻³) floats with about 92% of its volume under fresh water.\n\nStability. A floating body is stable if, when tilted, the buoyant force produces a restoring torque — the centre of gravity should be low (ships carry ballast).\n\nIn accelerating frames. In a lift accelerating upward at a, both weight and buoyancy scale with (g + a), so the fraction submerged of a floating body is unchanged.",
      "points": [
        "F_B = ρ_f V_sub g (weight of displaced fluid).",
        "Floating: V_sub/V = ρ_body/ρ_fluid.",
        "Apparent weight W(1 − ρ_f/ρ); relative density = W/(loss of weight).",
        "Fraction submerged unchanged in an accelerating lift."
      ],
      "figures": [
        {
          "id": "fig-d03-buoyancy",
          "src": "/content/c11-mechanical-properties-of-fluids/D03-buoyancy.svg",
          "alt": "Left: a block fully immersed in a liquid, with small downward pressure arrows on its top face and larger upward pressure arrows on its bottom face; the net upward buoyant force F_B equals the weight of liquid displaced, while its weight W acts downward. Right: a floating block with only part of its volume submerged; for floating, W = F_B and the fraction submerged equals ρ/ρ_f.",
          "provenance": {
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
        "f-buoyancy"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "continuity",
      "heading": "Streamline flow and the equation of continuity",
      "body": "In steady (streamline) flow the velocity at each point does not change with time; every particle passing a given point follows the same path, a streamline. Streamlines never cross. A bundle of streamlines forms a tube of flow. At high speeds the flow becomes turbulent: irregular and changing.\n\nEquation of continuity. For an incompressible fluid, the mass entering a tube of flow per second must equal the mass leaving it:\n\n  A₁v₁ = A₂v₂ = Q (volume flow rate, m³ s⁻¹).\n\nThe fluid speeds up where the pipe narrows — the reason a garden hose jet goes farther when the nozzle is partly closed, and why streamlines crowd together where flow is fast.\n\nA falling stream of water narrows as it accelerates: Av is constant, so A falls as v rises.",
      "points": [
        "Steady flow: velocity at each point constant in time; streamlines never cross.",
        "Av = constant (incompressible).",
        "Narrower section ⇒ faster flow."
      ],
      "formulaRefs": [
        "f-continuity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "bernoulli",
      "heading": "Bernoulli's principle",
      "body": "For steady, streamline flow of an incompressible, non-viscous fluid, along a streamline\n\n  p + ½ρv² + ρgh = constant.\n\nEach term is an energy per unit volume: pressure energy, kinetic energy and gravitational potential energy. Bernoulli's equation is the work–energy theorem applied to a fluid element: the work done by pressure forces equals the gain in kinetic plus potential energy.\n\nConsequences.\n- At one level, where the speed is higher the pressure is lower.\n- For a fluid at rest (v = 0) it reduces to p + ρgh = constant, i.e. p = p₀ + ρgh.\n\nLimitations: it ignores viscosity (energy loss), compressibility and rotation of the flow, and applies along a streamline in steady flow.\n\nDerivation — Bernoulli's equation from the work–energy theorem\n1. Consider fluid between sections 1 and 2 of a tube of flow (areas A₁, A₂; speeds v₁, v₂; heights h₁, h₂; pressures p₁, p₂).\n2. In time Δt the fluid at 1 moves v₁Δt and at 2 moves v₂Δt; by continuity both sweep the same volume ΔV = A₁v₁Δt = A₂v₂Δt, of mass Δm = ρΔV.\n3. Net work by pressure forces: W = p₁A₁v₁Δt − p₂A₂v₂Δt = (p₁ − p₂)ΔV.\n4. The net effect is that mass Δm is moved from section 1 to section 2: ΔK = ½Δm(v₂² − v₁²), ΔU = Δm g(h₂ − h₁).\n5. Work–energy theorem: (p₁ − p₂)ΔV = ½ρΔV(v₂² − v₁²) + ρΔV g(h₂ − h₁).\n6. Rearrange: p₁ + ½ρv₁² + ρgh₁ = p₂ + ½ρv₂² + ρgh₂.\nResult: p + ½ρv² + ρgh is constant along a streamline.",
      "points": [
        "p + ½ρv² + ρgh = constant (energy per unit volume).",
        "Same height: faster ⇒ lower pressure.",
        "Ideal fluid, steady flow, along a streamline."
      ],
      "figures": [
        {
          "id": "fig-d04-bernoulli-pipe",
          "src": "/content/c11-mechanical-properties-of-fluids/D04-bernoulli-pipe.svg",
          "alt": "A pipe carrying liquid from a wide, low section 1 (area A₁, speed v₁, pressure p₁, height h₁) to a narrow, high section 2 (area A₂, speed v₂, pressure p₂, height h₂). Arrows show faster flow in the narrow section. Heights are measured from a dashed reference line.",
          "provenance": {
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
        "f-bernoulli"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "bernoulli-applications",
      "heading": "Applications of Bernoulli's principle",
      "body": "Speed of efflux (Torricelli's law). Liquid flows from a small hole at depth h below the open surface of a wide tank. Both the surface and the jet are at atmospheric pressure, and the surface speed is negligible, so\n\n  v = √(2gh)\n\n— the speed of a body falling freely through h. If the hole is at height H above the ground, the jet lands at a horizontal distance R = v√(2H/g) = 2√(hH), which is greatest when the hole is at half the liquid height.\n\nVenturi meter. A pipe narrows from area A₁ to A₂. Measuring the pressure difference Δp between the sections (with a manometer) gives the speed:\n\n  v₁ = A₂√[2Δp/(ρ(A₁² − A₂²))].\n\nThe same effect operates in a carburettor, an atomiser or a Bunsen burner: fast flow through a constriction lowers the pressure and draws in fuel, liquid or air.\n\nDynamic lift. An aerofoil is shaped and tilted so that air flows faster over its upper surface than below; the pressure difference produces an upward lift. A spinning ball drags air round with it, making the flow faster on one side: it swerves (the Magnus effect).\n\nBlowing between two sheets of paper brings them together, and strong winds can lift roofs: fast air above, still air below.\n\nDerivation — Torricelli's law\n1. Apply Bernoulli between the free surface (point 1) and the hole (point 2), a depth h lower.\n2. Both are open to the atmosphere: p₁ = p₂ = p_atm.\n3. For a wide tank v₁ ≈ 0 (by continuity, v₁ = v₂A₂/A₁ is tiny).\n4. p_atm + ρgh = p_atm + ½ρv₂² ⇒ v₂ = √(2gh).\nResult: v = √(2gh) — the free-fall speed from the surface.",
      "points": [
        "Efflux speed √(2gh); range 2√(hH), greatest when the hole is at mid-height.",
        "Venturi: v₁ = A₂√[2Δp/ρ(A₁² − A₂²)].",
        "Lift, Magnus effect, atomisers: faster flow ⇒ lower pressure."
      ],
      "figures": [
        {
          "id": "fig-d05-torricelli",
          "src": "/content/c11-mechanical-properties-of-fluids/D05-torricelli.svg",
          "alt": "A wide open tank of liquid with a small hole in its side at depth h below the free surface and height H above the ground. Liquid emerges horizontally with speed v = √(2gh) and follows a parabolic path, landing at horizontal distance R = 2√(hH) from the tank.",
          "provenance": {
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
        "f-torricelli",
        "f-venturi"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "viscosity",
      "heading": "Viscosity",
      "body": "Real fluids resist relative motion of their layers. When a liquid flows over a fixed surface, the layer in contact is at rest and the speed increases with distance from the surface. Adjacent layers exert tangential friction forces on each other: viscosity.\n\nNewton's law of viscosity. The viscous force between layers of area A is proportional to the velocity gradient:\n\n  F = ηA (dv/dy).\n\nη is the coefficient of viscosity (unit Pa s = N s m⁻²; also poise, 1 P = 0.1 Pa s; dimensions M L⁻¹ T⁻¹). Water at 20 °C: about 1.0 × 10⁻³ Pa s; glycerine: about 1.4 Pa s; air: about 1.8 × 10⁻⁵ Pa s.\n\nViscosity of liquids decreases with temperature (honey flows when warm); that of gases increases with temperature.\n\nFlow in a tube (Poiseuille). For streamline flow of a viscous liquid through a tube of radius r and length l under a pressure difference p, the volume flow rate is\n\n  Q = πpr⁴/(8ηl).\n\nThe r⁴ dependence is strong: halving a blood vessel's radius cuts the flow to one sixteenth for the same pressure difference.",
      "points": [
        "F = ηA dv/dy; η in Pa s; poise = 0.1 Pa s.",
        "Liquids: η falls with temperature; gases: η rises.",
        "Poiseuille: Q = πpr⁴/8ηl (∝ r⁴)."
      ],
      "figures": [
        {
          "id": "fig-d06-viscous-layers",
          "src": "/content/c11-mechanical-properties-of-fluids/D06-viscous-layers.svg",
          "alt": "Liquid between a fixed lower plate and an upper plate moving to the right at speed v. Arrows inside the liquid grow steadily longer from zero at the fixed plate to v at the moving plate, showing a uniform velocity gradient dv/dy. A viscous force F = ηA dv/dy acts on the upper plate, opposing its motion.",
          "provenance": {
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
        "f-viscosity",
        "f-poiseuille"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "stokes-terminal",
      "heading": "Stokes' law and terminal velocity",
      "body": "A small sphere of radius r moving slowly at speed v through a fluid of viscosity η experiences a drag force\n\n  F = 6πηrv  (Stokes' law),\n\nvalid for streamline flow around the sphere (small r and v).\n\nTerminal velocity. A sphere of density ρ falling through a fluid of density σ is acted on by its weight, the buoyant force and the viscous drag. As it speeds up, the drag grows until the net force is zero; it then falls at a constant terminal velocity:\n\n  v_t = 2r²(ρ − σ)g/(9η).\n\nv_t ∝ r²: large raindrops fall faster than small ones; fine mist and dust stay suspended. If σ > ρ (an air bubble in water), v_t is negative: the body rises at a terminal speed.\n\nMeasuring viscosity. Timing small steel balls falling through a tall column of glycerine at their terminal speed gives η from the formula above.\n\nDerivation — Terminal velocity of a sphere\n1. Forces on the sphere: weight (4/3)πr³ρg down; buoyancy (4/3)πr³σg up; viscous drag 6πηrv up.\n2. At terminal velocity the net force is zero: (4/3)πr³(ρ − σ)g = 6πηrv_t.\n3. Solve: v_t = (4/3)πr³(ρ − σ)g/(6πηr) = 2r²(ρ − σ)g/(9η).\nResult: v_t = 2r²(ρ − σ)g/9η, proportional to r².",
      "points": [
        "Stokes: F = 6πηrv (slow streamline flow).",
        "v_t = 2r²(ρ − σ)g/9η ∝ r².",
        "σ > ρ ⇒ body rises at terminal speed."
      ],
      "figures": [
        {
          "id": "fig-d07-terminal-velocity",
          "src": "/content/c11-mechanical-properties-of-fluids/D07-terminal-velocity.svg",
          "alt": "Left: a small sphere falling through a viscous liquid, with its weight acting down, and the buoyant force and the viscous drag 6πηrv acting up. Right: a graph of the sphere's speed against time, rising from zero and levelling off at the terminal velocity v_t, shown as a dashed horizontal asymptote.",
          "provenance": {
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
        "f-stokes",
        "f-terminal-velocity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "reynolds",
      "heading": "Reynolds number: streamline or turbulent?",
      "body": "Whether flow is streamline or turbulent depends on the dimensionless Reynolds number\n\n  Re = ρvd/η,\n\nwhere d is a characteristic size (such as the pipe diameter). Re compares inertial forces with viscous forces.\n\nFor flow in pipes: Re below about 1000 — streamline; above about 2000 — turbulent; in between — unstable. The value at which turbulence sets in, for a given fluid and pipe, defines a critical speed v_c = Re_c η/(ρd).\n\nTurbulence dissipates kinetic energy as heat; designers streamline cars and aircraft to delay it, while it is useful for mixing (stirring) and is deliberately produced in some engines.",
      "points": [
        "Re = ρvd/η (dimensionless).",
        "Re < ~1000 streamline; > ~2000 turbulent.",
        "Critical speed v_c = Re_c η/ρd."
      ],
      "formulaRefs": [
        "f-reynolds"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "surface-tension",
      "heading": "Surface tension and surface energy",
      "body": "A molecule deep inside a liquid is pulled equally in all directions by its neighbours. A molecule at the surface has neighbours only on one side, so it is pulled inward; bringing molecules to the surface requires work. The surface therefore has extra energy and behaves like a stretched membrane.\n\nSurface energy. The extra energy per unit area of surface is the surface energy; to increase the area by ΔA, work W = SΔA is needed.\n\nSurface tension. Equivalently, the surface exerts a force per unit length along any line drawn on it, tangent to the surface and perpendicular to the line:\n\n  S = F/L  (unit N m⁻¹ = J m⁻²; dimensions M T⁻²).\n\nThe two definitions are the same quantity. A wire frame with a sliding wire of length l holding a soap film: the film has two surfaces, so the force on the wire is 2Sl, and moving it a distance d does work 2Sld = S × (increase in total area 2ld).\n\nTypical values: water ≈ 0.073 N m⁻¹ at 20 °C; mercury ≈ 0.47 N m⁻¹; soap solution ≈ 0.03 N m⁻¹. Surface tension decreases as temperature rises, and is lowered by detergents.\n\nConsequences. Small drops are spherical (least area for a given volume); some insects walk on water; a greased needle can float.\n\nMerging drops. When n small drops of radius r merge into one of radius R = n^{1/3}r, the total surface area decreases, releasing energy ΔE = 4πS(nr² − R²) — the drop warms slightly. Conversely, spraying a liquid into droplets needs energy.",
      "points": [
        "S = force per unit length = surface energy per unit area (N m⁻¹ = J m⁻²).",
        "Soap film has two surfaces: force 2Sl.",
        "Merging drops releases energy 4πS(nr² − R²).",
        "S decreases with temperature and with detergents."
      ],
      "formulaRefs": [
        "f-surface-tension"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "excess-pressure",
      "heading": "Excess pressure in drops and bubbles",
      "body": "Surface tension makes a curved surface press on the fluid on its concave side. The pressure inside a curved surface exceeds that outside.\n\n- Liquid drop or air bubble inside a liquid (one surface): p_in − p_out = 2S/R.\n- Soap bubble in air (two surfaces, inner and outer): p_in − p_out = 4S/R.\n\nSmaller bubbles have greater excess pressure. If two soap bubbles of different sizes are connected by a tube, air flows from the smaller to the larger: the small one shrinks and the large one grows.\n\nTwo bubbles in contact share a curved film of radius r with 1/r = 1/r₁ − 1/r₂ (r₁ < r₂), bulging into the larger bubble.\n\nDerivation — Excess pressure inside a drop\n1. A spherical drop of radius R has excess internal pressure Δp. Let its radius increase by dR.\n2. Work done by the excess pressure: Δp × 4πR² dR.\n3. Increase in surface energy: S × d(4πR²) = S × 8πR dR.\n4. Equate: Δp × 4πR² dR = 8πSR dR ⇒ Δp = 2S/R.\n5. A soap bubble has two surfaces, so the surface energy change doubles: Δp = 4S/R.\nResult: Drop: 2S/R; soap bubble: 4S/R.",
      "points": [
        "Drop or bubble in liquid: Δp = 2S/R.",
        "Soap bubble in air: Δp = 4S/R (two surfaces).",
        "Smaller bubble ⇒ larger excess pressure."
      ],
      "formulaRefs": [
        "f-excess-pressure"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "capillarity",
      "heading": "Contact angle and capillary rise",
      "body": "Where a liquid surface meets a solid, the angle of contact θ is measured inside the liquid between the solid surface and the tangent to the liquid surface. It depends on the balance between cohesion (liquid–liquid) and adhesion (liquid–solid):\n\n- θ < 90°: the liquid wets the solid (water on clean glass, θ ≈ 0°); the meniscus is concave.\n- θ > 90°: the liquid does not wet the solid (mercury on glass, θ ≈ 140°); the meniscus is convex.\n\nDetergents and wetting agents reduce θ; waterproofing agents increase it.\n\nCapillary rise. In a narrow tube of radius r dipped in a wetting liquid, the liquid rises to a height\n\n  h = 2S cos θ/(ρgr).\n\nFor θ > 90° (mercury), cos θ is negative: the liquid is depressed below the outside level. h ∝ 1/r: narrower tubes give greater rise. If the tube is shorter than h, the liquid does not overflow; it simply reaches the top and the meniscus becomes flatter (larger radius of curvature).\n\nCapillary action draws water up through soil, wicks, blotting paper and towels.\n\nDerivation — Height of capillary rise\n1. The meniscus is a spherical cap of radius R = r/cos θ (r = tube radius).\n2. Pressure just below the meniscus is lower than atmospheric by 2S/R = 2S cos θ/r.\n3. At the outer liquid level the pressure is atmospheric. Inside the tube, the column rises until ρgh makes up the deficit: ρgh = 2S cos θ/r.\n4. Hence h = 2S cos θ/(ρgr).\nResult: h = 2S cos θ/ρgr; h ∝ 1/r.",
      "points": [
        "θ < 90° wets (concave, rises); θ > 90° does not (convex, falls).",
        "h = 2S cos θ/ρgr; ∝ 1/r.",
        "Short tube: no overflow; the meniscus flattens."
      ],
      "figures": [
        {
          "id": "fig-d08-capillary",
          "src": "/content/c11-mechanical-properties-of-fluids/D08-capillary.svg",
          "alt": "Left: a narrow glass tube dipped in water; water rises in the tube to height h above the outside level, with a concave meniscus, and the angle of contact θ is acute. Right: a glass tube dipped in mercury; the mercury is depressed below the outside level with a convex meniscus and an obtuse contact angle.",
          "provenance": {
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
        "f-capillary-rise"
      ],
      "provenance": {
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
      "text": "p = F/A, normal to surfaces, same in all directions at a point.",
      "ref": "pressure",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "p = p₀ + ρgh; equal at equal depths in connected liquid.",
      "ref": "pressure-depth",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gauge = absolute − atmospheric; barometer p_atm = ρgh.",
      "ref": "pressure-depth",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Accelerating up: g → g + a; horizontally: surface tilts tan θ = a/g.",
      "ref": "pressure-depth",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pascal: F₂/F₁ = A₂/A₁; work in = work out.",
      "ref": "pascal",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F_B = ρ_f V_sub g; floating V_sub/V = ρ/ρ_f.",
      "ref": "buoyancy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Relative density = W/(loss of weight in water).",
      "ref": "buoyancy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Continuity: Av constant; v ∝ 1/d².",
      "ref": "continuity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Bernoulli: p + ½ρv² + ρgh constant along a streamline.",
      "ref": "bernoulli",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Efflux v = √(2gh); range 2√(hH), max at mid-height.",
      "ref": "bernoulli-applications",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Venturi, atomiser, lift, Magnus: faster ⇒ lower pressure.",
      "ref": "bernoulli-applications",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "F = ηA dv/dy; η: Pa s (poise = 0.1 Pa s).",
      "ref": "viscosity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "η of liquids falls with T; of gases rises.",
      "ref": "viscosity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Poiseuille Q = πpr⁴/8ηl.",
      "ref": "viscosity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stokes F = 6πηrv; v_t = 2r²(ρ − σ)g/9η ∝ r².",
      "ref": "stokes-terminal",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Re = ρvd/η; < ~1000 streamline, > ~2000 turbulent.",
      "ref": "reynolds",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "S = F/L = surface energy per area; film has two surfaces.",
      "ref": "surface-tension",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Merging n drops releases 4πS(nr² − R²), R = n^{1/3}r.",
      "ref": "surface-tension",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Excess pressure: drop 2S/R; soap bubble 4S/R.",
      "ref": "excess-pressure",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Capillary h = 2S cos θ/ρgr; θ > 90° ⇒ depression.",
      "ref": "capillarity",
      "provenance": {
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
      "id": "f-pressure-depth",
      "label": "Pressure at depth",
      "expression": "p = p₀ + ρgh; gauge pressure ρgh",
      "variables": [
        {
          "symbol": "p₀",
          "name": "pressure at the surface",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "ρ",
          "name": "liquid density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "h",
          "name": "depth",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "liquid at rest, uniform density"
      ],
      "derivedFrom": "Equilibrium of a liquid column",
      "commonMistakes": [
        "forgetting p₀ when absolute pressure is asked"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pascal-hydraulic",
      "label": "Hydraulic machine",
      "expression": "F₂/F₁ = A₂/A₁; F₁d₁ = F₂d₂",
      "variables": [
        {
          "symbol": "A₁, A₂",
          "name": "piston areas",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "pistons at the same level, incompressible fluid"
      ],
      "derivedFrom": "Pascal's law",
      "commonMistakes": [
        "using the ratio of diameters instead of areas"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-buoyancy",
      "label": "Archimedes' principle",
      "expression": "F_B = ρ_f V_sub g; floating: V_sub/V = ρ/ρ_f",
      "variables": [
        {
          "symbol": "ρ_f",
          "name": "fluid density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "V_{sub}",
          "name": "submerged volume",
          "unit": "m³",
          "dimension": "[L3]"
        }
      ],
      "conditions": [
        "fluid at rest"
      ],
      "derivedFrom": "Pressure difference over the body",
      "commonMistakes": [
        "using the body's density in F_B"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-continuity",
      "label": "Equation of continuity",
      "expression": "A₁v₁ = A₂v₂ = Q",
      "variables": [
        {
          "symbol": "A",
          "name": "cross-section",
          "unit": "m²",
          "dimension": "[L2]"
        },
        {
          "symbol": "v",
          "name": "flow speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "Q",
          "name": "volume flow rate",
          "unit": "m³ s⁻¹",
          "dimension": "[L3 T-1]"
        }
      ],
      "conditions": [
        "incompressible, steady flow"
      ],
      "derivedFrom": "Mass conservation",
      "commonMistakes": [
        "using diameters instead of areas (v ∝ 1/d²)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-bernoulli",
      "label": "Bernoulli's equation",
      "expression": "p + ½ρv² + ρgh = constant",
      "variables": [
        {
          "symbol": "p",
          "name": "pressure",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "v",
          "name": "speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "steady, incompressible, non-viscous flow along a streamline"
      ],
      "derivedFrom": "Work–energy theorem on a fluid element",
      "commonMistakes": [
        "applying it across streamlines in rotational flow or to viscous losses"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-torricelli",
      "label": "Speed of efflux",
      "expression": "v = √(2gh); range R = 2√(hH)",
      "variables": [
        {
          "symbol": "h",
          "name": "depth of hole below the surface",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "H",
          "name": "height of hole above the ground",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "wide open tank, small hole"
      ],
      "derivedFrom": "Bernoulli between surface and hole",
      "commonMistakes": [
        "measuring h from the bottom of the tank"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-venturi",
      "label": "Venturi meter",
      "expression": "v₁ = A₂√[2Δp/(ρ(A₁² − A₂²))]",
      "variables": [
        {
          "symbol": "Δp",
          "name": "pressure difference p₁ − p₂",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "horizontal meter, ideal fluid"
      ],
      "derivedFrom": "Bernoulli + continuity",
      "commonMistakes": [
        "using the manometer liquid's density for ρ in the flow terms"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-viscosity",
      "label": "Newton's law of viscosity",
      "expression": "F = ηA dv/dy",
      "variables": [
        {
          "symbol": "η",
          "name": "coefficient of viscosity",
          "unit": "Pa s",
          "dimension": "[M L-1 T-1]"
        },
        {
          "symbol": "dv/dy",
          "name": "velocity gradient",
          "unit": "s⁻¹",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "laminar (streamline) flow"
      ],
      "derivedFrom": "Experimental law",
      "commonMistakes": [
        "using total speed instead of gradient"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-poiseuille",
      "label": "Poiseuille's equation",
      "expression": "Q = πpr⁴/(8ηl)",
      "variables": [
        {
          "symbol": "p",
          "name": "pressure difference across the tube",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "r",
          "name": "tube radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "l",
          "name": "tube length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "streamline flow in a narrow tube"
      ],
      "derivedFrom": "Viscous flow in a tube (stated)",
      "commonMistakes": [
        "using r² instead of r⁴"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-stokes",
      "label": "Stokes' law",
      "expression": "F = 6πηrv",
      "variables": [
        {
          "symbol": "r",
          "name": "sphere radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "small sphere, slow streamline flow"
      ],
      "derivedFrom": "Fluid mechanics (stated); consistent with dimensional analysis",
      "commonMistakes": [
        "using the diameter for r"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-terminal-velocity",
      "label": "Terminal velocity",
      "expression": "v_t = 2r²(ρ − σ)g/(9η)",
      "variables": [
        {
          "symbol": "ρ",
          "name": "density of the sphere",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "σ",
          "name": "density of the fluid",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        }
      ],
      "conditions": [
        "Stokes' law valid"
      ],
      "derivedFrom": "Weight = buoyancy + drag",
      "commonMistakes": [
        "forgetting buoyancy (σ)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-reynolds",
      "label": "Reynolds number",
      "expression": "Re = ρvd/η",
      "variables": [
        {
          "symbol": "d",
          "name": "characteristic size (pipe diameter)",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "pipe flow: < ~1000 streamline, > ~2000 turbulent"
      ],
      "derivedFrom": "Ratio of inertial to viscous forces",
      "commonMistakes": [
        "giving Re a unit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-surface-tension",
      "label": "Surface tension and surface energy",
      "expression": "S = F/L = W/ΔA",
      "variables": [
        {
          "symbol": "S",
          "name": "surface tension",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        }
      ],
      "conditions": [
        "count every free surface (a film has two)"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "forgetting the factor 2 for a soap film"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-excess-pressure",
      "label": "Excess pressure",
      "expression": "drop or bubble in liquid: 2S/R; soap bubble in air: 4S/R",
      "variables": [
        {
          "symbol": "R",
          "name": "radius of curvature",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "spherical surface"
      ],
      "derivedFrom": "Work by excess pressure = increase in surface energy",
      "commonMistakes": [
        "using 2S/R for a soap bubble"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-capillary-rise",
      "label": "Capillary rise",
      "expression": "h = 2S cos θ/(ρgr)",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle of contact",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "r",
          "name": "tube radius",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "narrow tube, spherical meniscus"
      ],
      "derivedFrom": "Pressure deficit below the meniscus balanced by ρgh",
      "commonMistakes": [
        "using the diameter for r"
      ],
      "provenance": {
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
      "id": "g-statics",
      "title": "G1 — Fluids at rest",
      "formulaIds": [
        "f-pressure-depth",
        "f-pascal-hydraulic",
        "f-buoyancy"
      ]
    },
    {
      "id": "g-dynamics",
      "title": "G2 — Continuity and Bernoulli",
      "formulaIds": [
        "f-continuity",
        "f-bernoulli",
        "f-torricelli",
        "f-venturi"
      ]
    },
    {
      "id": "g-viscous",
      "title": "G3 — Viscosity",
      "formulaIds": [
        "f-viscosity",
        "f-poiseuille",
        "f-stokes",
        "f-terminal-velocity",
        "f-reynolds"
      ]
    },
    {
      "id": "g-surface",
      "title": "G4 — Surface tension",
      "formulaIds": [
        "f-surface-tension",
        "f-excess-pressure",
        "f-capillary-rise"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-pressure-depth",
    "f-pascal-hydraulic",
    "f-buoyancy",
    "f-continuity",
    "f-bernoulli",
    "f-torricelli",
    "f-viscosity",
    "f-stokes"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Find the absolute pressure and the gauge pressure 10 m below the surface of a lake. (ρ = 1000 kg m⁻³, g = 9.8 m s⁻², p_atm = 1.013 × 10⁵ Pa)",
      "steps": [
        "Given: h = 10 m; ρ = 1000 kg m⁻³",
        "Required: p and gauge pressure",
        "Principle: p = p₀ + ρgh. — Hydrostatic equilibrium of the water column.",
        "Gauge pressure ρgh = 1000 × 9.8 × 10 = 9.8 × 10⁴ Pa.",
        "Absolute p = 1.013 × 10⁵ + 0.98 × 10⁵ ≈ 1.99 × 10⁵ Pa (about 2 atm).",
        "Alternative: Rule of thumb: every 10 m of water adds about 1 atm.",
        "Trap: Quoting the gauge pressure when the absolute pressure is asked."
      ],
      "answer": "1.99 × 10⁵ Pa; gauge 9.8 × 10⁴ Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-pressure-depth"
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
      "problem": "The pistons of a hydraulic lift have diameters 2 cm and 20 cm. What force on the small piston supports a 1000 kg car on the large one? (g = 9.8 m s⁻²)",
      "steps": [
        "Given: d₁ = 2 cm; d₂ = 20 cm; m = 1000 kg",
        "Required: F₁",
        "Principle: F₁/A₁ = F₂/A₂. — Pascal's law: equal pressure on both pistons.",
        "A₂/A₁ = (d₂/d₁)² = 100.",
        "F₁ = 9800/100 = 98 N.",
        "Alternative: Energy: to lift the car 1 cm the small piston moves 1 m; 98 N × 1 m = 9800 N × 0.01 m.",
        "Trap: Using the diameter ratio (10) instead of the area ratio (100)."
      ],
      "answer": "98 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-pascal-hydraulic"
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
      "problem": "A block of wood of density 600 kg m⁻³ floats in water. What fraction of its volume is submerged? What fraction would be submerged in oil of density 800 kg m⁻³?",
      "steps": [
        "Given: ρ = 600 kg m⁻³",
        "Required: V_sub/V in water and in oil",
        "Principle: Floating: ρV = ρ_f V_sub. — Weight equals buoyant force.",
        "Water: V_sub/V = 600/1000 = 0.6.",
        "Oil: V_sub/V = 600/800 = 0.75.",
        "Alternative: A less dense liquid gives less buoyancy per unit volume, so more must be submerged.",
        "Trap: Inverting the ratio (1000/600)."
      ],
      "answer": "0.6 in water; 0.75 in oil",
      "answerUnit": "—",
      "formulaRefs": [
        "f-buoyancy"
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
      "problem": "A metal piece weighs 50 N in air and 30 N when fully immersed in water. Find its relative density and volume. (g = 10 m s⁻²)",
      "steps": [
        "Given: W = 50 N; W_app = 30 N",
        "Required: relative density and V",
        "Principle: Loss of weight = weight of water displaced. — Archimedes' principle.",
        "Buoyant force = 50 − 30 = 20 N = ρ_w V g ⇒ V = 20/10⁴ = 2 × 10⁻³ m³.",
        "Relative density = W/(W − W_app) = 50/20 = 2.5.",
        "Alternative: ρ = m/V = 5 kg/2 × 10⁻³ m³ = 2500 kg m⁻³.",
        "Trap: Dividing by the apparent weight instead of the loss of weight."
      ],
      "answer": "2.5; V = 2 × 10⁻³ m³",
      "answerUnit": "—",
      "formulaRefs": [
        "f-buoyancy"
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
      "problem": "Water flows at 2 m s⁻¹ through a pipe of diameter 4 cm which narrows to 2 cm. Find the speed in the narrow part and the volume flow rate.",
      "steps": [
        "Given: d₁ = 4 cm; v₁ = 2 m s⁻¹; d₂ = 2 cm",
        "Required: v₂ and Q",
        "Principle: A₁v₁ = A₂v₂. — Incompressible flow: volume rate constant.",
        "v₂ = v₁(d₁/d₂)² = 2 × 4 = 8 m s⁻¹.",
        "Q = π(0.02)² × 2 ≈ 2.51 × 10⁻³ m³ s⁻¹.",
        "Alternative: Halving the diameter quarters the area, so the speed quadruples.",
        "Trap: Doubling the speed (using diameters linearly)."
      ],
      "answer": "8 m s⁻¹; Q ≈ 2.51 × 10⁻³ m³ s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-continuity"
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
      "problem": "A small hole is made in the side of a wide open tank, 5 m below the water surface and 1.8 m above the ground. Find the speed of efflux and where the jet strikes the ground. (g = 10 m s⁻²)",
      "steps": [
        "Given: h = 5 m; H = 1.8 m",
        "Required: v and R",
        "Principle: v = √(2gh); then projectile motion. — Bernoulli between surface and hole.",
        "v = √(2 × 10 × 5) = 10 m s⁻¹.",
        "Fall time t = √(2H/g) = 0.6 s; R = vt = 6 m (= 2√(hH) = 2√9).",
        "Alternative: R = 2√(hH) avoids finding v and t separately.",
        "Trap: Taking h from the bottom of the tank."
      ],
      "answer": "10 m s⁻¹; R = 6 m",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-torricelli"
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
      "level": "jee-main",
      "problem": "Water flows through a horizontal pipe at 2 m s⁻¹ where the pressure is 2.00 × 10⁵ Pa. Find the pressure where the cross-section is halved.",
      "steps": [
        "Given: v₁ = 2 m s⁻¹; p₁ = 2.00 × 10⁵ Pa; A₂ = A₁/2",
        "Required: p₂",
        "Principle: Continuity + Bernoulli (same height). — Faster flow at the constriction lowers the pressure.",
        "v₂ = 4 m s⁻¹.",
        "p₂ = p₁ − ½ρ(v₂² − v₁²) = 2.00 × 10⁵ − 500 × 12 = 1.94 × 10⁵ Pa.",
        "Alternative: Energy per unit volume: kinetic term rises by 6000 J m⁻³, so pressure falls by 6000 Pa.",
        "Trap: Using v₂ − v₁ instead of v₂² − v₁²."
      ],
      "answer": "1.94 × 10⁵ Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-continuity",
        "f-bernoulli"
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
      "problem": "A horizontal venturi meter has inlet area 10 cm² and throat area 5 cm². Water flows through it and the pressure difference between inlet and throat is 600 Pa. Find the inlet speed and the flow rate.",
      "steps": [
        "Given: A₁ = 10⁻³ m²; A₂ = 5 × 10⁻⁴ m²; Δp = 600 Pa",
        "Required: v₁ and Q",
        "Principle: v₁ = A₂√[2Δp/ρ(A₁² − A₂²)]. — Bernoulli with continuity.",
        "A₁² − A₂² = 10⁻⁶ − 2.5 × 10⁻⁷ = 7.5 × 10⁻⁷ m⁴.",
        "v₁ = 5 × 10⁻⁴ × √(1200/(1000 × 7.5 × 10⁻⁷)) = 5 × 10⁻⁴ × 1265 ≈ 0.632 m s⁻¹.",
        "Q = A₁v₁ ≈ 6.32 × 10⁻⁴ m³ s⁻¹.",
        "Alternative: With v₂ = 2v₁: Δp = ½ρ(4v₁² − v₁²) = 1.5ρv₁² ⇒ v₁ = √(600/1500) = 0.632 m s⁻¹.",
        "Trap: Swapping A₁ and A₂ in the formula."
      ],
      "answer": "0.632 m s⁻¹; Q ≈ 6.32 × 10⁻⁴ m³ s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-venturi"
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
      "problem": "A plate of area 0.1 m² slides at 0.2 m s⁻¹ over a 1 mm layer of glycerine (η = 1.5 Pa s) on a fixed surface. Find the force needed.",
      "steps": [
        "Given: A = 0.1 m²; v = 0.2 m s⁻¹; y = 10⁻³ m; η = 1.5 Pa s",
        "Required: F",
        "Principle: F = ηA v/y (uniform gradient). — Thin layer: velocity varies linearly from 0 to v.",
        "dv/dy = 0.2/10⁻³ = 200 s⁻¹.",
        "F = 1.5 × 0.1 × 200 = 30 N.",
        "Alternative: Halving the layer thickness would double the force.",
        "Trap: Leaving y in mm."
      ],
      "answer": "30 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-viscosity"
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
      "id": "se-10",
      "level": "neet",
      "problem": "A steel ball of radius 1 mm (ρ = 7800 kg m⁻³) falls through glycerine (σ = 1260 kg m⁻³, η = 1.5 Pa s). Find its terminal velocity. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: r = 10⁻³ m; ρ − σ = 6540 kg m⁻³; η = 1.5 Pa s",
        "Required: v_t",
        "Principle: v_t = 2r²(ρ − σ)g/9η. — Weight = buoyancy + Stokes drag.",
        "v_t = 2 × 10⁻⁶ × 6540 × 9.8/(9 × 1.5).",
        "v_t = 0.1282/13.5 ≈ 9.50 × 10⁻³ m s⁻¹.",
        "Alternative: Check Re = ρ_l v d/η ≈ 1260 × 0.0095 × 0.002/1.5 ≈ 0.016 ≪ 1, so Stokes' law is valid.",
        "Trap: Ignoring the buoyancy (using ρ instead of ρ − σ)."
      ],
      "answer": "9.50 × 10⁻³ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-terminal-velocity",
        "f-stokes"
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
      "problem": "Eight identical raindrops fall through air with terminal speed 5 cm s⁻¹. They merge into one drop. Find the new terminal speed.",
      "steps": [
        "Given: n = 8; v = 5 cm s⁻¹",
        "Required: v′",
        "Principle: v_t ∝ r²; volume conserved. — Same density and fluid.",
        "(4/3)πR³ = 8 × (4/3)πr³ ⇒ R = 2r.",
        "v′ = v(R/r)² = 5 × 4 = 20 cm s⁻¹.",
        "Alternative: General: v′ = n^{2/3}v.",
        "Trap: Multiplying by 8 (mass) or by 2 (radius)."
      ],
      "answer": "20 cm s⁻¹",
      "answerUnit": "cm s⁻¹",
      "formulaRefs": [
        "f-terminal-velocity"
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
      "level": "board",
      "problem": "A U-shaped wire frame holds a soap film closed by a sliding wire 5 cm long. A force of 4.0 × 10⁻³ N keeps the wire in equilibrium. Find the surface tension.",
      "steps": [
        "Given: l = 0.05 m; F = 4.0 × 10⁻³ N",
        "Required: S",
        "Principle: F = 2Sl (two surfaces). — A film has a front and a back surface.",
        "S = F/(2l) = 4.0 × 10⁻³/0.1.",
        "S = 0.04 N m⁻¹.",
        "Alternative: Energy: moving the wire d increases area 2ld; work Fd = S × 2ld.",
        "Trap: Forgetting the factor 2, getting 0.08 N m⁻¹."
      ],
      "answer": "0.04 N m⁻¹",
      "answerUnit": "N m⁻¹",
      "formulaRefs": [
        "f-surface-tension"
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
      "problem": "Find the excess pressure (a) inside a soap bubble of radius 2 cm (S = 0.03 N m⁻¹), (b) inside a water drop of radius 1 mm (S = 0.073 N m⁻¹).",
      "steps": [
        "Given: R_bubble = 0.02 m; R_drop = 10⁻³ m",
        "Required: Δp in each",
        "Principle: Soap bubble 4S/R; drop 2S/R. — A bubble has two surfaces; a drop has one.",
        "(a) 4 × 0.03/0.02 = 6 Pa.",
        "(b) 2 × 0.073/10⁻³ = 146 Pa.",
        "Alternative: The tiny drop has far greater excess pressure because Δp ∝ 1/R.",
        "Trap: Using 2S/R for the soap bubble."
      ],
      "answer": "6 Pa; 146 Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-excess-pressure"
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
      "problem": "1000 water droplets, each of radius 1 mm, coalesce into one drop. Find the energy released. (S = 0.073 N m⁻¹)",
      "steps": [
        "Given: n = 1000; r = 10⁻³ m",
        "Required: ΔE",
        "Principle: ΔE = S × decrease in area. — The total surface shrinks when drops merge.",
        "R = n^{1/3}r = 10 mm = 10⁻² m.",
        "Area before: 1000 × 4π × 10⁻⁶ = 4π × 10⁻³ m²; after: 4π × 10⁻⁴ m².",
        "ΔE = 0.073 × 4π × 9 × 10⁻⁴ ≈ 8.26 × 10⁻⁴ J.",
        "Alternative: ΔE = 4πR²S(n^{1/3} − 1) = 4π × 10⁻⁴ × 0.073 × 9.",
        "Trap: Assuming the area is conserved (it is the volume that is conserved)."
      ],
      "answer": "8.26 × 10⁻⁴ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-surface-tension"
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
      "level": "neet",
      "problem": "How high does water rise in a clean glass capillary of internal radius 0.2 mm? (S = 0.073 N m⁻¹, θ = 0°, g = 9.8 m s⁻²)",
      "steps": [
        "Given: r = 2 × 10⁻⁴ m; S = 0.073 N m⁻¹",
        "Required: h",
        "Principle: h = 2S cos θ/ρgr. — The meniscus pressure deficit is balanced by the column.",
        "h = 2 × 0.073/(1000 × 9.8 × 2 × 10⁻⁴).",
        "h = 0.146/1.96 ≈ 0.0745 m = 7.45 cm.",
        "Alternative: Force balance: S × 2πr = ρ(πr²h)g gives the same result.",
        "Trap: Using the diameter (0.4 mm) for r."
      ],
      "answer": "7.45 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-capillary-rise"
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
      "id": "se-16",
      "level": "jee-advanced",
      "problem": "An open rectangular tank 2 m long contains water and accelerates horizontally at 2.45 m s⁻². Find the angle of the free surface and the difference in water level between the front and back walls. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: a = 2.45 m s⁻²; length 2 m",
        "Required: θ and Δh",
        "Principle: In the tank's frame, effective gravity g_eff = g − a⃗; the surface is perpendicular to it. — Free surfaces are equipotential (constant pressure) surfaces.",
        "tan θ = a/g = 2.45/9.8 = 0.25 ⇒ θ ≈ 14°.",
        "Δh = (length) tan θ = 2 × 0.25 = 0.5 m, higher at the back wall.",
        "Alternative: Horizontal equation of motion for a horizontal slab: Δp × A = ρAL × a ⇒ ρgΔh = ρLa.",
        "Trap: Putting the higher level at the front."
      ],
      "answer": "0.5 m (θ ≈ 14°, higher at the back)",
      "answerUnit": "m",
      "formulaRefs": [
        "f-pressure-depth"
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
      "problem": "A wide cylindrical tank of cross-section 1 m² holds water to a height of 5 m. A hole of area 1 cm² is opened at its base. How long does the tank take to empty? (g = 10 m s⁻²)",
      "steps": [
        "Given: A = 1 m²; a = 10⁻⁴ m²; H = 5 m",
        "Required: t",
        "Principle: Continuity: −A dh/dt = a√(2gh). — The efflux speed falls as the level drops.",
        "dt = −(A/a) dh/√(2gh).",
        "t = (A/a) ∫₀^H dh/√(2gh) = (A/a)√(2H/g).",
        "t = 10⁴ × √(2 × 5/10) = 10⁴ s ≈ 2.8 h.",
        "Alternative: The level falls with constant 'deceleration' (a/A)²g, like a body thrown up and coming to rest: same √(2H/g) form scaled by A/a.",
        "Trap: Assuming a constant efflux speed √(2gH), which gives half the true time."
      ],
      "answer": "1 × 10⁴ s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-torricelli",
        "f-continuity"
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
      "question": "The gauge pressure at a depth of 20 m in water is about (g = 10 m s⁻²)",
      "options": [
        "2 × 10⁴ Pa",
        "3 × 10⁵ Pa",
        "2 × 10⁶ Pa",
        "2 × 10⁵ Pa"
      ],
      "correctIndex": 3,
      "solution": "Gauge pressure = ρgh = 1000 × 10 × 20 = 2 × 10⁵ Pa. (The absolute pressure would be about 3 × 10⁵ Pa.)",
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
      "question": "Three vessels of different shapes but equal base area are filled with water to the same height. The pressure on their bases is",
      "options": [
        "least in the narrowest vessel",
        "proportional to the volume of water",
        "the same in all three",
        "greatest in the one holding the most water"
      ],
      "correctIndex": 2,
      "solution": "p = p₀ + ρgh depends only on the depth, not on the shape or the amount of liquid (the hydrostatic paradox).",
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
      "question": "In a hydraulic press the piston areas are 10 cm² and 500 cm². A force of 200 N on the small piston produces a force on the large piston of",
      "options": [
        "1000 N",
        "10 000 N",
        "4 N",
        "2000 N"
      ],
      "correctIndex": 1,
      "solution": "F₂ = F₁A₂/A₁ = 200 × 50 = 10⁴ N.",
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
      "question": "Ice (density 900 kg m⁻³) floats in water. The fraction of its volume above the surface is",
      "options": [
        "0.1",
        "0.9",
        "0.5",
        "0.09"
      ],
      "correctIndex": 0,
      "solution": "Fraction submerged = 900/1000 = 0.9, so 0.1 of the volume is above water.",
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
      "question": "Assertion (A): A block floating in water in a lift sinks deeper when the lift accelerates upward.\n\nReason (R): In the upward-accelerating lift, the block's apparent weight increases.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Both the block's apparent weight and the buoyant force scale with (g + a), so the fraction submerged ρ/ρ_f is unchanged: the assertion is false. The reason is true.",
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
      "question": "Water flows through a pipe whose diameter halves at a constriction. The speed in the constriction is",
      "options": [
        "half",
        "the same as",
        "4 times",
        "2 times"
      ],
      "correctIndex": 2,
      "solution": "Av = const and A ∝ d², so halving d makes the speed 4 times as large.",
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
      "question": "Water flows out of a hole 1.25 m below the surface of a wide tank. The speed of efflux is (g = 10 m s⁻²)",
      "options": [
        "2.5 m s⁻¹",
        "5 m s⁻¹",
        "25 m s⁻¹",
        "12.5 m s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Torricelli: v = √(2gh) = √(2 × 10 × 1.25) = √25 = 5 m s⁻¹, the free-fall speed from the surface.",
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
      "question": "Statement I: The viscosity of liquids decreases as temperature rises.\nStatement II: The viscosity of gases decreases as temperature rises.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "Warming weakens the cohesive forces in a liquid, so its viscosity falls (I true). In gases, viscosity comes from molecular momentum transfer, which increases with temperature (II false).",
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
      "id": "dpp-p09",
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The terminal velocity of a small sphere falling through a viscous liquid is proportional to",
      "options": [
        "its radius",
        "the inverse of its radius",
        "the cube of its radius",
        "the square of its radius"
      ],
      "correctIndex": 3,
      "solution": "v_t = 2r²(ρ − σ)g/9η ∝ r²: weight and buoyancy grow as r³ while Stokes drag grows only as r.",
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
      "question": "Twenty-seven identical drops each falling at terminal speed 2 cm s⁻¹ combine into one drop. Its terminal speed is",
      "options": [
        "2 cm s⁻¹",
        "18 cm s⁻¹",
        "6 cm s⁻¹",
        "54 cm s⁻¹"
      ],
      "correctIndex": 1,
      "solution": "R = 27^{1/3}r = 3r; v ∝ r², so v′ = 9 × 2 = 18 cm s⁻¹.",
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
      "question": "The excess pressure inside a soap bubble of radius 3 cm (S = 0.03 N m⁻¹) is",
      "options": [
        "2 Pa",
        "1 Pa",
        "8 Pa",
        "4 Pa"
      ],
      "correctIndex": 3,
      "solution": "A soap bubble has two surfaces: Δp = 4S/R = 4 × 0.03/0.03 = 4 Pa. (2 Pa is the one-surface value.)",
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
      "number": 12,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Water rises 6 cm in a capillary tube. In a tube of the same glass with half the radius, it rises",
      "options": [
        "12 cm",
        "3 cm",
        "6 cm",
        "24 cm"
      ],
      "correctIndex": 0,
      "solution": "h = 2S cos θ/ρgr ∝ 1/r: halving r doubles h to 12 cm.",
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
      "question": "Mercury in a glass capillary tube",
      "options": [
        "stays level with the outside surface",
        "falls below the outside level with a convex meniscus",
        "rises with a concave meniscus",
        "rises with a convex meniscus"
      ],
      "correctIndex": 1,
      "solution": "Mercury does not wet glass (θ ≈ 140°, cos θ < 0), so h is negative: the mercury is depressed and its meniscus is convex upward.",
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
      "question": "When air is blown between two sheets of paper held a little apart, the sheets",
      "options": [
        "stay where they are",
        "begin to vibrate apart",
        "move toward each other",
        "move apart"
      ],
      "correctIndex": 2,
      "solution": "Fast-moving air between the sheets has lower pressure than the still air outside (Bernoulli), so the sheets are pushed together.",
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
      "question": "Assertion (A): Small liquid drops are nearly spherical.\n\nReason (R): For a given volume a sphere has the least surface area, and surface tension tends to minimise the surface energy.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "For small drops, surface effects dominate gravity; the surface takes the shape of least area — a sphere. Both true; the reason explains it.",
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
      "question": "Hydraulic brakes in a car work on",
      "options": [
        "Archimedes' principle",
        "Bernoulli's principle",
        "Stokes' law",
        "Pascal's law"
      ],
      "correctIndex": 3,
      "solution": "Pressure applied at the master cylinder is transmitted undiminished through the brake fluid to the wheel cylinders (Pascal's law).",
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
      "question": "A greased steel needle placed gently can float on water because of",
      "options": [
        "atmospheric pressure",
        "surface tension",
        "buoyancy",
        "viscosity"
      ],
      "correctIndex": 1,
      "solution": "The needle depresses the surface, which acts like a stretched membrane; the vertical components of surface tension along the depression support its weight. Its density is far too high for buoyancy alone.",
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
      "question": "A tank is filled with water to height H. A hole in its side throws the jet farthest when the hole is at a height (from the bottom) of",
      "options": [
        "H",
        "H/2",
        "H/4",
        "3H/4"
      ],
      "correctIndex": 1,
      "solution": "With the hole at height y, depth below surface is H − y: R = 2√(y(H − y)), maximum at y = H/2, where R = H.",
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
      "question": "The work needed to blow a soap bubble of radius 1 cm (S = 0.03 N m⁻¹) is about",
      "options": [
        "1.5 × 10⁻⁴ J",
        "1.9 × 10⁻⁵ J",
        "7.5 × 10⁻⁵ J",
        "3.8 × 10⁻⁵ J"
      ],
      "correctIndex": 2,
      "solution": "Two surfaces: W = S × 2 × 4πR² = 0.03 × 8π × 10⁻⁴ ≈ 7.5 × 10⁻⁵ J. One surface would give half.",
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
      "question": "The SI unit of the coefficient of viscosity is",
      "options": [
        "Pa s",
        "N s m⁻¹",
        "N m s⁻²",
        "kg m⁻¹"
      ],
      "correctIndex": 0,
      "solution": "η = F/(A dv/dy): N/(m² × s⁻¹) = N s m⁻² = Pa s. (1 poise = 0.1 Pa s.)",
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
      "question": "Assertion (A): If a capillary tube is shorter than the height to which water would rise in it, water flows out of the top continuously.\n\nReason (R): The height of capillary rise is inversely proportional to the radius of the tube.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Water rises to the top but does not overflow: the meniscus radius increases so that 2S/R balances ρgh for the available height — otherwise we would have a perpetual fountain. The assertion is false; the reason is a true statement.",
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
      "question": "A solid of density 2500 kg m⁻³ weighs 10 N in air. Fully immersed in a liquid of density 800 kg m⁻³, it weighs",
      "options": [
        "2.5 N",
        "6.8 N",
        "3.2 N",
        "8 N"
      ],
      "correctIndex": 1,
      "solution": "W_app = W(1 − ρ_f/ρ) = 10(1 − 0.32) = 6.8 N. 3.2 N is the buoyant force, not the apparent weight.",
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
      "question": "Statement I: Bernoulli's equation is a statement of conservation of energy for a moving fluid.\nStatement II: Bernoulli's equation applies equally well to turbulent flow.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "Bernoulli's equation follows from the work–energy theorem: I is true. It assumes steady streamline flow of a non-viscous fluid; it fails for turbulent flow: II is false.",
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
      "question": "Water (η = 10⁻³ Pa s) flows at 0.1 m s⁻¹ in a pipe of diameter 2 cm. The Reynolds number and the nature of flow are",
      "options": [
        "20, streamline",
        "2000, at the onset of turbulence",
        "200, streamline",
        "20 000, fully turbulent"
      ],
      "correctIndex": 1,
      "solution": "Re = ρvd/η = 1000 × 0.1 × 0.02/10⁻³ = 2000 — around the critical value where streamline flow becomes unstable.",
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
      "id": "xp-p35",
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Two soap bubbles of unequal size are connected by a tube with a tap. When the tap is opened,",
      "options": [
        "the smaller bubble shrinks and the larger grows",
        "the larger bubble shrinks and the smaller grows",
        "both reach the same size",
        "nothing happens"
      ],
      "correctIndex": 0,
      "solution": "Excess pressure 4S/R is greater in the smaller bubble, so air flows from it into the larger one. The process continues until the small bubble collapses to a film cap with the same radius of curvature as the large bubble.",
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
      "question": "Assertion (A): A heavier raindrop falls faster than a lighter one when both have reached their terminal speeds.\n\nReason (R): Stokes' drag on a sphere is proportional to its speed.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "v_t ∝ r², so bigger (heavier) drops fall faster: the assertion is true. The reason is also true, but the explanation lies in the comparison of r³-weight with r-drag, which the reason does not give.",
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
      "id": "exp-terminal-velocity",
      "title": "Viscosity from terminal velocity",
      "aim": "Determine the coefficient of viscosity of a viscous liquid by measuring the terminal velocity of small spheres.",
      "method": [
        "Fill a tall glass cylinder with the liquid (e.g. glycerine) and mark two levels well below the surface, so the balls have reached terminal speed before the first mark.",
        "Measure the diameter of several small steel balls with a screw gauge; note the densities of the steel and the liquid.",
        "Drop each ball gently along the axis of the cylinder and time its fall between the marks; repeat for balls of different radii.",
        "Compute v_t = distance/time and plot v_t against r²; the graph should be a straight line through the origin.",
        "Find η = 2(ρ − σ)g/(9 × slope).",
        "Precautions: drop balls along the axis, away from the walls; ensure no air bubbles cling to the balls; note the liquid temperature, since η varies strongly with it."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-capillary-rise",
      "title": "Surface tension by capillary rise",
      "aim": "Determine the surface tension of water from the height of capillary rise.",
      "method": [
        "Clean a capillary tube thoroughly and clamp it vertically in water in a wide vessel.",
        "Measure the height h of the meniscus above the outside level with a travelling microscope.",
        "Measure the internal radius r of the tube at the meniscus position with the microscope.",
        "Taking θ ≈ 0 for clean glass and water, compute S = ρghr/2.",
        "Precautions: the tube must be clean and wetted first; read the bottom of the meniscus; keep the tube vertical."
      ],
      "provenance": {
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
      "text": "Pressure; variation with depth (derivation); gauge pressure; barometer.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pascal's law and hydraulic machines.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Archimedes' principle; floating.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Streamline/turbulent flow; continuity.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Bernoulli's equation (derivation) and applications; Torricelli (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Viscosity; Stokes' law; terminal velocity (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Reynolds number; Poiseuille's equation.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Surface tension and energy; merging drops.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Excess pressure in drops and bubbles (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Contact angle; capillary rise (derivation).",
      "provenance": {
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

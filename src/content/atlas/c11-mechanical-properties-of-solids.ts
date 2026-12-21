// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11MechanicalPropertiesOfSolids: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-mechanical-properties-of-solids",
  "cls": "11",
  "slug": "mechanical-properties-of-solids",
  "title": "Mechanical Properties of Solids",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 8 Mechanical Properties of Solids (rationalised)",
    "neetUnit": "Unit 7 Properties of Solids and Liquids",
    "jeeMainUnit": "Unit 7 Properties of Solids and Liquids",
    "jeeAdvancedArea": "Mechanics — elastic properties: Young's modulus",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Real solids are not perfectly rigid: forces stretch, compress, twist and squeeze them. This chapter describes how much a solid deforms under a given load, using stress (force per unit area) and strain (fractional deformation). Within the elastic limit the two are proportional (Hooke's law), and the constants of proportionality — Young's modulus, the shear modulus and the bulk modulus — characterise the material. The chapter then reads the stress–strain curve, introduces Poisson's ratio, computes the elastic energy stored in a deformed body, and applies these ideas to thermal stress, wires under their own weight, composite wires and engineering design.",
    "learningOutcomes": [
      "Define elasticity and plasticity and distinguish elastic from plastic deformation.",
      "Define longitudinal, shear and volume stress and strain.",
      "State Hooke's law and define Young's, shear and bulk moduli and compressibility.",
      "Interpret the stress–strain curve: proportional limit, elastic limit, yield point, ultimate strength and fracture.",
      "Compare ductile, brittle and elastomeric materials.",
      "Use Poisson's ratio and the relations among elastic constants.",
      "Calculate the elastic potential energy stored in a stretched wire.",
      "Solve problems on thermal stress, wires under their own weight, composite wires and beams."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-stress-strain",
      "title": "Stress, Strain and the Elastic Moduli",
      "sectionIds": [
        "elasticity",
        "stress",
        "strain",
        "hookes-law",
        "stress-strain-curve",
        "youngs-modulus",
        "shear-modulus",
        "bulk-modulus",
        "poissons-ratio"
      ]
    },
    {
      "id": "part-energy-applications",
      "title": "Elastic Energy and Applications",
      "sectionIds": [
        "elastic-energy",
        "thermal-stress",
        "self-weight",
        "applications"
      ]
    }
  ],
  "notes": [
    {
      "id": "elasticity",
      "heading": "Elasticity and plasticity",
      "body": "When forces act on a solid, its shape or size changes. The atoms shift slightly from their equilibrium positions and interatomic forces resist the change, much like tiny springs.\n\nElasticity is the property by which a body regains its original shape and size when the deforming force is removed. Plasticity is the tendency to keep the deformation. No real material is perfectly elastic or perfectly plastic: steel is highly elastic for small loads; putty and wet clay are close to plastic.\n\n\"Elastic\" in physics means \"returns to its shape\", not \"stretches easily\". Steel is more elastic than rubber in this sense: it needs a far larger stress for the same strain, and it returns to its shape more completely.\n\nElastic after-effect and fatigue. Some bodies take time to recover (quartz recovers almost at once, glass more slowly). Repeated loading can weaken a material until it fails below its normal breaking stress (elastic fatigue) — the reason metal parts are designed with a safety factor.",
      "points": [
        "Elastic: regains shape; plastic: keeps the deformation.",
        "Restoring forces come from interatomic forces.",
        "More elastic = larger modulus (steel > rubber)."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "stress",
      "heading": "Stress",
      "body": "When a body is deformed, internal restoring forces develop. The restoring force per unit area is the stress:\n\n  stress = F/A  (unit N m⁻² = Pa; dimensions M L⁻¹ T⁻²).\n\nIn equilibrium the restoring force equals the applied force, so stress is computed from the applied force.\n\nKinds of stress.\n- Longitudinal (normal) stress: force perpendicular to the area. Tensile when it stretches the body, compressive when it shortens it.\n- Shearing (tangential) stress: force parallel to the area, as when a book's cover is pushed sideways while the bottom is held.\n- Hydraulic (volume) stress: uniform pressure p on all faces of a body immersed in a fluid; the stress equals p.\n\nStress is not a vector; it has magnitude and also depends on both the force direction and the orientation of the surface (it is a tensor). At this level it is treated as a magnitude with a stated type.",
      "points": [
        "Stress = restoring force per unit area (Pa).",
        "Normal (tensile/compressive), shear, hydraulic.",
        "Same units as pressure, but not the same idea in general."
      ],
      "formulaRefs": [
        "f-stress"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "strain",
      "heading": "Strain",
      "body": "Strain is the fractional change in a dimension: a ratio, so it has no units.\n\n- Longitudinal strain = ΔL/L (change in length ÷ original length).\n- Shearing strain = Δx/L = tan θ ≈ θ, where Δx is the relative sideways displacement of two faces a distance L apart and θ is the angle through which a vertical edge turns.\n- Volume strain = ΔV/V.\n\nStrains in engineering are small: a steel wire may stretch by about one part in a thousand before it stops behaving elastically.",
      "points": [
        "Longitudinal ΔL/L; shear θ ≈ Δx/L; volume ΔV/V.",
        "Strain is dimensionless."
      ],
      "formulaRefs": [
        "f-strain"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "hookes-law",
      "heading": "Hooke's law",
      "body": "For small deformations, stress is proportional to strain:\n\n  stress = (modulus of elasticity) × strain.\n\nThe constant depends on the material and the type of deformation, not on the size or shape of the sample. Its unit is that of stress (Pa), since strain is dimensionless.\n\nFor a wire of length L and cross-section A, Hooke's law gives F = (YA/L)ΔL: a wire behaves as a spring of stiffness\n\n  k = YA/L.\n\nA longer wire is softer and a thicker wire stiffer. Cutting a wire in half doubles its stiffness — exactly as for a spring cut in half.",
      "points": [
        "Stress ∝ strain within the proportional limit.",
        "Wire as a spring: k = YA/L.",
        "Modulus depends on material only."
      ],
      "formulaRefs": [
        "f-hooke"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "stress-strain-curve",
      "heading": "The stress–strain curve",
      "body": "A wire loaded gradually in tension gives the following typical curve for a ductile metal:\n\n- O to A — proportional region. Stress ∝ strain (Hooke's law). A is the proportional limit.\n- A to B — elastic but not linear. The wire still recovers fully on unloading. B is the elastic limit (yield point); its stress is the yield strength σ_y.\n- B to D — plastic region. Beyond the yield point the strain grows rapidly; unloading leaves a permanent set. D marks the greatest stress the wire can bear, the ultimate tensile strength σ_u.\n- D to E — necking. A part of the wire narrows; fracture occurs at E.\n\nDuctile and brittle. If D and E are far apart, the material is ductile (copper, mild steel): it can be drawn into wires. If they are close, it is brittle (cast iron, glass): it breaks soon after the elastic limit.\n\nElastomers. Rubber and biological tissue such as the aorta can be stretched to several times their length and still return; their stress–strain curves are not straight and Hooke's law does not apply. Unloading follows a lower curve than loading (elastic hysteresis), and the area between the curves is the energy dissipated per cycle — the reason rubber is used to absorb vibrations.",
      "points": [
        "Proportional limit → elastic limit (yield) → ultimate strength → fracture.",
        "Ductile: wide plastic range; brittle: little or none.",
        "Elastomers: large reversible strain, no Hooke's law, hysteresis."
      ],
      "figures": [
        {
          "id": "fig-d01-stress-strain",
          "src": "/content/c11-mechanical-properties-of-solids/D01-stress-strain.svg",
          "alt": "Stress against strain for a ductile metal wire. From the origin O the graph is a straight line to A, the proportional limit; it bends slightly to B, the elastic limit or yield point; then rises in the plastic region to a maximum at D, the ultimate tensile strength; then falls to E, where the wire fractures. A dashed line from a point in the plastic region, parallel to OA, meets the strain axis at a non-zero value, showing permanent set on unloading.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d02-material-curves",
          "src": "/content/c11-mechanical-properties-of-solids/D02-material-curves.svg",
          "alt": "Three stress–strain curves on one set of axes. A brittle material rises steeply in a straight line and breaks abruptly at a small strain (marked with a cross). A ductile metal rises steeply, then curves over with a long plastic region before breaking. An elastomer such as rubber reaches large strain at low stress along an S-shaped loading curve and returns along a lower unloading curve, enclosing a hysteresis loop.",
          "provenance": {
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
      "id": "youngs-modulus",
      "heading": "Young's modulus",
      "body": "Young's modulus is the ratio of longitudinal stress to longitudinal strain:\n\n  Y = (F/A)/(ΔL/L) = FL/(AΔL).\n\nFor a wire of diameter d, A = πd²/4. Typical values: steel ≈ 2.0 × 10¹¹ Pa, copper ≈ 1.1 × 10¹¹ Pa, aluminium ≈ 0.7 × 10¹¹ Pa, rubber only about 10⁶–10⁷ Pa. Metals have large Y; that is why they are used where little deformation is wanted.\n\nConsequences. For a given load: ΔL ∝ L/(Ad²) — a wire twice as long stretches twice as much; a wire of double diameter stretches a quarter as much.\n\nMeasuring Y. In a typical school apparatus (a Searle-type arrangement), a long test wire and an identical reference wire hang side by side from the same rigid support, so that sagging of the support or temperature changes affect both equally. Loads are added to the test wire and its extension relative to the reference is read with a vernier or micrometer. The slope of the load–extension graph, within the linear region, gives Y = (slope) × L/A.\n\nDerivation — Extension of a loaded wire\n1. A load F hangs from a wire of length L and cross-section A; in equilibrium the tension is F throughout.\n2. Stress = F/A; strain = ΔL/L.\n3. Hooke's law: F/A = Y ΔL/L.\n4. Rearrange: ΔL = FL/(AY).\nResult: ΔL = FL/(AY); for a wire of diameter d, ΔL = 4FL/(πd²Y).",
      "points": [
        "Y = FL/(AΔL); steel ≈ 2 × 10¹¹ Pa.",
        "ΔL ∝ L and ∝ 1/d² for a given load.",
        "Reference wire cancels support sag and thermal effects."
      ],
      "figures": [
        {
          "id": "fig-d03-wire-load",
          "src": "/content/c11-mechanical-properties-of-solids/D03-wire-load.svg",
          "alt": "A wire of original length L and cross-sectional area A hangs from a rigid support. A load of weight F = Mg at its lower end stretches it by ΔL; the original end position is shown dashed. The tension in the wire equals F throughout.",
          "provenance": {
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
        "f-youngs"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "shear-modulus",
      "heading": "Shear modulus (modulus of rigidity)",
      "body": "The shear modulus G (also written η) is the ratio of shearing stress to shearing strain:\n\n  G = (F/A)/θ = FL/(AΔx),\n\nwhere F is the tangential force on a face of area A and θ ≈ Δx/L is the shear angle.\n\nFor most materials G is about one third of Y (steel ≈ 0.8 × 10¹¹ Pa). Solids resist shear; fluids do not — a fluid has no shear modulus, which is why it flows. Shear is what twists a shaft, and the shear modulus of a wire sets the period of a torsion pendulum.",
      "points": [
        "G = (F/A)/θ with θ ≈ Δx/L.",
        "G ≈ Y/3 for most metals.",
        "Fluids have G = 0."
      ],
      "figures": [
        {
          "id": "fig-d04-shear",
          "src": "/content/c11-mechanical-properties-of-solids/D04-shear.svg",
          "alt": "A rectangular block of height L fixed to the ground at its base. A tangential force F acts on its top face of area A, displacing the top by Δx relative to the base. The vertical side edges tilt through a small angle θ, where tan θ = Δx/L. The undeformed shape is shown dashed.",
          "provenance": {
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
        "f-shear-modulus"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "bulk-modulus",
      "heading": "Bulk modulus and compressibility",
      "body": "When a body is subjected to a uniform increase in pressure Δp, its volume decreases by ΔV. The bulk modulus is\n\n  B = −Δp/(ΔV/V).\n\nThe minus sign makes B positive, since ΔV is negative for an increase of pressure. The reciprocal, compressibility k = 1/B, measures how easily a substance is compressed.\n\nSolids are least compressible (steel B ≈ 1.6 × 10¹¹ Pa), liquids more (water ≈ 2.2 × 10⁹ Pa), and gases most of all. For a gas compressed slowly at constant temperature, B equals its pressure; for rapid (adiabatic) compression, B = γp. Bulk modulus is the only modulus that solids, liquids and gases all have.",
      "points": [
        "B = −Δp V/ΔV; compressibility = 1/B.",
        "B_solid > B_liquid ≫ B_gas.",
        "Gas: B = p (isothermal) or γp (adiabatic)."
      ],
      "figures": [
        {
          "id": "fig-d05-bulk",
          "src": "/content/c11-mechanical-properties-of-solids/D05-bulk.svg",
          "alt": "A cube (drawn as a square) inside a fluid, with equal pressure arrows p pressing inward on every face. A smaller dashed square inside shows the reduced volume V − ΔV. The shape stays the same; only the volume changes.",
          "provenance": {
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
        "f-bulk-modulus"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "poissons-ratio",
      "heading": "Poisson's ratio",
      "body": "A wire that is stretched also becomes thinner. The lateral strain is Δd/d; the Poisson's ratio is\n\n  σ = −(Δd/d)/(ΔL/L),\n\nthe minus sign making σ positive. It is a pure number; for most metals it lies between about 0.25 and 0.35, and for rubber it approaches 0.5.\n\nVolume change in stretching. For a wire, ΔV/V ≈ ΔL/L + 2Δd/d = (ΔL/L)(1 − 2σ). The volume stays constant only if σ = 0.5, so σ cannot exceed 0.5 for a stable material (in theory, −1 < σ < 0.5).\n\nRelations among the constants (isotropic materials):\n\n  Y = 2G(1 + σ),  Y = 3B(1 − 2σ).\n\nOnly two of Y, G, B and σ are independent.",
      "points": [
        "σ = lateral strain/longitudinal strain (magnitudes); ≈ 0.3 for metals.",
        "ΔV/V = (1 − 2σ)ΔL/L; σ = 0.5 ⇒ no volume change.",
        "Y = 2G(1 + σ) = 3B(1 − 2σ)."
      ],
      "formulaRefs": [
        "f-poisson",
        "f-moduli-relation"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "elastic-energy",
      "heading": "Elastic potential energy",
      "body": "Work done in stretching a wire is stored as elastic potential energy. Because the force grows from zero in proportion to the extension, the work is the area of a triangle under the force–extension line:\n\n  U = ½ F ΔL = ½ (YA/L)(ΔL)².\n\nDividing by the volume AL gives the energy density\n\n  u = ½ × stress × strain = stress²/(2Y) = ½Y(strain)².\n\nCaution. When a load is attached and released suddenly, it falls past the equilibrium point and oscillates; the gravitational PE lost (FΔL) is twice the elastic energy stored at equilibrium (½FΔL). Only half the work done by the load is stored — the rest goes into kinetic energy and is eventually dissipated as heat.\n\nDerivation — Energy stored in a stretched wire\n1. At extension x the tension is f = (YA/L)x.\n2. Work for a further extension dx: dW = (YA/L)x dx.\n3. Total: W = (YA/L)∫₀^ΔL x dx = ½(YA/L)(ΔL)².\n4. With F = (YA/L)ΔL this is ½FΔL; per unit volume AL it is ½(F/A)(ΔL/L).\nResult: U = ½FΔL; u = ½ stress × strain = stress²/2Y.",
      "points": [
        "U = ½FΔL = ½(YA/L)ΔL².",
        "u = ½ stress × strain = stress²/2Y.",
        "Sudden loading: only half of the load's PE loss is stored."
      ],
      "figures": [
        {
          "id": "fig-d06-energy-area",
          "src": "/content/c11-mechanical-properties-of-solids/D06-energy-area.svg",
          "alt": "Graph of stretching force F against extension x for a wire within its proportional limit: a straight line from the origin to the point (ΔL, F). The triangular area under the line is shaded and equals the elastic potential energy U = ½FΔL.",
          "provenance": {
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
        "f-elastic-energy",
        "f-energy-density"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "thermal-stress",
      "heading": "Thermal stress",
      "body": "A rod of length L and expansion coefficient α, heated through ΔT, would freely expand by LαΔT. If rigid supports prevent the expansion, the supports must compress the rod by exactly that amount. The resulting strain is αΔT, so the thermal stress is\n\n  σ = YαΔT,\n\nand the force on each support is F = YAαΔT. Neither depends on the rod's length.\n\nFor a steel rail (Y = 2 × 10¹¹ Pa, α = 1.2 × 10⁻⁵ K⁻¹) a temperature rise of 30 K would give a stress of 7.2 × 10⁷ Pa — large enough to buckle the track, which is why gaps or welded rails under pre-tension are used. Cooling a clamped rod instead produces tensile stress.",
      "points": [
        "Clamped rod: thermal stress YαΔT, force YAαΔT.",
        "Independent of length.",
        "Heating → compressive; cooling → tensile."
      ],
      "figures": [
        {
          "id": "fig-d07-thermal-stress",
          "src": "/content/c11-mechanical-properties-of-solids/D07-thermal-stress.svg",
          "alt": "A rod fixed between two rigid walls is heated through ΔT. It cannot expand, so each wall pushes inward on the rod with a force F = YAαΔT, putting the rod under compressive stress YαΔT.",
          "provenance": {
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
        "f-thermal-stress"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "self-weight",
      "heading": "Wires under their own weight and composite wires",
      "body": "A rod hanging under its own weight. A uniform rod of length L, density ρ and cross-section A hangs from its top. The tension at a point is the weight of the part below it, so tension rises from zero at the bottom to the whole weight W at the top. The total extension is\n\n  ΔL = ρgL²/(2Y) = WL/(2AY),\n\nhalf the extension that the same weight would produce if hung at the bottom of a weightless wire. If a load M also hangs at the bottom of a rod of mass m: ΔL = (M + m/2)gL/(AY).\n\nLongest wire before breaking. The greatest stress occurs at the top: ρgL. The wire breaks when ρgL equals the breaking stress σ_b, so L_max = σ_b/(ρg), independent of the cross-section.\n\nComposite wires. Two wires joined end to end (series) carry the same tension; their extensions add, so 1/k = 1/k₁ + 1/k₂ with k = YA/L. Two wires side by side (parallel) stretch equally and share the load, so k = k₁ + k₂.\n\nDerivation — Extension of a rod under its own weight\n1. Take an element dx at height x above the lower end. The tension there equals the weight of the length x below: T = ρAgx.\n2. Extension of the element: d(ΔL) = T dx/(AY) = ρgx dx/Y.\n3. Integrate from 0 to L: ΔL = (ρg/Y)(L²/2).\n4. With W = ρALg: ΔL = WL/(2AY).\nResult: ΔL = ρgL²/2Y — as if half the weight hung at the end.",
      "points": [
        "Own weight: ΔL = ρgL²/2Y = WL/2AY.",
        "Breaking length L_max = σ_b/(ρg), independent of A.",
        "Wires in series: extensions add; in parallel: forces add."
      ],
      "figures": [
        {
          "id": "fig-d08-self-weight",
          "src": "/content/c11-mechanical-properties-of-solids/D08-self-weight.svg",
          "alt": "A uniform rod of length L hangs from a ceiling. A thin element of thickness dx is marked at height x above the lower end. The tension at the element equals the weight of the rod below it, ρAgx, so tension grows linearly from zero at the bottom to the full weight at the top. A small graph beside the rod shows tension rising linearly with x.",
          "provenance": {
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
        "f-self-weight",
        "f-spring-equivalent"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "applications",
      "heading": "Applications of elastic behaviour",
      "body": "Ropes and cables. A crane rope must carry its load with a safety factor (often about 10) below its breaking load. For a 10 t load with steel of yield strength about 3 × 10⁸ Pa, the required radius r satisfies πr² × 3 × 10⁸ ≥ 10⁴ × 9.8 × 10, giving r ≈ 3 cm. In practice many thin wires are twisted together for flexibility.\n\nBeams. A rectangular beam of length L, breadth b and depth d, supported at its ends and loaded by W at the centre, sags by\n\n  δ = WL³/(4bd³Y).\n\nδ ∝ 1/d³ but only ∝ 1/b, so beams are laid with the larger dimension vertical. An I-section puts material far from the centre, where it resists bending, and saves weight; but too thin a web makes the beam buckle.\n\nMountains. The stress at the base of a mountain of height h is about ρgh. Setting it equal to the elastic limit of typical rock (≈ 3 × 10⁸ Pa, with ρ ≈ 3 × 10³ kg m⁻³) gives h ≈ 10 km — consistent with the heights of Earth's tallest mountains.\n\nBridges and pillars. Pillars with spread ends distribute load over a larger area and reduce stress; bridges are designed so that traffic, wind and their own weight never exceed the elastic limit.",
      "points": [
        "Rope radius from load × safety factor ≤ σ_y × area.",
        "Beam sag δ = WL³/4bd³Y: depth matters most.",
        "Mountain height limited by rock's yield stress (~10 km)."
      ],
      "formulaRefs": [
        "f-beam"
      ],
      "provenance": {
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
      "text": "Elastic: regains shape; plastic: keeps deformation; 'more elastic' = larger modulus.",
      "ref": "elasticity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stress = F/A (Pa): tensile, compressive, shear, hydraulic.",
      "ref": "stress",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Strain: ΔL/L, θ ≈ Δx/L, ΔV/V — dimensionless.",
      "ref": "strain",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hooke's law: stress ∝ strain within the proportional limit.",
      "ref": "hookes-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Wire as spring: k = YA/L; cut in half ⇒ k doubles.",
      "ref": "hookes-law",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Curve: proportional limit → elastic limit (yield) → ultimate strength → fracture.",
      "ref": "stress-strain-curve",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ductile: long plastic region; brittle: breaks near elastic limit; elastomers: no Hooke's law, hysteresis.",
      "ref": "stress-strain-curve",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Y = FL/(AΔL); steel 2 × 10¹¹ Pa; ΔL ∝ L/d².",
      "ref": "youngs-modulus",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "G = (F/A)/θ; G ≈ Y/3; fluids have no shear modulus.",
      "ref": "shear-modulus",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "B = −Δp V/ΔV; compressibility 1/B; gas B = p or γp.",
      "ref": "bulk-modulus",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Poisson's ratio σ = −(Δd/d)/(ΔL/L), between 0 and 0.5 in practice.",
      "ref": "poissons-ratio",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Y = 2G(1 + σ) = 3B(1 − 2σ).",
      "ref": "poissons-ratio",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "U = ½FΔL; u = ½ stress × strain = stress²/2Y.",
      "ref": "elastic-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sudden load: extension 2× the static value at the lowest point.",
      "ref": "elastic-energy",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Thermal stress YαΔT, force YAαΔT, independent of L.",
      "ref": "thermal-stress",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Own weight: ΔL = ρgL²/2Y; L_max = σ_b/ρg.",
      "ref": "self-weight",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Series wires: 1/k adds; parallel wires: k adds.",
      "ref": "self-weight",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Beam sag WL³/4bd³Y: depth d matters most; I-beams.",
      "ref": "applications",
      "provenance": {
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
      "id": "f-stress",
      "label": "Stress",
      "expression": "stress = F/A",
      "variables": [
        {
          "symbol": "F",
          "name": "restoring (= applied) force",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "A",
          "name": "area",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "force uniformly distributed over A"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "using the diameter for A instead of πd²/4"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-strain",
      "label": "Strain",
      "expression": "longitudinal ΔL/L; shear θ ≈ Δx/L; volume ΔV/V",
      "variables": [
        {
          "symbol": "ΔL",
          "name": "change in length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "L",
          "name": "original length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "small deformations"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "dividing by the final length"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-hooke",
      "label": "Hooke's law",
      "expression": "stress = modulus × strain",
      "variables": [
        {
          "symbol": "modulus",
          "name": "Y, G or B",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "within the proportional limit"
      ],
      "derivedFrom": "Experimental law",
      "commonMistakes": [
        "applying it to rubber or beyond the elastic limit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-youngs",
      "label": "Young's modulus",
      "expression": "Y = FL/(AΔL); ΔL = FL/(AY)",
      "variables": [
        {
          "symbol": "Y",
          "name": "Young's modulus",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "longitudinal tension or compression, linear region"
      ],
      "derivedFrom": "Hooke's law for longitudinal stress",
      "commonMistakes": [
        "forgetting to convert mm² to m²"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-shear-modulus",
      "label": "Shear modulus",
      "expression": "G = (F/A)/θ = FL/(AΔx)",
      "variables": [
        {
          "symbol": "G",
          "name": "shear modulus (rigidity)",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "θ",
          "name": "shear angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "small shear angle"
      ],
      "derivedFrom": "Hooke's law for shear",
      "commonMistakes": [
        "using the area perpendicular to the force"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-bulk-modulus",
      "label": "Bulk modulus",
      "expression": "B = −Δp/(ΔV/V); compressibility = 1/B",
      "variables": [
        {
          "symbol": "B",
          "name": "bulk modulus",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "Δp",
          "name": "pressure increase",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "uniform pressure"
      ],
      "derivedFrom": "Hooke's law for volume",
      "commonMistakes": [
        "dropping the minus sign and getting a negative B"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-poisson",
      "label": "Poisson's ratio",
      "expression": "σ = −(Δd/d)/(ΔL/L); ΔV/V = (1 − 2σ)ΔL/L",
      "variables": [
        {
          "symbol": "σ",
          "name": "Poisson's ratio",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "d",
          "name": "diameter",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "isotropic material, small strain"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "giving σ a unit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-moduli-relation",
      "label": "Relations among elastic constants",
      "expression": "Y = 2G(1 + σ) = 3B(1 − 2σ)",
      "variables": [
        {
          "symbol": "Y, G, B",
          "name": "moduli",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "isotropic material"
      ],
      "derivedFrom": "Superposition of strains (stated)",
      "commonMistakes": [
        "using them for anisotropic crystals"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-spring-equivalent",
      "label": "Wire as a spring",
      "expression": "k = YA/L; series 1/k = Σ1/kᵢ; parallel k = Σkᵢ",
      "variables": [
        {
          "symbol": "k",
          "name": "stiffness",
          "unit": "N m⁻¹",
          "dimension": "[M T-2]"
        }
      ],
      "conditions": [
        "within the proportional limit"
      ],
      "derivedFrom": "F = (YA/L)ΔL",
      "commonMistakes": [
        "adding stiffnesses of wires joined end to end"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-elastic-energy",
      "label": "Elastic potential energy",
      "expression": "U = ½FΔL = ½(YA/L)(ΔL)²",
      "variables": [
        {
          "symbol": "U",
          "name": "stored energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "linear region"
      ],
      "derivedFrom": "Area under F–x line",
      "commonMistakes": [
        "writing FΔL (the work by a suddenly applied load)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-energy-density",
      "label": "Energy density",
      "expression": "u = ½ × stress × strain = stress²/2Y = ½Y(strain)²",
      "variables": [
        {
          "symbol": "u",
          "name": "energy per unit volume",
          "unit": "J m⁻³",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "linear region"
      ],
      "derivedFrom": "U/(AL)",
      "commonMistakes": [
        "omitting the ½"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-thermal-stress",
      "label": "Thermal stress",
      "expression": "σ = YαΔT; F = YAαΔT",
      "variables": [
        {
          "symbol": "α",
          "name": "linear expansion coefficient",
          "unit": "K⁻¹",
          "dimension": "[K-1]"
        },
        {
          "symbol": "ΔT",
          "name": "temperature change",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "rod held between rigid supports"
      ],
      "derivedFrom": "Prevented strain αΔT",
      "commonMistakes": [
        "including L in the force"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-self-weight",
      "label": "Rod under its own weight",
      "expression": "ΔL = ρgL²/2Y = WL/2AY; L_max = σ_b/ρg",
      "variables": [
        {
          "symbol": "ρ",
          "name": "density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "σ_b",
          "name": "breaking stress",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        }
      ],
      "conditions": [
        "uniform rod hanging from its top"
      ],
      "derivedFrom": "Integrate tension ρAgx along the rod",
      "commonMistakes": [
        "using the full weight at the end (twice the answer)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-beam",
      "label": "Sag of a centrally loaded beam",
      "expression": "δ = WL³/(4bd³Y)",
      "variables": [
        {
          "symbol": "b",
          "name": "breadth",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "d",
          "name": "depth",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "W",
          "name": "central load",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "rectangular beam on two end supports"
      ],
      "derivedFrom": "Beam theory (stated)",
      "commonMistakes": [
        "swapping b and d"
      ],
      "provenance": {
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
      "id": "g-stress-strain",
      "title": "G1 — Stress, strain and Hooke's law",
      "formulaIds": [
        "f-stress",
        "f-strain",
        "f-hooke"
      ]
    },
    {
      "id": "g-moduli",
      "title": "G2 — Elastic moduli and Poisson's ratio",
      "formulaIds": [
        "f-youngs",
        "f-shear-modulus",
        "f-bulk-modulus",
        "f-poisson",
        "f-moduli-relation",
        "f-spring-equivalent"
      ]
    },
    {
      "id": "g-energy",
      "title": "G3 — Energy, thermal stress and applications",
      "formulaIds": [
        "f-elastic-energy",
        "f-energy-density",
        "f-thermal-stress",
        "f-self-weight",
        "f-beam"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-stress",
    "f-strain",
    "f-hooke",
    "f-youngs",
    "f-shear-modulus",
    "f-bulk-modulus",
    "f-spring-equivalent",
    "f-elastic-energy"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A steel wire 2 m long and 1 mm in diameter supports a 10 kg mass. Find the stress in it and its extension. (Y = 2.0 × 10¹¹ Pa, g = 9.8 m s⁻²)",
      "steps": [
        "Given: L = 2 m; d = 1 mm; m = 10 kg; Y = 2.0 × 10¹¹ Pa",
        "Required: stress and ΔL",
        "Principle: Stress = F/A; ΔL = FL/(AY). — Within the elastic limit, strain = stress/Y.",
        "A = π(0.5 × 10⁻³)² = 7.85 × 10⁻⁷ m².",
        "Stress = 98/7.85 × 10⁻⁷ ≈ 1.25 × 10⁸ Pa.",
        "Strain = 1.25 × 10⁸/2 × 10¹¹ = 6.24 × 10⁻⁴; ΔL = 2 × 6.24 × 10⁻⁴ ≈ 1.25 × 10⁻³ m.",
        "Alternative: ΔL = 4FL/(πd²Y) in one step.",
        "Trap: Using A = πd² or πr² with r in mm."
      ],
      "answer": "1.25 × 10⁸ Pa; ΔL ≈ 1.25 mm",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-stress",
        "f-youngs"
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
      "problem": "A wire 3 m long with a cross-section of 2 mm² stretches by 1.5 mm under a load of 100 N. Find its Young's modulus.",
      "steps": [
        "Given: L = 3 m; A = 2 × 10⁻⁶ m²; F = 100 N; ΔL = 1.5 × 10⁻³ m",
        "Required: Y",
        "Principle: Y = FL/(AΔL). — Definition of Young's modulus.",
        "Y = 100 × 3/(2 × 10⁻⁶ × 1.5 × 10⁻³).",
        "Y = 300/3 × 10⁻⁹ = 1.0 × 10¹¹ Pa.",
        "Alternative: Stress 5 × 10⁷ Pa, strain 5 × 10⁻⁴: Y = 10¹¹ Pa.",
        "Trap: Writing 1 mm² = 10⁻³ m² (it is 10⁻⁶ m²)."
      ],
      "answer": "1.0 × 10¹¹ Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-youngs"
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
      "problem": "Two wires of the same material carry equal loads. Wire P is twice as long as wire Q and has half its diameter. Find the ratio of their extensions ΔL_P : ΔL_Q.",
      "steps": [
        "Given: L_P = 2L_Q; d_P = d_Q/2; same F, Y",
        "Required: ΔL_P/ΔL_Q",
        "Principle: ΔL = 4FL/(πd²Y) ⇒ ΔL ∝ L/d². — Y and F are the same for both.",
        "ΔL_P/ΔL_Q = (L_P/L_Q)(d_Q/d_P)².",
        "= 2 × 2² = 8.",
        "Alternative: P's area is a quarter of Q's (4 × the stress), and it is twice as long: 4 × 2 = 8.",
        "Trap: Using d instead of d² (giving 4)."
      ],
      "answer": "8, i.e. ΔL_P : ΔL_Q = 8 : 1",
      "answerUnit": "—",
      "formulaRefs": [
        "f-youngs"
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
      "problem": "A metal cube of side 10 cm has its lower face fixed. A tangential force of 5.0 × 10⁴ N acts on its upper face. Find the shear strain and the displacement of the upper face. (G = 2.5 × 10¹⁰ Pa)",
      "steps": [
        "Given: L = 0.1 m; A = 0.01 m²; F = 5.0 × 10⁴ N; G = 2.5 × 10¹⁰ Pa",
        "Required: θ and Δx",
        "Principle: θ = (F/A)/G; Δx = θL. — Tangential force produces shear.",
        "Shear stress = 5 × 10⁴/0.01 = 5 × 10⁶ Pa.",
        "θ = 5 × 10⁶/2.5 × 10¹⁰ = 2 × 10⁻⁴ rad.",
        "Δx = θL = 2 × 10⁻⁵ m = 0.02 mm.",
        "Alternative: Δx = FL/(AG) directly.",
        "Trap: Using the area of a side face instead of the face on which F acts."
      ],
      "answer": "2 × 10⁻⁴ rad; Δx = 0.02 mm",
      "answerUnit": "rad",
      "formulaRefs": [
        "f-shear-modulus",
        "f-strain"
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
      "problem": "By what fraction does the volume of water decrease when the pressure on it rises by 1.1 × 10⁷ Pa (roughly 1.1 km under the sea)? (B = 2.2 × 10⁹ Pa)",
      "steps": [
        "Given: Δp = 1.1 × 10⁷ Pa; B = 2.2 × 10⁹ Pa",
        "Required: ΔV/V",
        "Principle: |ΔV/V| = Δp/B. — Uniform pressure produces only a volume change.",
        "|ΔV/V| = 1.1 × 10⁷/2.2 × 10⁹.",
        "= 5 × 10⁻³, i.e. 0.5%.",
        "Alternative: Density rises by the same fraction, 0.5%.",
        "Trap: Treating water as incompressible in a question that asks for the change."
      ],
      "answer": "5 × 10⁻³, i.e. 0.5%",
      "answerUnit": "—",
      "formulaRefs": [
        "f-bulk-modulus"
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
      "problem": "A wire 2 m long with cross-section 1 mm² (Y = 2 × 10¹¹ Pa) is stretched by 1 mm. Find the elastic energy stored.",
      "steps": [
        "Given: L = 2 m; A = 10⁻⁶ m²; ΔL = 10⁻³ m",
        "Required: U",
        "Principle: U = ½(YA/L)(ΔL)². — The wire acts as a spring of stiffness YA/L.",
        "k = YA/L = 2 × 10¹¹ × 10⁻⁶/2 = 10⁵ N m⁻¹.",
        "U = ½ × 10⁵ × 10⁻⁶ = 0.05 J.",
        "Alternative: F = kΔL = 100 N; U = ½FΔL = 0.05 J.",
        "Trap: Writing FΔL = 0.1 J."
      ],
      "answer": "0.05 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-elastic-energy",
        "f-spring-equivalent"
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
      "problem": "A steel rod (Y = 2 × 10¹¹ Pa) is under a tensile stress of 2 × 10⁸ Pa. Find the elastic energy stored per unit volume.",
      "steps": [
        "Given: stress = 2 × 10⁸ Pa; Y = 2 × 10¹¹ Pa",
        "Required: u",
        "Principle: u = stress²/2Y. — Energy density = ½ stress × strain.",
        "Strain = 2 × 10⁸/2 × 10¹¹ = 10⁻³.",
        "u = ½ × 2 × 10⁸ × 10⁻³ = 1 × 10⁵ J m⁻³.",
        "Alternative: u = ½Y(strain)² = ½ × 2 × 10¹¹ × 10⁻⁶ = 10⁵ J m⁻³.",
        "Trap: Leaving out the ½."
      ],
      "answer": "1 × 10⁵ J m⁻³",
      "answerUnit": "J m⁻³",
      "formulaRefs": [
        "f-energy-density"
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
      "problem": "A steel rod of cross-section 2 cm² is clamped between rigid walls and heated through 50 K. Find the stress in it and the force on each wall. (Y = 2 × 10¹¹ Pa, α = 1.2 × 10⁻⁵ K⁻¹)",
      "steps": [
        "Given: A = 2 × 10⁻⁴ m²; ΔT = 50 K",
        "Required: stress and F",
        "Principle: σ = YαΔT. — The walls must undo the free expansion LαΔT.",
        "Stress = 2 × 10¹¹ × 1.2 × 10⁻⁵ × 50 = 1.2 × 10⁸ Pa (compressive).",
        "F = 1.2 × 10⁸ × 2 × 10⁻⁴ = 2.4 × 10⁴ N.",
        "Alternative: Compute the free expansion and the force needed to compress it back: L cancels.",
        "Trap: Thinking the length of the rod is needed."
      ],
      "answer": "1.2 × 10⁸ Pa; F = 2.4 × 10⁴ N",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-thermal-stress"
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
      "problem": "A uniform steel rod 10 m long hangs vertically from its top. Find its extension due to its own weight and the greatest length a hanging steel wire could have before breaking. (ρ = 8000 kg m⁻³, Y = 2 × 10¹¹ Pa, breaking stress 4 × 10⁸ Pa, g = 10 m s⁻²)",
      "steps": [
        "Given: L = 10 m; ρ = 8000 kg m⁻³",
        "Required: ΔL and L_max",
        "Principle: ΔL = ρgL²/2Y; L_max = σ_b/ρg. — Tension grows linearly from the bottom.",
        "ΔL = 8000 × 10 × 100/(2 × 2 × 10¹¹) = 8 × 10⁶/4 × 10¹¹ = 2 × 10⁻⁵ m.",
        "L_max = 4 × 10⁸/(8000 × 10) = 5000 m, whatever its thickness.",
        "Alternative: Treat the rod as weightless with half its weight at the bottom: ΔL = (W/2)L/(AY).",
        "Trap: Hanging the full weight at the end (double the answer)."
      ],
      "answer": "2 × 10⁻⁵ m; L_max = 5 km",
      "answerUnit": "m",
      "formulaRefs": [
        "f-self-weight"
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
      "problem": "A steel wire and a brass wire, each 1 m long with cross-section 1 mm², are joined end to end and carry a 100 N load. Find the total extension. (Y_steel = 2 × 10¹¹ Pa, Y_brass = 1 × 10¹¹ Pa)",
      "steps": [
        "Given: L = 1 m each; A = 10⁻⁶ m²; F = 100 N",
        "Required: total ΔL",
        "Principle: Same tension; extensions add. — Wires in series carry the same force.",
        "Steel: 100 × 1/(10⁻⁶ × 2 × 10¹¹) = 5 × 10⁻⁴ m.",
        "Brass: 100 × 1/(10⁻⁶ × 10¹¹) = 1 × 10⁻³ m.",
        "Total = 1.5 × 10⁻³ m = 1.5 mm.",
        "Alternative: k_s = 2 × 10⁵, k_b = 10⁵ N m⁻¹; k = (2/3) × 10⁵; ΔL = 100/k = 1.5 mm.",
        "Trap: Adding the stiffnesses as if the wires were side by side."
      ],
      "answer": "1.5 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-youngs",
        "f-spring-equivalent"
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
      "problem": "A light rigid bar is hung horizontally by two vertical wires 1.2 m apart, one of steel and one of brass, of equal length and cross-section. Where must a load be hung on the bar so that both wires stretch equally and the bar stays horizontal? (Y_steel = 2 × 10¹¹ Pa, Y_brass = 1 × 10¹¹ Pa)",
      "steps": [
        "Given: separation 1.2 m; equal L, A",
        "Required: distance x of the load from the steel wire",
        "Principle: Equal extensions ⇒ T ∝ Y; torque balance. — The bar stays level only if ΔL_s = ΔL_b.",
        "T_s L/(AY_s) = T_b L/(AY_b) ⇒ T_s/T_b = 2.",
        "Moments about the load point: T_s x = T_b(1.2 − x) ⇒ 2x = 1.2 − x.",
        "x = 0.4 m from the steel wire.",
        "Alternative: The load must sit at the 'centre of stiffness': nearer the stiffer wire, dividing the gap 1 : 2.",
        "Trap: Putting the load in the middle (only right for identical wires)."
      ],
      "answer": "0.4 m from the steel wire",
      "answerUnit": "m",
      "formulaRefs": [
        "f-youngs"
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
      "problem": "When a wire is stretched, its length increases by 0.2% and its diameter decreases by 0.06%. Find Poisson's ratio and the fractional change in volume.",
      "steps": [
        "Given: ΔL/L = 0.002; Δd/d = −0.0006",
        "Required: σ and ΔV/V",
        "Principle: σ = −(Δd/d)/(ΔL/L); ΔV/V = (1 − 2σ)ΔL/L. — Definition and V = πd²L/4.",
        "σ = 0.0006/0.002 = 0.3.",
        "ΔV/V = 0.002(1 − 0.6) = 8 × 10⁻⁴ (an increase of 0.08%).",
        "Alternative: ΔV/V = ΔL/L + 2Δd/d = 0.002 − 0.0012 = 0.0008.",
        "Trap: Writing ΔV/V = ΔL/L − Δd/d (forgetting that area ∝ d²)."
      ],
      "answer": "0.3; ΔV/V = 8 × 10⁻⁴",
      "answerUnit": "—",
      "formulaRefs": [
        "f-poisson"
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
      "level": "jee-main",
      "problem": "A metal has Y = 2.0 × 10¹¹ Pa and Poisson's ratio 0.3. Find its shear and bulk moduli.",
      "steps": [
        "Given: Y = 2.0 × 10¹¹ Pa; σ = 0.3",
        "Required: G and B",
        "Principle: Y = 2G(1 + σ) = 3B(1 − 2σ). — Only two elastic constants are independent.",
        "G = Y/2(1 + σ) = 2 × 10¹¹/2.6 ≈ 7.69 × 10¹⁰ Pa.",
        "B = Y/3(1 − 2σ) = 2 × 10¹¹/1.2 ≈ 1.67 × 10¹¹ Pa.",
        "Alternative: Check: G ≈ 0.38Y, consistent with the rule G ≈ Y/3.",
        "Trap: Using (1 − σ) in the shear relation."
      ],
      "answer": "7.69 × 10¹⁰ Pa; B ≈ 1.67 × 10¹¹ Pa",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-moduli-relation"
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
      "level": "board",
      "problem": "A crane must lift loads of up to 5 t. Its steel rope must not exceed one eighth of the yield stress 2.5 × 10⁸ Pa. Find the least radius of the rope. (g = 9.8 m s⁻²)",
      "steps": [
        "Given: m = 5000 kg; safety factor 8; σ_y = 2.5 × 10⁸ Pa",
        "Required: r",
        "Principle: F ≤ (σ_y/8)A. — The safety factor keeps the rope well inside its elastic range.",
        "Working stress = 2.5 × 10⁸/8 = 3.125 × 10⁷ Pa.",
        "A = 5000 × 9.8/3.125 × 10⁷ = 1.568 × 10⁻³ m².",
        "r = √(A/π) ≈ 2.23 × 10⁻² m = 2.23 cm.",
        "Alternative: Design for a breaking-load equivalent of 8 × 49 000 N = 3.92 × 10⁵ N at σ_y.",
        "Trap: Forgetting the safety factor or using diameter for radius."
      ],
      "answer": "2.23 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-stress"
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
      "level": "jee-main",
      "problem": "A 10 kg mass is attached to the lower end of a vertical wire (L = 2 m, A = 1 mm², Y = 2 × 10¹¹ Pa) and released from rest with the wire just taut. Find (a) the static extension, (b) the greatest extension. (g = 10 m s⁻²)",
      "steps": [
        "Given: k = YA/L = 10⁵ N m⁻¹; mg = 100 N",
        "Required: static and greatest extension",
        "Principle: Energy conservation: mgx_max = ½kx_max². — Released suddenly, the mass overshoots equilibrium.",
        "(a) Static: x₀ = mg/k = 100/10⁵ = 1 × 10⁻³ m.",
        "(b) At the lowest point v = 0: mgx = ½kx² ⇒ x = 2mg/k = 2 × 10⁻³ m = 2 mm.",
        "Alternative: The mass oscillates about x₀ with amplitude x₀, so the extremes are 0 and 2x₀.",
        "Trap: Equating mgx to ½kx² at equilibrium (giving x₀ = 2mg/k)."
      ],
      "answer": "1 mm; greatest 2 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-elastic-energy",
        "f-spring-equivalent"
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
      "problem": "A uniform steel rod of mass 2 kg, length 1 m and cross-section 10 mm² rotates in a horizontal plane about a vertical axis through one end at 30 rad s⁻¹. Find (a) the tension at the axis, (b) the total extension. (Y = 2 × 10¹¹ Pa)",
      "steps": [
        "Given: m = 2 kg; L = 1 m; A = 10⁻⁵ m²; ω = 30 rad s⁻¹",
        "Required: T at axis and ΔL",
        "Principle: Tension at x supplies the centripetal force for the part beyond x. — Tension varies along the rod.",
        "Part beyond x has mass m(L − x)/L with centre at (L + x)/2: T(x) = mω²(L² − x²)/2L.",
        "(a) T(0) = mω²L/2 = 2 × 900/2 = 900 N.",
        "(b) ΔL = ∫T dx/(AY) = mω²L²/(3AY) = 2 × 900 × 1/(3 × 10⁻⁵ × 2 × 10¹¹) = 3 × 10⁻⁴ m.",
        "Alternative: Compare: a hanging rod has T ∝ x (linear); here T ∝ (L² − x²), giving a factor 2/3 instead of 1/2.",
        "Trap: Using mω²L for the tension (the whole mass at the end)."
      ],
      "answer": "900 N; ΔL = 3 × 10⁻⁴ m",
      "answerUnit": "N",
      "formulaRefs": [
        "f-youngs",
        "f-self-weight"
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
      "problem": "A steel rod and a brass rod, each 1 m long with the same cross-section, are joined end to end and clamped between rigid walls. The combination is heated by 40 K. Find the common stress and the displacement of the junction. (Steel: Y = 2 × 10¹¹ Pa, α = 1.2 × 10⁻⁵ K⁻¹; brass: Y = 1 × 10¹¹ Pa, α = 1.9 × 10⁻⁵ K⁻¹)",
      "steps": [
        "Given: L = 1 m each; ΔT = 40 K",
        "Required: stress and junction shift",
        "Principle: Total length fixed; same force in both rods. — The rods are in series between rigid walls.",
        "Free expansion: (α_s + α_b)LΔT = 3.1 × 10⁻⁵ × 40 = 1.24 × 10⁻³ m.",
        "Compression needed: σL(1/Y_s + 1/Y_b) = σ × 1.5 × 10⁻¹¹ ⇒ σ = 1.24 × 10⁻³/1.5 × 10⁻¹¹ ≈ 8.27 × 10⁷ Pa.",
        "Steel's net change: 4.8 × 10⁻⁴ − 8.27 × 10⁷/2 × 10¹¹ = 4.8 × 10⁻⁴ − 4.13 × 10⁻⁴ ≈ 6.7 × 10⁻⁵ m.",
        "So the junction moves about 0.067 mm toward the brass rod (brass shortens by the same amount).",
        "Alternative: Check with brass: 7.6 × 10⁻⁴ − 8.27 × 10⁻⁴ = −6.7 × 10⁻⁵ m: equal and opposite.",
        "Trap: Using YαΔT for each rod separately: the forces would differ, which is impossible in series."
      ],
      "answer": "8.27 × 10⁷ Pa; junction shifts ≈ 0.067 mm toward the brass",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-thermal-stress",
        "f-youngs"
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
      "question": "The SI unit of stress is",
      "options": [
        "N m",
        "it has no unit",
        "N m⁻²",
        "N m⁻¹"
      ],
      "correctIndex": 2,
      "solution": "Stress = force/area, so its unit is N m⁻² (pascal). Strain, not stress, is the dimensionless quantity.",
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
      "question": "In the physical sense, which is more elastic?",
      "options": [
        "rubber, because it stretches easily",
        "both are equally elastic",
        "neither, since both obey Hooke's law exactly",
        "steel, because it needs a much larger stress for a given strain"
      ],
      "correctIndex": 3,
      "solution": "Elasticity is measured by the modulus — the stress needed per unit strain. Steel's Young's modulus is about 10⁴–10⁵ times rubber's, so steel is more elastic.",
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
      "question": "The Young's modulus of a wire depends on",
      "options": [
        "its material only",
        "its length",
        "its cross-sectional area",
        "the load it carries"
      ],
      "correctIndex": 0,
      "solution": "Y = stress/strain is a property of the material. Changing L or A changes the stiffness YA/L of the wire, not Y itself.",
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
      "question": "A wire 2 m long with a cross-section of 1 mm² (Y = 2 × 10¹¹ Pa) carries a load of 200 N. Its extension is",
      "options": [
        "0.2 mm",
        "2 mm",
        "1 mm",
        "4 mm"
      ],
      "correctIndex": 1,
      "solution": "ΔL = FL/(AY) = 200 × 2/(10⁻⁶ × 2 × 10¹¹) = 2 × 10⁻³ m = 2 mm.",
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
      "question": "Assertion (A): Stress has the same SI unit as pressure.\n\nReason (R): Stress is a vector quantity.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Both are force per unit area (Pa), so the assertion is true. Stress is not a vector — it depends on the orientation of the surface as well as the force (a tensor) — so the reason is false.",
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
      "question": "A wire stretches by x under a load. A wire of the same material, twice as long and of twice the radius, carries the same load. Its extension is",
      "options": [
        "x",
        "2x",
        "x/4",
        "x/2"
      ],
      "correctIndex": 3,
      "solution": "ΔL ∝ L/r² = 2/4 = 1/2, so the extension is x/2.",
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
      "question": "The bulk modulus of a perfectly rigid body is",
      "options": [
        "infinite",
        "zero",
        "1",
        "equal to its Young's modulus"
      ],
      "correctIndex": 0,
      "solution": "A rigid body has ΔV = 0 for any Δp, so B = Δp/(|ΔV|/V) → ∞.",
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
      "question": "Statement I: An ideal liquid has zero shear modulus.\nStatement II: Gases have a bulk modulus.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "Fluids cannot sustain a static shear stress (they flow), so G = 0. All matter resists compression, so liquids and gases have a bulk modulus (for a gas, B = p isothermally). Both true.",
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
      "question": "A wire of Young's modulus Y is under stress S. The elastic energy stored per unit volume is",
      "options": [
        "2S²/Y",
        "S/2Y",
        "S²/2Y",
        "S²/Y"
      ],
      "correctIndex": 2,
      "solution": "u = ½ × stress × strain = ½ S × (S/Y) = S²/2Y. Dropping the ½ gives S²/Y.",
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
      "question": "A wire stretches by 2 mm when a load of 50 N is gradually applied. The elastic energy stored is",
      "options": [
        "0.05 J",
        "0.1 J",
        "0.025 J",
        "0.5 J"
      ],
      "correctIndex": 0,
      "solution": "U = ½FΔL = ½ × 50 × 0.002 = 0.05 J. FΔL = 0.1 J would be the work done by gravity if the load were released suddenly.",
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
      "question": "A rod clamped between rigid walls is heated, producing thermal stress S. A rod of the same material and area but twice as long is heated equally between the same kind of walls. Its thermal stress is",
      "options": [
        "S/2",
        "4S",
        "S",
        "2S"
      ],
      "correctIndex": 2,
      "solution": "Thermal stress = YαΔT: the prevented strain αΔT does not depend on length, so the stress is still S.",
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
      "question": "The bulk modulus of water is 2.2 × 10⁹ Pa. Its compressibility is about",
      "options": [
        "2.2 × 10⁻⁹ Pa⁻¹",
        "4.5 × 10⁻¹⁰ Pa⁻¹",
        "2.2 × 10⁹ Pa⁻¹",
        "4.5 × 10⁻⁹ Pa⁻¹"
      ],
      "correctIndex": 1,
      "solution": "Compressibility = 1/B = 1/(2.2 × 10⁹) ≈ 4.5 × 10⁻¹⁰ Pa⁻¹.",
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
      "question": "A wire stretches by 1 mm under a certain load. It is cut into two equal halves and the same load hangs from one half. The extension is",
      "options": [
        "0.5 mm",
        "1 mm",
        "2 mm",
        "0.25 mm"
      ],
      "correctIndex": 0,
      "solution": "ΔL = FL/(AY) ∝ L for the same F, A, Y. Halving L halves the extension: 0.5 mm (the half-wire is twice as stiff).",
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
      "question": "For ordinary isotropic materials, Poisson's ratio lies between",
      "options": [
        "0.5 and 1",
        "1 and 2",
        "−2 and 0",
        "0 and 0.5"
      ],
      "correctIndex": 3,
      "solution": "Most solids have σ between about 0.2 and 0.4; σ = 0.5 corresponds to an incompressible material, and σ cannot exceed 0.5 for a stable isotropic solid.",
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
      "question": "Assertion (A): A rubber band of the same size as a steel wire stretches far more under the same load, so rubber has a much smaller Young's modulus.\n\nReason (R): Young's modulus is the stress needed to produce unit strain.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "For equal stress, rubber shows a much larger strain, so stress/strain (Y) is much smaller. Both true; the reason (the definition) explains the assertion.",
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
      "question": "The stress beyond which a wire no longer returns to its original length when unloaded is called the",
      "options": [
        "fracture point",
        "proportional limit",
        "elastic limit (yield strength)",
        "ultimate tensile strength"
      ],
      "correctIndex": 2,
      "solution": "Up to the elastic limit the deformation is fully recoverable; beyond it, a permanent set remains. The proportional limit is slightly lower — where Hooke's law stops holding.",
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
      "question": "To reduce the sag of a rectangular beam under a central load, it should be placed with",
      "options": [
        "its larger cross-sectional dimension vertical",
        "its larger dimension horizontal",
        "either orientation — the sag is the same",
        "its length vertical"
      ],
      "correctIndex": 0,
      "solution": "δ = WL³/(4bd³Y): sag ∝ 1/d³ but only ∝ 1/b, so the larger dimension should be the depth d (vertical).",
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
      "question": "Two wires of the same material carry equal loads. Wire 1 has length L and radius r; wire 2 has length 2L and radius 2r. The ratio of elastic energies U₁ : U₂ is",
      "options": [
        "2 : 1",
        "1 : 2",
        "1 : 1",
        "4 : 1"
      ],
      "correctIndex": 0,
      "solution": "U = ½FΔL = F²L/(2AY) ∝ L/r². U₁/U₂ = (L/r²)/(2L/4r²) = 2.",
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
      "question": "A solid steel ball of volume 1000 cm³ is taken to a depth where the pressure is 10⁸ Pa higher. Its volume decreases by (B = 1.6 × 10¹¹ Pa)",
      "options": [
        "6.25 cm³",
        "0.16 cm³",
        "1.6 cm³",
        "0.625 cm³"
      ],
      "correctIndex": 3,
      "solution": "ΔV = VΔp/B = 1000 × 10⁸/1.6 × 10¹¹ = 0.625 cm³.",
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
      "question": "A uniform rod of weight W hangs from its top. Its extension compared with that of an identical weightless rod carrying W at its lower end is",
      "options": [
        "one quarter",
        "half",
        "the same",
        "double"
      ],
      "correctIndex": 1,
      "solution": "Own weight: ΔL = WL/(2AY); end load: WL/(AY). The tension averages W/2 along the rod, so the extension is half.",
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
      "question": "Assertion (A): The elastic energy stored per unit volume in a stretched wire is ½ × stress × strain.\n\nReason (R): The stretching force grows linearly from zero, so the work done is the area of a triangle, ½FΔL.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "W = ½FΔL; divide by volume AL: ½(F/A)(ΔL/L). Both true; the reason explains the ½.",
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
      "question": "A mass is attached to a vertical wire, which is just taut, and released from rest. Its greatest extension is",
      "options": [
        "twice the static extension",
        "equal to the static extension",
        "half the static extension",
        "four times the static extension"
      ],
      "correctIndex": 0,
      "solution": "At the lowest point v = 0: mgx = ½kx² ⇒ x = 2mg/k, twice the static value mg/k. The mass oscillates between 0 and 2mg/k.",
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
      "id": "xp-p26",
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Graphs of load (vertical axis) against extension (horizontal axis) for wires P and Q of the same material and length are straight lines through the origin, P's being steeper. Hence",
      "options": [
        "P is thicker than Q",
        "P is thinner than Q",
        "P has a larger Young's modulus than Q",
        "P is longer than Q"
      ],
      "correctIndex": 0,
      "solution": "Slope = k = YA/L. Same Y and L, so the steeper line has the larger A: P is thicker. Y is the same (same material).",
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
      "question": "Statement I: For a given material, the breaking load of a wire is proportional to its cross-sectional area.\nStatement II: The greatest length of wire that can hang under its own weight without breaking increases with its area.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "Breaking load = σ_b × A, so I is true. But the hanging wire's top stress is ρgL, independent of A, so L_max = σ_b/ρg does not depend on area: II is false.",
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
      "question": "A material has Y = 1.2 × 10¹¹ Pa and Poisson's ratio 0.2. Its shear modulus is",
      "options": [
        "5 × 10¹⁰ Pa",
        "1 × 10¹¹ Pa",
        "2.4 × 10¹¹ Pa",
        "6 × 10¹⁰ Pa"
      ],
      "correctIndex": 0,
      "solution": "G = Y/2(1 + σ) = 1.2 × 10¹¹/2.4 = 5 × 10¹⁰ Pa.",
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
      "number": 9,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A wire stores elastic energy U under tension T (within the proportional limit). Under tension 2T it stores",
      "options": [
        "8U",
        "4U",
        "2U",
        "U/2"
      ],
      "correctIndex": 1,
      "solution": "U = ½TΔL with ΔL ∝ T, so U ∝ T²: doubling T gives 4U.",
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
      "number": 10,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): Two rods of the same material and area, one twice as long as the other, are clamped between rigid walls and heated equally. The walls exert equal forces on them.\n\nReason (R): A longer rod expands more when it is free to expand.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "F = YAαΔT, independent of length, so the assertion is true. The reason is also true, but it does not explain the equality: the longer rod has a larger free expansion and also needs a proportionally larger compression, so L cancels.",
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
      "id": "exp-youngs-modulus",
      "title": "Young's modulus of a wire (Searle-type apparatus)",
      "aim": "Determine Young's modulus of the material of a given wire.",
      "method": [
        "Apparatus: two identical long wires hung from one rigid support, a vernier or micrometer extension scale, slotted weights, a screw gauge and a metre scale.",
        "Measure the length L of the test wire and its diameter d at several places with the screw gauge; take the mean.",
        "Add loads in equal steps and record the extension of the test wire relative to the reference wire after each step.",
        "Unload in the same steps, record again, and average the loading and unloading readings.",
        "Plot load against extension; within the linear region, Y = (slope) × 4L/(πd²).",
        "Precautions: the diameter enters squared, so measure it carefully; stay well within the elastic limit; let the wire settle before each reading."
      ],
      "provenance": {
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
      "text": "Elasticity vs plasticity.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Three kinds of stress and strain.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hooke's law and the moduli.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Stress–strain curve; ductile, brittle, elastomer.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Young's modulus and its measurement.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Shear and bulk modulus; compressibility.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Poisson's ratio and relations among constants.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Elastic energy and energy density (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Thermal stress.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rod under its own weight (derivation); composite wires.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Applications: ropes, beams, mountains.",
      "provenance": {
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

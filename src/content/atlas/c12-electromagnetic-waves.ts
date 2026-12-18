// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12ElectromagneticWaves: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-electromagnetic-waves",
  "cls": "12",
  "slug": "electromagnetic-waves",
  "title": "Electromagnetic Waves",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 8 Electromagnetic Waves (rationalised)",
    "neetUnit": "Unit 15 Electromagnetic Waves",
    "jeeMainUnit": "Unit 15 Electromagnetic Waves",
    "jeeAdvancedArea": "Electricity and magnetism — electromagnetic waves (displacement current, spectrum)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "A changing magnetic field produces an electric field (Chapter 22). Maxwell asked whether the reverse is also true, and found that Ampère's law, as it stood, gave contradictory answers for a charging capacitor. He repaired it by adding a displacement current, proportional to the rate of change of electric flux. With that term the laws of electricity and magnetism predict self-sustaining waves of electric and magnetic field that travel through empty space at 1/√(μ₀ε₀) — exactly the measured speed of light. This chapter develops the displacement current and Maxwell's equations, describes the nature of electromagnetic waves, their speed, energy, intensity and momentum, and surveys the electromagnetic spectrum from radio waves to gamma rays.",
    "learningOutcomes": [
      "Explain why Ampère's law needs the displacement current and calculate it.",
      "State Maxwell's equations in words and in integral form.",
      "Describe the sources of electromagnetic waves and the experiments that first produced them.",
      "Describe a plane electromagnetic wave: directions of E⃗, B⃗ and propagation, and E₀ = cB₀.",
      "Calculate the speed of electromagnetic waves in vacuum and in a medium.",
      "Calculate energy density, intensity, momentum and radiation pressure.",
      "Name the bands of the electromagnetic spectrum in order, with their production, detection and uses."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-maxwell",
      "title": "Displacement Current and Maxwell's Equations",
      "sectionIds": [
        "displacement-current",
        "ampere-maxwell",
        "maxwell-equations",
        "em-wave-sources"
      ]
    },
    {
      "id": "part-waves",
      "title": "Electromagnetic Waves",
      "sectionIds": [
        "wave-nature",
        "speed-of-light",
        "energy-intensity",
        "momentum-pressure",
        "em-spectrum",
        "spectrum-uses"
      ]
    }
  ],
  "notes": [
    {
      "id": "displacement-current",
      "heading": "Displacement current",
      "body": "Ampère's circuital law says that ∮B⃗·dl⃗ round a closed loop equals μ₀ times the current crossing any surface bounded by that loop. Apply it to a loop round the wire leading to a capacitor that is being charged.\n\n- For a flat surface pierced by the wire, the current crossing it is i, so ∮B⃗·dl⃗ = μ₀i.\n- For a pot-shaped surface with the same rim that passes between the plates, no charge crosses it, so ∮B⃗·dl⃗ = 0.\n\nThe same loop cannot have two different values of ∮B⃗·dl⃗. Something is missing.\n\nBetween the plates there is no current, but there is a changing electric field. If the plates carry charge q and have area A, the field between them is E = q/ε₀A, so the electric flux through the pot-shaped surface is Φ_E = EA = q/ε₀. As the capacitor charges,\n\n  ε₀ dΦ_E/dt = dq/dt = i.\n\nMaxwell called the quantity\n\n  i_d = ε₀ dΦ_E/dt\n\nthe displacement current. It is not a flow of charge, but it has the units of current and produces a magnetic field exactly as a conduction current does. Counting both kinds of current, the total crossing either surface is i, and the contradiction disappears.\n\nThe conduction current in the wires and the displacement current in the gap are equal at every instant, so the \"total current\" is continuous round the circuit. When the capacitor is fully charged and the field stops changing, both are zero.\n\nDerivation — Displacement current equals the charging current\n1. Charge q on plates of area A gives a uniform field E = σ/ε₀ = q/(ε₀A) between them.\n2. The electric flux through a surface passing between the plates is Φ_E = EA = q/ε₀.\n3. Differentiate: ε₀ dΦ_E/dt = dq/dt.\n4. dq/dt is the conduction current i in the leads, so i_d = ε₀ dΦ_E/dt = i.\nResult: i_d = ε₀ dΦ_E/dt, equal to the conduction current in the leads.",
      "points": [
        "Ampère's law gave two answers for a charging capacitor.",
        "i_d = ε₀ dΦ_E/dt; it is not a flow of charge.",
        "i_d in the gap equals i in the wires; total current is continuous.",
        "Zero once the field stops changing."
      ],
      "figures": [
        {
          "id": "fig-d01-capacitor-ampere",
          "src": "/content/c12-electromagnetic-waves/D01-capacitor-ampere.svg",
          "alt": "A wire carrying current i leads to the left plate of a parallel-plate capacitor; another wire leaves the right plate. A loop encircles the left wire. One surface bounded by the loop is a flat disc that the wire pierces; a second, pot-shaped surface with the same rim bulges into the gap between the plates, where no charge flows but the electric field is changing.",
          "provenance": {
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
        "f-displacement-current"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "ampere-maxwell",
      "heading": "The Ampère–Maxwell law",
      "body": "With the displacement current included, Ampère's law becomes the Ampère–Maxwell law:\n\n  ∮B⃗·dl⃗ = μ₀(i_c + ε₀ dΦ_E/dt),\n\nwhere i_c is the conduction current through the surface bounded by the loop and Φ_E the electric flux through the same surface.\n\nThis is the partner of Faraday's law. Faraday: a changing magnetic flux produces an electric field. Ampère–Maxwell: a changing electric flux produces a magnetic field. The symmetry is what makes electromagnetic waves possible: each changing field sustains the other.\n\nField between circular plates. Take a parallel-plate capacitor with circular plates of radius R being charged by a current i. Between the plates the displacement current is spread uniformly over the area πR². A circle of radius r < R, coaxial with the plates, encloses a displacement current i r²/R², so\n\n  B · 2πr = μ₀ i r²/R²  ⇒  B = μ₀ i r/(2πR²).\n\nOutside the plates (r > R) the whole of i is enclosed and B = μ₀i/(2πr), the same as near a long wire. The field is zero on the axis, rises linearly to the edge of the plates and then falls as 1/r.\n\nDerivation — Magnetic field between charging circular plates\n1. The displacement current i_d = i is spread uniformly over the plate area πR².\n2. A coaxial circle of radius r < R encloses the fraction r²/R², i.e. i r²/R².\n3. By symmetry B is tangential and constant round the circle: ∮B⃗·dl⃗ = B · 2πr.\n4. Ampère–Maxwell: B · 2πr = μ₀ i r²/R², so B = μ₀ i r/(2πR²).\n5. For r ≥ R the whole current is enclosed: B = μ₀ i/(2πr).\nResult: B = μ₀ir/(2πR²) inside (r < R); μ₀i/(2πr) outside.",
      "points": [
        "∮B⃗·dl⃗ = μ₀(i_c + ε₀ dΦ_E/dt).",
        "Changing E produces B; changing B produces E.",
        "Between circular plates: B ∝ r inside, ∝ 1/r outside."
      ],
      "formulaRefs": [
        "f-ampere-maxwell"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "maxwell-equations",
      "heading": "Maxwell's equations",
      "body": "All of electromagnetism — every result in Chapters 17 to 23 — follows from four equations, together with the Lorentz force F⃗ = q(E⃗ + v⃗ × B⃗):\n\nLaw · Integral form · Meaning\nGauss's law (electricity) · ∮E⃗·dA⃗ = Q/ε₀ · Charges are sources of electric field\nGauss's law (magnetism) · ∮B⃗·dA⃗ = 0 · No magnetic monopoles; field lines close\nFaraday's law · ∮E⃗·dl⃗ = −dΦ_B/dt · A changing magnetic flux produces an electric field\nAmpère–Maxwell law · ∮B⃗·dl⃗ = μ₀i_c + μ₀ε₀ dΦ_E/dt · Currents and changing electric flux produce magnetic field\n\nIn empty space, where there are no charges or currents, the last two equations still link E⃗ and B⃗. Maxwell showed that together they admit wave solutions travelling at\n\n  c = 1/√(μ₀ε₀) ≈ 3.00 × 10⁸ m s⁻¹.\n\nBecause this agreed with the measured speed of light, he concluded that light is an electromagnetic wave. Electricity, magnetism and optics became a single subject.",
      "points": [
        "Four equations + Lorentz force = all of classical electromagnetism.",
        "∮B⃗·dA⃗ = 0: no magnetic monopoles.",
        "Faraday and Ampère–Maxwell together give waves at c = 1/√(μ₀ε₀).",
        "Light is an electromagnetic wave."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "em-wave-sources",
      "heading": "Sources of electromagnetic waves",
      "body": "A charge at rest produces only an electric field. A charge in uniform motion (constant velocity) produces a steady current and a steady magnetic field, but no wave. To radiate, a charge must accelerate.\n\nA charge oscillating at frequency ν has a continually changing electric field around it. This produces a changing magnetic field, which in turn produces a changing electric field, and the disturbance spreads outwards as an electromagnetic wave of the same frequency ν as the oscillation. The energy carried away comes from the source that drives the oscillation.\n\n- Radio transmitters drive an alternating current up and down an antenna.\n- An LC circuit oscillates at ν = 1/(2π√(LC)) and can radiate at that frequency.\n- Atoms emit visible light when their electrons move between energy levels; hot bodies emit infrared because their charges vibrate thermally.\n\nHistory. In 1887 Hertz produced and detected electromagnetic waves in the laboratory. A spark across a gap between two charged metal plates set up oscillations; a few metres away a spark jumped across a small gap in a wire loop, showing that energy had crossed the space between. He showed that the waves reflect, refract and interfere like light, with wavelengths of a few metres. J. C. Bose later produced much shorter waves (5–25 mm), and Marconi transmitted radio signals over thousands of kilometres.\n\nThe usual wave relations hold: c = νλ, ω = 2πν and k = 2π/λ, so c = ω/k.",
      "points": [
        "Accelerated charges radiate; constant velocity does not.",
        "Wave frequency = frequency of the oscillating charge.",
        "Hertz (1887) produced and detected EM waves; Bose, Marconi followed.",
        "c = νλ = ω/k."
      ],
      "figures": [
        {
          "id": "fig-d02-hertz",
          "src": "/content/c12-electromagnetic-waves/D02-hertz.svg",
          "alt": "Transmitter on the left: two square metal plates joined by rods to two small balls separated by a spark gap, with an induction coil connected across the gap. Wavy arrows show electromagnetic waves travelling to the right towards a receiver: a wire ring with a small gap, across which a spark appears.",
          "provenance": {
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
        "f-wave-relations"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "wave-nature",
      "heading": "Nature of electromagnetic waves",
      "body": "Far from its source an electromagnetic wave can be treated as a plane wave. For a wave travelling along +x with its electric field along y,\n\n  E_y = E₀ sin(kx − ωt),  B_z = B₀ sin(kx − ωt).\n\nThe key properties:\n\n- E⃗ and B⃗ are perpendicular to each other and to the direction of travel: electromagnetic waves are transverse.\n- The direction of travel is the direction of E⃗ × B⃗.\n- E and B oscillate in phase: they reach their maxima and zeros together.\n- Their magnitudes are related by E₀ = cB₀ (and E = cB at every point and instant).\n- No material medium is needed; the fields sustain each other in vacuum.\n- The frequency is set by the source and does not change when the wave enters a new medium; the speed and wavelength do.\n\nReading a wave equation. In E = E₀ sin(kx − ωt) the wave moves towards +x; in E₀ sin(kx + ωt) it moves towards −x. The wavelength is 2π/k, the frequency ω/2π and the speed ω/k.\n\nThe direction of E⃗ is called the direction of polarisation of the wave (Chapter 26).",
      "points": [
        "E⃗ ⟂ B⃗ ⟂ direction of travel; transverse.",
        "Travel along E⃗ × B⃗.",
        "E and B in phase; E₀ = cB₀.",
        "Frequency fixed by source; speed and λ change with medium."
      ],
      "figures": [
        {
          "id": "fig-d03-em-wave",
          "src": "/content/c12-electromagnetic-waves/D03-em-wave.svg",
          "alt": "Perspective sketch of a plane wave travelling along the x-axis to the right. The electric field oscillates in the vertical (y) direction, drawn as a red sinusoid with vertical arrows. The magnetic field oscillates along z, drawn as a blue sinusoid in the oblique direction towards the viewer, in phase with the electric field. A small axis triad shows x, y and z.",
          "provenance": {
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
        "f-em-fields"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "speed-of-light",
      "heading": "Speed of electromagnetic waves",
      "body": "Maxwell's equations give the speed of an electromagnetic wave in vacuum as\n\n  c = 1/√(μ₀ε₀).\n\nWith μ₀ = 4π × 10⁻⁷ T m A⁻¹ and ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻², this is 2.998 × 10⁸ m s⁻¹. In the present SI the speed of light is fixed by definition at exactly 299 792 458 m s⁻¹, and the metre is defined from it.\n\nAll electromagnetic waves — radio, light, X-rays — travel at this same speed in vacuum, whatever their frequency.\n\nIn a material with permittivity ε = ε_rε₀ and permeability μ = μ_rμ₀ the speed is\n\n  v = 1/√(με) = c/√(μ_rε_r),\n\nso the refractive index is n = c/v = √(μ_rε_r). For most transparent materials μ_r ≈ 1, so n ≈ √ε_r (with ε_r measured at the frequency of the wave).\n\nWhy E₀ = cB₀ and c² = 1/μ₀ε₀ (outline). Apply Faraday's law to a thin rectangle of height h and width dx in the plane containing E⃗ and the direction of travel: the circulation of E⃗ round it is (∂E/∂x)h dx, and Faraday's law sets this equal to −(∂B/∂t)h dx. For a sinusoidal wave this gives kE₀ = ωB₀, i.e. E₀ = (ω/k)B₀ = cB₀. The Ampère–Maxwell law applied to a rectangle in the plane containing B⃗ gives similarly kB₀ = μ₀ε₀ωE₀. Multiplying the two results: k² = μ₀ε₀ω², so (ω/k)² = 1/μ₀ε₀.\n\nDerivation — E₀ = cB₀ and c = 1/√(μ₀ε₀) from the two circulation laws\n1. Take E_y = E₀ sin(kx − ωt) and B_z = B₀ sin(kx − ωt).\n2. Faraday's law on a thin rectangle in the x–y plane gives ∂E_y/∂x = −∂B_z/∂t, so kE₀ = ωB₀.\n3. The Ampère–Maxwell law (no conduction current) on a thin rectangle in the x–z plane gives −∂B_z/∂x = μ₀ε₀ ∂E_y/∂t, so kB₀ = μ₀ε₀ωE₀.\n4. Rearranging: E₀/B₀ = ω/k and B₀/E₀ = μ₀ε₀ω/k. Multiplying the two: 1 = μ₀ε₀(ω/k)², so (ω/k)² = 1/μ₀ε₀.\n5. The wave speed ω/k is therefore c = 1/√(μ₀ε₀), and E₀ = cB₀.\nResult: c = 1/√(μ₀ε₀) ≈ 3.00 × 10⁸ m s⁻¹; E₀ = cB₀.",
      "points": [
        "c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹, same for all frequencies.",
        "v = c/√(μ_rε_r); n = √(μ_rε_r).",
        "The SI fixes c exactly at 299 792 458 m s⁻¹."
      ],
      "formulaRefs": [
        "f-speed-light"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "energy-intensity",
      "heading": "Energy and intensity",
      "body": "An electromagnetic wave carries energy in both of its fields. The energy density is\n\n  u = ½ε₀E² + B²/(2μ₀).\n\nSince B = E/c and c² = 1/μ₀ε₀, the magnetic term B²/2μ₀ = E²/(2μ₀c²) = ½ε₀E². The electric and magnetic energy densities are equal, and u = ε₀E².\n\nBecause E = E₀ sin(kx − ωt), u varies from point to point and instant to instant. Its average, using ⟨sin²⟩ = ½, is\n\n  ⟨u⟩ = ½ε₀E₀² = B₀²/(2μ₀) = ε₀E_rms².\n\nThe intensity I is the average energy crossing unit area per unit time, perpendicular to the direction of travel. In a time Δt, the energy in a cylinder of length cΔt and cross-section A crosses A, so\n\n  I = ⟨u⟩c = ½cε₀E₀².\n\nThe unit is W m⁻². For a point source radiating power P equally in all directions, the energy spreads over spheres of area 4πr², so I = P/(4πr²) and E₀ ∝ 1/r.\n\nDerivation — Equal energy shares and intensity\n1. u_B = B²/2μ₀; substitute B = E/c: u_B = E²/(2μ₀c²).\n2. With c² = 1/(μ₀ε₀): u_B = ε₀E²/2 = u_E, so u = ε₀E².\n3. With E = E₀ sin(kx − ωt) and ⟨sin²⟩ = ½: ⟨u⟩ = ½ε₀E₀².\n4. Energy in a cylinder A × cΔt crosses area A in time Δt: I = ⟨u⟩cAΔt/(AΔt) = ½cε₀E₀².\nResult: ⟨u⟩ = ½ε₀E₀² (shared equally); I = ½cε₀E₀².",
      "points": [
        "u_E = u_B; u = ε₀E².",
        "⟨u⟩ = ½ε₀E₀² = B₀²/2μ₀.",
        "I = c⟨u⟩ = ½cε₀E₀²; point source I = P/4πr²."
      ],
      "figures": [
        {
          "id": "fig-d04-energy-graph",
          "src": "/content/c12-electromagnetic-waves/D04-energy-graph.svg",
          "alt": "Graph at one instant of the electric field E (red) and magnetic field cB (blue dashed, same curve scaled) against position x along a wave: they rise and fall together. The energy density u, proportional to E², is drawn in gold: it is never negative and peaks wherever |E| is largest; a dashed line marks its average, half its peak.",
          "provenance": {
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
        "f-energy-density",
        "f-intensity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "momentum-pressure",
      "heading": "Momentum and radiation pressure",
      "body": "Electromagnetic waves carry momentum as well as energy. A portion of wave carrying energy U carries momentum\n\n  p = U/c\n\nin its direction of travel.\n\nWhen the wave falls on a surface it transfers momentum and so exerts a force:\n\n- Completely absorbed (normal incidence): momentum U/c is delivered, so the pressure is I/c.\n- Completely reflected (normal incidence): the momentum reverses, delivering 2U/c, so the pressure is 2I/c.\n- Partly reflected, with fraction r reflected: pressure (1 + r)I/c.\n\nThe force on area A is the pressure times A. These pressures are tiny — sunlight at the Earth (about 1.4 kW m⁻²) presses on a black surface with about 5 × 10⁻⁶ Pa — but they are measurable. They push comet tails away from the Sun and can propel spacecraft fitted with large reflecting \"solar sails\".\n\nIf the beam strikes at angle θ to the normal, only the area A cos θ intercepts it and only the normal component of the momentum pushes on the surface; for a perfect absorber the normal force is IA cos²θ/c.",
      "points": [
        "p = U/c.",
        "Absorber: pressure I/c; reflector: 2I/c.",
        "Partial reflection r: (1 + r)I/c.",
        "Oblique absorber: F = IA cos²θ/c."
      ],
      "figures": [
        {
          "id": "fig-d05-radiation-pressure",
          "src": "/content/c12-electromagnetic-waves/D05-radiation-pressure.svg",
          "alt": "Two panels. Left: parallel beams of light strike a black absorbing slab and stop; a force arrow on the slab is labelled pressure I/c. Right: parallel beams strike a mirror and are reflected straight back; the force arrow on the mirror is twice as long and labelled pressure 2I/c.",
          "provenance": {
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
        "f-radiation-pressure"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "em-spectrum",
      "heading": "The electromagnetic spectrum",
      "body": "Electromagnetic waves span an enormous range of wavelengths. They differ only in frequency (and hence wavelength), but because they interact with matter so differently they are produced and detected in very different ways. The named bands, in order of increasing frequency (decreasing wavelength), are:\n\nBand · Approximate wavelength · Approximate frequency\nRadio waves · > 0.1 m · < 3 × 10⁹ Hz\nMicrowaves · 0.1 m to 1 mm · 3 × 10⁹ to 3 × 10¹¹ Hz\nInfrared · 1 mm to 700 nm · 3 × 10¹¹ to 4 × 10¹⁴ Hz\nVisible light · 700 nm to 400 nm · 4 × 10¹⁴ to 7.5 × 10¹⁴ Hz\nUltraviolet · 400 nm to about 1 nm · 7.5 × 10¹⁴ to 3 × 10¹⁷ Hz\nX-rays · about 1 nm to 10⁻³ nm · 3 × 10¹⁷ to 3 × 10²⁰ Hz\nGamma rays · < 10⁻³ nm · > 3 × 10²⁰ Hz\n\nThe boundaries are not sharp: neighbouring bands overlap, and X-rays and gamma rays are often distinguished by their source (electrons for X-rays, nuclei for gamma rays) rather than by wavelength.\n\nVisible light, from red (about 700 nm) to violet (about 400 nm), is a tiny slice of the whole; the eye is most sensitive near 550 nm (yellow-green). A useful order to remember, from long to short wavelength: radio, micro, infra, visible, ultra, X, gamma.",
      "points": [
        "Order by increasing frequency: radio, microwave, IR, visible, UV, X, γ.",
        "Visible: 400–700 nm, a tiny part of the spectrum.",
        "All travel at c in vacuum; they differ in ν and λ.",
        "Band boundaries overlap."
      ],
      "figures": [
        {
          "id": "fig-d06-spectrum",
          "src": "/content/c12-electromagnetic-waves/D06-spectrum.svg",
          "alt": "A horizontal bar divided into bands on a logarithmic wavelength scale running from about 1000 m on the left to 10⁻¹³ m on the right: radio, microwave, infrared, a very narrow visible band, ultraviolet, X-rays and gamma rays. Arrows show frequency and photon energy increasing to the right and wavelength increasing to the left.",
          "provenance": {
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
      "id": "spectrum-uses",
      "heading": "Production, detection and uses",
      "body": "Band · Produced by · Detected by · Some uses\nRadio · alternating currents in antennas, oscillating circuits · aerials and receivers · AM/FM radio, TV, mobile phones\nMicrowaves · magnetrons, klystrons, solid-state oscillators · diodes, receivers · radar, satellite links, microwave ovens (≈ 2.45 GHz)\nInfrared · hot bodies; vibrations of molecules · thermopiles, bolometers, IR photodiodes · remote controls, night vision, physiotherapy heating\nVisible · electrons changing energy levels in atoms; very hot bodies · the eye, photocells, cameras · vision, photography, optical fibres\nUltraviolet · the Sun, mercury-vapour and other discharge lamps, very hot bodies · photocells, photographic film · sterilising water and instruments, detecting forged notes\nX-rays · fast electrons striking a metal target; inner-shell electron transitions · photographic film, digital detectors, Geiger tubes · medical imaging, crystal structure, airport security\nGamma rays · radioactive nuclei, nuclear reactions · Geiger tubes, scintillation counters · cancer radiotherapy, sterilising food and equipment\n\nEffects on living things and the atmosphere.\n- Infrared keeps the Earth warm: the surface absorbs sunlight and re-emits infrared, part of which is trapped by gases such as carbon dioxide and water vapour (the greenhouse effect).\n- The ozone layer in the stratosphere absorbs most of the Sun's ultraviolet, which would otherwise damage skin and eyes.\n- Ultraviolet, X-rays and gamma rays carry enough energy per photon to ionise atoms and damage living cells, so exposure must be limited; radiographers use lead shielding.\n- Microwaves in an oven are absorbed by water molecules in food, whose increased random motion heats the food.",
      "points": [
        "Radio: antennas; microwaves: magnetrons; IR: hot bodies.",
        "UV absorbed by ozone; sterilises.",
        "X-rays: electrons hitting a target; γ: nuclei.",
        "UV, X and γ ionise: limit exposure.",
        "Greenhouse effect: infrared trapped by CO₂ and H₂O."
      ],
      "provenance": {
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
      "text": "Ampère's law alone fails for a charging capacitor.",
      "ref": "displacement-current",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "i_d = ε₀ dΦ_E/dt; equals the charging current; no charge crosses the gap.",
      "ref": "displacement-current",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "∮B⃗·dl⃗ = μ₀(i_c + ε₀ dΦ_E/dt).",
      "ref": "ampere-maxwell",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Circular plates: B = μ₀ir/2πR² inside, μ₀i/2πr outside.",
      "ref": "ampere-maxwell",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Maxwell: Gauss (E), Gauss (B), Faraday, Ampère–Maxwell.",
      "ref": "maxwell-equations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Accelerated charges radiate at their own frequency.",
      "ref": "em-wave-sources",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hertz 1887 produced and detected EM waves.",
      "ref": "em-wave-sources",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "E⃗ ⟂ B⃗ ⟂ travel; in phase; transverse.",
      "ref": "wave-nature",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Travel along E⃗ × B⃗; E₀ = cB₀.",
      "ref": "wave-nature",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹.",
      "ref": "speed-of-light",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "v = c/√(μ_rε_r); n = √(μ_rε_r); ν unchanged in a medium.",
      "ref": "speed-of-light",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "u_E = u_B; ⟨u⟩ = ½ε₀E₀²; I = ½cε₀E₀².",
      "ref": "energy-intensity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "p = U/c; pressure I/c absorbed, 2I/c reflected.",
      "ref": "momentum-pressure",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spectrum (↑ν): radio, micro, IR, visible, UV, X, γ.",
      "ref": "em-spectrum",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Visible 400–700 nm; ozone absorbs UV; IR → greenhouse effect.",
      "ref": "spectrum-uses",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "X-rays: electrons on a target; γ: nuclei.",
      "ref": "spectrum-uses",
      "provenance": {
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
      "id": "f-displacement-current",
      "label": "Displacement current",
      "expression": "i_d = ε₀ dΦ_E/dt; between capacitor plates i_d = i (the charging current)",
      "variables": [
        {
          "symbol": "i_d",
          "name": "displacement current",
          "unit": "A",
          "dimension": "[A]"
        },
        {
          "symbol": "ε₀",
          "name": "permittivity of free space",
          "unit": "C² N⁻¹ m⁻²",
          "dimension": "[M-1 L-3 T4 A2]"
        },
        {
          "symbol": "Φ_E",
          "name": "electric flux",
          "unit": "N m² C⁻¹",
          "dimension": "[M L3 T-3 A-1]"
        }
      ],
      "conditions": [
        "any region where the electric flux changes"
      ],
      "derivedFrom": "Φ_E = q/ε₀ between the plates",
      "commonMistakes": [
        "thinking charge crosses the gap",
        "taking i_d as zero while the capacitor charges"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-ampere-maxwell",
      "label": "Ampère–Maxwell law",
      "expression": "∮B⃗·dl⃗ = μ₀(i_c + ε₀ dΦ_E/dt); between circular plates B = μ₀ir/(2πR²) for r < R",
      "variables": [
        {
          "symbol": "B",
          "name": "magnetic field",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        },
        {
          "symbol": "μ₀",
          "name": "permeability of free space",
          "unit": "T m A⁻¹",
          "dimension": "[M L T-2 A-2]"
        },
        {
          "symbol": "i_c",
          "name": "conduction current",
          "unit": "A",
          "dimension": "[A]"
        }
      ],
      "conditions": [
        "closed loop; currents and flux through a surface bounded by it"
      ],
      "derivedFrom": "Ampère's law + displacement current",
      "commonMistakes": [
        "using the whole i_d for a loop smaller than the plates"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-wave-relations",
      "label": "Wave relations",
      "expression": "c = νλ; ω = 2πν; k = 2π/λ; c = ω/k",
      "variables": [
        {
          "symbol": "ν",
          "name": "frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        },
        {
          "symbol": "λ",
          "name": "wavelength",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "k",
          "name": "angular wave number",
          "unit": "rad m⁻¹",
          "dimension": "[L-1]"
        }
      ],
      "conditions": [
        "vacuum (use v in a medium)"
      ],
      "derivedFrom": "Definition of wave speed",
      "commonMistakes": [
        "changing the frequency in a new medium"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-em-fields",
      "label": "Plane electromagnetic wave",
      "expression": "E_y = E₀ sin(kx − ωt); B_z = B₀ sin(kx − ωt); E₀ = cB₀; travel along E⃗ × B⃗",
      "variables": [
        {
          "symbol": "E₀",
          "name": "electric field amplitude",
          "unit": "V m⁻¹",
          "dimension": "[M L T-3 A-1]"
        },
        {
          "symbol": "B₀",
          "name": "magnetic field amplitude",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        }
      ],
      "conditions": [
        "plane wave in vacuum (use v in a medium)"
      ],
      "derivedFrom": "Faraday's law: kE₀ = ωB₀",
      "commonMistakes": [
        "taking E⃗ and B⃗ as parallel",
        "writing B₀ = cE₀"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-speed-light",
      "label": "Speed of EM waves",
      "expression": "c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹; v = 1/√(με) = c/√(μ_rε_r); n = √(μ_rε_r)",
      "variables": [
        {
          "symbol": "c",
          "name": "speed in vacuum",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "μ_r, ε_r",
          "name": "relative permeability and permittivity",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "linear, non-conducting medium"
      ],
      "derivedFrom": "Maxwell's equations in empty space",
      "commonMistakes": [
        "writing c = √(μ₀ε₀)",
        "thinking higher-frequency waves travel faster in vacuum"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "expression": "u = ½ε₀E² + B²/2μ₀ = ε₀E²; ⟨u⟩ = ½ε₀E₀² = B₀²/2μ₀",
      "variables": [
        {
          "symbol": "u",
          "name": "energy density",
          "unit": "J m⁻³",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "E",
          "name": "electric field",
          "unit": "V m⁻¹",
          "dimension": "[M L T-3 A-1]"
        }
      ],
      "conditions": [
        "wave in vacuum"
      ],
      "derivedFrom": "B = E/c, c² = 1/μ₀ε₀",
      "commonMistakes": [
        "counting only the electric energy",
        "forgetting the ½ when averaging"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-intensity",
      "label": "Intensity",
      "expression": "I = c⟨u⟩ = ½cε₀E₀² = cB₀²/2μ₀; point source I = P/(4πr²)",
      "variables": [
        {
          "symbol": "I",
          "name": "intensity",
          "unit": "W m⁻²",
          "dimension": "[M T-3]"
        },
        {
          "symbol": "P",
          "name": "power of source",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "average over many cycles"
      ],
      "derivedFrom": "Energy in a cylinder of length cΔt",
      "commonMistakes": [
        "using E_rms with the ½ factor as well"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-radiation-pressure",
      "label": "Momentum and radiation pressure",
      "expression": "p = U/c; pressure I/c (absorbed), 2I/c (reflected), (1 + r)I/c (fraction r reflected); normal incidence",
      "variables": [
        {
          "symbol": "p",
          "name": "momentum",
          "unit": "kg m s⁻¹",
          "dimension": "[M L T-1]"
        },
        {
          "symbol": "U",
          "name": "energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "r",
          "name": "reflected fraction",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "normal incidence (oblique absorber: F = IA cos²θ/c)"
      ],
      "derivedFrom": "Momentum U/c delivered or reversed",
      "commonMistakes": [
        "using I/c for a mirror",
        "forgetting the cos²θ for oblique incidence"
      ],
      "provenance": {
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
      "id": "g-maxwell",
      "title": "G1 — Displacement current and Maxwell's equations",
      "formulaIds": [
        "f-displacement-current",
        "f-ampere-maxwell"
      ]
    },
    {
      "id": "g-waves",
      "title": "G2 — Nature and speed of EM waves",
      "formulaIds": [
        "f-wave-relations",
        "f-em-fields",
        "f-speed-light"
      ]
    },
    {
      "id": "g-energy",
      "title": "G3 — Energy, intensity and momentum",
      "formulaIds": [
        "f-energy-density",
        "f-intensity",
        "f-radiation-pressure"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-displacement-current",
    "f-ampere-maxwell",
    "f-wave-relations",
    "f-em-fields",
    "f-speed-light",
    "f-energy-density",
    "f-intensity",
    "f-radiation-pressure"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A capacitor is being charged through wires that carry a current of 0.2 A. What is the displacement current between its plates?",
      "steps": [
        "Given: i = 0.2 A",
        "Required: i_d",
        "Principle: i_d = ε₀ dΦ_E/dt = dq/dt = i. — The rate of change of electric flux between the plates is fixed by the rate at which charge arrives.",
        "Between the plates Φ_E = q/ε₀, so ε₀ dΦ_E/dt = dq/dt.",
        "dq/dt is the current in the wires: i_d = 0.2 A.",
        "Alternative: Once the capacitor is fully charged, both currents fall to zero.",
        "Trap: Saying the displacement current is zero because no charge crosses the gap."
      ],
      "answer": "0.2 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-displacement-current"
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
      "problem": "The field between the plates of a parallel-plate capacitor of plate area 0.01 m² is increasing at 10¹² V m⁻¹ s⁻¹. Find the displacement current.",
      "steps": [
        "Given: A = 0.01 m²; dE/dt = 10¹² V m⁻¹ s⁻¹",
        "Required: i_d",
        "Principle: i_d = ε₀ dΦ_E/dt = ε₀A dE/dt. — Φ_E = EA for a uniform field over the plates.",
        "i_d = 8.854 × 10⁻¹² × 0.01 × 10¹².",
        "i_d ≈ 0.0885 A = 88.5 mA.",
        "Alternative: The same current must flow in the leads to the capacitor.",
        "Trap: Omitting the plate area from the flux."
      ],
      "answer": "0.0885 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-displacement-current"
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
      "level": "jee-main",
      "problem": "The voltage across a 2 μF capacitor is rising at 5 × 10⁴ V s⁻¹. Find the displacement current between its plates.",
      "steps": [
        "Given: C = 2 μF; dV/dt = 5 × 10⁴ V s⁻¹",
        "Required: i_d",
        "Principle: i_d = C dV/dt for a parallel-plate capacitor. — ε₀A dE/dt = (ε₀A/d) d(Ed)/dt = C dV/dt.",
        "i_d = 2 × 10⁻⁶ × 5 × 10⁴.",
        "i_d = 0.1 A.",
        "Alternative: If the voltage were steady, the displacement current would be zero.",
        "Trap: Writing i_d = CV instead of C dV/dt."
      ],
      "answer": "0.1 A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-displacement-current"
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
      "id": "se-04",
      "level": "jee-advanced",
      "problem": "A capacitor with circular plates of radius 5 cm is being charged by a current of 0.2 A. Find the magnetic field between the plates at 2 cm from the axis.",
      "steps": [
        "Given: R = 0.05 m; r = 0.02 m; i = 0.2 A",
        "Required: B",
        "Principle: ∮B⃗·dl⃗ = μ₀ × (displacement current enclosed). — Only the fraction r²/R² of the uniform displacement current lies inside the circle.",
        "Enclosed displacement current = 0.2 × (0.02/0.05)² = 0.032 A.",
        "B × 2π(0.02) = 4π × 10⁻⁷ × 0.032.",
        "B = μ₀ir/(2πR²) = 2 × 10⁻⁷ × 0.2 × 0.02/0.0025 = 3.2 × 10⁻⁷ T.",
        "Alternative: At the edge (r = 5 cm) B = 8 × 10⁻⁷ T, the largest value; beyond it B falls as 1/r.",
        "Trap: Using the whole current 0.2 A for a circle smaller than the plates."
      ],
      "answer": "3.2 × 10⁻⁷ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-ampere-maxwell"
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
      "id": "se-05",
      "level": "board",
      "problem": "An FM radio station broadcasts at 100 MHz. Find the wavelength.",
      "steps": [
        "Given: ν = 10⁸ Hz",
        "Required: λ",
        "Principle: c = νλ. — All EM waves travel at c in air (very nearly).",
        "λ = c/ν = 3 × 10⁸/10⁸.",
        "λ = 3 m.",
        "Alternative: An AM station at 1 MHz has λ = 300 m.",
        "Trap: Forgetting that 'mega' is 10⁶."
      ],
      "answer": "3 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-wave-relations"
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
      "problem": "In a plane electromagnetic wave in vacuum the magnetic field has amplitude 2 × 10⁻⁸ T. Find the amplitude of the electric field.",
      "steps": [
        "Given: B₀ = 2 × 10⁻⁸ T",
        "Required: E₀",
        "Principle: E₀ = cB₀. — Faraday's law links the two amplitudes through the wave speed.",
        "E₀ = 3 × 10⁸ × 2 × 10⁻⁸.",
        "E₀ = 6 V m⁻¹.",
        "Alternative: The small number for B₀ does not mean the magnetic field carries less energy: u_B = u_E.",
        "Trap: Dividing by c instead of multiplying."
      ],
      "answer": "6 V m⁻¹",
      "answerUnit": "V m⁻¹",
      "formulaRefs": [
        "f-em-fields"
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
      "problem": "The electric field of a wave in vacuum is E_z = 90 sin(20x − 6 × 10⁹ t) V m⁻¹ (x in m, t in s). Find its wavelength, frequency and magnetic field amplitude, and its direction of travel.",
      "steps": [
        "Given: k = 20 rad m⁻¹; ω = 6 × 10⁹ rad s⁻¹; E₀ = 90 V m⁻¹",
        "Required: λ, ν, B₀, direction",
        "Principle: λ = 2π/k; ν = ω/2π; E₀ = cB₀. — Compare with E₀ sin(kx − ωt).",
        "λ = 2π/20 ≈ 0.314 m.",
        "ν = 6 × 10⁹/2π ≈ 9.55 × 10⁸ Hz; check ω/k = 3 × 10⁸ m s⁻¹.",
        "B₀ = 90/(3 × 10⁸) = 3 × 10⁻⁷ T; kx − ωt means travel along +x.",
        "Alternative: E⃗ is along z and travel along +x, so B⃗ must be along −y for E⃗ × B⃗ to point along +x.",
        "Trap: Taking k itself as the wavelength."
      ],
      "answer": "0.314 m; ν ≈ 9.55 × 10⁸ Hz; B₀ = 3 × 10⁻⁷ T; along +x",
      "answerUnit": "m",
      "formulaRefs": [
        "f-em-fields",
        "f-wave-relations"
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
      "problem": "A non-magnetic medium (μ_r = 1) has relative permittivity 4 at the frequency of a wave. Find the speed of the wave in it and its refractive index.",
      "steps": [
        "Given: ε_r = 4; μ_r = 1",
        "Required: v, n",
        "Principle: v = c/√(μ_rε_r). — The medium's ε and μ replace ε₀ and μ₀.",
        "√(μ_rε_r) = 2, so n = 2.",
        "v = 3 × 10⁸/2 = 1.5 × 10⁸ m s⁻¹.",
        "Alternative: The frequency is unchanged, so the wavelength is halved too.",
        "Trap: Dividing by ε_r instead of √ε_r."
      ],
      "answer": "1.5 × 10⁸ m s⁻¹ (n = 2)",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-speed-light"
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
      "problem": "Calculate 1/√(μ₀ε₀) using μ₀ = 4π × 10⁻⁷ T m A⁻¹ and ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻².",
      "steps": [
        "Given: μ₀ = 4π × 10⁻⁷ T m A⁻¹; ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²",
        "Required: c",
        "Principle: c = 1/√(μ₀ε₀). — Maxwell's equations predict this wave speed.",
        "μ₀ε₀ = 1.2566 × 10⁻⁶ × 8.854 × 10⁻¹² ≈ 1.1127 × 10⁻¹⁷ s² m⁻².",
        "√(μ₀ε₀) ≈ 3.3356 × 10⁻⁹ s m⁻¹, so c ≈ 2.998 × 10⁸ m s⁻¹.",
        "Alternative: Maxwell's agreement of this number with the measured speed of light identified light as an EM wave.",
        "Trap: Taking the square root of μ₀ε₀ without inverting."
      ],
      "answer": "2.998 × 10⁸ m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-speed-light"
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
      "problem": "A plane wave has an electric field amplitude of 100 V m⁻¹. Find its average energy density.",
      "steps": [
        "Given: E₀ = 100 V m⁻¹",
        "Required: ⟨u⟩",
        "Principle: ⟨u⟩ = ½ε₀E₀² (electric and magnetic parts together). — u = ε₀E² at each instant, and ⟨sin²⟩ = ½.",
        "⟨u⟩ = ½ × 8.854 × 10⁻¹² × 10⁴.",
        "⟨u⟩ ≈ 4.43 × 10⁻⁸ J m⁻³.",
        "Alternative: Half of this energy is in the electric field and half in the magnetic field.",
        "Trap: Writing ¼ε₀E₀² by counting only the electric energy."
      ],
      "answer": "4.43 × 10⁻⁸ J m⁻³",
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
      "id": "se-11",
      "level": "jee-main",
      "problem": "Find the intensity of the wave in the previous example.",
      "steps": [
        "Given: E₀ = 100 V m⁻¹",
        "Required: I",
        "Principle: I = c⟨u⟩ = ½cε₀E₀². — The energy in a column of length c crosses unit area each second.",
        "I = 3 × 10⁸ × 4.427 × 10⁻⁸.",
        "I ≈ 13.3 W m⁻².",
        "Alternative: Doubling E₀ would quadruple the intensity to 53 W m⁻².",
        "Trap: Using E₀ instead of E₀² (intensity ∝ amplitude squared)."
      ],
      "answer": "13.3 W m⁻²",
      "answerUnit": "W m⁻²",
      "formulaRefs": [
        "f-intensity"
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
      "problem": "A lamp radiates 50 W of light uniformly in all directions. Find the intensity and the electric field amplitude 2 m from it.",
      "steps": [
        "Given: P = 50 W; r = 2 m",
        "Required: I, E₀",
        "Principle: I = P/(4πr²); I = ½cε₀E₀². — The power spreads over a sphere.",
        "I = 50/(4π × 4) ≈ 0.995 W m⁻².",
        "E₀ = √(2I/cε₀) = √(1.989/(2.656 × 10⁻³)) ≈ 27.4 V m⁻¹.",
        "Alternative: At 4 m the intensity is a quarter and E₀ is halved.",
        "Trap: Using πr² instead of the full sphere 4πr²."
      ],
      "answer": "27.4 V m⁻¹ (I ≈ 0.995 W m⁻²)",
      "answerUnit": "V m⁻¹",
      "formulaRefs": [
        "f-intensity"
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
      "problem": "Sunlight of intensity 1.4 kW m⁻² falls normally on a perfectly absorbing surface. Find the radiation pressure. What would it be on a perfect mirror?",
      "steps": [
        "Given: I = 1400 W m⁻²",
        "Required: pressure",
        "Principle: Absorber: I/c; reflector: 2I/c. — Momentum U/c is delivered (or reversed) per energy U.",
        "Absorber: 1400/(3 × 10⁸) ≈ 4.67 × 10⁻⁶ Pa.",
        "Mirror: twice as much, 9.33 × 10⁻⁶ Pa.",
        "Alternative: Atmospheric pressure (about 10⁵ Pa) is some 2 × 10¹⁰ times larger.",
        "Trap: Using I/c for the mirror."
      ],
      "answer": "4.67 × 10⁻⁶ Pa (9.33 × 10⁻⁶ Pa on a mirror)",
      "answerUnit": "Pa",
      "formulaRefs": [
        "f-radiation-pressure"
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
      "level": "jee-advanced",
      "problem": "A perfectly reflecting sail of area 100 m² faces the Sun where the intensity is 1.4 kW m⁻². Find the force on it.",
      "steps": [
        "Given: A = 100 m²; I = 1400 W m⁻²",
        "Required: F",
        "Principle: F = (2I/c)A for normal incidence on a mirror. — Each photon's momentum is reversed.",
        "Pressure = 2 × 1400/(3 × 10⁸) ≈ 9.33 × 10⁻⁶ Pa.",
        "F = 9.33 × 10⁻⁶ × 100 ≈ 9.33 × 10⁻⁴ N.",
        "Alternative: On a 10 kg spacecraft this gives about 10⁻⁴ m s⁻², which over months builds up a large speed.",
        "Trap: Halving the answer by treating the sail as an absorber."
      ],
      "answer": "9.33 × 10⁻⁴ N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-radiation-pressure"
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
      "level": "board",
      "problem": "A microwave oven works at 2.45 GHz. Find the wavelength of its waves and name the band.",
      "steps": [
        "Given: ν = 2.45 × 10⁹ Hz",
        "Required: λ",
        "Principle: λ = c/ν. — Compare with the band boundaries.",
        "λ = 3 × 10⁸/(2.45 × 10⁹) ≈ 0.122 m.",
        "0.122 m is just above the 0.1 m edge used in the band table, but band edges are not sharp: waves of a few millimetres to a few tens of centimetres (2.45 GHz included) are conventionally called microwaves, at the border with radio.",
        "Alternative: Visible light, at about 500 nm, is some 250 000 times shorter.",
        "Trap: Using 2.45 × 10⁶ Hz for 'giga'."
      ],
      "answer": "0.122 m (12.2 cm), microwaves",
      "answerUnit": "m",
      "formulaRefs": [
        "f-wave-relations"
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
      "problem": "A pulse of light carrying 3 J of energy falls normally on a surface. Find the momentum delivered if the surface absorbs it, and if it reflects it.",
      "steps": [
        "Given: U = 3 J",
        "Required: Δp",
        "Principle: p = U/c; reflection reverses the momentum. — Momentum is conserved between light and surface.",
        "Absorbed: Δp = U/c = 3/(3 × 10⁸) = 10⁻⁸ kg m s⁻¹.",
        "Reflected: Δp = 2U/c = 2 × 10⁻⁸ kg m s⁻¹.",
        "Alternative: If the pulse lasts 1 ns, the average force on the absorber is 10 N.",
        "Trap: Using p = mv with a 'mass' for light."
      ],
      "answer": "1 × 10⁻⁸ kg m s⁻¹ (2 × 10⁻⁸ if reflected)",
      "answerUnit": "kg m s⁻¹",
      "formulaRefs": [
        "f-radiation-pressure"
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
      "problem": "A 10 μF capacitor is charged through a 1 kΩ resistor from a 10 V cell, starting uncharged at t = 0. Find the displacement current between the plates at t = 10 ms.",
      "steps": [
        "Given: C = 10 μF; R = 1 kΩ; E = 10 V; t = 10 ms",
        "Required: i_d",
        "Principle: i_d = charging current = (E/R)e^{−t/RC}. — At each instant the displacement current between the plates equals the current in the leads.",
        "RC = 10³ × 10⁻⁵ = 10 ms, so t = RC.",
        "i = (10/1000)e⁻¹ = 10 mA × 0.368 ≈ 3.68 mA.",
        "i_d = i = 3.68 × 10⁻³ A.",
        "Alternative: At t = 0 the displacement current is 10 mA, and it decays to zero as the capacitor fills.",
        "Trap: Using the growing charge (1 − e^{−t/RC}) instead of the decaying current."
      ],
      "answer": "3.68 × 10⁻³ A",
      "answerUnit": "A",
      "formulaRefs": [
        "f-displacement-current"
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
      "question": "The displacement current was introduced into Ampère's law by",
      "options": [
        "Maxwell",
        "Faraday",
        "Hertz",
        "Oersted"
      ],
      "correctIndex": 0,
      "solution": "Maxwell added the term ε₀ dΦ_E/dt to make Ampère's law consistent for a charging capacitor, and from it predicted electromagnetic waves.",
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
      "question": "The wavelength of an electromagnetic wave of frequency 50 MHz in vacuum is",
      "options": [
        "60 m",
        "6 m",
        "15 m",
        "0.6 m"
      ],
      "correctIndex": 1,
      "solution": "λ = c/ν = 3 × 10⁸/(5 × 10⁷) = 6 m.",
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
      "question": "In a plane electromagnetic wave, the electric and magnetic fields are",
      "options": [
        "perpendicular to each other, with E⃗ along the direction of travel",
        "both along the direction of travel",
        "perpendicular to each other and to the direction of travel",
        "parallel to each other and perpendicular to the direction of travel"
      ],
      "correctIndex": 2,
      "solution": "Electromagnetic waves are transverse: E⃗ ⟂ B⃗, and both are perpendicular to the direction of travel, which is along E⃗ × B⃗.",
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
      "question": "Assertion (A): Electromagnetic waves can travel through a vacuum.\n\nReason (R): Electromagnetic waves are produced by accelerated charges.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "Both statements are true. But the reason the waves need no medium is that the changing fields sustain each other (Faraday and Ampère–Maxwell laws), not how they are produced. So R does not explain A.",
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
      "question": "The magnetic field amplitude of a plane wave in vacuum is 4 × 10⁻⁸ T. The electric field amplitude is",
      "options": [
        "12 V m⁻¹",
        "1.33 × 10⁻¹⁶ V m⁻¹",
        "4 V m⁻¹",
        "120 V m⁻¹"
      ],
      "correctIndex": 0,
      "solution": "E₀ = cB₀ = 3 × 10⁸ × 4 × 10⁻⁸ = 12 V m⁻¹.",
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
      "question": "Which list is in order of increasing wavelength?",
      "options": [
        "ultraviolet, gamma rays, X-rays, microwaves",
        "gamma rays, X-rays, ultraviolet, microwaves",
        "microwaves, ultraviolet, X-rays, gamma rays",
        "X-rays, gamma rays, ultraviolet, microwaves"
      ],
      "correctIndex": 1,
      "solution": "Wavelength increases from gamma rays (shortest) through X-rays, ultraviolet, visible and infrared to microwaves and radio waves (longest).",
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
      "question": "Radar systems used in aircraft navigation use",
      "options": [
        "ultraviolet rays",
        "X-rays",
        "microwaves",
        "gamma rays"
      ],
      "correctIndex": 2,
      "solution": "Microwaves (wavelengths of centimetres) travel in narrow beams, reflect well from aircraft and pass through cloud, which makes them suitable for radar.",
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
      "question": "The speed of an electromagnetic wave in a non-magnetic medium of relative permittivity 2.25 is",
      "options": [
        "3 × 10⁸ m s⁻¹",
        "1.33 × 10⁸ m s⁻¹",
        "4.5 × 10⁸ m s⁻¹",
        "2 × 10⁸ m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v = c/√(μ_rε_r) = 3 × 10⁸/√2.25 = 3 × 10⁸/1.5 = 2 × 10⁸ m s⁻¹.",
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
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Electromagnetic waves are produced by",
      "options": [
        "charges moving with constant velocity",
        "uncharged particles moving fast",
        "accelerated charges",
        "charges at rest"
      ],
      "correctIndex": 2,
      "solution": "A static charge gives only an electric field, and a uniformly moving one only steady fields. An accelerating charge produces changing fields that radiate.",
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
      "id": "dpp-p11",
      "number": 10,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The ozone layer in the upper atmosphere protects living things mainly by absorbing",
      "options": [
        "visible light",
        "ultraviolet radiation",
        "infrared radiation",
        "radio waves"
      ],
      "correctIndex": 1,
      "solution": "Ozone absorbs most of the Sun's ultraviolet radiation, which would otherwise damage skin, eyes and DNA.",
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
      "id": "dpp-p12",
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Statement I: Infrared radiation is used in the remote controls of televisions.\nStatement II: X-rays have longer wavelengths than microwaves.",
      "options": [
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true"
      ],
      "correctIndex": 0,
      "solution": "TV remotes use infrared LEDs: I is true. X-rays (about 10⁻¹⁰ m) are far shorter than microwaves (millimetres to centimetres): II is false.",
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
      "question": "A capacitor is being charged by a steady current of 2 A in its leads. The displacement current between its plates is",
      "options": [
        "zero",
        "4 A",
        "1 A",
        "2 A"
      ],
      "correctIndex": 3,
      "solution": "Between the plates ε₀ dΦ_E/dt = dq/dt, which is the current in the leads: i_d = 2 amperes.",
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
      "id": "dpp-p14",
      "number": 13,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "When light passes from air into glass, its",
      "options": [
        "frequency and wavelength both decrease",
        "frequency increases and its speed decreases",
        "frequency stays the same and its wavelength decreases",
        "frequency decreases and its wavelength stays the same"
      ],
      "correctIndex": 2,
      "solution": "The frequency is fixed by the source. The speed falls to c/n, so λ = v/ν falls to λ₀/n.",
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
      "question": "Assertion (A): The energy of an electromagnetic wave in vacuum is shared equally between its electric and magnetic fields.\n\nReason (R): In vacuum B = E/c, so B²/2μ₀ equals ε₀E²/2.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "B²/2μ₀ = E²/(2μ₀c²) = ε₀E²/2 using c² = 1/μ₀ε₀. Both true; the reason explains the assertion.",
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
      "question": "The average energy density of a plane wave whose electric field amplitude is 200 V m⁻¹ is about",
      "options": [
        "1.77 × 10⁻⁷ J m⁻³",
        "3.54 × 10⁻⁷ J m⁻³",
        "8.85 × 10⁻⁸ J m⁻³",
        "8.85 × 10⁻¹⁰ J m⁻³"
      ],
      "correctIndex": 0,
      "solution": "⟨u⟩ = ½ε₀E₀² = ½ × 8.854 × 10⁻¹² × 4 × 10⁴ ≈ 1.77 × 10⁻⁷ J m⁻³ (electric and magnetic parts together).",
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
      "question": "Which radiation is used in water purifiers to kill germs?",
      "options": [
        "ultraviolet",
        "infrared",
        "microwaves",
        "radio waves"
      ],
      "correctIndex": 0,
      "solution": "Ultraviolet radiation damages the DNA of bacteria and viruses, so UV lamps are used to sterilise water and instruments.",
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
      "question": "Which of these has the highest frequency?",
      "options": [
        "radio waves",
        "gamma rays",
        "X-rays",
        "ultraviolet rays"
      ],
      "correctIndex": 1,
      "solution": "Gamma rays have the shortest wavelengths and therefore the highest frequencies in the electromagnetic spectrum.",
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
      "question": "The speed of electromagnetic waves in vacuum is",
      "options": [
        "μ₀ε₀",
        "1/(μ₀ε₀)",
        "1/√(μ₀ε₀)",
        "√(μ₀ε₀)"
      ],
      "correctIndex": 2,
      "solution": "Maxwell's equations give c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m s⁻¹, which matches the measured speed of light.",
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
      "question": "The wavelength of a 3 GHz radar wave is",
      "options": [
        "1 cm",
        "100 cm",
        "3 cm",
        "10 cm"
      ],
      "correctIndex": 3,
      "solution": "λ = c/ν = 3 × 10⁸/(3 × 10⁹) = 0.1 m = 10 cm, in the microwave band.",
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
      "id": "xp-p23",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): The displacement current between the plates of a capacitor is zero once the capacitor is fully charged.\n\nReason (R): A displacement current exists only while the electric flux is changing.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "i_d = ε₀ dΦ_E/dt. When charging stops, the field between the plates is steady and i_d = 0. Both true; the reason explains the assertion.",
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
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A wave in vacuum has E⃗ = E₀ sin(kz + ωt) î. At a point and instant where E⃗ points along +x, the magnetic field points along",
      "options": [
        "+z",
        "−x",
        "−y",
        "+y"
      ],
      "correctIndex": 2,
      "solution": "kz + ωt means travel along −z. E⃗ × B⃗ must point along −k̂: î × (−ĵ) = −k̂, so B⃗ is along −y when E⃗ is along +x.",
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
      "id": "xp-p29",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: Gamma rays are emitted by radioactive nuclei.\nStatement II: Radio waves have a higher frequency than visible light.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 2,
      "solution": "Gamma rays come from nuclear transitions: I is true. Radio waves have far lower frequencies (below about 3 × 10⁹ Hz) than visible light (about 10¹⁴–10¹⁵ Hz): II is false.",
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
      "id": "xp-p30",
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The quantity 1/√(μ₀ε₀) has the dimensions of",
      "options": [
        "speed",
        "acceleration",
        "time",
        "inverse speed"
      ],
      "correctIndex": 0,
      "solution": "1/√(μ₀ε₀) = c, the speed of electromagnetic waves in vacuum, so it has the dimensions [L T⁻¹].",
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
      "id": "xp-p40",
      "number": 5,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A plane wave travels in a non-magnetic medium of refractive index 1.5. Its magnetic field amplitude is 3 × 10⁻⁸ T. The electric field amplitude is",
      "options": [
        "9 V m⁻¹",
        "4 V m⁻¹",
        "13.5 V m⁻¹",
        "6 V m⁻¹"
      ],
      "correctIndex": 3,
      "solution": "In a medium E₀ = vB₀ with v = c/n = 2 × 10⁸ m s⁻¹, so E₀ = 2 × 10⁸ × 3 × 10⁻⁸ = 6 V m⁻¹. Using c gives 9 V m⁻¹, which is wrong here.",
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
      "text": "Need for displacement current (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ampère–Maxwell law; field between plates (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Maxwell's four equations.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sources; Hertz's experiment.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Plane wave: directions, phase, E₀ = cB₀.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Speed c and v in a medium (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Energy density and intensity (derivation); momentum and pressure.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Spectrum: order, production, detection, uses.",
      "provenance": {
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

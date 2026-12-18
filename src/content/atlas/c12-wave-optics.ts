// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12WaveOptics: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-wave-optics",
  "cls": "12",
  "slug": "wave-optics",
  "title": "Wave Optics",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 10 Wave Optics (rationalised)",
    "neetUnit": "Unit 16 Optics",
    "jeeMainUnit": "Unit 16 Optics",
    "jeeAdvancedArea": "Optics — Huygens' principle, interference (Young's double slit), diffraction (single slit), polarisation",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Ray optics explains images but not why light passing two close slits produces bright and dark bands, why a narrow slit spreads a beam, or why sunglasses can cut glare. These need the wave nature of light. This chapter introduces wavefronts and Huygens' principle, uses them to derive the laws of reflection and refraction, and then develops interference — coherent sources, Young's double-slit experiment, fringe width and intensity — and diffraction at a single slit, with the limits it sets on ray optics. It ends with polarisation, Malus' law and Brewster's law, which show that light waves are transverse.",
    "learningOutcomes": [
      "Describe wavefronts and state Huygens' principle.",
      "Derive the laws of reflection and refraction from Huygens' construction.",
      "Explain coherence and find the resultant intensity of two interfering waves.",
      "Derive and apply the fringe-width formula for Young's experiment, including its variations.",
      "Describe single-slit diffraction and find the positions of its minima and the width of the central maximum.",
      "Estimate the Fresnel distance and explain when ray optics is valid.",
      "Apply Malus' law and Brewster's law."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-huygens",
      "title": "Wavefronts and Huygens' Principle",
      "sectionIds": [
        "wavefronts",
        "huygens"
      ]
    },
    {
      "id": "part-interference",
      "title": "Interference",
      "sectionIds": [
        "coherence",
        "ydse",
        "ydse-variations"
      ]
    },
    {
      "id": "part-diffraction-polarisation",
      "title": "Diffraction and Polarisation",
      "sectionIds": [
        "single-slit",
        "ray-optics-limit",
        "polarisation",
        "brewster"
      ]
    }
  ],
  "notes": [
    {
      "id": "wavefronts",
      "heading": "Wavefronts",
      "body": "A wavefront is a surface on which the wave has the same phase at every point. Wavefronts move outward from the source at the wave speed, and the rays of ray optics are lines perpendicular to the wavefronts, showing the direction of energy flow.\n\n- A point source in a uniform medium gives spherical wavefronts (diverging rays).\n- Far from the source, a small part of a spherical wavefront is almost flat: a plane wavefront, with parallel rays.\n- A line source gives cylindrical wavefronts.\n\nA convex lens turns a plane wavefront into a converging spherical one; a concave mirror does the same by reflection; a prism tilts a plane wavefront.\n\nTwo points separated by a path difference Δx along the direction of travel differ in phase by\n\n  φ = (2π/λ)Δx.\n\nA path difference of one wavelength corresponds to a phase difference of 2π.",
      "points": [
        "Wavefront: surface of constant phase.",
        "Rays ⟂ wavefronts.",
        "Point source: spherical; distant source: plane.",
        "φ = 2πΔx/λ."
      ],
      "figures": [
        {
          "id": "fig-d01-wavefronts",
          "src": "/content/c12-wave-optics/D01-wavefronts.svg",
          "alt": "Left: a point source with concentric circular arcs (spherical wavefronts) around it and rays drawn as arrows pointing radially outward, perpendicular to the arcs. Right: a set of parallel straight lines (plane wavefronts) with parallel arrows (rays) crossing them at right angles.",
          "provenance": {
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
        "f-path-phase"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "huygens",
      "heading": "Huygens' principle: reflection and refraction",
      "body": "Huygens' principle: every point on a wavefront acts as a source of secondary wavelets that spread out at the wave speed in the forward direction. The new wavefront at a later time is the surface tangent to (the envelope of) all these wavelets.\n\nRefraction. A plane wavefront AB strikes a plane boundary obliquely. While the end B still travels a distance BC = v₁t in medium 1 to reach the boundary, the wavelet from A spreads a distance AE = v₂t into medium 2. The new wavefront is the tangent CE. From the two right-angled triangles,\n\n  sin i/sin r = v₁/v₂ = n₂/n₁,\n\nwhich is Snell's law, with n = c/v. Light bends towards the normal on entering a medium where it travels more slowly. The old corpuscular model predicted the opposite — that light travels faster in the denser medium; measurement showed the speed of light in water to be less than in air, confirming the wave picture.\n\nReflection. The same construction with the wavelet staying in medium 1 (AE = BC) gives congruent triangles, so the angle of reflection equals the angle of incidence.\n\nThe frequency does not change at a boundary (it is set by the source), so the wavelength in a medium is λ_m = λ/n.\n\nDerivation — Snell's law from Huygens' construction\n1. Wavefront AB meets the boundary at A at angle i (the angle between the wavefront and the boundary equals the angle of incidence).\n2. In time t, point B travels BC = v₁t to reach the boundary at C, while the wavelet from A travels AE = v₂t into medium 2.\n3. The refracted wavefront is the tangent CE from C to the wavelet; it makes angle r with the boundary.\n4. In triangle ABC, sin i = BC/AC = v₁t/AC; in triangle AEC, sin r = AE/AC = v₂t/AC.\n5. Dividing: sin i/sin r = v₁/v₂ = (c/n₁)/(c/n₂) = n₂/n₁, i.e. n₁ sin i = n₂ sin r.\nResult: sin i/sin r = v₁/v₂ = n₂/n₁ (Snell's law).",
      "points": [
        "Every point of a wavefront is a source of secondary wavelets.",
        "New wavefront = envelope of wavelets.",
        "sin i/sin r = v₁/v₂ = n₂/n₁.",
        "ν unchanged; λ_m = λ/n."
      ],
      "figures": [
        {
          "id": "fig-d02-huygens-refraction",
          "src": "/content/c12-wave-optics/D02-huygens-refraction.svg",
          "alt": "A horizontal boundary between a faster medium above and a slower medium below. An incident plane wavefront AB meets the boundary at A. While B travels to C on the boundary, a wavelet from A spreads a smaller distance into the lower medium. The refracted wavefront CE is the tangent from C to that wavelet, so the wave bends towards the normal.",
          "provenance": {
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
        "f-huygens-snell"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "coherence",
      "heading": "Superposition and coherence",
      "body": "When two light waves overlap, their electric fields add (superposition). For two waves of the same frequency arriving at a point with phase difference φ,\n\n  I = I₁ + I₂ + 2√(I₁I₂) cos φ.\n\n- Constructive interference, φ = 0, 2π, 4π … (path difference 0, λ, 2λ …): I_max = (√I₁ + √I₂)².\n- Destructive interference, φ = π, 3π … (path difference λ/2, 3λ/2 …): I_min = (√I₁ − √I₂)².\n\nFor equal intensities I₀ this becomes I = 4I₀ cos²(φ/2): the intensity varies between 4I₀ and 0, averaging 2I₀. Energy is not destroyed; it is redistributed from dark regions into bright ones.\n\nA steady pattern needs coherent sources: sources whose phase difference stays constant in time. Two ordinary lamps are incoherent: their atoms emit independently, so φ changes randomly millions of times a second, cos φ averages to zero, and the intensities simply add, I = I₁ + I₂.\n\nCoherent sources are therefore made from a single source by splitting its light — by two slits (division of wavefront), as in Young's experiment, or by partial reflection (division of amplitude), as in thin films. Lasers are highly coherent.\n\nDerivation — Resultant intensity of two coherent waves\n1. Let the fields at the point be y₁ = a₁ cos ωt and y₂ = a₂ cos(ωt + φ).\n2. Their sum is a single oscillation of amplitude A with A² = a₁² + a₂² + 2a₁a₂ cos φ (adding phasors).\n3. Intensity is proportional to the square of the amplitude: I = I₁ + I₂ + 2√(I₁I₂) cos φ.\n4. For I₁ = I₂ = I₀: I = 2I₀(1 + cos φ) = 4I₀ cos²(φ/2).\nResult: I = I₁ + I₂ + 2√(I₁I₂) cos φ; equal sources: 4I₀ cos²(φ/2).",
      "points": [
        "I = I₁ + I₂ + 2√(I₁I₂) cos φ.",
        "I_max/I_min = [(√I₁ + √I₂)/(√I₁ − √I₂)]².",
        "Coherent: constant phase difference.",
        "Incoherent: intensities add."
      ],
      "formulaRefs": [
        "f-interference-intensity"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "ydse",
      "heading": "Young's double-slit experiment",
      "body": "In Young's experiment light from a narrow source falls on two narrow slits S₁ and S₂, a distance d apart, which act as coherent sources. On a screen at distance D (D ≫ d) a pattern of equally spaced bright and dark bands — fringes — appears.\n\nFor a point P at height y above the centre of the screen, the path difference is\n\n  Δx = S₂P − S₁P ≈ d sin θ ≈ yd/D.\n\n- Bright fringes where Δx = nλ: y_n = nλD/d (n = 0, ±1, ±2 …).\n- Dark fringes where Δx = (n − ½)λ: y = (n − ½)λD/d.\n\nThe distance between successive bright (or dark) fringes is the fringe width\n\n  β = λD/d,\n\nand the angular fringe width is λ/d. The central fringe (n = 0) is bright because the paths are equal.\n\nFeatures:\n- β ∝ λ: red light gives wider fringes than blue. With white light the central fringe is white, and the others are coloured, merging after a few orders.\n- Bringing the slits closer (smaller d) or moving the screen back (larger D) widens the fringes.\n- If one slit is covered, the interference pattern disappears, leaving the single-slit diffraction pattern.\n\nDerivation — Path difference and fringe width\n1. Place the slits at (0, ±d/2) and the point P at (D, y) on the screen.\n2. S₂P² − S₁P² = (y + d/2)² − (y − d/2)² = 2yd.\n3. S₂P − S₁P = 2yd/(S₂P + S₁P) ≈ 2yd/2D = yd/D, since both distances are close to D.\n4. Bright where yd/D = nλ, so y_n = nλD/d.\n5. Fringe width β = y_{n+1} − y_n = λD/d (the same for dark fringes).\nResult: Δx = yd/D; bright at y = nλD/d; β = λD/d.",
      "points": [
        "Δx = yd/D.",
        "Bright y = nλD/d; dark y = (n − ½)λD/d.",
        "β = λD/d; angular width λ/d.",
        "Central fringe bright; white light gives a white centre."
      ],
      "figures": [
        {
          "id": "fig-d03-ydse",
          "src": "/content/c12-wave-optics/D03-ydse.svg",
          "alt": "A source slit S on the left illuminates two slits S₁ and S₂, separated by d, in a barrier. A screen is a distance D away on the right. Lines from S₁ and S₂ meet at a point P a height y above the centre O of the screen; a short segment near the slits marks the path difference d sin θ. Alternating bright and dark bands are drawn on the screen.",
          "provenance": {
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
        "f-fringe-width"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "ydse-variations",
      "heading": "Variations of Young's experiment",
      "body": "Intensity across the screen. With equal slits, I = 4I₀ cos²(φ/2) with φ = 2πyd/(λD), so the intensity varies as cos² across the screen (ignoring the slowly varying single-slit envelope). With unequal slits the minima are not zero, and the fringe visibility is reduced.\n\nApparatus in a medium. In a liquid of index n the wavelength is λ/n, so β′ = β/n: the fringes close up.\n\nThin sheet over one slit. A transparent sheet of thickness t and index μ over slit S₁ adds an optical path (μ − 1)t to that ray. The central (zero path difference) fringe moves towards the covered slit by\n\n  Δy = (μ − 1)tD/d = (μ − 1)t β/λ,\n\ni.e. by (μ − 1)t/λ fringes. The fringe width is unchanged.\n\nTwo wavelengths. With λ₁ and λ₂ together, bright fringes coincide where n₁λ₁ = n₂λ₂; the first coincidence beyond the centre is at the least common multiple of the two wavelengths times D/d.\n\nShifting the source. If the source slit is moved sideways, the central fringe moves the opposite way, so that the total path from source to screen stays equal for both routes.",
      "points": [
        "I = 4I₀ cos²(πyd/λD).",
        "In a medium: β′ = β/n.",
        "Sheet on one slit: shift (μ − 1)tD/d towards that slit.",
        "Two wavelengths: coincidence where n₁λ₁ = n₂λ₂."
      ],
      "figures": [
        {
          "id": "fig-d04-ydse-intensity",
          "src": "/content/c12-wave-optics/D04-ydse-intensity.svg",
          "alt": "Graph of intensity against position y on the screen, in units of the fringe width β, from −2.5β to +2.5β. For equal slits (solid curve) the intensity varies as cos², between 4I₀ at the bright fringes and zero at the dark fringes, with the central bright fringe at y = 0. For unequal slits (dashed curve) the maxima are lower and the minima are not zero.",
          "provenance": {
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
        "f-fringe-shift"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "single-slit",
      "heading": "Diffraction at a single slit",
      "body": "Diffraction is the spreading of a wave into the region behind an obstacle or opening. It is noticeable when the opening is not much wider than the wavelength.\n\nParallel light of wavelength λ falls on a single slit of width a, and the pattern is viewed on a distant screen (or in the focal plane of a lens). In the straight-through direction all parts of the slit are in phase, giving a bright central maximum. At an angle θ, divide the slit into two halves: if the path difference between the edges is a sin θ = λ, each point in the upper half has a partner in the lower half exactly λ/2 out of step, and the light cancels. So the minima are at\n\n  a sin θ = nλ  (n = ±1, ±2 …).\n\nWeaker secondary maxima lie roughly midway, near a sin θ ≈ (n + ½)λ, with rapidly falling intensity.\n\nThe central maximum spans from θ = −λ/a to +λ/a, so its angular width is 2λ/a and its linear width on a screen at distance D is 2λD/a — twice the width of the other maxima. A narrower slit gives a wider central maximum.\n\nInterference and diffraction compared. In Young's pattern the fringes are equally spaced and (ideally) equally bright; in single-slit diffraction the central maximum is twice as wide as the others and much brighter. Both are superposition; \"interference\" usually describes a few sources, \"diffraction\" a continuous distribution of wavelets across one opening.",
      "points": [
        "Minima: a sin θ = nλ.",
        "Central maximum: angular width 2λ/a, linear width 2λD/a.",
        "Secondary maxima ≈ (n + ½)λ/a, much fainter.",
        "Narrower slit ⇒ wider pattern."
      ],
      "figures": [
        {
          "id": "fig-d05-single-slit",
          "src": "/content/c12-wave-optics/D05-single-slit.svg",
          "alt": "Graph of intensity against sin θ for diffraction at a single slit of width a. A tall central maximum lies between the first minima at sin θ = ±λ/a. Much weaker secondary maxima lie between successive minima at ±2λ/a and ±3λ/a. The width of the central maximum, 2λ/a, is marked.",
          "provenance": {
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
        "f-single-slit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "ray-optics-limit",
      "heading": "Interference, diffraction and the limits of ray optics",
      "body": "A beam passing through an aperture of size a spreads by diffraction through an angle of about λ/a. After travelling a distance z it has spread sideways by about zλ/a. This equals the aperture size itself when\n\n  z_F ≈ a²/λ,\n\nthe Fresnel distance. For distances much less than z_F the beam keeps the shape of the aperture and ray optics is a good approximation; beyond it, diffraction dominates.\n\nFor a 3 mm aperture and visible light (λ ≈ 500 nm), z_F ≈ 18 m, so in most laboratory and everyday optics rays work well. For a 0.1 mm pinhole, z_F is only 2 cm.\n\nDiffraction also sets the finest detail an optical instrument can show: two point objects can just be distinguished when the central maximum of one falls on the first minimum of the other. Larger apertures (big telescope mirrors) and shorter wavelengths (electron microscopes, Chapter 27) resolve finer detail.",
      "points": [
        "Spread ≈ λ/a; Fresnel distance z_F = a²/λ.",
        "z ≪ z_F: ray optics valid.",
        "Larger aperture or shorter λ: finer resolution."
      ],
      "formulaRefs": [
        "f-fresnel-distance"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "polarisation",
      "heading": "Polarisation and Malus' law",
      "body": "In a light wave the electric field vibrates perpendicular to the direction of travel. In ordinary (unpolarised) light from the Sun or a lamp the direction of vibration changes randomly. Light whose electric field vibrates in a single plane is plane polarised (linearly polarised). Only transverse waves can be polarised — sound waves in air cannot — so polarisation proves that light is transverse.\n\nA polaroid sheet transmits only the component of the electric field along its pass axis.\n- Unpolarised light of intensity I₀ passing through a polaroid emerges polarised with intensity I₀/2, whatever the orientation.\n- Polarised light of intensity I₁ falling on a second polaroid (the analyser) whose axis makes angle θ with the plane of polarisation emerges with intensity\n\n  I = I₁ cos²θ  (Malus' law),\n\nsince the transmitted field is E cos θ and intensity ∝ E².\n\nTwo \"crossed\" polaroids (θ = 90°) transmit nothing. Inserting a third polaroid between them at 45° lets light through again: I = (I₀/2) cos²45° cos²45° = I₀/8.\n\nUses: polaroid sunglasses (cutting glare from roads and water, which is partly polarised), LCD displays, 3-D films, and photographic filters.",
      "points": [
        "Polarisation shows light is transverse.",
        "Unpolarised → polaroid: I₀/2.",
        "Malus: I = I₁ cos²θ.",
        "Crossed polaroids: zero; insert one at 45°: I₀/8."
      ],
      "figures": [
        {
          "id": "fig-d06-malus",
          "src": "/content/c12-wave-optics/D06-malus.svg",
          "alt": "Light travels from left to right. Unpolarised light, shown by arrows in many directions, passes through a polariser with a vertical pass axis and becomes vertically polarised with half the intensity. It then meets an analyser whose axis is tilted by angle θ from the vertical; the transmitted light is polarised along the analyser axis with intensity reduced by cos²θ.",
          "provenance": {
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
        "f-malus"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "brewster",
      "heading": "Polarisation by reflection",
      "body": "When unpolarised light is reflected from a transparent surface such as glass or water, the reflected light is partly polarised, with more vibration parallel to the surface. At one particular angle of incidence, the Brewster angle θ_B, the reflected light is completely polarised, vibrating parallel to the surface (perpendicular to the plane of incidence).\n\nAt this angle the reflected and refracted rays are perpendicular: θ_B + r = 90°. Then, by Snell's law, sin θ_B = n sin r = n cos θ_B, so\n\n  tan θ_B = n  (Brewster's law).\n\nFor glass (n = 1.5) θ_B ≈ 56°; for water (n = 1.33) θ_B ≈ 53°.\n\nThe explanation: electrons in the surface, driven by the refracted wave, cannot radiate along their own direction of vibration. At Brewster's angle the component vibrating in the plane of incidence would have to radiate exactly along the reflected direction, which it cannot do, so only the perpendicular component is reflected. The refracted light is partly polarised.\n\nDerivation — Brewster's law\n1. At the Brewster angle the reflected and refracted rays are at right angles, so θ_B + r = 90° and sin r = cos θ_B.\n2. Snell's law for light from air: sin θ_B = n sin r.\n3. Substituting: sin θ_B = n cos θ_B.\n4. Hence tan θ_B = n.\nResult: tan θ_B = n; reflected light completely polarised.",
      "points": [
        "tan θ_B = n; θ_B + r = 90°.",
        "Reflected light polarised parallel to the surface.",
        "Glass ≈ 56°, water ≈ 53°."
      ],
      "figures": [
        {
          "id": "fig-d07-brewster",
          "src": "/content/c12-wave-optics/D07-brewster.svg",
          "alt": "Unpolarised light strikes a glass surface at the Brewster angle θ_B. The reflected ray carries only dots (vibrations perpendicular to the plane of incidence), so it is completely polarised. The refracted ray, carrying both dots and arrows, is partly polarised. The reflected and refracted rays are at 90° to each other.",
          "provenance": {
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
        "f-brewster"
      ],
      "provenance": {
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
      "text": "Wavefront = surface of constant phase; rays ⟂ wavefronts.",
      "ref": "wavefronts",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "φ = 2πΔx/λ.",
      "ref": "wavefronts",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Huygens: every point is a source of secondary wavelets; envelope = new front.",
      "ref": "huygens",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "sin i/sin r = v₁/v₂ = n₂/n₁; ν fixed, λ_m = λ/n.",
      "ref": "huygens",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "I = I₁ + I₂ + 2√(I₁I₂) cos φ; equal: 4I₀ cos²(φ/2).",
      "ref": "coherence",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Coherent = constant phase difference; incoherent intensities add.",
      "ref": "coherence",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "YDSE: β = λD/d; bright y = nλD/d; dark (n − ½)λD/d.",
      "ref": "ydse",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Central fringe bright; white light: white centre, coloured fringes.",
      "ref": "ydse",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "In a medium β/n; sheet: shift (μ − 1)tD/d towards it.",
      "ref": "ydse-variations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Two λs: coincide where n₁λ₁ = n₂λ₂.",
      "ref": "ydse-variations",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Single slit minima a sin θ = nλ; central width 2λD/a.",
      "ref": "single-slit",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Narrower slit ⇒ wider diffraction pattern.",
      "ref": "single-slit",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Fresnel distance a²/λ; ray optics for z ≪ z_F.",
      "ref": "ray-optics-limit",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Unpolarised → polaroid: I₀/2; Malus I = I₁ cos²θ.",
      "ref": "polarisation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Crossed polaroids + one at 45° between: I₀/8.",
      "ref": "polarisation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Brewster: tan θ_B = n; reflected ⟂ refracted.",
      "ref": "brewster",
      "provenance": {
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
      "id": "f-path-phase",
      "label": "Path and phase difference",
      "expression": "φ = (2π/λ)Δx",
      "variables": [
        {
          "symbol": "φ",
          "name": "phase difference",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "Δx",
          "name": "path difference",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "λ",
          "name": "wavelength",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "same medium (use optical path nΔx otherwise)"
      ],
      "derivedFrom": "One wavelength = one cycle",
      "commonMistakes": [
        "forgetting the factor 2π"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-huygens-snell",
      "label": "Refraction from Huygens' principle",
      "expression": "sin i/sin r = v₁/v₂ = n₂/n₁; λ_m = λ/n; ν unchanged",
      "variables": [
        {
          "symbol": "v",
          "name": "speed of light in a medium",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "n",
          "name": "refractive index",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "plane wavefront at a plane boundary"
      ],
      "derivedFrom": "Huygens' construction",
      "commonMistakes": [
        "changing the frequency in the new medium"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-interference-intensity",
      "label": "Resultant intensity",
      "expression": "I = I₁ + I₂ + 2√(I₁I₂) cos φ; equal: I = 4I₀ cos²(φ/2); I_max/I_min = [(√I₁ + √I₂)/(√I₁ − √I₂)]²",
      "variables": [
        {
          "symbol": "I",
          "name": "intensity",
          "unit": "W m⁻²",
          "dimension": "[M T-3]"
        },
        {
          "symbol": "φ",
          "name": "phase difference",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "coherent sources (incoherent: I = I₁ + I₂)"
      ],
      "derivedFrom": "Phasor addition of amplitudes",
      "commonMistakes": [
        "adding amplitudes and intensities interchangeably"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-fringe-width",
      "label": "Young's double slit",
      "expression": "Δx = yd/D; bright y = nλD/d; dark y = (n − ½)λD/d; β = λD/d; angular width λ/d",
      "variables": [
        {
          "symbol": "β",
          "name": "fringe width",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "d",
          "name": "slit separation",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "D",
          "name": "slit–screen distance",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "D ≫ d; small angles"
      ],
      "derivedFrom": "Path difference yd/D",
      "commonMistakes": [
        "using D/λd",
        "counting the central fringe as n = 1"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-fringe-shift",
      "label": "Fringe shift by a thin sheet",
      "expression": "Δy = (μ − 1)tD/d = (μ − 1)tβ/λ; number of fringes shifted (μ − 1)t/λ",
      "variables": [
        {
          "symbol": "t",
          "name": "sheet thickness",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "μ",
          "name": "refractive index of sheet",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "sheet over one slit"
      ],
      "derivedFrom": "Extra optical path (μ − 1)t",
      "commonMistakes": [
        "using μt instead of (μ − 1)t"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-single-slit",
      "label": "Single-slit diffraction",
      "expression": "minima a sin θ = nλ; central maximum angular width 2λ/a, linear width 2λD/a",
      "variables": [
        {
          "symbol": "a",
          "name": "slit width",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "angle from the straight-through direction",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "parallel light; distant screen"
      ],
      "derivedFrom": "Pairing wavelets across the two halves of the slit",
      "commonMistakes": [
        "using the YDSE bright-fringe condition for single-slit minima"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-fresnel-distance",
      "label": "Fresnel distance",
      "expression": "z_F = a²/λ",
      "variables": [
        {
          "symbol": "z_F",
          "name": "Fresnel distance",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "order-of-magnitude estimate"
      ],
      "derivedFrom": "Diffraction spread zλ/a equal to a",
      "commonMistakes": [
        "writing a/λ²"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-malus",
      "label": "Malus' law",
      "expression": "I = I₁ cos²θ; unpolarised I₀ through a polaroid gives I₀/2",
      "variables": [
        {
          "symbol": "θ",
          "name": "angle between polarisation and analyser axis",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "I₁",
          "name": "intensity of polarised light",
          "unit": "W m⁻²",
          "dimension": "[M T-3]"
        }
      ],
      "conditions": [
        "ideal polaroids"
      ],
      "derivedFrom": "Transmitted field E cos θ",
      "commonMistakes": [
        "applying cos²θ to unpolarised light"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-brewster",
      "label": "Brewster's law",
      "expression": "tan θ_B = n; θ_B + r = 90°",
      "variables": [
        {
          "symbol": "θ_B",
          "name": "polarising (Brewster) angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "light from air (or n = n₂/n₁ in general)"
      ],
      "derivedFrom": "Reflected ⟂ refracted + Snell's law",
      "commonMistakes": [
        "using sin θ_B = 1/n (that is the critical angle)"
      ],
      "provenance": {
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
      "id": "g-waves",
      "title": "G1 — Wavefronts and Huygens' principle",
      "formulaIds": [
        "f-path-phase",
        "f-huygens-snell"
      ]
    },
    {
      "id": "g-interference",
      "title": "G2 — Interference and Young's experiment",
      "formulaIds": [
        "f-interference-intensity",
        "f-fringe-width",
        "f-fringe-shift"
      ]
    },
    {
      "id": "g-diffraction",
      "title": "G3 — Diffraction",
      "formulaIds": [
        "f-single-slit",
        "f-fresnel-distance"
      ]
    },
    {
      "id": "g-polarisation",
      "title": "G4 — Polarisation",
      "formulaIds": [
        "f-malus",
        "f-brewster"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-path-phase",
    "f-huygens-snell",
    "f-interference-intensity",
    "f-fringe-width",
    "f-fringe-shift",
    "f-single-slit",
    "f-malus",
    "f-brewster"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "Light of wavelength 600 nm in air enters water (n = 4/3). Find its wavelength, speed and frequency in water.",
      "steps": [
        "Given: λ = 600 nm; n = 4/3",
        "Required: λ_w, v, ν",
        "Principle: ν is unchanged; v = c/n; λ_w = λ/n. — The frequency is fixed by the source.",
        "ν = c/λ = 3 × 10⁸/(6 × 10⁻⁷) = 5 × 10¹⁴ Hz (same in water).",
        "v = 3 × 10⁸/(4/3) = 2.25 × 10⁸ m s⁻¹.",
        "λ_w = 600/(4/3) = 450 nm.",
        "Alternative: The colour we see depends on frequency, so the light still looks the same colour under water.",
        "Trap: Changing the frequency instead of the wavelength."
      ],
      "answer": "450 nm; v = 2.25 × 10⁸ m s⁻¹; ν = 5 × 10¹⁴ Hz",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-huygens-snell"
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
      "problem": "In Young's experiment, λ = 600 nm, the slits are 0.3 mm apart and the screen is 1.2 m away. Find the fringe width.",
      "steps": [
        "Given: λ = 6 × 10⁻⁷ m; d = 3 × 10⁻⁴ m; D = 1.2 m",
        "Required: β",
        "Principle: β = λD/d. — Successive bright fringes differ in path by one wavelength.",
        "β = 6 × 10⁻⁷ × 1.2/(3 × 10⁻⁴).",
        "β = 2.4 × 10⁻³ m = 2.4 mm.",
        "Alternative: Halving d would double β to 4.8 mm.",
        "Trap: Leaving d in millimetres."
      ],
      "answer": "2.4 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-fringe-width"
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
      "problem": "For the arrangement of the previous example, find the distance from the centre of (a) the third bright fringe and (b) the third dark fringe.",
      "steps": [
        "Given: β = 2.4 mm",
        "Required: y₃ (bright), y (third dark)",
        "Principle: Bright y = nβ; dark y = (n − ½)β. — The central fringe (n = 0) is bright.",
        "Third bright: y = 3β = 7.2 mm.",
        "Third dark: y = 2.5β = 6.0 mm.",
        "Alternative: The two fringes are half a fringe width (1.2 mm) apart.",
        "Trap: Counting the central fringe as the first bright fringe."
      ],
      "answer": "7.2 mm (third dark at 6.0 mm)",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-fringe-width"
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
      "level": "jee-main",
      "problem": "Two coherent sources have intensities in the ratio 9 : 1. Find the ratio of maximum to minimum intensity in their interference pattern.",
      "steps": [
        "Given: I₁ : I₂ = 9 : 1",
        "Required: I_max/I_min",
        "Principle: I_max/I_min = [(√I₁ + √I₂)/(√I₁ − √I₂)]². — Amplitudes add or subtract; intensity ∝ amplitude².",
        "Amplitude ratio √9 : √1 = 3 : 1.",
        "I_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4.",
        "Alternative: Equal sources would give I_max/I_min → ∞ (perfectly dark minima).",
        "Trap: Taking (9 + 1)/(9 − 1) with intensities instead of amplitudes."
      ],
      "answer": "4",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-interference-intensity"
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
      "problem": "In Young's experiment with equal slits, the maximum intensity is I_max. Find the intensity at a point where the path difference is λ/3.",
      "steps": [
        "Given: Δx = λ/3",
        "Required: I/I_max",
        "Principle: φ = 2πΔx/λ; I = I_max cos²(φ/2). — Equal slits give I = 4I₀ cos²(φ/2).",
        "φ = 2π/3 = 120°.",
        "I/I_max = cos² 60° = 0.25.",
        "Alternative: This equals I₀, the intensity from one slit alone.",
        "Trap: Using cos²φ instead of cos²(φ/2)."
      ],
      "answer": "0.25 of the maximum",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-interference-intensity",
        "f-path-phase"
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
      "id": "se-06",
      "level": "jee-main",
      "problem": "The fringe width in a Young's experiment in air is 2.4 mm. What does it become when the whole apparatus is immersed in water (n = 4/3)?",
      "steps": [
        "Given: β = 2.4 mm; n = 4/3",
        "Required: β′",
        "Principle: β′ = λ′D/d with λ′ = λ/n. — Only the wavelength changes.",
        "β′ = β/n.",
        "β′ = 2.4 × 3/4 = 1.8 mm.",
        "Alternative: The central fringe stays at the centre; the pattern simply closes up.",
        "Trap: Multiplying by n."
      ],
      "answer": "1.8 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-fringe-width"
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
      "level": "jee-advanced",
      "problem": "A thin sheet of refractive index 1.5 placed over one slit in Young's experiment shifts the central fringe through five fringe widths. If λ = 600 nm, find the thickness of the sheet.",
      "steps": [
        "Given: μ = 1.5; shift = 5 fringes; λ = 600 nm",
        "Required: t",
        "Principle: Number of fringes shifted = (μ − 1)t/λ. — The sheet adds an optical path (μ − 1)t to one ray.",
        "(μ − 1)t = 5λ.",
        "t = 5 × 600 nm/0.5 = 6000 nm = 6 μm.",
        "Alternative: The pattern shifts towards the covered slit; the fringe width is unchanged.",
        "Trap: Using μt = 5λ."
      ],
      "answer": "6 μm",
      "answerUnit": "μm",
      "formulaRefs": [
        "f-fringe-shift"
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
      "id": "se-08",
      "level": "jee-main",
      "problem": "In a double-slit experiment with slits 1 mm apart and a screen 1 m away, the fringe width is 0.5 mm. Find the wavelength.",
      "steps": [
        "Given: d = 10⁻³ m; D = 1 m; β = 5 × 10⁻⁴ m",
        "Required: λ",
        "Principle: λ = βd/D. — Rearranging β = λD/d.",
        "λ = 5 × 10⁻⁴ × 10⁻³/1 = 5 × 10⁻⁷ m.",
        "λ = 500 nm (green light).",
        "Alternative: Measuring across 10 fringes rather than one reduces the error in β.",
        "Trap: Mixing millimetres and metres."
      ],
      "answer": "500 nm",
      "answerUnit": "nm",
      "formulaRefs": [
        "f-fringe-width"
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
      "level": "jee-advanced",
      "problem": "Light of wavelengths 600 nm and 450 nm is used together in Young's experiment with d = 0.5 mm and D = 1.5 m. Find the nearest distance from the centre at which bright fringes of the two wavelengths coincide.",
      "steps": [
        "Given: λ₁ = 600 nm; λ₂ = 450 nm; d = 0.5 mm; D = 1.5 m",
        "Required: y",
        "Principle: Coincidence where n₁λ₁ = n₂λ₂. — Both must have a whole number of wavelengths of path difference.",
        "n₁ × 600 = n₂ × 450: smallest solution n₁ = 3, n₂ = 4 (1800 nm).",
        "y = 1800 × 10⁻⁹ × 1.5/(5 × 10⁻⁴) = 5.4 × 10⁻³ m.",
        "Alternative: The coincidences repeat every 5.4 mm.",
        "Trap: Multiplying the two wavelengths instead of finding the least common multiple."
      ],
      "answer": "5.4 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-fringe-width"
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
      "id": "se-10",
      "level": "neet",
      "problem": "Light of wavelength 500 nm falls on a slit 0.2 mm wide. Find the width of the central maximum on a screen 2 m away.",
      "steps": [
        "Given: λ = 5 × 10⁻⁷ m; a = 2 × 10⁻⁴ m; D = 2 m",
        "Required: w",
        "Principle: w = 2λD/a. — The central maximum extends to the first minimum on each side.",
        "First minimum at sin θ = λ/a = 2.5 × 10⁻³.",
        "w = 2 × 5 × 10⁻⁷ × 2/(2 × 10⁻⁴) = 10⁻² m = 10 mm.",
        "Alternative: A slit half as wide would make the central maximum twice as wide.",
        "Trap: Giving λD/a (half the width)."
      ],
      "answer": "10 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-single-slit"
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
      "id": "se-11",
      "level": "neet",
      "problem": "For light of wavelength 600 nm, what slit width puts the first diffraction minimum at 30°?",
      "steps": [
        "Given: λ = 600 nm; θ₁ = 30°",
        "Required: a",
        "Principle: a sin θ = λ for the first minimum. — n = 1.",
        "a = λ/sin 30° = 2λ.",
        "a = 1200 nm = 1.2 μm.",
        "Alternative: Such a narrow slit spreads light over a very wide angle; a slit narrower than λ gives no minimum at all.",
        "Trap: Using the condition for a maximum."
      ],
      "answer": "1.2 μm",
      "answerUnit": "μm",
      "formulaRefs": [
        "f-single-slit"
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
      "problem": "Estimate the Fresnel distance for an aperture of 3 mm and light of wavelength 500 nm.",
      "steps": [
        "Given: a = 3 × 10⁻³ m; λ = 5 × 10⁻⁷ m",
        "Required: z_F",
        "Principle: z_F = a²/λ. — Beyond this distance diffraction spreading exceeds the aperture size.",
        "z_F = (3 × 10⁻³)²/(5 × 10⁻⁷) = 9 × 10⁻⁶/(5 × 10⁻⁷).",
        "z_F = 18 m.",
        "Alternative: For a 0.3 mm aperture z_F is only 18 cm.",
        "Trap: Using a/λ, which has no dimension of length."
      ],
      "answer": "18 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-fresnel-distance"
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
      "level": "board",
      "problem": "Unpolarised light of intensity 64 W m⁻² passes through a polariser and then an analyser whose axis is at 60° to that of the polariser. Find the final intensity.",
      "steps": [
        "Given: I₀ = 64 W m⁻²; θ = 60°",
        "Required: I",
        "Principle: I₁ = I₀/2; I = I₁ cos²θ. — A polaroid passes half of unpolarised light; Malus' law applies after that.",
        "After the polariser: 32 W m⁻².",
        "After the analyser: 32 × cos² 60° = 32 × 0.25 = 8 W m⁻².",
        "Alternative: Rotating the analyser to 90° would block the light completely.",
        "Trap: Applying cos²60° directly to the unpolarised 64 W m⁻²."
      ],
      "answer": "8 W m⁻²",
      "answerUnit": "W m⁻²",
      "formulaRefs": [
        "f-malus"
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
      "id": "se-14",
      "level": "neet",
      "problem": "Find the polarising angle for glass of refractive index √3, and the angle of refraction at that incidence.",
      "steps": [
        "Given: n = √3",
        "Required: θ_B, r",
        "Principle: tan θ_B = n; θ_B + r = 90°. — At θ_B the reflected and refracted rays are perpendicular.",
        "tan θ_B = √3, so θ_B = 60°.",
        "r = 90° − 60° = 30° (check: sin 60° = √3 sin 30°).",
        "Alternative: The reflected light at 60° is completely polarised parallel to the surface.",
        "Trap: Using sin θ_B = 1/n (the critical angle)."
      ],
      "answer": "60° (r = 30°)",
      "answerUnit": "°",
      "formulaRefs": [
        "f-brewster"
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
      "problem": "Two polaroids are crossed. A third is inserted between them with its axis at 45° to both. If unpolarised light of intensity 32 W m⁻² is incident, find the transmitted intensity.",
      "steps": [
        "Given: I₀ = 32 W m⁻²; angles 45°, 45°",
        "Required: I",
        "Principle: I₀/2, then Malus' law at each later polaroid. — The middle polaroid rotates the plane of polarisation in two steps.",
        "After the first: 16 W m⁻².",
        "After the middle (45°): 16 × ½ = 8 W m⁻².",
        "After the last (45°): 8 × ½ = 4 W m⁻².",
        "Alternative: Without the middle polaroid nothing would pass.",
        "Trap: Concluding that crossed polaroids always block all light."
      ],
      "answer": "4 W m⁻²",
      "answerUnit": "W m⁻²",
      "formulaRefs": [
        "f-malus"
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
      "problem": "In Young's experiment one slit gives intensity I and the other 4I at the screen. Find the intensity at a point where the phase difference is 60°, and the maximum and minimum intensities.",
      "steps": [
        "Given: I₁ = I; I₂ = 4I; φ = 60°",
        "Required: I_P, I_max, I_min",
        "Principle: I = I₁ + I₂ + 2√(I₁I₂) cos φ. — The general two-beam formula applies for unequal intensities.",
        "2√(I × 4I) = 4I.",
        "I_P = I + 4I + 4I cos 60° = 7I.",
        "I_max = (1 + 2)²I = 9I; I_min = (2 − 1)²I = I.",
        "Alternative: The fringes are less distinct than with equal slits because the minima are not dark.",
        "Trap: Using 4I₀cos²(φ/2), which applies only to equal slits."
      ],
      "answer": "7I (I_max = 9I, I_min = I)",
      "answerUnit": "units of I",
      "formulaRefs": [
        "f-interference-intensity"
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
      "level": "jee-main",
      "problem": "What slit separation gives an angular fringe width of 0.1° for light of wavelength 600 nm?",
      "steps": [
        "Given: θ_β = 0.1°; λ = 600 nm",
        "Required: d",
        "Principle: Angular fringe width = λ/d. — β/D = λ/d, independent of the screen distance.",
        "0.1° = 1.745 × 10⁻³ rad.",
        "d = 6 × 10⁻⁷/(1.745 × 10⁻³) ≈ 3.44 × 10⁻⁴ m ≈ 0.344 mm.",
        "Alternative: Using red light (700 nm) with the same slits gives a wider angular spacing, about 0.117°.",
        "Trap: Using the angle in degrees in the formula."
      ],
      "answer": "0.344 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-fringe-width"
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
      "question": "According to Huygens' principle, each point on a wavefront",
      "options": [
        "emits a stream of particles",
        "moves at twice the wave speed",
        "is a point of zero intensity",
        "acts as a source of secondary wavelets"
      ],
      "correctIndex": 3,
      "solution": "Every point of a wavefront acts as a source of secondary wavelets; the envelope of these wavelets gives the wavefront at a later time.",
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
      "question": "In Young's experiment with λ = 500 nm, slit separation 0.5 mm and screen distance 1 m, the fringe width is",
      "options": [
        "2 mm",
        "0.1 mm",
        "1 mm",
        "0.5 mm"
      ],
      "correctIndex": 2,
      "solution": "β = λD/d = 5 × 10⁻⁷ × 1/(5 × 10⁻⁴) = 10⁻³ m = 1 mm.",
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
      "question": "Two independent light bulbs do not produce a steady interference pattern because",
      "options": [
        "light waves cannot superpose",
        "they are not coherent",
        "their wavelengths are too short",
        "their intensities are unequal"
      ],
      "correctIndex": 1,
      "solution": "Atoms in separate bulbs emit independently, so the phase difference between the two lights changes randomly and rapidly; the pattern averages out.",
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
      "question": "Assertion (A): In Young's double-slit experiment the central fringe is bright.\n\nReason (R): At the centre of the screen the path difference between the two waves is zero.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Zero path difference means zero phase difference and constructive interference. Both true; the reason explains the assertion.",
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
      "question": "Two coherent waves have amplitudes in the ratio 2 : 1. The ratio of maximum to minimum intensity in their interference pattern is",
      "options": [
        "4",
        "3",
        "2",
        "9"
      ],
      "correctIndex": 3,
      "solution": "I_max/I_min = (a₁ + a₂)²/(a₁ − a₂)² = (3/1)² = 9.",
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
      "id": "dpp-p06",
      "number": 6,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "When a Young's double-slit apparatus is immersed in water, the fringe width",
      "options": [
        "stays the same",
        "becomes zero",
        "decreases",
        "increases"
      ],
      "correctIndex": 2,
      "solution": "The wavelength in water is λ/n, so β = λD/(nd) is smaller by the factor n.",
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
      "question": "Plane-polarised light of intensity 40 W m⁻² falls on an analyser whose axis makes 30° with the plane of polarisation. The transmitted intensity is",
      "options": [
        "10 W m⁻²",
        "30 W m⁻²",
        "20 W m⁻²",
        "34.6 W m⁻²"
      ],
      "correctIndex": 1,
      "solution": "I = I₁ cos²θ = 40 × (√3/2)² = 40 × 0.75 = 30 W m⁻².",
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
      "question": "The polarising (Brewster) angle for glass of refractive index 1.5 is about",
      "options": [
        "56.3°",
        "41.8°",
        "33.7°",
        "48.6°"
      ],
      "correctIndex": 0,
      "solution": "tan θ_B = n = 1.5, so θ_B ≈ 56.3°. (41.8° is the critical angle, a different quantity.)",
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
      "number": 9,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Light of wavelength 600 nm falls on a slit 0.06 mm wide. The first diffraction minimum lies at an angle of about",
      "options": [
        "0.02 rad",
        "0.01 rad",
        "0.1 rad",
        "0.001 rad"
      ],
      "correctIndex": 1,
      "solution": "sin θ = λ/a = 6 × 10⁻⁷/(6 × 10⁻⁵) = 0.01, so θ ≈ 0.01 rad.",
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
      "question": "The polarisation of light shows that light is",
      "options": [
        "a stream of particles",
        "a mechanical wave",
        "a transverse wave",
        "a longitudinal wave"
      ],
      "correctIndex": 2,
      "solution": "Only transverse waves, whose vibrations are perpendicular to the direction of travel, can be polarised.",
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
      "question": "Statement I: When one slit in Young's experiment is covered, the interference fringes disappear.\nStatement II: A narrower single slit gives a narrower central diffraction maximum.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "With one slit there is no second coherent source, so only the single-slit diffraction pattern remains: I is true. The central width 2λD/a grows as a shrinks: II is false.",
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
      "question": "A path difference of 1.5λ corresponds to a phase difference of",
      "options": [
        "3π",
        "1.5π",
        "π/3",
        "6π"
      ],
      "correctIndex": 0,
      "solution": "φ = (2π/λ) × 1.5λ = 3π, which gives destructive interference.",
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
      "question": "Light of wavelength 600 nm in air enters glass of refractive index 1.5. Its wavelength in the glass is",
      "options": [
        "300 nm",
        "400 nm",
        "900 nm",
        "600 nm"
      ],
      "correctIndex": 1,
      "solution": "The frequency stays the same and the speed falls by n, so λ_g = λ/n = 600/1.5 = 400 nm.",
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
      "number": 14,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Assertion (A): Sound waves in air can be polarised.\n\nReason (R): Only transverse waves can be polarised.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Sound in air is a longitudinal wave, so it cannot be polarised: the assertion is false. The reason is a true statement.",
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
      "question": "The fringe width in a Young's experiment is 2 mm. The third bright fringe lies from the central fringe at a distance of",
      "options": [
        "5 mm",
        "3 mm",
        "4 mm",
        "6 mm"
      ],
      "correctIndex": 3,
      "solution": "Bright fringes lie at y = nβ, so the third is at 3 × 2 = 6 mm (the third dark fringe would be at 5 mm).",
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
      "id": "dpp-p41",
      "number": 16,
      "level": "board",
      "label": "Practice question",
      "question": "The bending of light around the edges of an obstacle or aperture is called",
      "options": [
        "dispersion",
        "polarisation",
        "total internal reflection",
        "diffraction"
      ],
      "correctIndex": 3,
      "solution": "Diffraction is the spreading of a wave into the geometrical shadow behind an obstacle or opening; it is noticeable when the opening is not much wider than λ.",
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
      "question": "In Young's double-slit experiment the fringe width is given by",
      "options": [
        "λ/(Dd)",
        "d/(λD)",
        "λD/d",
        "Dd/λ"
      ],
      "correctIndex": 2,
      "solution": "Successive bright fringes differ in path difference by λ, i.e. in position by λD/d.",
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
      "question": "Brewster's law relates the polarising angle θ_B to the refractive index n by",
      "options": [
        "tan θ_B = 1/n",
        "tan θ_B = n",
        "sin θ_B = 1/n",
        "cos θ_B = n"
      ],
      "correctIndex": 1,
      "solution": "At θ_B the reflected and refracted rays are perpendicular; combined with Snell's law this gives tan θ_B = n.",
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
      "question": "Unpolarised light of intensity 50 W m⁻² passes through an ideal polaroid. The transmitted intensity is",
      "options": [
        "25 W m⁻²",
        "50 W m⁻²",
        "12.5 W m⁻²",
        "100 W m⁻²"
      ],
      "correctIndex": 0,
      "solution": "A polaroid passes only the component along its axis; averaged over all directions of vibration, half the intensity gets through: 25 W m⁻².",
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
      "question": "Assertion (A): The fringe width in Young's experiment increases when the slit separation is reduced.\n\nReason (R): The fringe width is β = λD/d.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "β ∝ 1/d, so a smaller d gives wider fringes. Both true; the reason explains the assertion.",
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
      "id": "xp-p25",
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "In Young's experiment the source slit is moved slightly upward. The fringe pattern",
      "options": [
        "disappears",
        "shifts downward",
        "shifts upward",
        "does not move"
      ],
      "correctIndex": 1,
      "solution": "The upper slit is now nearer the source, so its wave has the shorter path before the slits. Equal total paths, and so the central fringe, now occur below the centre: the pattern moves down.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: Light changes frequency when it passes from air into glass.\nStatement II: Light changes wavelength when it passes from air into glass.",
      "options": [
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true"
      ],
      "correctIndex": 1,
      "solution": "The frequency is fixed by the source: I is false. The speed falls to c/n and so does the wavelength: II is true.",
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
      "question": "If the width of a single slit is doubled, the width of the central diffraction maximum",
      "options": [
        "is doubled",
        "is unchanged",
        "becomes four times as large",
        "is halved"
      ],
      "correctIndex": 3,
      "solution": "The central width 2λD/a is inversely proportional to a, so doubling a halves it (and the pattern becomes brighter).",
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
      "question": "With light of wavelength 500 nm, the path difference at a point on the screen is 1.25 μm. The fringe at that point is",
      "options": [
        "the third dark fringe",
        "the second bright fringe",
        "the third bright fringe",
        "the second dark fringe"
      ],
      "correctIndex": 0,
      "solution": "1.25 μm/500 nm = 2.5 wavelengths, an odd multiple of λ/2, so the fringe is dark. Dark fringes occur at (n − ½)λ, and 2.5λ corresponds to n = 3: the third dark fringe.",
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
      "text": "Wavefronts and rays.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Huygens' construction for refraction (derivation) and reflection.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Coherence; resultant intensity (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "YDSE: path difference and fringe width (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "YDSE variations: medium, sheet, two wavelengths.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Single-slit diffraction; Fresnel distance.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Polarisation, Malus' law; Brewster's law (derivation).",
      "provenance": {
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

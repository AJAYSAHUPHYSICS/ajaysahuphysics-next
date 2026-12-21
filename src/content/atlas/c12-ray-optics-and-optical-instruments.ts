// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12RayOpticsAndOpticalInstruments: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-ray-optics-and-optical-instruments",
  "cls": "12",
  "slug": "ray-optics-and-optical-instruments",
  "title": "Ray Optics and Optical Instruments",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 9 Ray Optics and Optical Instruments (rationalised)",
    "neetUnit": "Unit 16 Optics",
    "jeeMainUnit": "Unit 16 Optics",
    "jeeAdvancedArea": "Optics — reflection and refraction at plane and spherical surfaces, TIR, thin lenses, combinations, prism, magnification",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "When the objects and openings involved are much larger than the wavelength of light, light can be treated as travelling in straight lines — rays. This chapter uses rays to explain image formation. It begins with reflection by spherical mirrors and the Cartesian sign convention, then turns to refraction: Snell's law, apparent depth, total internal reflection and its uses, refraction at a single spherical surface, thin lenses, the lens maker's formula, power and combinations of lenses. It treats deviation by a prism, and ends with optical instruments — the simple and compound microscopes and the astronomical telescope.",
    "learningOutcomes": [
      "Use the Cartesian sign convention consistently for mirrors, surfaces and lenses.",
      "Derive f = R/2 and the mirror equation, and find image position, size and nature.",
      "Apply Snell's law, find apparent depth and explain total internal reflection.",
      "Derive and apply the formula for refraction at a spherical surface and the lens maker's formula.",
      "Use the thin-lens formula, magnification and power, including lenses in contact.",
      "Find deviation by a prism and derive the minimum-deviation relation.",
      "Explain and calculate the magnifying power of microscopes and telescopes."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-reflection-refraction",
      "title": "Reflection and Refraction",
      "sectionIds": [
        "mirrors",
        "mirror-equation",
        "refraction",
        "tir",
        "spherical-surface",
        "thin-lens",
        "lens-power",
        "prism"
      ]
    },
    {
      "id": "part-instruments",
      "title": "Optical Instruments",
      "sectionIds": [
        "simple-microscope",
        "compound-microscope",
        "telescope"
      ]
    }
  ],
  "notes": [
    {
      "id": "mirrors",
      "heading": "Spherical mirrors and the sign convention",
      "body": "A spherical mirror is part of a reflecting sphere. Its centre is the pole P; the centre of the sphere is the centre of curvature C; the line through P and C is the principal axis. A concave mirror reflects from the inside of the sphere and converges light; a convex mirror reflects from the outside and diverges it.\n\nCartesian sign convention (used throughout):\n- All distances are measured from the pole (or the optical centre of a lens).\n- Distances in the direction of the incident light are positive; those against it are negative. With light drawn travelling from left to right, an object in front of a mirror has u < 0.\n- Heights above the principal axis are positive, below it negative.\n\nWith this convention a concave mirror has negative R and f; a convex mirror positive R and f.\n\nFocal length. Rays parallel and close to the axis (paraxial rays) reflect through (concave) or appear to come from (convex) the principal focus F, midway between P and C:\n\n  f = R/2.\n\nStandard rays for drawing images: a ray parallel to the axis reflects through F; a ray through F reflects parallel to the axis; a ray through C returns along itself; a ray striking P reflects symmetrically about the axis.\n\nDerivation — f = R/2 for a spherical mirror\n1. A paraxial ray parallel to the axis strikes the mirror at M; CM is the normal there, making angle θ with the axis.\n2. By the law of reflection the reflected ray makes angle θ with CM, so it crosses the axis at F with ∠MCF = ∠CMF = θ and triangle CMF is isosceles: FC = FM.\n3. For paraxial rays M is very close to P, so FM ≈ FP.\n4. Hence FP ≈ FC, so F is midway between P and C: f = R/2.\nResult: f = R/2 (for paraxial rays).",
      "points": [
        "Distances from the pole; along incident light positive.",
        "Concave: R, f < 0; convex: R, f > 0.",
        "f = R/2 for paraxial rays.",
        "Ray through C returns along itself."
      ],
      "figures": [
        {
          "id": "fig-d01-concave-mirror",
          "src": "/content/c12-ray-optics-and-optical-instruments/D01-concave-mirror.svg",
          "alt": "Concave mirror on the right facing left, with pole P, focus F and centre of curvature C on the principal axis. An upright object stands beyond C. Three rays from its tip — one parallel to the axis reflected through F, one through F reflected parallel, one through C reflected back on itself — meet between F and C, forming a real, inverted, diminished image.",
          "provenance": {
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
        "f-mirror-focal"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "mirror-equation",
      "heading": "The mirror equation",
      "body": "For an object at distance u from the pole, the image distance v satisfies the mirror equation\n\n  1/v + 1/u = 1/f,\n\nand the linear magnification is\n\n  m = h′/h = −v/u.\n\nWith the sign convention:\n- m < 0: the image is inverted (and real for a real object).\n- m > 0: the image is erect (and virtual).\n- |m| > 1: enlarged; |m| < 1: diminished.\n\nObject position (concave mirror) · Image · Nature\nAt infinity · At F · Real, inverted, point-sized\nBeyond C · Between F and C · Real, inverted, diminished\nAt C · At C · Real, inverted, same size\nBetween C and F · Beyond C · Real, inverted, enlarged\nAt F · At infinity · —\nBetween F and P · Behind the mirror · Virtual, erect, enlarged\n\nA convex mirror always forms a virtual, erect, diminished image of a real object, between P and F behind the mirror. Its wide field of view makes it ideal as a rear-view mirror.\n\nA plane mirror is the limit R → ∞: v = −u and m = +1.\n\nDerivation — Mirror equation from similar triangles\n1. Object AB (B on the axis) gives image A′B′. The ray from A parallel to the axis reflects at M through F; for paraxial rays PM ≈ AB and M lies almost on the tangent plane at P.\n2. Triangles A′B′F and MPF are similar: B′A′/PM = B′F/FP, i.e. B′A′/BA = B′F/FP.\n3. The ray from A to P reflects symmetrically, so triangles A′B′P and ABP are similar: B′A′/BA = B′P/BP.\n4. Equating: B′F/FP = B′P/BP. With signs, B′F = −v + f (as lengths: (−v) − (−f)), FP = −f, B′P = −v, BP = −u: (f − v)/(−f) = v/u ⇒ uf − uv = −vf.\n5. Divide by uvf: 1/v − 1/f = −1/u, i.e. 1/v + 1/u = 1/f; and m = B′A′/BA = −v/u (sign for the inverted image).\nResult: 1/v + 1/u = 1/f; m = −v/u.",
      "points": [
        "1/v + 1/u = 1/f; m = −v/u.",
        "m < 0 real and inverted; m > 0 virtual and erect.",
        "Convex mirror: always virtual, erect, diminished.",
        "Plane mirror: v = −u, m = +1."
      ],
      "formulaRefs": [
        "f-mirror-equation"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "refraction",
      "heading": "Refraction and apparent depth",
      "body": "When light crosses from one medium to another it changes speed and, unless it strikes along the normal, changes direction. Snell's law states that the incident ray, the refracted ray and the normal lie in one plane, and\n\n  n₁ sin i = n₂ sin r,\n\nwhere n = c/v is the refractive index of each medium. The relative index n₂₁ = n₂/n₁ = v₁/v₂. Going into a denser (higher-n) medium, light bends towards the normal.\n\nThe frequency does not change on refraction; the wavelength becomes λ = λ₀/n.\n\nApparent depth. An object at real depth d in a liquid of index n, viewed from directly above, appears at depth\n\n  d′ = d/n,\n\nraised by d(1 − 1/n). A pool looks shallower than it is. The same shift d(1 − 1/n) applies to an object viewed through a glass slab of thickness d.\n\nGlass slab. A ray passing obliquely through a parallel-sided slab emerges parallel to its original direction, displaced sideways by t sin(i − r)/cos r, where t is the thickness.",
      "points": [
        "n₁ sin i = n₂ sin r; n = c/v.",
        "Into denser: towards the normal.",
        "ν unchanged; λ = λ₀/n.",
        "Apparent depth d/n; shift d(1 − 1/n).",
        "Slab: emergent ray parallel, laterally displaced."
      ],
      "figures": [
        {
          "id": "fig-d02-apparent-depth",
          "src": "/content/c12-ray-optics-and-optical-instruments/D02-apparent-depth.svg",
          "alt": "A coin at the bottom of a tank of water. A ray from the coin travels up to the water surface and refracts away from the normal into the air towards an observer. Extended backwards (dashed), the refracted ray meets the vertical above the coin at a point higher than the coin: the apparent position. Real depth and apparent depth are marked.",
          "provenance": {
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
        "f-snell",
        "f-apparent-depth"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "tir",
      "heading": "Total internal reflection",
      "body": "When light passes from a denser to a rarer medium it bends away from the normal. As the angle of incidence increases, the refracted ray approaches the surface. At the critical angle C the refracted ray grazes the surface (r = 90°):\n\n  sin C = n_rarer/n_denser  (sin C = 1/n for glass or water to air).\n\nFor any angle of incidence greater than C no light is refracted: it is all reflected. This is total internal reflection (TIR). Two conditions are needed: the light must travel from the denser towards the rarer medium, and the angle of incidence must exceed C.\n\nMedium (to air) · n · C\nWater · 1.33 · ≈ 49°\nCrown glass · 1.5 · ≈ 42°\nDiamond · 2.42 · ≈ 24°\n\nApplications.\n- Optical fibres: light entering a thin glass fibre strikes its wall at more than C and is guided along it with very little loss, even round bends; used for communication and in endoscopes.\n- Diamonds sparkle because their small critical angle traps light, which emerges only after many internal reflections.\n- Totally reflecting prisms (45°–90°–45°) turn light through 90° or 180° in binoculars and periscopes, more efficiently than mirrors.\n- Mirage: over a hot road the air near the ground is less dense and has a lower n; light from the sky bends upwards and is eventually totally reflected, looking like a reflection from water.",
      "points": [
        "Denser → rarer, and i > C.",
        "sin C = n_rarer/n_denser.",
        "Fibres, diamond, prisms, mirage."
      ],
      "figures": [
        {
          "id": "fig-d03-tir",
          "src": "/content/c12-ray-optics-and-optical-instruments/D03-tir.svg",
          "alt": "A point source inside glass below a glass–air boundary sends three rays upwards. The first, with angle of incidence less than the critical angle, refracts into the air bending away from the normal (a weak reflected ray also returns). The second, at the critical angle, refracts along the surface. The third, at more than the critical angle, is totally reflected back into the glass.",
          "provenance": {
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
        "f-critical-angle"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "spherical-surface",
      "heading": "Refraction at a spherical surface",
      "body": "For a spherical surface of radius R separating media of index n₁ (where the light comes from) and n₂, a point object at distance u gives an image at v with\n\n  n₂/v − n₁/u = (n₂ − n₁)/R,\n\nusing the Cartesian convention with distances measured from the pole of the surface. R is positive if the centre of curvature lies on the side the light goes to (a surface convex towards the incoming light).\n\nThe formula reduces to the apparent-depth result for a plane surface (R → ∞): v = (n₂/n₁)u.\n\nThe linear magnification is m = n₁v/(n₂u).\n\nSeveral surfaces in sequence (a glass sphere, a thick lens) are handled one at a time: the image formed by each surface is the object for the next, with distances re-measured from the next pole. An image that lies beyond the next surface acts as a virtual object (u > 0).\n\nDerivation — Refraction formula for a spherical surface\n1. A ray from object O meets the surface at N; the normal NC makes angles α, β, γ with the axis at O, C and the image I respectively (paraxial, so angles ≈ tangents: α ≈ MN/OM, γ ≈ MN/MI, β ≈ MN/MC).\n2. In triangle ONC the exterior angle i = α + β; in triangle NCI, β = r + γ, so r = β − γ.\n3. Snell's law for small angles: n₁i = n₂r ⇒ n₁(α + β) = n₂(β − γ).\n4. Substitute the tangents: n₁/OM + n₂/MI = (n₂ − n₁)/MC.\n5. With signs, OM = −u, MI = +v, MC = +R: n₂/v − n₁/u = (n₂ − n₁)/R.\nResult: n₂/v − n₁/u = (n₂ − n₁)/R.",
      "points": [
        "n₂/v − n₁/u = (n₂ − n₁)/R.",
        "R > 0 if the centre lies on the outgoing side.",
        "Plane surface: v = (n₂/n₁)u.",
        "Multiple surfaces: one at a time."
      ],
      "formulaRefs": [
        "f-spherical-refraction"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "thin-lens",
      "heading": "Thin lenses and the lens maker's formula",
      "body": "A thin lens has two refracting surfaces close together. Applying the spherical-surface formula to each and adding gives the lens maker's formula\n\n  1/f = (n₂₁ − 1)(1/R₁ − 1/R₂),\n\nwhere n₂₁ is the index of the lens relative to the surrounding medium. A convex (converging) lens has f > 0; a concave (diverging) lens f < 0.\n\nThe thin-lens formula and magnification are\n\n  1/v − 1/u = 1/f,  m = v/u.\n\nStandard rays: a ray parallel to the axis passes (or appears to pass) through the second focus; a ray through the optical centre goes straight on; a ray through the first focus emerges parallel to the axis.\n\nObject (convex lens) · Image\nBeyond 2F · Between F and 2F, real, inverted, diminished\nAt 2F · At 2F, real, inverted, same size\nBetween F and 2F · Beyond 2F, real, inverted, enlarged\nBetween F and the lens · Same side, virtual, erect, enlarged (magnifier)\n\nA concave lens always gives a virtual, erect, diminished image of a real object.\n\nLens in a liquid. Since f depends on n₂₁ − 1, a lens immersed in a liquid has a longer focal length; if the liquid's index exceeds the lens's, a convex lens becomes diverging; if they are equal, the lens has no effect.\n\nDerivation — Lens maker's formula\n1. First surface (medium n₁ to lens n₂, radius R₁): n₂/v₁ − n₁/u = (n₂ − n₁)/R₁.\n2. The image at v₁ is the object for the second surface (lens n₂ to medium n₁, radius R₂); for a thin lens distances are from the same point: n₁/v − n₂/v₁ = (n₁ − n₂)/R₂.\n3. Add the two equations: n₁/v − n₁/u = (n₂ − n₁)(1/R₁ − 1/R₂).\n4. Divide by n₁: 1/v − 1/u = (n₂₁ − 1)(1/R₁ − 1/R₂).\n5. For u = −∞, v = f: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂), and so 1/v − 1/u = 1/f.\nResult: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂); 1/v − 1/u = 1/f.",
      "points": [
        "1/f = (n₂₁ − 1)(1/R₁ − 1/R₂).",
        "1/v − 1/u = 1/f; m = v/u.",
        "Convex f > 0, concave f < 0.",
        "In a denser liquid a convex lens diverges."
      ],
      "figures": [
        {
          "id": "fig-d04-convex-lens",
          "src": "/content/c12-ray-optics-and-optical-instruments/D04-convex-lens.svg",
          "alt": "Convex lens on a horizontal axis with foci F and 2F marked on both sides. An upright object stands between F and 2F on the left. Three rays from its tip — parallel to the axis then through the far focus, straight through the optical centre, and through the near focus then parallel — meet beyond 2F on the right, forming a real, inverted, magnified image twice the object's height.",
          "provenance": {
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
        "f-lens-maker",
        "f-lens-formula"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "lens-power",
      "heading": "Power and combinations of lenses",
      "body": "The power of a lens measures how strongly it bends light:\n\n  P = 1/f  (f in metres),\n\nmeasured in dioptres (D = m⁻¹). A converging lens has positive power, a diverging lens negative power. Opticians prescribe spectacles in dioptres: a +2.5 D lens has f = 40 cm.\n\nLenses in contact. For thin lenses touching each other, the image of the first is the object for the second, and adding their lens equations gives\n\n  1/F = 1/f₁ + 1/f₂,  P = P₁ + P₂.\n\nThe total magnification is the product m = m₁m₂. Combinations are used in cameras and microscopes to make a desired power and to reduce defects of individual lenses.\n\nLenses separated by a distance d (on the axis): 1/F = 1/f₁ + 1/f₂ − d/(f₁f₂) for the equivalent focal length. Problems with separated lenses are best solved surface by surface (lens by lens), using the image of one as the object for the next.",
      "points": [
        "P = 1/f (m); unit dioptre.",
        "In contact: P = P₁ + P₂; m = m₁m₂.",
        "Separated by d: 1/F = 1/f₁ + 1/f₂ − d/f₁f₂."
      ],
      "formulaRefs": [
        "f-power"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "prism",
      "heading": "Refraction through a prism",
      "body": "A ray passing through a triangular glass prism of refracting angle A is refracted at both faces and deviated towards the base. With angles of incidence i and emergence e, and refraction angles r₁ and r₂ inside:\n\n  r₁ + r₂ = A,  δ = i + e − A.\n\nAs i increases from small values, δ first decreases, reaches a minimum δ_m, then increases. At minimum deviation the ray passes symmetrically: i = e, r₁ = r₂ = A/2, and the ray inside is parallel to the base (for an isosceles prism). Then\n\n  n = sin[(A + δ_m)/2] / sin(A/2).\n\nFor a thin prism (small A), δ = (n − 1)A, independent of i for small angles.\n\nDispersion. n of glass is slightly larger for violet than for red light, so violet is deviated more and white light spreads into a spectrum.\n\nDerivation — Prism formula at minimum deviation\n1. The normals at the two faces meet at an angle 180° − A, so in the triangle they form with the ray inside, r₁ + r₂ = A.\n2. Deviation at the first face is i − r₁ and at the second e − r₂; total δ = i + e − (r₁ + r₂) = i + e − A.\n3. At minimum deviation the path is symmetric: i = e and r₁ = r₂ = r, so r = A/2 and δ_m = 2i − A, i.e. i = (A + δ_m)/2.\n4. Snell's law at the first face: n = sin i / sin r = sin[(A + δ_m)/2]/sin(A/2).\nResult: n = sin[(A + δ_m)/2] / sin(A/2); thin prism δ = (n − 1)A.",
      "points": [
        "r₁ + r₂ = A; δ = i + e − A.",
        "Minimum deviation: i = e, r = A/2.",
        "n = sin[(A + δ_m)/2]/sin(A/2).",
        "Thin prism: δ = (n − 1)A."
      ],
      "figures": [
        {
          "id": "fig-d05-prism",
          "src": "/content/c12-ray-optics-and-optical-instruments/D05-prism.svg",
          "alt": "An equilateral glass prism with apex at the top. A ray enters the left face going up and to the right, is refracted so that it travels parallel to the base inside the prism, and leaves the right face going down and to the right, symmetrically. Dashed extensions of the incident and emergent rays meet above the ray, and the angle between them is marked as the deviation δ.",
          "provenance": {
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
        "f-prism"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "simple-microscope",
      "heading": "The simple microscope",
      "body": "The apparent size of an object depends on the angle it subtends at the eye. The unaided eye sees most detail when the object is at the near point, D ≈ 25 cm for a normal eye, where it subtends θ₀ = h/D.\n\nA simple microscope (magnifying glass) is a converging lens of short focal length f held close to the eye, with the object inside its focus. It forms an erect, virtual, enlarged image. The magnifying power is the ratio of the angle subtended by the image to θ₀:\n\n- Image at the near point (maximum magnification): m = 1 + D/f.\n- Image at infinity (relaxed eye): m = D/f.\n\nA lens of f = 5 cm gives m = 6 (image at D) or 5 (image at infinity). Very short focal lengths are hard to make free of defects, so for higher magnification a compound microscope is used.",
      "points": [
        "θ₀ = h/D with D = 25 cm.",
        "Image at D: m = 1 + D/f.",
        "Image at ∞: m = D/f."
      ],
      "formulaRefs": [
        "f-simple-microscope"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "compound-microscope",
      "heading": "The compound microscope",
      "body": "A compound microscope uses two converging lenses. The objective, of very short focal length f_o, forms a real, inverted, enlarged image of an object placed just beyond its focus. The eyepiece, of short focal length f_e, acts as a simple microscope on that image, which is placed at or just inside the eyepiece's focus.\n\nThe total magnifying power is the product\n\n  m = m_o × m_e,\n\nwhere m_o = v_o/u_o and m_e = D/f_e (final image at infinity) or 1 + D/f_e (final image at the near point). If the object is close to F_o and the intermediate image close to F_e, then v_o ≈ L, the tube length (the distance between the second focal point of the objective and the first focal point of the eyepiece), and\n\n  m ≈ (L/f_o)(D/f_e)  (final image at infinity).\n\nShort focal lengths for both lenses give high magnification. The final image is inverted relative to the object.",
      "points": [
        "Objective: real, inverted, enlarged image.",
        "Eyepiece: acts as a magnifier.",
        "m = m_o m_e ≈ (L/f_o)(D/f_e).",
        "Final image inverted."
      ],
      "figures": [
        {
          "id": "fig-d06-compound-microscope",
          "src": "/content/c12-ray-optics-and-optical-instruments/D06-compound-microscope.svg",
          "alt": "Two converging lenses on an axis: a short-focus objective on the left and an eyepiece on the right. A small object just beyond the objective's focus gives a real, inverted, enlarged intermediate image just inside the eyepiece's focus. Rays leaving the eyepiece diverge; traced back (dashed), they come from a large, virtual, inverted final image far to the left.",
          "provenance": {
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
        "f-compound-microscope"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "telescope",
      "heading": "Telescopes",
      "body": "An astronomical (refracting) telescope has an objective of long focal length f_o and large aperture, and an eyepiece of short focal length f_e. Light from a distant object arrives as parallel rays; the objective forms a real, inverted image at its focal plane, and the eyepiece magnifies it.\n\nIn normal adjustment the final image is at infinity, so the intermediate image lies at the common focus of the two lenses. Then\n\n  m = β/α = f_o/f_e,  length of tube L = f_o + f_e,\n\nwhere α is the angle subtended by the object and β that by the final image. If the final image is at the near point, m = (f_o/f_e)(1 + f_e/D).\n\nA large objective aperture collects more light (to see faint objects) and gives finer resolving power. Large refracting lenses are heavy and hard to make, so big telescopes use a concave mirror as the objective. In the Cassegrain arrangement a small convex secondary mirror reflects the converging light back through a hole in the primary to the eyepiece or camera, giving a long focal length in a short tube.",
      "points": [
        "m = f_o/f_e (normal adjustment).",
        "Length f_o + f_e; final image inverted.",
        "Near point: m = (f_o/f_e)(1 + f_e/D).",
        "Reflecting telescopes: Cassegrain with convex secondary."
      ],
      "figures": [
        {
          "id": "fig-d07-telescope",
          "src": "/content/c12-ray-optics-and-optical-instruments/D07-telescope.svg",
          "alt": "A long-focus objective lens on the left and a short-focus eyepiece on the right share a common focal point. Parallel rays from a distant object arrive at a small angle α to the axis, converge to a point in the common focal plane, then pass through the eyepiece and emerge parallel at a larger angle β, inclined the other way: the final image is at infinity and inverted.",
          "provenance": {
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
        "f-telescope"
      ],
      "provenance": {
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
      "text": "Cartesian convention: distances from the pole; along incident light positive.",
      "ref": "mirrors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "f = R/2; concave f < 0, convex f > 0.",
      "ref": "mirrors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Mirror: 1/v + 1/u = 1/f; m = −v/u.",
      "ref": "mirror-equation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Convex mirror: always virtual, erect, diminished (rear-view mirror).",
      "ref": "mirror-equation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "n₁ sin i = n₂ sin r; λ = λ₀/n; ν unchanged.",
      "ref": "refraction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Apparent depth = d/n; slab shift d(1 − 1/n).",
      "ref": "refraction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "TIR: denser → rarer and i > C; sin C = 1/n.",
      "ref": "tir",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Fibres, diamond, prisms, mirage use TIR.",
      "ref": "tir",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Curved surface: n₂/v − n₁/u = (n₂ − n₁)/R.",
      "ref": "spherical-surface",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lens maker: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂).",
      "ref": "thin-lens",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lens: 1/v − 1/u = 1/f; m = v/u.",
      "ref": "thin-lens",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "P = 1/f (m), dioptre; in contact P = P₁ + P₂.",
      "ref": "lens-power",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Prism: δ = i + e − A; n = sin[(A + δ_m)/2]/sin(A/2).",
      "ref": "prism",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Thin prism δ = (n − 1)A.",
      "ref": "prism",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Simple microscope: 1 + D/f (near point), D/f (infinity).",
      "ref": "simple-microscope",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Compound microscope: m ≈ (L/f_o)(D/f_e).",
      "ref": "compound-microscope",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Telescope: m = f_o/f_e; length f_o + f_e.",
      "ref": "telescope",
      "provenance": {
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
      "id": "f-mirror-focal",
      "label": "Focal length of a spherical mirror",
      "expression": "f = R/2",
      "variables": [
        {
          "symbol": "f",
          "name": "focal length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "R",
          "name": "radius of curvature",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "paraxial rays"
      ],
      "derivedFrom": "Law of reflection, isosceles triangle",
      "commonMistakes": [
        "writing f = 2R"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-mirror-equation",
      "label": "Mirror equation and magnification",
      "expression": "1/v + 1/u = 1/f; m = h′/h = −v/u",
      "variables": [
        {
          "symbol": "u",
          "name": "object distance",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "v",
          "name": "image distance",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "m",
          "name": "linear magnification",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "paraxial rays; Cartesian sign convention"
      ],
      "derivedFrom": "Similar triangles",
      "commonMistakes": [
        "using 1/v − 1/u (the lens form) for a mirror",
        "dropping the signs"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-snell",
      "label": "Snell's law",
      "expression": "n₁ sin i = n₂ sin r; n = c/v; n₂₁ = n₂/n₁ = v₁/v₂",
      "variables": [
        {
          "symbol": "n",
          "name": "refractive index",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "i, r",
          "name": "angles of incidence and refraction",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "angles measured from the normal"
      ],
      "derivedFrom": "Experiment (or Huygens' principle, Ch. 26)",
      "commonMistakes": [
        "measuring angles from the surface"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-apparent-depth",
      "label": "Apparent depth and slab shift",
      "expression": "d′ = d/n; shift = d(1 − 1/n); slab lateral shift t sin(i − r)/cos r",
      "variables": [
        {
          "symbol": "d",
          "name": "real depth",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "d′",
          "name": "apparent depth",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "viewed near-normally"
      ],
      "derivedFrom": "Snell's law, small angles",
      "commonMistakes": [
        "multiplying by n instead of dividing"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-critical-angle",
      "label": "Critical angle",
      "expression": "sin C = n_rarer/n_denser = 1/n (to air)",
      "variables": [
        {
          "symbol": "C",
          "name": "critical angle",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "light going from denser to rarer medium"
      ],
      "derivedFrom": "Snell's law with r = 90°",
      "commonMistakes": [
        "expecting TIR from air into glass"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-spherical-refraction",
      "label": "Refraction at a spherical surface",
      "expression": "n₂/v − n₁/u = (n₂ − n₁)/R; m = n₁v/(n₂u)",
      "variables": [
        {
          "symbol": "n₁",
          "name": "index of the medium the light comes from",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "n₂",
          "name": "index of the medium the light enters",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "R",
          "name": "radius of the surface",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "paraxial rays; distances from the pole"
      ],
      "derivedFrom": "Snell's law with small angles",
      "commonMistakes": [
        "getting the sign of R wrong",
        "swapping n₁ and n₂"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-lens-maker",
      "label": "Lens maker's formula",
      "expression": "1/f = (n₂₁ − 1)(1/R₁ − 1/R₂)",
      "variables": [
        {
          "symbol": "n₂₁",
          "name": "index of lens relative to surroundings",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "R₁, R₂",
          "name": "radii of first and second surfaces",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "thin lens"
      ],
      "derivedFrom": "Two spherical surfaces",
      "commonMistakes": [
        "taking both radii as positive for a biconvex lens"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-lens-formula",
      "label": "Thin-lens formula and magnification",
      "expression": "1/v − 1/u = 1/f; m = v/u",
      "variables": [
        {
          "symbol": "f",
          "name": "focal length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "m",
          "name": "linear magnification",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "thin lens; paraxial"
      ],
      "derivedFrom": "Lens maker's formula",
      "commonMistakes": [
        "using the mirror form 1/v + 1/u"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "label": "Power and lenses in contact",
      "expression": "P = 1/f (f in m); P = P₁ + P₂; 1/F = 1/f₁ + 1/f₂ − d/(f₁f₂) if separated by d",
      "variables": [
        {
          "symbol": "P",
          "name": "power",
          "unit": "D (m⁻¹)",
          "dimension": "[L-1]"
        }
      ],
      "conditions": [
        "thin lenses"
      ],
      "derivedFrom": "Adding lens equations",
      "commonMistakes": [
        "using f in cm for dioptres"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-prism",
      "label": "Prism",
      "expression": "r₁ + r₂ = A; δ = i + e − A; n = sin[(A + δ_m)/2]/sin(A/2); thin prism δ = (n − 1)A",
      "variables": [
        {
          "symbol": "A",
          "name": "angle of prism",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "δ_m",
          "name": "angle of minimum deviation",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "minimum deviation for the n formula"
      ],
      "derivedFrom": "Geometry + Snell's law",
      "commonMistakes": [
        "using A in place of A/2 in the denominator"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-simple-microscope",
      "label": "Simple microscope",
      "expression": "m = 1 + D/f (image at near point); m = D/f (image at infinity)",
      "variables": [
        {
          "symbol": "D",
          "name": "least distance of distinct vision",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "D = 25 cm"
      ],
      "derivedFrom": "Angular magnification",
      "commonMistakes": [
        "using D/f for the near-point case"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-compound-microscope",
      "label": "Compound microscope",
      "expression": "m = m_o m_e; m_o = v_o/u_o; m ≈ (L/f_o)(D/f_e) (final image at infinity)",
      "variables": [
        {
          "symbol": "L",
          "name": "tube length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "f_o, f_e",
          "name": "focal lengths of objective and eyepiece",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "object just beyond F_o"
      ],
      "derivedFrom": "Two-stage magnification",
      "commonMistakes": [
        "adding the magnifications instead of multiplying"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-telescope",
      "label": "Astronomical telescope",
      "expression": "m = f_o/f_e, length f_o + f_e (normal adjustment); m = (f_o/f_e)(1 + f_e/D) (near point)",
      "variables": [
        {
          "symbol": "f_o",
          "name": "objective focal length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "f_e",
          "name": "eyepiece focal length",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "distant object"
      ],
      "derivedFrom": "Angles at the objective and eyepiece",
      "commonMistakes": [
        "writing f_e/f_o"
      ],
      "provenance": {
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
      "id": "g-mirrors",
      "title": "G1 — Spherical mirrors",
      "formulaIds": [
        "f-mirror-focal",
        "f-mirror-equation"
      ]
    },
    {
      "id": "g-refraction",
      "title": "G2 — Refraction, TIR and curved surfaces",
      "formulaIds": [
        "f-snell",
        "f-apparent-depth",
        "f-critical-angle",
        "f-spherical-refraction"
      ]
    },
    {
      "id": "g-lenses",
      "title": "G3 — Lenses, power and prisms",
      "formulaIds": [
        "f-lens-maker",
        "f-lens-formula",
        "f-power",
        "f-prism"
      ]
    },
    {
      "id": "g-instruments",
      "title": "G4 — Optical instruments",
      "formulaIds": [
        "f-simple-microscope",
        "f-compound-microscope",
        "f-telescope"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-mirror-focal",
    "f-mirror-equation",
    "f-snell",
    "f-critical-angle",
    "f-spherical-refraction",
    "f-lens-maker",
    "f-lens-formula",
    "f-power"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A concave mirror has a radius of curvature of 30 cm. Find its focal length.",
      "steps": [
        "Given: |R| = 30 cm",
        "Required: f",
        "Principle: f = R/2. — Paraxial rays parallel to the axis meet midway between P and C.",
        "|f| = 30/2 = 15 cm.",
        "For a concave mirror, with the Cartesian convention, f = −15 cm.",
        "Alternative: A convex mirror of the same radius has f = +15 cm.",
        "Trap: Writing f = 2R = 60 cm."
      ],
      "answer": "15 cm (f = −15 cm)",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-mirror-focal"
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
      "level": "board",
      "problem": "An object is placed 30 cm in front of a concave mirror of focal length 20 cm. Find the position, magnification and nature of the image.",
      "steps": [
        "Given: u = −30 cm; f = −20 cm",
        "Required: v, m",
        "Principle: 1/v + 1/u = 1/f; m = −v/u. — The object lies between F and C.",
        "1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60, so v = −60 cm.",
        "m = −v/u = −(−60)/(−30) = −2.",
        "The image is 60 cm in front of the mirror, real, inverted and twice the size.",
        "Alternative: Swapping object and image (object at 60 cm) gives an image at 30 cm: light paths are reversible.",
        "Trap: Using the lens form 1/v − 1/u = 1/f."
      ],
      "answer": "60 cm in front (v = −60 cm); m = −2, real and inverted",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-mirror-equation"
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
      "problem": "An object is placed 20 cm in front of a convex mirror of focal length 20 cm. Find the image position and magnification.",
      "steps": [
        "Given: u = −20 cm; f = +20 cm",
        "Required: v, m",
        "Principle: 1/v + 1/u = 1/f. — A convex mirror has positive f.",
        "1/v = 1/20 − 1/(−20) = 1/10, so v = +10 cm.",
        "m = −v/u = −10/(−20) = +0.5: virtual, erect, half size, 10 cm behind the mirror.",
        "Alternative: However far the object, the image stays between P and F behind the mirror.",
        "Trap: Taking f negative for a convex mirror."
      ],
      "answer": "10 cm behind the mirror; m = +0.5",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-mirror-equation"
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
      "problem": "A ray strikes a glass surface (n = √3) at 60° to the normal. Find the angle of refraction.",
      "steps": [
        "Given: i = 60°; n = √3",
        "Required: r",
        "Principle: sin i = n sin r. — Light goes from air into glass.",
        "sin r = sin 60°/√3 = (√3/2)/√3 = 0.5.",
        "r = 30°.",
        "Alternative: Here the reflected and refracted rays are perpendicular, since 60° + 30° = 90°.",
        "Trap: Measuring angles from the surface instead of the normal."
      ],
      "answer": "30°",
      "answerUnit": "°",
      "formulaRefs": [
        "f-snell"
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
      "level": "board",
      "problem": "A pool is 2 m deep and filled with water (n = 4/3). How deep does it appear when viewed from directly above?",
      "steps": [
        "Given: d = 2 m; n = 4/3",
        "Required: d′",
        "Principle: d′ = d/n. — Rays from the bottom bend away from the normal on leaving the water.",
        "d′ = 2/(4/3).",
        "d′ = 1.5 m.",
        "Alternative: The bottom appears raised by 0.5 m.",
        "Trap: Multiplying by n."
      ],
      "answer": "1.5 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-apparent-depth"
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
      "problem": "Find the critical angle for light going from glass (n = 1.5) into air.",
      "steps": [
        "Given: n = 1.5",
        "Required: C",
        "Principle: sin C = 1/n. — At C the refracted ray just grazes the surface.",
        "sin C = 1/1.5 ≈ 0.667.",
        "C ≈ 41.8°.",
        "Alternative: A 45° prism face therefore reflects light totally: 45° > 41.8°.",
        "Trap: Writing sin C = n."
      ],
      "answer": "41.8°",
      "answerUnit": "°",
      "formulaRefs": [
        "f-critical-angle"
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
      "level": "jee-main",
      "problem": "A point object in air is 30 cm from the pole of a convex spherical glass surface (n = 1.5) of radius 10 cm. Find the image position.",
      "steps": [
        "Given: u = −30 cm; R = +10 cm; n₁ = 1; n₂ = 1.5",
        "Required: v",
        "Principle: n₂/v − n₁/u = (n₂ − n₁)/R. — The centre of curvature is on the glass side, the side the light goes to, so R > 0.",
        "1.5/v + 1/30 = 0.5/10 = 0.05.",
        "1.5/v = 0.05 − 0.0333 = 0.01667, so v = 90 cm.",
        "A real image forms 90 cm inside the glass.",
        "Alternative: If the object were 20 cm away, the refracted rays would be parallel (v → ∞).",
        "Trap: Taking R as negative because the surface 'bulges towards' the object."
      ],
      "answer": "90 cm inside the glass",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-spherical-refraction"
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
      "problem": "A biconvex lens has radii of curvature 20 cm each and is made of glass of n = 1.5. Find its focal length in air.",
      "steps": [
        "Given: R₁ = +20 cm; R₂ = −20 cm; n = 1.5",
        "Required: f",
        "Principle: 1/f = (n − 1)(1/R₁ − 1/R₂). — In the Cartesian convention the second surface of a biconvex lens has negative R.",
        "1/f = 0.5 × (1/20 + 1/20) = 0.05 cm⁻¹.",
        "f = 20 cm.",
        "Alternative: An equiconvex lens with n = 1.5 always has f = R.",
        "Trap: Taking R₂ = +20 cm, which gives 1/f = 0."
      ],
      "answer": "20 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-lens-maker"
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
      "problem": "An object is placed 15 cm from a convex lens of focal length 10 cm. Find the image distance and magnification.",
      "steps": [
        "Given: u = −15 cm; f = +10 cm",
        "Required: v, m",
        "Principle: 1/v − 1/u = 1/f; m = v/u. — The object is between F and 2F.",
        "1/v = 1/10 − 1/15 = 1/30, so v = +30 cm.",
        "m = v/u = 30/(−15) = −2: real, inverted, magnified.",
        "Alternative: Moving the object to 2F (20 cm) gives an image at 2F of the same size.",
        "Trap: Using the mirror form and getting v = −6 cm."
      ],
      "answer": "30 cm on the far side; m = −2",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-lens-formula"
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
      "problem": "An object is placed 20 cm from a concave lens of focal length 20 cm. Find the image position and magnification.",
      "steps": [
        "Given: u = −20 cm; f = −20 cm",
        "Required: v, m",
        "Principle: 1/v − 1/u = 1/f. — A concave lens has negative f.",
        "1/v = −1/20 + 1/(−20) = −1/10, so v = −10 cm.",
        "m = v/u = (−10)/(−20) = +0.5: virtual, erect, half size, on the object's side.",
        "Alternative: A concave lens never forms a real image of a real object.",
        "Trap: Treating the image as real because the object is at F."
      ],
      "answer": "10 cm on the object's side; m = +0.5",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-lens-formula"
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
      "problem": "A convex lens of focal length 25 cm is placed in contact with a concave lens of focal length 50 cm. Find the power and focal length of the combination.",
      "steps": [
        "Given: f₁ = +0.25 m; f₂ = −0.50 m",
        "Required: P, F",
        "Principle: P = P₁ + P₂. — Thin lenses in contact add their powers.",
        "P₁ = 1/0.25 = +4 D; P₂ = 1/(−0.5) = −2 D.",
        "P = +2 D, so F = 1/2 m = 50 cm (converging).",
        "Alternative: Equal and opposite powers would give P = 0: the pair acts like a plane glass plate.",
        "Trap: Using focal lengths in cm to get 'dioptres'."
      ],
      "answer": "2 D (F = 50 cm)",
      "answerUnit": "D",
      "formulaRefs": [
        "f-power"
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
      "id": "se-12",
      "level": "jee-main",
      "problem": "A glass lens (n = 1.5) has a focal length of 20 cm in air. Find its focal length in water (n = 4/3).",
      "steps": [
        "Given: f_air = 20 cm; n_g = 1.5; n_w = 4/3",
        "Required: f_w",
        "Principle: 1/f ∝ (n₂₁ − 1); the radii are unchanged. — Only the relative index changes.",
        "In air n₂₁ − 1 = 0.5; in water n₂₁ − 1 = 1.5/(4/3) − 1 = 0.125.",
        "f_w/f_air = 0.5/0.125 = 4, so f_w = 80 cm.",
        "Alternative: In a liquid of index 1.5 the lens would have no focusing effect; in a denser liquid it would diverge.",
        "Trap: Using n_w − 1 instead of n_g/n_w − 1."
      ],
      "answer": "80 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-lens-maker"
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
      "level": "neet",
      "problem": "A prism of angle 60° gives a minimum deviation of 30°. Find its refractive index.",
      "steps": [
        "Given: A = 60°; δ_m = 30°",
        "Required: n",
        "Principle: n = sin[(A + δ_m)/2]/sin(A/2). — At minimum deviation the ray passes symmetrically.",
        "(A + δ_m)/2 = 45°; A/2 = 30°.",
        "n = sin 45°/sin 30° = 0.707/0.5 ≈ 1.414.",
        "Alternative: The angle of incidence at minimum deviation is 45°.",
        "Trap: Using sin A instead of sin(A/2)."
      ],
      "answer": "1.414 (√2)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-prism"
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
      "problem": "Find the angle of minimum deviation for an equilateral glass prism with n = 1.5.",
      "steps": [
        "Given: A = 60°; n = 1.5",
        "Required: δ_m",
        "Principle: sin[(A + δ_m)/2] = n sin(A/2). — Invert the prism formula.",
        "sin[(A + δ_m)/2] = 1.5 × 0.5 = 0.75, so (A + δ_m)/2 ≈ 48.59°.",
        "δ_m ≈ 97.18° − 60° = 37.18°.",
        "Alternative: The thin-prism formula (n − 1)A = 30° underestimates δ for such a large angle.",
        "Trap: Using δ = (n − 1)A for a 60° prism."
      ],
      "answer": "37.2°",
      "answerUnit": "°",
      "formulaRefs": [
        "f-prism"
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
      "problem": "A magnifying glass has a focal length of 5 cm. Find its magnifying power when the image is at the near point (25 cm) and when it is at infinity.",
      "steps": [
        "Given: f = 5 cm; D = 25 cm",
        "Required: m",
        "Principle: m = 1 + D/f (near point); D/f (infinity). — Angular magnification relative to the object at D.",
        "Near point: m = 1 + 25/5 = 6.",
        "Infinity: m = 25/5 = 5.",
        "Alternative: The object must be placed about 4.17 cm from the lens for the image to form at 25 cm.",
        "Trap: Quoting D/f for the near-point case."
      ],
      "answer": "6 (5 with the image at infinity)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-simple-microscope"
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
      "id": "se-16",
      "level": "jee-main",
      "problem": "A compound microscope has an objective of focal length 1 cm and an eyepiece of focal length 5 cm. An object is placed 1.1 cm from the objective, and the final image is formed at the near point (25 cm). Find the magnifying power.",
      "steps": [
        "Given: f_o = 1 cm; u_o = −1.1 cm; f_e = 5 cm; D = 25 cm",
        "Required: m",
        "Principle: m = m_o × m_e; m_e = 1 + D/f_e. — The objective's image is magnified again by the eyepiece.",
        "1/v_o = 1/1 − 1/1.1 = 1/11, so v_o = 11 cm and m_o = 11/(−1.1) = −10.",
        "m_e = 1 + 25/5 = 6.",
        "m = −10 × 6 = −60: magnifying power 60, final image inverted.",
        "Alternative: With the final image at infinity, m_e = 5 and the magnifying power is 50.",
        "Trap: Adding m_o and m_e."
      ],
      "answer": "60 (m = −60)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-compound-microscope"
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
      "level": "neet",
      "problem": "A telescope has an objective of focal length 150 cm and an eyepiece of focal length 5 cm. Find its magnifying power and length in normal adjustment, and its magnifying power when the final image is at 25 cm.",
      "steps": [
        "Given: f_o = 150 cm; f_e = 5 cm; D = 25 cm",
        "Required: m, L",
        "Principle: m = f_o/f_e; L = f_o + f_e. — In normal adjustment the lenses share a focus.",
        "m = 150/5 = 30; L = 155 cm.",
        "Near point: m = 30 × (1 + 5/25) = 36.",
        "Alternative: Swapping the lenses would make distant objects look 30 times smaller.",
        "Trap: Writing f_e/f_o."
      ],
      "answer": "30 (length 155 cm; 36 at the near point)",
      "answerUnit": "dimensionless",
      "formulaRefs": [
        "f-telescope"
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
      "id": "se-18",
      "level": "jee-advanced",
      "problem": "An object and a screen are fixed 90 cm apart. A convex lens placed between them gives a sharp image on the screen at two positions 30 cm apart. Find the focal length of the lens.",
      "steps": [
        "Given: D = 90 cm; x = 30 cm",
        "Required: f",
        "Principle: The two positions are related by swapping u and v: |u| + |v| = D and |v| − |u| = x. — Light paths are reversible, so the second position simply exchanges u and v.",
        "|v| + |u| = 90 and |v| − |u| = 30, so |v| = 60 cm and |u| = 30 cm.",
        "1/f = 1/60 + 1/30 = 3/60, so f = 20 cm.",
        "In general f = (D² − x²)/(4D) = (8100 − 900)/360 = 20 cm.",
        "Alternative: The two image sizes h₁ and h₂ satisfy h = √(h₁h₂) for the object height h.",
        "Trap: Forgetting that a sharp image needs D ≥ 4f."
      ],
      "answer": "20 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-lens-formula"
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
      "question": "The focal length of a spherical mirror of radius of curvature 40 cm has magnitude",
      "options": [
        "80 cm",
        "10 cm",
        "20 cm",
        "40 cm"
      ],
      "correctIndex": 2,
      "solution": "For paraxial rays f = R/2, so |f| = 40/2 = 20 cm.",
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
      "question": "For a real object, a convex mirror always forms an image that is",
      "options": [
        "real, inverted and diminished",
        "virtual, erect and magnified",
        "real, erect and magnified",
        "virtual, erect and diminished"
      ],
      "correctIndex": 3,
      "solution": "With f > 0 and u < 0, 1/v = 1/f − 1/u is positive, so v > 0 (behind the mirror, virtual), and m = −v/u lies between 0 and 1.",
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
      "question": "An object is placed 15 cm in front of a concave mirror of focal length 10 cm. The image is formed",
      "options": [
        "30 cm in front of the mirror",
        "30 cm behind the mirror",
        "6 cm in front of the mirror",
        "6 cm behind the mirror"
      ],
      "correctIndex": 0,
      "solution": "1/v = 1/f − 1/u = −1/10 + 1/15 = −1/30, so v = −30 cm: 30 cm in front of the mirror (real).",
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
      "question": "Assertion (A): A well-cut diamond sparkles more than a piece of glass of the same shape.\n\nReason (R): Diamond's critical angle is small (about 24°), so light entering it is totally reflected many times before it emerges.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With a small critical angle most rays inside strike the faces at more than C and are trapped, emerging only through a few faces, which gives brilliance. Both true; the reason explains the assertion.",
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
      "question": "The critical angle for light going from a medium of refractive index 2 into air is",
      "options": [
        "45°",
        "90°",
        "30°",
        "60°"
      ],
      "correctIndex": 2,
      "solution": "For light going into air, sin C = 1/n = 1/2 = 0.5, so the critical angle is C = 30°.",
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
      "question": "The speed of light in glass of refractive index 1.5 is",
      "options": [
        "4.5 × 10⁸ m s⁻¹",
        "3 × 10⁸ m s⁻¹",
        "1.5 × 10⁸ m s⁻¹",
        "2 × 10⁸ m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v = c/n = 3 × 10⁸/1.5 = 2 × 10⁸ m s⁻¹.",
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
      "question": "The power of a convex lens of focal length 50 cm, in dioptres, is",
      "options": [
        "2 D",
        "0.5 D",
        "50 D",
        "20 D"
      ],
      "correctIndex": 0,
      "solution": "P = 1/f with f in metres: 1/0.5 = +2 D.",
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
      "question": "A tank contains water (n = 4/3) to a depth of 60 cm. Viewed from above, the bottom appears to be at a depth of",
      "options": [
        "30 cm",
        "45 cm",
        "80 cm",
        "60 cm"
      ],
      "correctIndex": 1,
      "solution": "Apparent depth = d/n = 60 × 3/4 = 45 cm.",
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
      "question": "A thin convex lens (f = 20 cm) is held in contact with a thin concave lens (f = 30 cm). The focal length of the combination is",
      "options": [
        "60 cm",
        "12 cm",
        "10 cm",
        "50 cm"
      ],
      "correctIndex": 0,
      "solution": "1/F = 1/20 + 1/(−30) = 1/60, so F = +60 cm (converging).",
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
      "question": "Optical fibres guide light by",
      "options": [
        "diffraction",
        "dispersion",
        "polarisation",
        "total internal reflection"
      ],
      "correctIndex": 3,
      "solution": "Light inside the fibre strikes its wall at more than the critical angle and is totally reflected again and again, so it follows the fibre.",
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
      "question": "Statement I: A glass convex lens behaves as a diverging lens when immersed in a liquid of higher refractive index.\nStatement II: The focal length of a spherical mirror changes when it is immersed in water.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 2,
      "solution": "With n_liquid > n_glass, (n₂₁ − 1) is negative and f changes sign: I is true. A mirror's f = R/2 depends only on geometry, not on the medium: II is false.",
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
      "question": "A thin prism of angle 4° is made of glass of refractive index 1.5. The deviation it produces is",
      "options": [
        "1.5°",
        "2°",
        "6°",
        "4°"
      ],
      "correctIndex": 1,
      "solution": "For a thin prism δ = (n − 1)A = 0.5 × 4° = 2°.",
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
      "question": "In normal adjustment, an astronomical telescope whose objective and eyepiece have focal lengths 120 cm and 6 cm has a magnifying power of",
      "options": [
        "20",
        "126",
        "114",
        "720"
      ],
      "correctIndex": 0,
      "solution": "m = f_o/f_e = 120/6 = 20 (the tube length would be 120 + 6 = 126 cm).",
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
      "question": "Assertion (A): A real image formed by a concave mirror of a real object is always inverted.\n\nReason (R): A concave mirror converges a beam parallel to its axis to its principal focus.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "Both are true. But the inversion follows from m = −v/u being negative when object and image are both in front of the mirror; the converging property of the mirror does not by itself explain it.",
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
      "question": "A lens of focal length 5 cm is used as a magnifier with the image at the near point (25 cm). Its magnifying power is",
      "options": [
        "4",
        "30",
        "6",
        "5"
      ],
      "correctIndex": 2,
      "solution": "With the image at the near point, the magnifying power is m = 1 + D/f = 1 + 25/5 = 6.",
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
      "question": "The SI unit of the power of a lens is the",
      "options": [
        "dioptre",
        "watt",
        "metre",
        "joule"
      ],
      "correctIndex": 0,
      "solution": "P = 1/f with f in metres, so the unit is m⁻¹, called the dioptre (D).",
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
      "question": "A mirage on a hot road is caused by",
      "options": [
        "diffraction of light by the road surface",
        "dispersion of sunlight",
        "reflection from a thin layer of water",
        "total internal reflection of light in the hot air layers near the road"
      ],
      "correctIndex": 3,
      "solution": "Air near the hot road is less dense, with lower n. Light from the sky bends progressively away from the normal and is finally totally reflected upward, appearing to come from a pool on the road.",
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
      "question": "In an astronomical telescope in normal adjustment, the final image is formed",
      "options": [
        "at infinity",
        "at the near point",
        "at the focus of the objective",
        "on the objective"
      ],
      "correctIndex": 0,
      "solution": "In normal adjustment the intermediate image is at the eyepiece's focus, so the rays leave the eyepiece parallel: the final image is at infinity.",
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
      "question": "Light travels at 2.25 × 10⁸ m s⁻¹ in a medium. Its refractive index is",
      "options": [
        "0.75",
        "1.33",
        "1.5",
        "2.25"
      ],
      "correctIndex": 1,
      "solution": "n = c/v = 3 × 10⁸/(2.25 × 10⁸) ≈ 1.33.",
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
      "question": "Assertion (A): The focal length of a convex glass lens is longer for red light than for violet light.\n\nReason (R): The refractive index of glass is smaller for red light than for violet light.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "1/f = (n − 1)(1/R₁ − 1/R₂): a smaller n for red gives a smaller 1/f, i.e. a longer f. Both true; the reason explains the assertion.",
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
      "question": "A ray passing obliquely through a parallel-sided glass slab in air emerges",
      "options": [
        "parallel to the incident ray but displaced sideways",
        "undeviated and undisplaced",
        "deviated towards the thicker end",
        "after total internal reflection"
      ],
      "correctIndex": 0,
      "solution": "The two refractions are equal and opposite, so the emergent ray is parallel to the incident ray; the slab shifts it sideways by t sin(i − r)/cos r.",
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
      "id": "xp-p29",
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: For a thin prism and small angles of incidence, the deviation is very nearly independent of the angle of incidence.\nStatement II: At minimum deviation the angle of incidence equals the angle of emergence.",
      "options": [
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "With small angles sin θ ≈ θ and δ = (n − 1)A, independent of i: I is true. At δ_m the path is symmetric, so i = e: II is true.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "An object is moved from far away towards the focus of a concave mirror. The real image",
      "options": [
        "stays at the focus",
        "becomes virtual at once",
        "moves away from the mirror and grows larger",
        "moves towards the mirror and shrinks"
      ],
      "correctIndex": 2,
      "solution": "As u goes from −∞ towards −f, v goes from −f towards −∞ (away from the mirror) and |m| = |v/u| grows from 0 without limit.",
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
      "id": "xp-p40",
      "number": 5,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Two convex lenses, each of focal length 10 cm, are placed 5 cm apart on a common axis. The equivalent focal length of the pair is",
      "options": [
        "15 cm",
        "6.67 cm",
        "5 cm",
        "20 cm"
      ],
      "correctIndex": 1,
      "solution": "1/F = 1/f₁ + 1/f₂ − d/(f₁f₂) = 0.1 + 0.1 − 0.05 = 0.15 cm⁻¹, so F ≈ 6.67 cm.",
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
      "id": "exp-concave-mirror",
      "title": "Focal length of a concave mirror (u–v method)",
      "aim": "To find the focal length of a concave mirror from several pairs of object and image distances.",
      "method": [
        "Mount the mirror and an object needle on an optical bench, with the needle beyond the focus.",
        "Move a second (image) needle until it coincides with the inverted image of the object needle without parallax; record u and v.",
        "Repeat for at least five object positions and calculate f = uv/(u + v) for each, or plot 1/v against 1/u, whose intercepts are both 1/f.",
        "Correct all distances for the bench (index) error."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-convex-lens",
      "title": "Focal length of a convex lens (u–v method)",
      "aim": "To find the focal length of a convex lens from object and image distances.",
      "method": [
        "Mount the lens between an object needle and an image needle on an optical bench, with the object beyond the focus.",
        "Locate the real image by removing parallax with the image needle; record u and v from the optical centre.",
        "Repeat for several positions and plot 1/v against 1/u; both intercepts equal 1/f.",
        "Check the result with a distant-object estimate of f."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-prism",
      "title": "Angle of minimum deviation of a prism",
      "aim": "To plot the deviation against the angle of incidence for a glass prism and find δ_m and n.",
      "method": [
        "Trace the outline of the prism on paper fixed to a drawing board.",
        "For angles of incidence from about 30° to 60°, fix two pins on the incident ray and locate the emergent ray with two more pins viewed through the prism.",
        "Measure the deviation δ for each angle of incidence and plot δ against i.",
        "Read δ_m from the minimum of the curve and calculate n = sin[(A + δ_m)/2]/sin(A/2)."
      ],
      "provenance": {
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
      "text": "Sign convention; f = R/2 (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Mirror equation (derivation) and image table.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Snell's law, apparent depth.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "TIR, critical angle and applications.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Refraction at a spherical surface (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Lens maker's formula (derivation); lens formula; power; combinations.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Prism formula (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Simple and compound microscope; telescope (ray diagrams).",
      "provenance": {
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

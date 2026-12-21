// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c12MagnetismAndMatter: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c12-magnetism-and-matter",
  "cls": "12",
  "slug": "magnetism-and-matter",
  "title": "Magnetism and Matter",
  "syllabus": {
    "ncertChapter": "Class 12 Ch. 5 Magnetism and Matter (rationalised)",
    "neetUnit": "Unit 13 Magnetic Effects of Current and Magnetism",
    "jeeMainUnit": "Unit 13 Magnetic Effects of Current and Magnetism",
    "jeeAdvancedArea": "Electricity and magnetism — magnetic dipole, torque and energy; magnetic materials (limited)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "A bar magnet and a current loop produce the same pattern of field far away: both are magnetic dipoles. This chapter develops that idea. It describes the field of a bar magnet on its axis and its equatorial line, the torque and energy of a dipole in a uniform field and its small oscillations, and Gauss's law for magnetism, which says there are no isolated magnetic poles. It links the magnetic moment of an atom to the orbital motion of its electrons, describes the Earth's field, and then turns to matter: magnetisation, magnetic intensity, susceptibility and permeability, and the three families of magnetic materials — diamagnetic, paramagnetic and ferromagnetic — with Curie's law, domains and hysteresis.",
    "learningOutcomes": [
      "Describe a bar magnet as an equivalent solenoid and draw its field lines.",
      "Find the field of a magnetic dipole on its axis and on its equatorial line.",
      "Find the torque, potential energy and oscillation period of a dipole in a uniform field.",
      "State Gauss's law for magnetism and explain why there are no magnetic monopoles.",
      "Relate the magnetic moment of an orbiting electron to its angular momentum.",
      "Describe the Earth's field by its horizontal component, declination and dip.",
      "Define magnetisation, magnetic intensity, susceptibility and relative permeability.",
      "Distinguish diamagnetic, paramagnetic and ferromagnetic materials; apply Curie's law.",
      "Interpret a hysteresis loop and choose materials for permanent magnets and electromagnets."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-dipole",
      "title": "Magnetic Dipoles",
      "sectionIds": [
        "bar-magnet",
        "dipole-field",
        "dipole-in-field",
        "gauss-magnetism",
        "orbital-moment",
        "earth-magnetism"
      ]
    },
    {
      "id": "part-materials",
      "title": "Magnetic Materials",
      "sectionIds": [
        "magnetisation",
        "dia-para",
        "ferromagnetism",
        "hysteresis"
      ]
    }
  ],
  "notes": [
    {
      "id": "bar-magnet",
      "heading": "The bar magnet as an equivalent solenoid",
      "body": "Iron filings sprinkled round a bar magnet trace out a pattern almost identical to that round a current-carrying solenoid. The field lines leave the north (N) end, curve round outside, enter the south (S) end, and continue inside the magnet from S to N. Magnetic field lines therefore form closed loops — unlike electric field lines, which begin and end on charges.\n\nProperties of field lines:\n\n- The tangent at any point gives the direction of B⃗; lines never cross.\n- Their crowding shows the field strength.\n- They form continuous closed loops.\n\nA solenoid of n turns per unit length, cross-section A and length 2l carrying current I has magnetic moment\n\n  m = (n × 2l) I A = NIA,\n\ndirected along its axis from its S end to its N end. Far from it, its field is that of a dipole of this moment. A bar magnet behaves exactly like such a solenoid: its magnetism comes from the tiny current loops of its electrons (Section 5). Its magnetic moment m⃗ points from S to N inside the magnet; its SI unit is A m² (equivalently J T⁻¹).\n\nCutting a bar magnet in two does not isolate a north or a south pole — it produces two smaller magnets, each with both poles, just as cutting a solenoid gives two shorter solenoids.\n\nFor calculation one sometimes uses the older pole model: poles of strength ±q_m a distance 2l apart, with m = q_m(2l). It gives the right fields away from the magnet, but isolated poles do not exist.",
      "points": [
        "Field lines: out of N, into S, inside S → N — closed loops.",
        "Bar magnet ≡ solenoid; m = NIA, along the axis S → N.",
        "Unit of m: A m² = J T⁻¹.",
        "Cutting a magnet gives two dipoles, never a single pole.",
        "Pole model: m = q_m × 2l (a calculation device)."
      ],
      "figures": [
        {
          "id": "fig-d01-bar-magnet-lines",
          "src": "/content/c12-magnetism-and-matter/D01-bar-magnet-lines.svg",
          "alt": "A bar magnet lies horizontally with its south end on the left and its north end on the right. Field lines leave the north end, curve round on both sides and enter the south end; one line runs straight out along the axis from each end. Inside the magnet the field runs from south to north, so each line is a closed loop.",
          "provenance": {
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
        "f-bar-moment"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dipole-field",
      "heading": "Field of a magnetic dipole",
      "body": "The far field of a magnetic dipole has the same form as that of an electric dipole, with p → m and 1/ε₀ → μ₀.\n\nAt a distance r from the centre (r ≫ size of the magnet):\n\nPosition · Field · Direction\nAxial line · B = (μ₀/4π)(2m/r³) · along m⃗\nEquatorial line · B = (μ₀/4π)(m/r³) · opposite to m⃗\n\nSo at the same distance, the axial field is twice the equatorial field. Both fall off as 1/r³ — faster than the 1/r² field of a single charge, because the effects of the two ends nearly cancel at large distances.\n\nThe axial result is just the far-axis field of a current loop from Chapter 20: B = μ₀IR²/2x³ = (μ₀/4π)(2m/x³) with m = IπR².\n\nComparison with electrostatics. The correspondence is\n\nElectric · Magnetic\np (C m) · m (A m²)\n1/ε₀ · μ₀\nE (axial) = 2p/4πε₀r³ · B (axial) = μ₀2m/4πr³\nτ = p × E · τ = m × B\nU = −p·E · U = −m·B\n\nNeutral points. Near a bar magnet placed in the Earth's horizontal field, there are points where the magnet's field exactly cancels the Earth's horizontal component. With N pointing geographic north, they lie on the equatorial line; with N pointing south, on the axial line.\n\nDerivation — Axial field of a bar magnet (pole model)\n1. Take poles +q_m at distance (r − l) and −q_m at distance (r + l) from a point P on the axis, beyond the N end.\n2. Each pole gives (μ₀/4π)q_m/d², so B = (μ₀q_m/4π)[1/(r − l)² − 1/(r + l)²].\n3. Combine: 1/(r − l)² − 1/(r + l)² = 4rl/(r² − l²)².\n4. B = (μ₀/4π)(2q_m·2l·r)/(r² − l²)² = (μ₀/4π)(2mr)/(r² − l²)².\n5. For r ≫ l: B = (μ₀/4π)(2m/r³), directed along m⃗.\nResult: B_axial = μ₀2m/4πr³; similarly B_equatorial = μ₀m/4πr³.",
      "points": [
        "Axial: μ₀2m/4πr³ along m⃗.",
        "Equatorial: μ₀m/4πr³ opposite to m⃗.",
        "B_axial = 2B_equatorial at the same r.",
        "Dipole field ∝ 1/r³.",
        "Electrostatic analogue: p → m, 1/ε₀ → μ₀."
      ],
      "figures": [
        {
          "id": "fig-d02-axial-equatorial",
          "src": "/content/c12-magnetism-and-matter/D02-axial-equatorial.svg",
          "alt": "A short bar magnet with moment m pointing right. A point P₁ on its axis at distance r has a field pointing right, along m, of magnitude μ₀2m/4πr³. A point P₂ on the perpendicular bisector at the same distance has a field half as large, pointing left, opposite to m.",
          "provenance": {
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
        "f-dipole-field"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dipole-in-field",
      "heading": "Dipole in a uniform field",
      "body": "A magnetic dipole in a uniform field B⃗ feels no net force but a torque\n\n  τ⃗ = m⃗ × B⃗, τ = mB sin θ,\n\nwhich tends to align m⃗ with B⃗ — this is why a compass needle points along the field.\n\nPotential energy. Taking U = 0 when m⃗ ⟂ B⃗,\n\n  U = −m⃗·B⃗ = −mB cos θ.\n\nOrientation · θ · U · Equilibrium\nm⃗ along B⃗ · 0° · −mB (minimum) · stable\nm⃗ against B⃗ · 180° · +mB (maximum) · unstable\n\nThe work needed to turn the dipole from θ₁ to θ₂ is W = mB(cos θ₁ − cos θ₂); from stable to unstable it is 2mB.\n\nOscillations. Displaced through a small angle from θ = 0, a freely suspended magnet (moment of inertia I) feels a restoring torque −mBθ, so it performs simple harmonic motion of period\n\n  T = 2π√(I/mB).\n\nMeasuring T at known I gives mB. This is the principle of the oscillation (vibration) magnetometer, used to compare fields or magnetic moments: for the same magnet, B₁/B₂ = T₂²/T₁².\n\nDerivation — Period of small oscillations of a magnet\n1. At angle θ from B⃗, the restoring torque is τ = −mB sin θ.\n2. For small θ, sin θ ≈ θ, so I d²θ/dt² = −mBθ.\n3. This is SHM: d²θ/dt² = −ω²θ with ω² = mB/I.\n4. Period T = 2π/ω = 2π√(I/mB).\nResult: T = 2π√(I/mB).",
      "points": [
        "Uniform B: zero net force, torque τ = mB sin θ.",
        "U = −mB cos θ; stable at 0°, unstable at 180°.",
        "Work θ₁ → θ₂: mB(cos θ₁ − cos θ₂); stable → unstable: 2mB.",
        "Small oscillations: T = 2π√(I/mB).",
        "Same magnet in two fields: B₁/B₂ = T₂²/T₁²."
      ],
      "figures": [
        {
          "id": "fig-d03-dipole-torque",
          "src": "/content/c12-magnetism-and-matter/D03-dipole-torque.svg",
          "alt": "A bar magnet in a uniform horizontal field pointing right, with its magnetic moment m at angle θ above the field direction. A curved arrow shows the torque mB sin θ turning the magnet clockwise, towards alignment with the field.",
          "provenance": {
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
        "f-dipole-torque",
        "f-dipole-oscillation"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gauss-magnetism",
      "heading": "Gauss's law for magnetism",
      "body": "For any closed surface S,\n\n  ∮ B⃗·dA⃗ = 0.\n\nThe net magnetic flux out of every closed surface is zero: as many field lines enter it as leave it. Compare Gauss's law for electricity, ∮E⃗·dA⃗ = q/ε₀, where the right side counts the charge inside.\n\nThe magnetic law says there is no magnetic charge — no isolated north or south pole (monopole). A closed surface drawn round one end of a bar magnet catches the lines leaving that end, but also the same number returning inside the magnet, so the net flux is zero.\n\nConsequences:\n\n- Magnetic field lines have no starting or finishing points; they form closed loops.\n- The simplest magnetic object is a dipole.\n- No point acts as a source or sink of B⃗: field lines never start or end at a point.\n\n(Searches for magnetic monopoles continue, but none has been observed.)",
      "points": [
        "∮B⃗·dA⃗ = 0 for every closed surface.",
        "No magnetic monopoles; simplest source is a dipole.",
        "Field lines are closed loops.",
        "Electric analogue ∮E⃗·dA⃗ = q/ε₀ has a source term; magnetic has none."
      ],
      "figures": [
        {
          "id": "fig-d04-gauss-magnetism",
          "src": "/content/c12-magnetism-and-matter/D04-gauss-magnetism.svg",
          "alt": "A bar magnet with its field lines. A dashed closed surface surrounds its north end. Field lines leave the surface outside the magnet, and the same number enter it through the part inside the magnet, so the net flux through the closed surface is zero.",
          "provenance": {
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
        "f-gauss-magnetism"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "orbital-moment",
      "heading": "Magnetic moment of an orbiting electron",
      "body": "An electron moving on a circular orbit of radius r with speed v is a tiny current loop. It completes v/2πr revolutions per second, so the current is\n\n  I = e/T = ev/2πr,\n\nand its magnetic moment is\n\n  μ_l = IA = (ev/2πr)(πr²) = evr/2.\n\nSince its orbital angular momentum is L = m_e vr,\n\n  μ_l = (e/2m_e) L.\n\nThe ratio μ_l/L = e/2m_e is the gyromagnetic ratio, 8.8 × 10¹⁰ C kg⁻¹. Because the electron is negative, μ⃗_l points opposite to L⃗.\n\nIn the Bohr model L = nh/2π, so the smallest orbital moment (n = 1) is\n\n  μ_B = eh/4πm_e ≈ 9.27 × 10⁻²⁴ A m²,\n\nthe Bohr magneton, the natural unit for atomic magnetic moments. Electrons also have an intrinsic (spin) moment of about one Bohr magneton. Atoms in which these moments do not cancel are the source of paramagnetism and ferromagnetism.\n\nThe same reasoning applies to any rotating charged body whose charge and mass are distributed in the same way: m = (Q/2M)L.\n\nDerivation — Orbital magnetic moment and angular momentum\n1. Period of the orbit T = 2πr/v, so the equivalent current I = e/T = ev/2πr.\n2. Magnetic moment μ_l = IA = (ev/2πr)·πr² = evr/2.\n3. Angular momentum L = m_e vr, so vr = L/m_e.\n4. μ_l = eL/2m_e; for L = h/2π this gives μ_B = eh/4πm_e.\nResult: μ_l = (e/2m_e)L; μ_B = eh/4πm_e ≈ 9.27 × 10⁻²⁴ A m².",
      "points": [
        "I = ev/2πr; μ_l = evr/2.",
        "μ_l/L = e/2m_e (gyromagnetic ratio).",
        "Bohr magneton μ_B = eh/4πm_e = 9.27 × 10⁻²⁴ A m².",
        "μ⃗_l is opposite to L⃗ for an electron."
      ],
      "formulaRefs": [
        "f-orbital-moment"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "earth-magnetism",
      "heading": "The Earth's magnetic field",
      "body": "The Earth's field near its surface resembles that of a large dipole near its centre, tilted by about 11° to the rotation axis. Its magnitude is of the order of 4 × 10⁻⁵ T (0.4 G). The field is believed to come from electric currents in the molten iron outer core (the dynamo effect). Note that the Earth's geographic north is near a magnetic south pole of this dipole — that is why the north end of a compass points there.\n\nAt any place the field is described by three elements:\n\n- Declination D — the angle between the geographic meridian and the magnetic meridian (the vertical plane containing B⃗).\n- Dip (inclination) δ — the angle B⃗ makes with the horizontal.\n- Horizontal component B_H.\n\nWith B the total field:\n\n  B_H = B cos δ, B_V = B sin δ, tan δ = B_V/B_H, B = √(B_H² + B_V²).\n\nThe dip is 0° at the magnetic equator and 90° at the magnetic poles. A compass free to turn only horizontally responds to B_H alone; at the magnetic poles B_H = 0 and it does not settle.\n\nApparent dip. If a dip needle swings in a vertical plane at angle α to the magnetic meridian, it feels B_H cos α horizontally and the full B_V, so tan δ' = tan δ/cos α. In two perpendicular planes, cot²δ = cot²δ₁ + cot²δ₂.\n\n(This section is retained for exam practice; check it against the current syllabus, as it is not in the rationalised NCERT text.)",
      "points": [
        "Earth ≈ tilted dipole; B ~ 4 × 10⁻⁵ T.",
        "Elements: declination D, dip δ, horizontal component B_H.",
        "B_H = B cos δ; B_V = B sin δ; tan δ = B_V/B_H.",
        "δ = 0° at the magnetic equator, 90° at the poles.",
        "Apparent dip: tan δ' = tan δ/cos α; cot²δ = cot²δ₁ + cot²δ₂."
      ],
      "figures": [
        {
          "id": "fig-d05-earth-elements",
          "src": "/content/c12-magnetism-and-matter/D05-earth-elements.svg",
          "alt": "A vector diagram in the magnetic meridian. The Earth's field B points downward below the horizontal at the angle of dip δ. Its horizontal component B_H points along the horizontal and its vertical component B_V points straight down.",
          "provenance": {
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
        "f-earth-elements"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "magnetisation",
      "heading": "Magnetisation and magnetic intensity",
      "body": "When a material is placed in a magnetic field, its atomic dipoles respond and the material acquires a net magnetic moment.\n\nMagnetisation M⃗ is the net magnetic moment per unit volume:\n\n  M = m_net/V (unit A m⁻¹).\n\nConsider a long solenoid (n turns per metre, current I) filled with a material. The field inside is the sum of the solenoid's own field and the field of the magnetised material:\n\n  B = μ₀nI + μ₀M.\n\nThe part due to the free current is written μ₀H, where H = nI is the magnetic intensity (unit A m⁻¹). So in general\n\n  B⃗ = μ₀(H⃗ + M⃗).\n\nFor most materials M is proportional to H:\n\n  M = χH,\n\nwhere χ (dimensionless) is the magnetic susceptibility. Then B = μ₀(1 + χ)H = μ₀μ_r H = μH, with\n\n  μ_r = 1 + χ (relative permeability), μ = μ₀μ_r (permeability).\n\nA solenoid filled with the material therefore has B = μ₀μ_r nI.\n\nMaterial · χ · μ_r\nDiamagnetic · small, negative (≈ −10⁻⁵) · slightly less than 1\nParamagnetic · small, positive (≈ 10⁻⁵–10⁻³) · slightly more than 1\nFerromagnetic · large, positive (10²–10⁵) · ≫ 1\n\nDerivation — Field in a material-filled solenoid\n1. Empty solenoid: B₀ = μ₀nI, written μ₀H with H = nI.\n2. The magnetised core is equivalent to an extra surface current per unit length equal to M, adding μ₀M.\n3. B = μ₀(H + M) = μ₀(H + χH) = μ₀(1 + χ)H.\n4. With μ_r = 1 + χ: B = μ₀μ_r nI.\nResult: B = μ₀(H + M) = μ₀μ_r H; μ_r = 1 + χ.",
      "points": [
        "M = magnetic moment per unit volume (A m⁻¹).",
        "H = nI for a solenoid (A m⁻¹).",
        "B = μ₀(H + M); M = χH.",
        "μ_r = 1 + χ; μ = μ₀μ_r; filled solenoid B = μ₀μ_r nI."
      ],
      "formulaRefs": [
        "f-magnetisation",
        "f-susceptibility"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dia-para",
      "heading": "Diamagnetism and paramagnetism",
      "body": "Diamagnetic materials (bismuth, copper, water, nitrogen, most organic compounds) have atoms with no net permanent moment. An applied field slightly changes the electrons' orbital motion and induces a small moment opposite to the field (a Lenz's-law effect). So χ is small and negative, the field inside is slightly weakened (field lines are pushed out), and a diamagnetic sample is pushed from stronger to weaker field regions. Diamagnetism is present in all materials and hardly depends on temperature.\n\nA superconductor below its critical temperature expels the field completely (the Meissner effect): χ = −1, μ_r = 0. It is a perfect diamagnet — the basis of magnetic levitation.\n\nParamagnetic materials (aluminium, sodium, oxygen, platinum, many salts of transition metals) have atoms with a permanent moment. Without a field these point randomly. A field partly aligns them, so χ is small and positive, the field inside is slightly strengthened, and a sample is pulled towards stronger field regions.\n\nThermal agitation fights the alignment, so the magnetisation falls as temperature rises. For weak fields, Curie's law holds:\n\n  χ = C μ₀/T (often written M = C B₀/T),\n\nwhere C is the Curie constant and T the absolute temperature. At very low temperature and strong field the moments can align almost completely, and M reaches a saturation value.\n\nBehaviour · Diamagnetic · Paramagnetic\nχ · small, negative · small, positive\nResponse to non-uniform field · moves to weaker field · moves to stronger field\nRod between pole pieces · sets perpendicular to B⃗ · sets along B⃗\nTemperature · nearly independent · χ ∝ 1/T",
      "points": [
        "Diamagnetic: χ < 0, small; repelled; T-independent.",
        "Superconductor: perfect diamagnet, χ = −1.",
        "Paramagnetic: χ > 0, small; attracted; permanent atomic moments.",
        "Curie's law: χ ∝ 1/T.",
        "In a field, a para rod sets along B⃗, a dia rod across it."
      ],
      "figures": [
        {
          "id": "fig-d06-materials-in-field",
          "src": "/content/c12-magnetism-and-matter/D06-materials-in-field.svg",
          "alt": "Two panels. Left: a diamagnetic sphere in a uniform field; the field lines bend away from it and the few that pass through are spread further apart, showing the field inside is weakened. Right: a paramagnetic sphere; the field lines bend towards it and more pass through it, showing the field inside is strengthened.",
          "provenance": {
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
        "f-curie"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "ferromagnetism",
      "heading": "Ferromagnetism",
      "body": "In ferromagnetic materials (iron, cobalt, nickel, gadolinium and many alloys) neighbouring atomic moments interact strongly and line up with each other spontaneously over regions called domains, typically 10⁻⁶–10⁻⁴ m across, each containing perhaps 10¹⁷ atoms. Each domain is magnetised to saturation, but in an unmagnetised sample the domains point in different directions and cancel.\n\nAn applied field magnetises the sample in two ways:\n\n1. Domains already aligned roughly along B⃗ grow at the expense of the others (domain walls move).\n2. At higher fields, the moments of whole domains rotate towards B⃗.\n\nThe result is a very large magnetisation: χ of hundreds to many thousands, so field lines crowd strongly into the material.\n\nCurie temperature. Heating disrupts the alignment. Above the Curie temperature T_C the material becomes paramagnetic, with\n\n  χ = C/(T − T_C) (T > T_C).\n\nT_C is 1043 K for iron, 1394 K for cobalt and 631 K for nickel.\n\nFerromagnets are classified as soft (easily magnetised and demagnetised — soft iron) or hard (keep their magnetisation — alnico, some steels, neodymium alloys). The next section explains this difference.",
      "points": [
        "Ferromagnets: spontaneous alignment in domains.",
        "Magnetising: domain-wall motion, then domain rotation.",
        "χ ≫ 1 (10²–10⁵).",
        "Above T_C: paramagnetic, χ = C/(T − T_C).",
        "Soft vs hard ferromagnets."
      ],
      "figures": [
        {
          "id": "fig-d07-domains",
          "src": "/content/c12-magnetism-and-matter/D07-domains.svg",
          "alt": "Two panels of a ferromagnetic sample divided into nine domains. Left, with no applied field, the arrows showing each domain's magnetisation point in different directions, so the sample has almost no net moment. Right, in a strong applied field pointing right, all the domain arrows point right.",
          "provenance": {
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
      "id": "hysteresis",
      "heading": "Hysteresis",
      "body": "For a ferromagnet, B is not a single-valued function of H; it depends on the sample's history. Starting from an unmagnetised sample:\n\n1. As H increases, B rises along the initial magnetisation curve to saturation.\n2. When H is reduced to zero, B does not return to zero; the remaining field is the retentivity (remanence) B_r.\n3. A reverse field is needed to bring B to zero; its magnitude is the coercivity H_c.\n4. Carrying H to the reverse saturation and back traces a closed hysteresis loop.\n\nThe area of the loop equals the energy dissipated (as heat) per unit volume in each cycle of magnetisation.\n\nChoosing materials.\n\nUse · Requirement · Material\nPermanent magnet · high retentivity, high coercivity · hard steel, alnico, NdFeB\nElectromagnet core · high permeability, low retentivity · soft iron\nTransformer / motor core · high permeability, small loop area (low loss), high resistivity · soft iron, silicon steel, ferrites\n\nSoft iron has a narrow, tall loop; hard magnetic materials have a broad loop.",
      "points": [
        "Hysteresis: B lags H; depends on history.",
        "Retentivity B_r at H = 0; coercivity H_c at B = 0.",
        "Loop area = energy lost per unit volume per cycle.",
        "Permanent magnet: high B_r and H_c.",
        "Cores: high μ, low loss — soft iron."
      ],
      "figures": [
        {
          "id": "fig-d08-hysteresis",
          "src": "/content/c12-magnetism-and-matter/D08-hysteresis.svg",
          "alt": "A graph of B against H. A dashed initial curve rises from the origin to saturation. The closed loop then has an upper branch, traced as H decreases, that crosses the B-axis at the retentivity B_r and the H-axis at −H_c, and a lower branch, traced as H increases, crossing at −B_r and +H_c.",
          "provenance": {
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
    }
  ],
  "shortNotes": [
    {
      "id": "sn-001",
      "text": "Field lines: out of N, into S, S → N inside the magnet — closed loops.",
      "ref": "bar-magnet",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Bar magnet ≡ solenoid; m = NIA (A m²).",
      "ref": "bar-magnet",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Axial field μ₀2m/4πr³; equatorial μ₀m/4πr³ (opposite to m⃗).",
      "ref": "dipole-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Analogy: p → m, 1/ε₀ → μ₀.",
      "ref": "dipole-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "τ = mB sin θ; U = −mB cos θ; zero net force in a uniform field.",
      "ref": "dipole-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Work θ₁ → θ₂ = mB(cos θ₁ − cos θ₂); stable → unstable = 2mB.",
      "ref": "dipole-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Oscillating magnet: T = 2π√(I/mB).",
      "ref": "dipole-in-field",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "∮B⃗·dA⃗ = 0: no magnetic monopoles.",
      "ref": "gauss-magnetism",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "μ_l = (e/2mₑ)L; μ_B = 9.27 × 10⁻²⁴ A m².",
      "ref": "orbital-moment",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "B_H = B cos δ; tan δ = B_V/B_H.",
      "ref": "earth-magnetism",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "B = μ₀(H + M); M = χH; μ_r = 1 + χ.",
      "ref": "magnetisation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Filled solenoid: B = μ₀μ_r nI.",
      "ref": "magnetisation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Diamagnetic: χ small, negative; superconductor χ = −1.",
      "ref": "dia-para",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Paramagnetic: χ small, positive; Curie's law χ ∝ 1/T.",
      "ref": "dia-para",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ferromagnetic: domains; χ ≫ 1; paramagnetic above T_C.",
      "ref": "ferromagnetism",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hysteresis: retentivity, coercivity; loop area = loss per cycle.",
      "ref": "hysteresis",
      "provenance": {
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
      "id": "f-bar-moment",
      "label": "Magnetic moment of a magnet or solenoid",
      "expression": "m = NIA; pole model m = q_m(2l)",
      "variables": [
        {
          "symbol": "m",
          "name": "magnetic moment",
          "unit": "A m²",
          "dimension": "[A L2]"
        },
        {
          "symbol": "N",
          "name": "number of turns",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "A",
          "name": "cross-sectional area",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "direction S → N inside the magnet"
      ],
      "derivedFrom": "Equivalent solenoid",
      "commonMistakes": [
        "thinking a pole can be isolated"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dipole-field",
      "label": "Field of a magnetic dipole",
      "expression": "axial B = (μ₀/4π)(2m/r³); equatorial B = (μ₀/4π)(m/r³); general (μ₀m/4πr³)√(1 + 3cos²θ)",
      "variables": [
        {
          "symbol": "r",
          "name": "distance from the centre",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "θ",
          "name": "angle from the axis",
          "unit": "rad",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "r ≫ size of the magnet"
      ],
      "derivedFrom": "Pole model or far field of a loop",
      "commonMistakes": [
        "using 1/r² dependence"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dipole-torque",
      "label": "Torque and energy of a dipole",
      "expression": "τ = mB sin θ; U = −mB cos θ; W(θ₁ → θ₂) = mB(cos θ₁ − cos θ₂)",
      "variables": [
        {
          "symbol": "τ",
          "name": "torque",
          "unit": "N m",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "U",
          "name": "potential energy",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        },
        {
          "symbol": "B",
          "name": "magnetic field",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        }
      ],
      "conditions": [
        "uniform field"
      ],
      "derivedFrom": "τ⃗ = m⃗ × B⃗; U = −∫τ dθ",
      "commonMistakes": [
        "writing U = −mB sin θ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dipole-oscillation",
      "label": "Oscillating magnet",
      "expression": "T = 2π√(I/mB)",
      "variables": [
        {
          "symbol": "I",
          "name": "moment of inertia",
          "unit": "kg m²",
          "dimension": "[M L2]"
        },
        {
          "symbol": "T",
          "name": "period",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "small oscillations"
      ],
      "derivedFrom": "Iθ̈ = −mBθ",
      "commonMistakes": [
        "using T ∝ B instead of T ∝ 1/√B"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-gauss-magnetism",
      "label": "Gauss's law for magnetism",
      "expression": "∮B⃗·dA⃗ = 0",
      "variables": [
        {
          "symbol": "dA⃗",
          "name": "outward area element",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "any closed surface"
      ],
      "derivedFrom": "Observation: no isolated poles",
      "commonMistakes": [
        "confusing it with ∮B⃗·dl⃗ = μ₀I"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-orbital-moment",
      "label": "Orbital magnetic moment",
      "expression": "μ_l = evr/2 = (e/2mₑ)L; μ_B = eh/4πmₑ ≈ 9.27 × 10⁻²⁴ A m²",
      "variables": [
        {
          "symbol": "L",
          "name": "orbital angular momentum",
          "unit": "kg m² s⁻¹",
          "dimension": "[M L2 T-1]"
        },
        {
          "symbol": "μ_B",
          "name": "Bohr magneton",
          "unit": "A m²",
          "dimension": "[A L2]"
        }
      ],
      "conditions": [
        "circular orbit"
      ],
      "derivedFrom": "I = ev/2πr; μ = IA",
      "commonMistakes": [
        "taking μ⃗ parallel to L⃗ for an electron"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-earth-elements",
      "label": "Elements of the Earth's field",
      "expression": "B_H = B cos δ; B_V = B sin δ; tan δ = B_V/B_H; apparent dip tan δ' = tan δ/cos α",
      "variables": [
        {
          "symbol": "δ",
          "name": "angle of dip",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "B_H",
          "name": "horizontal component",
          "unit": "T",
          "dimension": "[M T-2 A-1]"
        }
      ],
      "conditions": [
        "at a given place"
      ],
      "derivedFrom": "Resolving B⃗",
      "commonMistakes": [
        "using sin δ for B_H"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-magnetisation",
      "label": "Magnetisation and intensity",
      "expression": "M = m_net/V; H = nI; B = μ₀(H + M)",
      "variables": [
        {
          "symbol": "M",
          "name": "magnetisation",
          "unit": "A m⁻¹",
          "dimension": "[A L-1]"
        },
        {
          "symbol": "H",
          "name": "magnetic intensity",
          "unit": "A m⁻¹",
          "dimension": "[A L-1]"
        },
        {
          "symbol": "V",
          "name": "volume",
          "unit": "m³",
          "dimension": "[L3]"
        }
      ],
      "conditions": [
        "uniform magnetisation"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "giving H the unit tesla"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-susceptibility",
      "label": "Susceptibility and permeability",
      "expression": "M = χH; μ_r = 1 + χ; μ = μ₀μ_r; filled solenoid B = μ₀μ_r nI",
      "variables": [
        {
          "symbol": "χ",
          "name": "susceptibility",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "μ_r",
          "name": "relative permeability",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "n",
          "name": "turns per metre",
          "unit": "m⁻¹",
          "dimension": "[L-1]"
        }
      ],
      "conditions": [
        "linear material"
      ],
      "derivedFrom": "B = μ₀(H + χH)",
      "commonMistakes": [
        "writing μ_r = χ"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-curie",
      "label": "Curie's law",
      "expression": "paramagnet χ = Cμ₀/T; ferromagnet above T_C: χ = C/(T − T_C)",
      "variables": [
        {
          "symbol": "T",
          "name": "absolute temperature",
          "unit": "K",
          "dimension": "[K]"
        },
        {
          "symbol": "T_C",
          "name": "Curie temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "weak fields; T in kelvin"
      ],
      "derivedFrom": "Thermal competition with alignment",
      "commonMistakes": [
        "using °C instead of K"
      ],
      "provenance": {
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
      "id": "g-dipole",
      "title": "G1 — Magnetic dipoles",
      "formulaIds": [
        "f-bar-moment",
        "f-dipole-field",
        "f-dipole-torque",
        "f-dipole-oscillation",
        "f-gauss-magnetism"
      ]
    },
    {
      "id": "g-atomic",
      "title": "G2 — Atomic moments and the Earth's field",
      "formulaIds": [
        "f-orbital-moment",
        "f-earth-elements"
      ]
    },
    {
      "id": "g-materials",
      "title": "G3 — Magnetic materials",
      "formulaIds": [
        "f-magnetisation",
        "f-susceptibility",
        "f-curie"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-bar-moment",
    "f-dipole-field",
    "f-dipole-torque",
    "f-dipole-oscillation",
    "f-gauss-magnetism",
    "f-magnetisation",
    "f-susceptibility",
    "f-curie"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A solenoid of 200 turns and cross-section 1 cm² carries 2 A. Find its magnetic moment.",
      "steps": [
        "Given: N = 200; A = 1 × 10⁻⁴ m²; I = 2 A",
        "Required: m",
        "Principle: m = NIA. — A solenoid is a stack of N identical loops.",
        "m = 200 × 2 × 1 × 10⁻⁴.",
        "m = 0.04 A m², along the axis.",
        "Alternative: A bar magnet of the same size with this moment would behave identically far away.",
        "Trap: Leaving the area in cm²."
      ],
      "answer": "0.04 A m²",
      "answerUnit": "A m²",
      "formulaRefs": [
        "f-bar-moment"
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
      "problem": "A short bar magnet has moment 2 A m². Find the field on its axis 10 cm from its centre.",
      "steps": [
        "Given: m = 2 A m²; r = 0.1 m",
        "Required: B",
        "Principle: B = (μ₀/4π)(2m/r³). — Axial point of a short dipole.",
        "r³ = 10⁻³ m³.",
        "B = 10⁻⁷ × 2 × 2/10⁻³ = 4 × 10⁻⁴ T, along m⃗.",
        "Alternative: On the equatorial line at the same distance the field would be 2 × 10⁻⁴ T, opposite to m⃗.",
        "Trap: Using 1/r² instead of 1/r³."
      ],
      "answer": "4 × 10⁻⁴ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-dipole-field"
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
      "problem": "Find the field at a point on the equatorial line of a short magnet of moment 4 A m², 20 cm from its centre.",
      "steps": [
        "Given: m = 4 A m²; r = 0.2 m",
        "Required: B",
        "Principle: B = (μ₀/4π)(m/r³). — Equatorial point of a short dipole.",
        "r³ = 8 × 10⁻³ m³.",
        "B = 10⁻⁷ × 4/(8 × 10⁻³) = 5 × 10⁻⁵ T, directed opposite to m⃗.",
        "Alternative: Doubling r reduces the field by a factor of 8.",
        "Trap: Pointing the equatorial field along m⃗."
      ],
      "answer": "5 × 10⁻⁵ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-dipole-field"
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
      "problem": "A magnet of moment 0.5 A m² makes 30° with a uniform field of 0.2 T. Find the torque on it.",
      "steps": [
        "Given: m = 0.5 A m²; B = 0.2 T; θ = 30°",
        "Required: τ",
        "Principle: τ = mB sin θ. — A dipole in a uniform field.",
        "sin 30° = 0.5.",
        "τ = 0.5 × 0.2 × 0.5 = 0.05 N m.",
        "Alternative: The largest possible torque, at 90°, would be 0.1 N m.",
        "Trap: Using cos θ."
      ],
      "answer": "0.05 N m",
      "answerUnit": "N m",
      "formulaRefs": [
        "f-dipole-torque"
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
      "problem": "A magnet of moment 2 A m² is aligned with a field of 0.1 T. How much work is needed to turn it through 60°?",
      "steps": [
        "Given: m = 2 A m²; B = 0.1 T; θ: 0° → 60°",
        "Required: W",
        "Principle: W = mB(cos θ₁ − cos θ₂). — The work done equals the rise in potential energy −mB cos θ.",
        "cos 0° − cos 60° = 1 − 0.5 = 0.5.",
        "W = 2 × 0.1 × 0.5 = 0.1 J.",
        "Alternative: Turning it all the way to 180° would need 2mB = 0.4 J.",
        "Trap: Using sin 60° in place of the change in cos θ."
      ],
      "answer": "0.1 J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-dipole-torque"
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
      "problem": "A magnet of moment of inertia 6 × 10⁻⁶ kg m² and magnetic moment 0.3 A m² oscillates in a horizontal field of 4 × 10⁻⁵ T. Find its period.",
      "steps": [
        "Given: I = 6 × 10⁻⁶ kg m²; m = 0.3 A m²; B = 4 × 10⁻⁵ T",
        "Required: T",
        "Principle: T = 2π√(I/mB). — Small angular oscillations are simple harmonic.",
        "mB = 0.3 × 4 × 10⁻⁵ = 1.2 × 10⁻⁵ N m.",
        "I/mB = 6 × 10⁻⁶/1.2 × 10⁻⁵ = 0.5 s².",
        "T = 2π√0.5 ≈ 4.44 s.",
        "Alternative: In a field four times stronger the period would halve to 2.22 s.",
        "Trap: Forgetting the square root."
      ],
      "answer": "4.44 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-dipole-oscillation"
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
      "problem": "A magnet oscillates with period 2 s in the Earth's horizontal field of 3 × 10⁻⁵ T. When a second field is added along the same direction, the period becomes 1 s. Find the added field.",
      "steps": [
        "Given: T₁ = 2 s; T₂ = 1 s; B_H = 3 × 10⁻⁵ T",
        "Required: B_added",
        "Principle: For the same magnet, B ∝ 1/T². — T = 2π√(I/mB) with I and m unchanged.",
        "B_total/B_H = (T₁/T₂)² = 4, so B_total = 1.2 × 10⁻⁴ T.",
        "B_added = 1.2 × 10⁻⁴ − 3 × 10⁻⁵ = 9 × 10⁻⁵ T.",
        "Alternative: If the added field opposed B_H, the period would increase instead.",
        "Trap: Answering the total field, 1.2 × 10⁻⁴ T."
      ],
      "answer": "9 × 10⁻⁵ T",
      "answerUnit": "T",
      "formulaRefs": [
        "f-dipole-oscillation"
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
      "problem": "An electron moves at 2.2 × 10⁶ m s⁻¹ on a circular orbit of radius 0.53 × 10⁻¹⁰ m. Find its orbital magnetic moment.",
      "steps": [
        "Given: v = 2.2 × 10⁶ m s⁻¹; r = 0.53 × 10⁻¹⁰ m",
        "Required: μ_l",
        "Principle: μ_l = evr/2. — The orbiting charge is a current loop of area πr².",
        "evr = 1.6 × 10⁻¹⁹ × 2.2 × 10⁶ × 0.53 × 10⁻¹⁰ = 1.87 × 10⁻²³.",
        "μ_l = 1.87 × 10⁻²³/2 ≈ 9.33 × 10⁻²⁴ A m².",
        "Alternative: This is very close to one Bohr magneton, as expected for the ground state of hydrogen.",
        "Trap: Forgetting the factor ½."
      ],
      "answer": "9.33 × 10⁻²⁴ A m²",
      "answerUnit": "A m²",
      "formulaRefs": [
        "f-orbital-moment"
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
      "problem": "A thin ring of radius 5 cm carries a charge of 4 μC spread uniformly. It spins about its axis at 50 revolutions per second. Find its magnetic moment.",
      "steps": [
        "Given: Q = 4 × 10⁻⁶ C; R = 0.05 m; f = 50 s⁻¹",
        "Required: m",
        "Principle: The spinning ring is a current I = Qf; m = IπR². — All of the charge passes any point once per revolution.",
        "I = Qf = 4 × 10⁻⁶ × 50 = 2 × 10⁻⁴ A.",
        "m = 2 × 10⁻⁴ × π × (0.05)² ≈ 1.57 × 10⁻⁶ A m².",
        "Alternative: Equivalently m = QωR²/2 with ω = 100π rad s⁻¹.",
        "Trap: Using ω in place of f when writing I = Qf."
      ],
      "answer": "1.57 × 10⁻⁶ A m²",
      "answerUnit": "A m²",
      "formulaRefs": [
        "f-orbital-moment",
        "f-bar-moment"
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
      "level": "board",
      "problem": "At a place the horizontal component of the Earth's field is 3 × 10⁻⁵ T and the dip is 60°. Find the total field and its vertical component.",
      "steps": [
        "Given: B_H = 3 × 10⁻⁵ T; δ = 60°",
        "Required: B, B_V",
        "Principle: B_H = B cos δ; B_V = B_H tan δ. — Resolve B⃗ in the magnetic meridian.",
        "B = B_H/cos 60° = 6 × 10⁻⁵ T.",
        "B_V = B_H tan 60° = 3 × 10⁻⁵ × 1.732 ≈ 5.2 × 10⁻⁵ T.",
        "Alternative: Check: √(B_H² + B_V²) = √(9 + 27) × 10⁻⁵ = 6 × 10⁻⁵ T.",
        "Trap: Writing B = B_H cos δ."
      ],
      "answer": "6 × 10⁻⁵ T (B_V ≈ 5.2 × 10⁻⁵ T)",
      "answerUnit": "T",
      "formulaRefs": [
        "f-earth-elements"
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
      "problem": "The true dip at a place is 45°. A dip circle is set in a vertical plane at 60° to the magnetic meridian. What dip does it show?",
      "steps": [
        "Given: δ = 45°; α = 60°",
        "Required: δ'",
        "Principle: tan δ' = tan δ/cos α. — In the turned plane only B_H cos α acts horizontally, while B_V is unchanged.",
        "tan δ' = 1/cos 60° = 2.",
        "δ' = tan⁻¹ 2 ≈ 63.4°.",
        "Alternative: In the plane perpendicular to the meridian the needle would stand vertical (δ' = 90°).",
        "Trap: Multiplying by cos α instead of dividing."
      ],
      "answer": "63.4°",
      "answerUnit": "degree",
      "formulaRefs": [
        "f-earth-elements"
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
      "problem": "An iron bar of volume 5 cm³ has a magnetic moment of 2.5 A m². Find its magnetisation.",
      "steps": [
        "Given: m = 2.5 A m²; V = 5 × 10⁻⁶ m³",
        "Required: M",
        "Principle: M = m/V. — Magnetisation is the moment per unit volume.",
        "M = 2.5/(5 × 10⁻⁶).",
        "M = 5 × 10⁵ A m⁻¹.",
        "Alternative: μ₀M = 0.63 T: the bar's own contribution to B inside it.",
        "Trap: Leaving the volume in cm³."
      ],
      "answer": "5 × 10⁵ A m⁻¹",
      "answerUnit": "A m⁻¹",
      "formulaRefs": [
        "f-magnetisation"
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
      "problem": "A long solenoid with 1000 turns per metre carries 2 A. Its core has relative permeability 500. Find H and B inside the core.",
      "steps": [
        "Given: n = 1000 m⁻¹; I = 2 A; μ_r = 500",
        "Required: H, B",
        "Principle: H = nI; B = μ₀μ_r H. — H depends only on the free current; the core multiplies B by μ_r.",
        "H = 1000 × 2 = 2000 A m⁻¹.",
        "B = 4π × 10⁻⁷ × 500 × 2000 ≈ 1.26 T.",
        "M = (μ_r − 1)H = 499 × 2000 ≈ 1.0 × 10⁶ A m⁻¹.",
        "Alternative: Without the core B would be only 2.5 × 10⁻³ T.",
        "Trap: Multiplying H by μ_r as well."
      ],
      "answer": "1.26 T (H = 2000 A m⁻¹)",
      "answerUnit": "T",
      "formulaRefs": [
        "f-susceptibility",
        "f-magnetisation"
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
      "problem": "A paramagnetic sample with susceptibility 2.3 × 10⁻⁵ is placed where H = 1 × 10⁵ A m⁻¹. Find its magnetisation and relative permeability.",
      "steps": [
        "Given: χ = 2.3 × 10⁻⁵; H = 1 × 10⁵ A m⁻¹",
        "Required: M, μ_r",
        "Principle: M = χH; μ_r = 1 + χ. — A linear magnetic material.",
        "M = 2.3 × 10⁻⁵ × 10⁵ = 2.3 A m⁻¹.",
        "μ_r = 1 + 2.3 × 10⁻⁵ = 1.000023.",
        "Alternative: The field inside is only 0.0023% greater than it would be in a vacuum.",
        "Trap: Writing μ_r = χ."
      ],
      "answer": "2.3 A m⁻¹ (μ_r = 1.000023)",
      "answerUnit": "A m⁻¹",
      "formulaRefs": [
        "f-susceptibility"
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
      "problem": "A paramagnetic salt has susceptibility 2.8 × 10⁻⁴ at 300 K. Find its susceptibility at 200 K.",
      "steps": [
        "Given: χ₁ = 2.8 × 10⁻⁴; T₁ = 300 K; T₂ = 200 K",
        "Required: χ₂",
        "Principle: χ ∝ 1/T. — Curie's law for a paramagnet.",
        "χ₂ = χ₁T₁/T₂.",
        "χ₂ = 2.8 × 10⁻⁴ × 300/200 = 4.2 × 10⁻⁴.",
        "Alternative: The product χT = 0.084 K stays constant.",
        "Trap: Using temperatures in °C."
      ],
      "answer": "4.2 × 10⁻⁴",
      "answerUnit": "—",
      "formulaRefs": [
        "f-curie"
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
      "problem": "Iron (T_C = 1043 K) has susceptibility 0.01 at 1100 K. Find its susceptibility at 1200 K.",
      "steps": [
        "Given: T_C = 1043 K; χ = 0.01 at 1100 K",
        "Required: χ at 1200 K",
        "Principle: Above T_C, χ = C/(T − T_C). — Iron is paramagnetic above its Curie temperature.",
        "C = 0.01 × (1100 − 1043) = 0.57 K.",
        "χ = 0.57/(1200 − 1043) = 0.57/157 ≈ 3.63 × 10⁻³.",
        "Alternative: Using the plain Curie law (χ ∝ 1/T) would give 9.2 × 10⁻³ — far too large.",
        "Trap: Applying χ ∝ 1/T to a ferromagnet above T_C."
      ],
      "answer": "3.63 × 10⁻³",
      "answerUnit": "—",
      "formulaRefs": [
        "f-curie"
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
      "problem": "A short magnet of moment 2.8 A m² lies in the magnetic meridian with its N end pointing geographic north. B_H = 3.5 × 10⁻⁵ T. Find the distance of the neutral points from its centre. Where would they be if the magnet were reversed?",
      "steps": [
        "Given: m = 2.8 A m²; B_H = 3.5 × 10⁻⁵ T",
        "Required: r",
        "Principle: At a neutral point the magnet's field cancels B_H. — With N to the north, the equatorial field points south, opposite to B_H.",
        "On the equatorial line: (μ₀/4π)m/r³ = B_H ⇒ r³ = 10⁻⁷ × 2.8/3.5 × 10⁻⁵ = 8 × 10⁻³ m³.",
        "r = 0.2 m = 20 cm, on both sides along the east–west line.",
        "Reversed (N to the south), the axial field opposes B_H: r³ = 2 × 10⁻⁷ × 2.8/3.5 × 10⁻⁵ = 0.016 m³, so r ≈ 25.2 cm along the axis.",
        "Alternative: The ratio of the two distances is 2^(1/3) ≈ 1.26, because the axial field is twice the equatorial field.",
        "Trap: Placing the neutral points on the axis when N points north."
      ],
      "answer": "20 cm (25.2 cm on the axis if reversed)",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-dipole-field",
        "f-earth-elements"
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
      "question": "The SI unit of magnetic moment is",
      "options": [
        "A m²",
        "A m⁻¹",
        "T m²",
        "Wb m"
      ],
      "correctIndex": 0,
      "solution": "m = NIA has unit ampere × square metre, A m² (equivalently J T⁻¹). A m⁻¹ is the unit of M and H; T m² is the unit of flux.",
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
      "question": "Inside a bar magnet, the magnetic field lines run",
      "options": [
        "perpendicular to the length of the magnet",
        "from the S end to the N end",
        "from the N end to the S end",
        "nowhere — the field inside is zero"
      ],
      "correctIndex": 1,
      "solution": "Field lines are closed loops: they leave N, return to S outside, and complete the loop inside the magnet from S to N.",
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
      "question": "A short magnet has moment 1 A m². The field on its axis 20 cm from its centre is",
      "options": [
        "5 × 10⁻⁵ T",
        "2.5 × 10⁻⁴ T",
        "2.5 × 10⁻⁵ T",
        "1.25 × 10⁻⁵ T"
      ],
      "correctIndex": 2,
      "solution": "B = (μ₀/4π)(2m/r³) = 10⁻⁷ × 2/(8 × 10⁻³) = 2.5 × 10⁻⁵ T.",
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
      "question": "Assertion (A): Magnetic field lines always form closed loops.\n\nReason (R): Isolated magnetic poles do not exist, so the net magnetic flux through any closed surface is zero.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Lines could start or end only on magnetic charges. ∮B⃗·dA⃗ = 0 says there are none, so every line that leaves a region also returns to it. Both true; the reason explains the assertion.",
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
      "question": "A magnet of moment 0.8 A m² makes 30° with a uniform field of 0.5 T. The torque on it is",
      "options": [
        "0.2 N m",
        "0.4 N m",
        "0.35 N m",
        "0.1 N m"
      ],
      "correctIndex": 0,
      "solution": "τ = mB sin θ = 0.8 × 0.5 × 0.5 = 0.2 N m.",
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
      "question": "At equal distances from a short magnet, the ratio of the axial field to the equatorial field is",
      "options": [
        "4 : 1",
        "2 : 1",
        "1 : 2",
        "1 : 1"
      ],
      "correctIndex": 1,
      "solution": "B_axial = μ₀2m/4πr³ and B_eq = μ₀m/4πr³, so the ratio is 2 : 1.",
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
      "question": "A magnet of moment 2 A m² lies along a field of 0.3 T. The work needed to turn it until it is perpendicular to the field is",
      "options": [
        "0.3 J",
        "zero",
        "0.6 J",
        "1.2 J"
      ],
      "correctIndex": 2,
      "solution": "W = mB(cos 0° − cos 90°) = 2 × 0.3 × 1 = 0.6 J.",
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
      "question": "The magnetic susceptibility of a diamagnetic material is",
      "options": [
        "small and positive",
        "large and positive",
        "exactly zero",
        "small and negative"
      ],
      "correctIndex": 3,
      "solution": "The induced moments oppose the applied field, so M is opposite to H: χ is negative, typically about −10⁻⁵.",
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
      "question": "A paramagnetic sample has susceptibility 6 × 10⁻⁴ at 300 K. At 150 K its susceptibility is",
      "options": [
        "6 × 10⁻⁴",
        "2.4 × 10⁻³",
        "1.2 × 10⁻³",
        "3 × 10⁻⁴"
      ],
      "correctIndex": 2,
      "solution": "Curie's law: χ ∝ 1/T. Halving T doubles χ: 1.2 × 10⁻³.",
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
      "question": "A material for a permanent magnet should have",
      "options": [
        "low retentivity and high permeability",
        "high retentivity and high coercivity",
        "high retentivity and low coercivity",
        "low retentivity and low coercivity"
      ],
      "correctIndex": 1,
      "solution": "It must keep a strong magnetisation (high retentivity) and resist being demagnetised by stray fields (high coercivity).",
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
      "question": "Statement I: A superconductor is a perfect diamagnet.\nStatement II: Diamagnetism depends strongly on temperature.",
      "options": [
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false"
      ],
      "correctIndex": 0,
      "solution": "A superconductor expels the field completely (χ = −1): I is true. Diamagnetism comes from induced orbital changes and is almost independent of temperature: II is false.",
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
      "question": "A material has susceptibility −2 × 10⁻⁵. Its relative permeability is",
      "options": [
        "1.00002",
        "−0.00002",
        "1",
        "0.99998"
      ],
      "correctIndex": 3,
      "solution": "μ_r = 1 + χ = 1 − 0.00002 = 0.99998, slightly less than 1 (diamagnetic).",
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
      "question": "A long solenoid with 500 turns per metre carries 1 A and has a core of relative permeability 800. The field in the core is about",
      "options": [
        "0.251 T",
        "1.01 T",
        "0.503 T",
        "6.28 × 10⁻⁴ T"
      ],
      "correctIndex": 2,
      "solution": "B = μ₀μ_r nI = 4π × 10⁻⁷ × 800 × 500 × 1 ≈ 0.503 T.",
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
      "question": "Assertion (A): A paramagnetic rod suspended freely between the poles of a strong magnet comes to rest along the field.\n\nReason (R): Paramagnetic materials have a small positive susceptibility, so their magnetisation is along the field.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With M along B, a paramagnet is pulled towards the strongest field, which lies along the line joining the pole pieces; the rod turns until its ends are nearest the poles, i.e. along the field. Both true; the reason explains the assertion.",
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
      "question": "Above its Curie temperature, a ferromagnetic material becomes",
      "options": [
        "paramagnetic",
        "diamagnetic",
        "a superconductor",
        "a stronger ferromagnet"
      ],
      "correctIndex": 0,
      "solution": "Thermal agitation destroys the alignment inside domains; the atoms keep their moments, so the material is paramagnetic with χ = C/(T − T_C).",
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
      "question": "Gauss's law for magnetism states that",
      "options": [
        "∮B⃗·dA⃗ = 0",
        "∮B⃗·dA⃗ = μ₀I",
        "∮B⃗·dl⃗ = 0",
        "∮E⃗·dA⃗ = 0"
      ],
      "correctIndex": 0,
      "solution": "The net magnetic flux through any closed surface is zero, because there are no magnetic monopoles.",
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
      "question": "Which of these is diamagnetic?",
      "options": [
        "iron",
        "nickel",
        "bismuth",
        "aluminium"
      ],
      "correctIndex": 2,
      "solution": "Bismuth is one of the most strongly diamagnetic elements. Aluminium is paramagnetic; iron and nickel are ferromagnetic.",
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
      "question": "Assertion (A): The orbital magnetic moment of an electron points opposite to its orbital angular momentum.\n\nReason (R): The electron carries a negative charge, so its conventional current circulates opposite to its motion.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "μ⃗_l = −(e/2mₑ)L⃗: the minus sign comes from the electron's negative charge. Both true; the reason explains the assertion.",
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
      "question": "The same magnet oscillates with period 2 s in field B₁ and 3 s in field B₂. The ratio B₁ : B₂ is",
      "options": [
        "3 : 2",
        "2 : 3",
        "9 : 4",
        "4 : 9"
      ],
      "correctIndex": 2,
      "solution": "T ∝ 1/√B, so B ∝ 1/T². B₁/B₂ = (T₂/T₁)² = (3/2)² = 9/4.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: The area of a hysteresis loop equals the energy lost per unit volume in one cycle of magnetisation.\nStatement II: Soft iron has a large coercivity.",
      "options": [
        "Both statements are true",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 3,
      "solution": "The loop area is the work per unit volume per cycle, dissipated as heat: I is true. Soft iron is easily demagnetised, so its coercivity is small: II is false.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A bar magnet of moment m is cut into two equal halves by a cut perpendicular to its length. The moment of each half is",
      "options": [
        "m/4",
        "m/2",
        "m",
        "2m"
      ],
      "correctIndex": 1,
      "solution": "Each half keeps the same cross-section and magnetisation but has half the volume (half the length), so its moment is m/2.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A bar magnet lies in the magnetic meridian with its N end pointing geographic north. Its neutral points lie",
      "options": [
        "on its equatorial line",
        "on its axis",
        "at its poles",
        "nowhere"
      ],
      "correctIndex": 0,
      "solution": "The equatorial field points opposite to m⃗, i.e. southward, and so can cancel the northward B_H. On the axis the magnet's field is northward and adds to B_H.",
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
      "number": 6,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): A diamagnetic sample is pushed out of the strong-field region between the poles of a magnet.\n\nReason (R): The moments induced in a diamagnetic material point opposite to the applied field.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With M⃗ opposite to B⃗, the energy −m⃗·B⃗ is positive and grows with B, so the sample moves to weaker field. Both true; the reason explains the assertion.",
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
    }
  ],
  "experiments": [],
  "revisionChecklist": [
    {
      "id": "rev-01",
      "text": "Bar magnet and field lines; equivalent solenoid.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Axial field of a dipole (derivation) and equatorial field.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Torque, energy and oscillation of a dipole (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gauss's law for magnetism.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Orbital magnetic moment and Bohr magneton (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Earth's elements; apparent dip.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "M, H, χ, μ_r; filled solenoid (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dia-, para- and ferromagnetism; Curie's law.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Hysteresis; choice of materials.",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11ThermalPropertiesOfMatter: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-thermal-properties-of-matter",
  "cls": "11",
  "slug": "thermal-properties-of-matter",
  "title": "Thermal Properties of Matter",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 10 Thermal Properties of Matter (rationalised)",
    "neetUnit": "Unit 7 Properties of Solids and Liquids (heat, temperature, thermal expansion, calorimetry, heat transfer)",
    "jeeMainUnit": "Unit 7 Properties of Solids and Liquids (heat, temperature, thermal expansion, calorimetry, heat transfer)",
    "jeeAdvancedArea": "Thermal Physics — thermal expansion, calorimetry, latent heat, conduction, Newton's law of cooling, black-body radiation (Wien, Stefan)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Heat is energy in transit because of a temperature difference. This chapter defines temperature and its scales, describes how solids, liquids and gases expand when heated (including the unusual behaviour of water), quantifies heat with specific heat capacity and latent heat, and applies energy conservation to mixtures (calorimetry). It closes with the three ways heat travels — conduction, convection and radiation — including thermal resistance, the Stefan–Boltzmann and Wien laws, and Newton's law of cooling.",
    "learningOutcomes": [
      "Relate the Celsius, Fahrenheit and Kelvin scales and describe gas thermometry.",
      "Calculate linear, area and volume expansion and relate their coefficients.",
      "Explain the anomalous expansion of water and its consequences.",
      "Use specific heat capacity and latent heat in calorimetry problems.",
      "Interpret heating curves and the effect of pressure on melting and boiling points.",
      "Calculate conductive heat flow using thermal conductivity and thermal resistance.",
      "Apply the Stefan–Boltzmann law, Wien's displacement law and Kirchhoff's law of radiation.",
      "Use Newton's law of cooling, in exact and average forms."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-temperature-expansion",
      "title": "Temperature and Expansion",
      "sectionIds": [
        "temperature-scales",
        "gas-thermometry",
        "thermal-expansion",
        "expansion-applications"
      ]
    },
    {
      "id": "part-calorimetry",
      "title": "Heat, Calorimetry and Change of State",
      "sectionIds": [
        "specific-heat",
        "calorimetry",
        "change-of-state"
      ]
    },
    {
      "id": "part-heat-transfer",
      "title": "Heat Transfer",
      "sectionIds": [
        "conduction",
        "thermal-resistance",
        "convection",
        "radiation",
        "newton-cooling"
      ]
    }
  ],
  "notes": [
    {
      "id": "temperature-scales",
      "heading": "Temperature and temperature scales",
      "body": "Temperature measures how hot or cold a body is; two bodies in thermal contact exchange heat until their temperatures are equal (thermal equilibrium). Heat is the energy transferred because of a temperature difference.\n\nA thermometer uses a property that varies with temperature (length of a liquid column, gas pressure, resistance). Scales are fixed by two reference points, traditionally the ice point and steam point of water at 1 atm:\n\n- Celsius: ice point 0 °C, steam point 100 °C (100 divisions).\n- Fahrenheit: ice point 32 °F, steam point 212 °F (180 divisions).\n- Kelvin: ice point 273.15 K, steam point 373.15 K (100 divisions).\n\nAny two scales are related linearly:\n\n  (t_C − 0)/100 = (t_F − 32)/180 = (T − 273.15)/100.\n\nSo t_F = (9/5)t_C + 32 and T = t_C + 273.15. A temperature difference of 1 °C equals 1 K and 1.8 °F. The Celsius and Fahrenheit readings coincide at −40 (−40 °C = −40 °F).\n\nFor any linear scale X with fixed points X_ice and X_steam: (X − X_ice)/(X_steam − X_ice) is the same for all scales.",
      "points": [
        "t_F = (9/5)t_C + 32; T = t_C + 273.15.",
        "ΔT of 1 K = 1 °C = 1.8 °F.",
        "−40 °C = −40 °F."
      ],
      "figures": [
        {
          "id": "fig-d01-scales",
          "src": "/content/c11-thermal-properties-of-matter/D01-scales.svg",
          "alt": "Three thermometers side by side. Celsius: ice point 0 °C, steam point 100 °C. Fahrenheit: ice point 32 °F, steam point 212 °F. Kelvin: ice point 273.15 K, steam point 373.15 K. Horizontal dashed lines join the ice points and the steam points, showing 100, 180 and 100 divisions between them.",
          "provenance": {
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
        "f-temperature-scales"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "gas-thermometry",
      "heading": "Ideal-gas thermometry and absolute zero",
      "body": "At low densities all gases obey pV = μRT (μ moles, R = 8.314 J mol⁻¹ K⁻¹). At constant volume, the pressure of a fixed mass of dilute gas varies linearly with temperature. Extrapolating the p–t graphs of different gases to zero pressure, all meet the temperature axis at −273.15 °C: absolute zero, the zero of the Kelvin (thermodynamic) scale.\n\nThe modern Kelvin scale takes absolute zero and the triple point of water (273.16 K, where ice, liquid water and vapour coexist) as its fixed points. A constant-volume gas thermometer then defines T = 273.16 K × (p/p_tr).\n\nThe ideal-gas law, and the meaning of temperature as average molecular kinetic energy, are developed in Chapter 13.",
      "points": [
        "pV = μRT; constant-volume p ∝ T.",
        "Absolute zero = −273.15 °C = 0 K.",
        "Triple point of water: 273.16 K."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "thermal-expansion",
      "heading": "Thermal expansion",
      "body": "Most substances expand when heated because their atoms vibrate with larger amplitude about positions that are, on average, slightly farther apart.\n\nLinear expansion. A rod of length L heated by ΔT lengthens by\n\n  ΔL = αLΔT,\n\nwhere α is the coefficient of linear expansion (K⁻¹). Typical values: steel 1.2 × 10⁻⁵ K⁻¹, aluminium 2.3 × 10⁻⁵ K⁻¹, glass ~10⁻⁵ K⁻¹, invar (a nickel–iron alloy) ~10⁻⁶ K⁻¹.\n\nArea and volume expansion. ΔA = βAΔT and ΔV = γVΔT. For an isotropic solid, β = 2α and γ = 3α (derivation below). A hole in a plate expands exactly as if it were filled with the plate material.\n\nLiquids have only volume expansion; their γ is usually much larger than that of solids (mercury 1.8 × 10⁻⁴ K⁻¹). In a container, the observed (apparent) expansion is γ_apparent = γ_liquid − γ_container.\n\nGases at constant pressure: γ = 1/T (from pV = μRT), about 3.7 × 10⁻³ K⁻¹ at 0 °C — far larger than for solids or liquids.\n\nDensity falls on heating: ρ′ ≈ ρ(1 − γΔT).\n\nDerivation — Relations among α, β and γ\n1. Take a cube of side L; heated by ΔT, each side becomes L(1 + αΔT).\n2. Volume: V′ = L³(1 + αΔT)³ = V(1 + 3αΔT + 3α²ΔT² + α³ΔT³).\n3. αΔT ≪ 1, so the squared and cubed terms are negligible: V′ ≈ V(1 + 3αΔT).\n4. Hence γ = 3α; the same argument for a square face gives β = 2α.\nResult: α : β : γ = 1 : 2 : 3.",
      "points": [
        "ΔL = αLΔT; ΔA = βAΔT; ΔV = γVΔT.",
        "β = 2α, γ = 3α (isotropic solids).",
        "Holes expand like the material around them.",
        "Liquid in a container: γ_app = γ_l − γ_c; ideal gas γ = 1/T."
      ],
      "formulaRefs": [
        "f-linear-expansion",
        "f-volume-expansion"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "expansion-applications",
      "heading": "Anomalous expansion of water and applications of expansion",
      "body": "Anomalous expansion of water. Between 0 °C and 4 °C water contracts on heating; its density is greatest at about 4 °C. Ice is also less dense than water. In winter, the surface water of a lake cools and sinks until the whole lake is at 4 °C; further cooling makes the surface layer lighter, so it stays on top and freezes. The ice insulates the water below, which remains at about 4 °C at the bottom, allowing aquatic life to survive.\n\nBimetallic strip. Two metals with different α (e.g. brass and steel) riveted together bend when heated, with the metal of larger α on the outside of the curve. Used in thermostats, fire alarms and dial thermometers.\n\nPendulum clocks. A pendulum's period T = 2π√(L/g) grows with L. A rise ΔT in temperature changes the period by ΔT_p/T_p = ½αΔT, so a clock with a metal pendulum loses time in summer: about ½αΔT × 86 400 s per day.\n\nMeasuring scales. A steel scale calibrated at one temperature reads too low at a higher temperature (its divisions have grown): true length = reading × (1 + αΔT).\n\nPractical consequences. Expansion gaps in rails and bridges; loops in pipelines; hot metal tyres shrunk onto wheels; glass stoppers loosened by warming the neck; thick glass cracking when hot water is poured in. Constrained expansion produces thermal stress YαΔT (Chapter 9).",
      "points": [
        "Water: densest at 4 °C; lakes freeze from the top.",
        "Bimetallic strip bends toward the metal of smaller α.",
        "Pendulum clock: fractional change in period ½αΔT; loses time when hot.",
        "Expanded scale reads low: true = reading(1 + αΔT)."
      ],
      "figures": [
        {
          "id": "fig-d02-bimetallic-strip",
          "src": "/content/c11-thermal-properties-of-matter/D02-bimetallic-strip.svg",
          "alt": "Top: a straight strip made of brass and steel bonded together at room temperature. Bottom: the same strip after heating, curved into an arc with the brass layer (larger expansion coefficient) on the outer, longer side and the steel on the inner side.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d03-water-density",
          "src": "/content/c11-thermal-properties-of-matter/D03-water-density.svg",
          "alt": "Graph of the density of water against temperature from 0 °C to 10 °C. The density rises from 0 °C to a maximum at about 4 °C and then falls; the curve is drawn exaggerated for clarity.",
          "provenance": {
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
      "id": "specific-heat",
      "heading": "Specific heat capacity",
      "body": "The heat Q needed to raise the temperature of a body by ΔT (without change of state) is\n\n  Q = mcΔT,\n\nwhere c is the specific heat capacity (J kg⁻¹ K⁻¹), a property of the material. The heat capacity of the body is C = mc (J K⁻¹), and the molar specific heat is C_m = Mc for molar mass M.\n\nWater has an unusually large specific heat, 4186 J kg⁻¹ K⁻¹ (about 4.2 kJ kg⁻¹ K⁻¹), so it heats and cools slowly. That is why it is used in car radiators and hot-water bottles, and why coastal regions have milder climates than inland ones. Metals have small values (copper ≈ 390, iron ≈ 450 J kg⁻¹ K⁻¹).\n\nThe older unit, the calorie, is the heat needed to raise 1 g of water by 1 °C: 1 cal ≈ 4.186 J.\n\nFor gases, the heat needed depends on the process: C_p (constant pressure) exceeds C_v (constant volume) — developed in Chapter 12.",
      "points": [
        "Q = mcΔT; heat capacity C = mc.",
        "c_water ≈ 4186 J kg⁻¹ K⁻¹ (large).",
        "1 cal ≈ 4.186 J."
      ],
      "formulaRefs": [
        "f-specific-heat"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "calorimetry",
      "heading": "Calorimetry",
      "body": "Principle of calorimetry. When bodies at different temperatures are mixed in an insulated container, the heat lost by the hotter bodies equals the heat gained by the colder ones (energy conservation), until they reach a common final temperature:\n\n  Σ (heat lost) = Σ (heat gained).\n\nA calorimeter is an insulated copper or aluminium vessel with a stirrer. Its own heat capacity must be included; it is often expressed as a water equivalent — the mass of water with the same heat capacity: w = m_cal c_cal/c_water.\n\nMethod of mixtures. To find the specific heat of a solid, heat it to a known temperature, drop it into water of known mass and temperature in a calorimeter, and record the final temperature. Then m_s c_s(t_s − t_f) = (m_w c_w + C_cal)(t_f − t_w).\n\nWhen phase changes are possible, check first whether there is enough heat to complete the change. For example, when ice is added to warm water, compare the heat available in cooling the water to 0 °C with the heat needed to melt all the ice. If it is not enough, the final state is a mixture of ice and water at 0 °C.",
      "points": [
        "Heat lost = heat gained (isolated system).",
        "Include the calorimeter (water equivalent).",
        "With phase changes, check whether the change can complete."
      ],
      "formulaRefs": [
        "f-calorimetry"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "change-of-state",
      "heading": "Change of state and latent heat",
      "body": "During melting or boiling the temperature stays constant while heat is supplied; the energy goes into breaking intermolecular bonds, not into raising the kinetic energy of the molecules. The heat per unit mass for the change is the latent heat:\n\n  Q = mL.\n\nFor water: latent heat of fusion L_f ≈ 3.34 × 10⁵ J kg⁻¹ (80 cal g⁻¹); latent heat of vaporisation L_v ≈ 2.26 × 10⁶ J kg⁻¹ (540 cal g⁻¹). L_v is much larger than L_f because vaporisation separates the molecules completely.\n\nHeating curve. Heating ice steadily from below 0 °C gives a graph of temperature against heat (or time) with sloping parts (warming each phase; slope ∝ 1/(mc)) and flat parts (melting at 0 °C, boiling at 100 °C; length ∝ mL).\n\nEffect of pressure. The boiling point rises with pressure — the principle of the pressure cooker; at high altitude water boils below 100 °C. The melting point of ice falls slightly with pressure (ice is less dense than water): a weighted wire passes slowly through a block of ice, which refreezes behind it (regelation).\n\nSublimation is the direct change from solid to vapour (dry ice, camphor, naphthalene). On a pressure–temperature phase diagram, the three phase-boundary curves meet at the triple point.\n\nEvaporation happens at all temperatures from the surface and causes cooling; boiling happens throughout the liquid at a definite temperature for a given pressure.",
      "points": [
        "Q = mL; temperature constant during the change.",
        "Water: L_f ≈ 3.34 × 10⁵ J kg⁻¹; L_v ≈ 2.26 × 10⁶ J kg⁻¹.",
        "Pressure raises boiling point; lowers ice's melting point (regelation).",
        "Heating curve: slopes ∝ 1/mc; flats ∝ mL."
      ],
      "figures": [
        {
          "id": "fig-d04-heating-curve",
          "src": "/content/c11-thermal-properties-of-matter/D04-heating-curve.svg",
          "alt": "Temperature against heat supplied for ice heated from −20 °C to steam above 100 °C. The graph rises (warming ice), stays flat at 0 °C (melting, latent heat of fusion), rises (warming water), stays flat for much longer at 100 °C (boiling, latent heat of vaporisation), then rises again (warming steam).",
          "provenance": {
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
        "f-latent-heat"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "conduction",
      "heading": "Conduction",
      "body": "In conduction, heat passes through a material from hotter to colder regions by molecular collisions and, in metals, by free electrons — without bulk movement of the material.\n\nFor a slab or rod of length L and cross-section A with its faces held at T₁ and T₂ (T₁ > T₂), in the steady state the heat current is\n\n  H = dQ/dt = KA(T₁ − T₂)/L,\n\nwhere K is the thermal conductivity (W m⁻¹ K⁻¹). Metals are good conductors (copper ≈ 400, aluminium ≈ 240); wood, glass wool and still air are poor conductors (air ≈ 0.024), which is why trapped air makes woollen clothes and double glazing good insulators.\n\nIn the steady state no heat accumulates anywhere along a uniform rod, so H is the same at every cross-section and the temperature falls linearly along it. Before the steady state is reached, parts of the rod are still warming up and the temperature profile is not linear.\n\nTemperature gradient: dT/dx = −(T₁ − T₂)/L. In general H = −KA dT/dx.\n\nDerivation — Temperature profile in the steady state\n1. In the steady state the heat current H is the same through every cross-section of a uniform rod (no heat is stored).\n2. Fourier's law: H = −KA dT/dx, so dT/dx = −H/(KA), a constant.\n3. Integrate from x = 0 (T = T₁): T(x) = T₁ − (H/KA)x.\n4. At x = L, T = T₂ ⇒ H = KA(T₁ − T₂)/L.\nResult: T falls linearly along the rod; H = KA(T₁ − T₂)/L.",
      "points": [
        "H = KAΔT/L (steady state).",
        "Linear temperature profile in a uniform rod.",
        "Metals conduct well; trapped air insulates."
      ],
      "figures": [
        {
          "id": "fig-d05-conduction-slab",
          "src": "/content/c11-thermal-properties-of-matter/D05-conduction-slab.svg",
          "alt": "A rod of length L and cross-section A, lagged along its sides, joins a hot reservoir at T₁ to a cold reservoir at T₂. Heat current H flows from hot to cold. Below, a graph of temperature against position along the rod is a straight line falling from T₁ to T₂ in the steady state.",
          "provenance": {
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
        "f-conduction"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "thermal-resistance",
      "heading": "Thermal resistance; rods in series and parallel",
      "body": "Writing H = ΔT/R, with thermal resistance\n\n  R = L/(KA)  (unit K W⁻¹),\n\nmakes heat conduction exactly analogous to electric current (I = ΔV/R).\n\nSeries (rods end to end, same H through each): R = R₁ + R₂ + …. The temperature of the junction follows from H = (T₁ − T_j)/R₁ = (T_j − T₂)/R₂.\n\nParallel (rods side by side between the same two reservoirs, same ΔT): 1/R = 1/R₁ + 1/R₂ + …, and the total heat current is the sum.\n\nEquivalent conductivity. Two rods of equal length and area in series: K_eq = 2K₁K₂/(K₁ + K₂). In parallel: K_eq = (K₁ + K₂)/2.\n\nGrowth of ice on a pond. Ice forms on the lower surface of an existing layer, and the heat released by freezing must be conducted up through the ice. If the ice is x thick and the air is at −θ, then ρL dx/dt = Kθ/x, giving a time to grow from x₁ to x₂ of t = ρL(x₂² − x₁²)/(2Kθ): the ice thickens ever more slowly.\n\nDerivation — Equivalent resistance of rods in series\n1. The same heat current H flows through rods 1 and 2 (no heat accumulates at the junction).\n2. Temperature drops: T₁ − T_j = HR₁ and T_j − T₂ = HR₂.\n3. Add: T₁ − T₂ = H(R₁ + R₂).\n4. So the pair behaves as one rod of resistance R₁ + R₂.\nResult: Series: R = R₁ + R₂; parallel: 1/R = 1/R₁ + 1/R₂.",
      "points": [
        "R = L/KA; H = ΔT/R.",
        "Series: resistances add; parallel: reciprocals add.",
        "Equal rods in series: K_eq = 2K₁K₂/(K₁ + K₂).",
        "Ice growth time ∝ (x₂² − x₁²)."
      ],
      "figures": [
        {
          "id": "fig-d06-series-parallel",
          "src": "/content/c11-thermal-properties-of-matter/D06-series-parallel.svg",
          "alt": "Top: two rods of conductivities K₁ and K₂ joined end to end between reservoirs at T₁ and T₂; the same heat current H passes through both, and the junction is at temperature T_j; resistances add. Bottom: two rods side by side between the same reservoirs; each has the full temperature difference and the heat currents add.",
          "provenance": {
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
        "f-thermal-resistance"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "convection",
      "heading": "Convection",
      "body": "In convection, heat is carried by the bulk movement of a fluid. In natural convection, fluid heated from below expands, becomes less dense and rises; cooler, denser fluid sinks to replace it, setting up convection currents. In forced convection, a pump or fan drives the flow (car radiators, the human circulatory system, fan heaters).\n\nConvection needs gravity (for natural convection) and a fluid; it cannot occur in solids.\n\nExamples: sea breezes by day (land heats faster than sea; air rises over land and cooler air flows in from the sea) and land breezes at night; trade winds; the circulation of water heated in a pan; ventilation through windows near the ceiling.",
      "points": [
        "Bulk flow of fluid carries heat.",
        "Natural (buoyancy-driven) vs forced (pump/fan).",
        "Sea breeze by day, land breeze at night."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "radiation",
      "heading": "Radiation: black bodies, Stefan and Wien laws",
      "body": "All bodies emit electromagnetic radiation because of their temperature; radiation needs no medium and travels at the speed of light. It is the way the Sun's energy reaches the Earth.\n\nBlack body. A perfect absorber of all radiation falling on it; it is also the best possible emitter at every wavelength. A small hole in a cavity with blackened inner walls is a good approximation.\n\nKirchhoff's law. At a given temperature and wavelength, the ratio of emissive power to absorptivity is the same for all bodies — good absorbers are good emitters. The emissivity e (0 ≤ e ≤ 1) compares a surface's emission with a black body's at the same temperature.\n\nStefan–Boltzmann law. The power radiated by a surface of area A at absolute temperature T is\n\n  P = eσAT⁴,  σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.\n\nA body at T in surroundings at T₀ absorbs eσAT₀⁴ as well, so its net loss is eσA(T⁴ − T₀⁴).\n\nWien's displacement law. The black-body spectrum peaks at a wavelength\n\n  λ_m T = b,  b ≈ 2.9 × 10⁻³ m K.\n\nHotter bodies glow at shorter wavelengths: red-hot iron, white-hot filaments, blue-white stars. The Sun's spectrum peaks near 500 nm, giving a surface temperature of about 5800 K.\n\nGreenhouse effect. The Earth, much cooler than the Sun, radiates mainly in the infrared; gases such as CO₂ and water vapour absorb part of it and re-emit it back toward the surface, raising the average temperature.",
      "points": [
        "Good absorbers are good emitters (Kirchhoff).",
        "P = eσAT⁴; net loss eσA(T⁴ − T₀⁴).",
        "λ_m T = 2.9 × 10⁻³ m K.",
        "Hotter ⇒ much more power (∝ T⁴) and shorter peak wavelength."
      ],
      "figures": [
        {
          "id": "fig-d07-blackbody",
          "src": "/content/c11-thermal-properties-of-matter/D07-blackbody.svg",
          "alt": "Spectral intensity against wavelength for a black body at 4000 K, 5000 K and 6000 K. Each curve rises to a peak and falls; hotter curves lie entirely above cooler ones and peak at shorter wavelengths (about 0.72, 0.58 and 0.48 micrometres), following Wien's law. A dashed line joins the peaks.",
          "provenance": {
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
        "f-stefan",
        "f-wien"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "newton-cooling",
      "heading": "Newton's law of cooling",
      "body": "For a small difference between a body's temperature T and its surroundings T₀, the rate of loss of heat is proportional to the temperature difference:\n\n  dT/dt = −k(T − T₀),\n\nwhere k depends on the body's surface area, its nature, and its heat capacity (k = heat-loss constant ÷ mc).\n\nSolution. T − T₀ = (T_i − T₀)e^{−kt}: the excess temperature decays exponentially. A graph of ln(T − T₀) against t is a straight line of slope −k.\n\nAverage form (used in many problems). Over a short interval in which the body cools from T₁ to T₂ in time t:\n\n  (T₁ − T₂)/t ≈ k[(T₁ + T₂)/2 − T₀].\n\nThis form lets you compare two cooling intervals and eliminate k.\n\nThe law follows from the Stefan–Boltzmann law for small temperature differences (and also describes cooling by convection).\n\nDerivation — Newton's law from the Stefan–Boltzmann law\n1. Net radiative loss: P = eσA(T⁴ − T₀⁴).\n2. Write T = T₀ + ΔT with ΔT ≪ T₀: T⁴ ≈ T₀⁴(1 + 4ΔT/T₀).\n3. So P ≈ 4eσAT₀³ ΔT — proportional to the excess temperature.\n4. With mc dT/dt = −P: dT/dt = −(4eσAT₀³/mc)(T − T₀) = −k(T − T₀).\nResult: Rate of cooling ∝ (T − T₀) for small differences; k = 4eσAT₀³/mc.",
      "points": [
        "dT/dt = −k(T − T₀); exponential approach to T₀.",
        "Average form: (T₁ − T₂)/t = k[(T₁ + T₂)/2 − T₀].",
        "Valid for small temperature differences."
      ],
      "figures": [
        {
          "id": "fig-d08-newton-cooling",
          "src": "/content/c11-thermal-properties-of-matter/D08-newton-cooling.svg",
          "alt": "Temperature of a cooling body against time: it starts at T_i and falls exponentially toward the surroundings temperature T₀, shown as a dashed horizontal line. The curve is steepest at the start, when the temperature excess is greatest.",
          "provenance": {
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
        "f-newton-cooling"
      ],
      "provenance": {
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
      "text": "t_F = 1.8t_C + 32; T = t_C + 273.15; −40 °C = −40 °F.",
      "ref": "temperature-scales",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Absolute zero −273.15 °C; triple point of water 273.16 K.",
      "ref": "gas-thermometry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "ΔL = αLΔT; β = 2α; γ = 3α.",
      "ref": "thermal-expansion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Holes expand like the surrounding material.",
      "ref": "thermal-expansion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Apparent expansion of a liquid: γ_l − γ_container; ideal gas γ = 1/T.",
      "ref": "thermal-expansion",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Water densest at 4 °C; lakes freeze from the top.",
      "ref": "expansion-applications",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pendulum clock: fractional loss ½αΔT; loses time when hot.",
      "ref": "expansion-applications",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Q = mcΔT; c_water ≈ 4186 J kg⁻¹ K⁻¹; 1 cal ≈ 4.186 J.",
      "ref": "specific-heat",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Calorimetry: heat lost = heat gained; include the calorimeter.",
      "ref": "calorimetry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Check whether a phase change can complete before assuming it does.",
      "ref": "calorimetry",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Q = mL; L_f = 3.34 × 10⁵, L_v = 2.26 × 10⁶ J kg⁻¹ for water.",
      "ref": "change-of-state",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Pressure raises boiling point and lowers ice's melting point (regelation).",
      "ref": "change-of-state",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "H = KAΔT/L; linear T profile in the steady state.",
      "ref": "conduction",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "R = L/KA; series add R; parallel add 1/R.",
      "ref": "thermal-resistance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Ice growth time ∝ x₂² − x₁².",
      "ref": "thermal-resistance",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Convection: bulk flow; sea breeze by day, land breeze by night.",
      "ref": "convection",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "P = eσAT⁴; net eσA(T⁴ − T₀⁴); good absorbers are good emitters.",
      "ref": "radiation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Wien: λ_m T = 2.9 × 10⁻³ m K.",
      "ref": "radiation",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Newton's cooling: dT/dt = −k(T − T₀); average-temperature form.",
      "ref": "newton-cooling",
      "provenance": {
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
      "id": "f-temperature-scales",
      "label": "Temperature scales",
      "expression": "t_C/100 = (t_F − 32)/180 = (T − 273.15)/100",
      "variables": [
        {
          "symbol": "t_C",
          "name": "Celsius temperature",
          "unit": "°C",
          "dimension": "[K]"
        },
        {
          "symbol": "t_F",
          "name": "Fahrenheit temperature",
          "unit": "°F",
          "dimension": "[K]"
        },
        {
          "symbol": "T",
          "name": "kelvin temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "linear scales"
      ],
      "derivedFrom": "Two fixed points per scale",
      "commonMistakes": [
        "converting temperature differences with the +32 offset"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-linear-expansion",
      "label": "Linear expansion",
      "expression": "ΔL = αLΔT",
      "variables": [
        {
          "symbol": "α",
          "name": "coefficient of linear expansion",
          "unit": "K⁻¹",
          "dimension": "[K-1]"
        },
        {
          "symbol": "ΔT",
          "name": "temperature rise",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "αΔT ≪ 1"
      ],
      "derivedFrom": "Experimental law",
      "commonMistakes": [
        "using the final length in place of L (negligible but conceptually wrong)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-volume-expansion",
      "label": "Area and volume expansion",
      "expression": "ΔA = βAΔT, ΔV = γVΔT; β = 2α, γ = 3α",
      "variables": [
        {
          "symbol": "β",
          "name": "area coefficient",
          "unit": "K⁻¹",
          "dimension": "[K-1]"
        },
        {
          "symbol": "γ",
          "name": "volume coefficient",
          "unit": "K⁻¹",
          "dimension": "[K-1]"
        }
      ],
      "conditions": [
        "isotropic solid"
      ],
      "derivedFrom": "Cube of side L(1 + αΔT)",
      "commonMistakes": [
        "using γ = α for volume"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-specific-heat",
      "label": "Specific heat",
      "expression": "Q = mcΔT; C = mc",
      "variables": [
        {
          "symbol": "c",
          "name": "specific heat capacity",
          "unit": "J kg⁻¹ K⁻¹",
          "dimension": "[L2 T-2 K-1]"
        },
        {
          "symbol": "C",
          "name": "heat capacity",
          "unit": "J K⁻¹",
          "dimension": "[M L2 T-2 K-1]"
        }
      ],
      "conditions": [
        "no change of state"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "mixing calories and joules"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-latent-heat",
      "label": "Latent heat",
      "expression": "Q = mL",
      "variables": [
        {
          "symbol": "L",
          "name": "latent heat",
          "unit": "J kg⁻¹",
          "dimension": "[L2 T-2]"
        }
      ],
      "conditions": [
        "at the transition temperature"
      ],
      "derivedFrom": "Definition",
      "commonMistakes": [
        "adding a temperature change during the phase change"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-calorimetry",
      "label": "Principle of calorimetry",
      "expression": "Σ heat lost = Σ heat gained",
      "variables": [
        {
          "symbol": "Q",
          "name": "heat",
          "unit": "J",
          "dimension": "[M L2 T-2]"
        }
      ],
      "conditions": [
        "isolated system"
      ],
      "derivedFrom": "Energy conservation",
      "commonMistakes": [
        "forgetting the calorimeter or a phase change"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-conduction",
      "label": "Heat conduction",
      "expression": "H = KAΔT/L = −KA dT/dx",
      "variables": [
        {
          "symbol": "K",
          "name": "thermal conductivity",
          "unit": "W m⁻¹ K⁻¹",
          "dimension": "[M L T-3 K-1]"
        },
        {
          "symbol": "H",
          "name": "heat current",
          "unit": "W",
          "dimension": "[M L2 T-3]"
        }
      ],
      "conditions": [
        "steady state"
      ],
      "derivedFrom": "Fourier's law",
      "commonMistakes": [
        "using the diameter for A"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-thermal-resistance",
      "label": "Thermal resistance",
      "expression": "R = L/(KA); series R₁ + R₂; parallel 1/R = 1/R₁ + 1/R₂",
      "variables": [
        {
          "symbol": "R",
          "name": "thermal resistance",
          "unit": "K W⁻¹",
          "dimension": "[K M-1 L-2 T3]"
        }
      ],
      "conditions": [
        "steady state, no lateral loss"
      ],
      "derivedFrom": "H = ΔT/R",
      "commonMistakes": [
        "adding conductivities for rods in series"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-stefan",
      "label": "Stefan–Boltzmann law",
      "expression": "P = eσAT⁴; net P = eσA(T⁴ − T₀⁴)",
      "variables": [
        {
          "symbol": "σ",
          "name": "Stefan constant 5.67 × 10⁻⁸",
          "unit": "W m⁻² K⁻⁴",
          "dimension": "[M T-3 K-4]"
        },
        {
          "symbol": "e",
          "name": "emissivity",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "T in kelvin"
      ],
      "derivedFrom": "Experimental (Stefan); theory (Boltzmann)",
      "commonMistakes": [
        "using °C in T⁴"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-wien",
      "label": "Wien's displacement law",
      "expression": "λ_m T = b ≈ 2.9 × 10⁻³ m K",
      "variables": [
        {
          "symbol": "λ_m",
          "name": "wavelength of peak emission",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "black body"
      ],
      "derivedFrom": "Black-body spectrum",
      "commonMistakes": [
        "using °C"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-newton-cooling",
      "label": "Newton's law of cooling",
      "expression": "dT/dt = −k(T − T₀); average: (T₁ − T₂)/t = k[(T₁ + T₂)/2 − T₀]",
      "variables": [
        {
          "symbol": "k",
          "name": "cooling constant",
          "unit": "s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "T₀",
          "name": "surroundings temperature",
          "unit": "K",
          "dimension": "[K]"
        }
      ],
      "conditions": [
        "small temperature excess"
      ],
      "derivedFrom": "Linearised Stefan law",
      "commonMistakes": [
        "using the initial temperature instead of the mean in the average form"
      ],
      "provenance": {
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
      "id": "g-temperature",
      "title": "G1 — Temperature and expansion",
      "formulaIds": [
        "f-temperature-scales",
        "f-linear-expansion",
        "f-volume-expansion"
      ]
    },
    {
      "id": "g-heat",
      "title": "G2 — Specific heat, latent heat, calorimetry",
      "formulaIds": [
        "f-specific-heat",
        "f-latent-heat",
        "f-calorimetry"
      ]
    },
    {
      "id": "g-transfer",
      "title": "G3 — Conduction, radiation and cooling",
      "formulaIds": [
        "f-conduction",
        "f-thermal-resistance",
        "f-stefan",
        "f-wien",
        "f-newton-cooling"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-temperature-scales",
    "f-linear-expansion",
    "f-volume-expansion",
    "f-specific-heat",
    "f-latent-heat",
    "f-calorimetry",
    "f-conduction",
    "f-thermal-resistance"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A thermometer reads 98.6 °F. Express this in Celsius and in kelvin.",
      "steps": [
        "Given: t_F = 98.6 °F",
        "Required: t_C and T",
        "Principle: t_C/100 = (t_F − 32)/180; T = t_C + 273.15. — All linear scales share the ice-to-steam interval.",
        "t_C = (98.6 − 32) × 5/9 = 66.6 × 5/9 = 37.0 °C.",
        "T = 37.0 + 273.15 = 310.15 K.",
        "Alternative: Check backwards: 1.8 × 37 + 32 = 98.6 °F.",
        "Trap: Multiplying by 9/5 instead of 5/9."
      ],
      "answer": "37.0 °C; 310.15 K",
      "answerUnit": "°C",
      "formulaRefs": [
        "f-temperature-scales"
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
      "problem": "A steel rail 12 m long is laid at 10 °C. How large a gap must be left for it to expand freely up to 50 °C? (α = 1.2 × 10⁻⁵ K⁻¹)",
      "steps": [
        "Given: L = 12 m; ΔT = 40 K; α = 1.2 × 10⁻⁵ K⁻¹",
        "Required: ΔL",
        "Principle: ΔL = αLΔT. — A smaller gap would produce thermal stress.",
        "ΔL = 1.2 × 10⁻⁵ × 12 × 40.",
        "ΔL = 5.76 × 10⁻³ m ≈ 5.76 mm.",
        "Alternative: Fractional change αΔT = 4.8 × 10⁻⁴; × 12 m = 5.76 mm.",
        "Trap: Using 50 K instead of the rise of 40 K."
      ],
      "answer": "5.76 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-linear-expansion"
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
      "problem": "A brass plate has a circular hole of diameter 4.000 cm at 20 °C. Find the diameter of the hole at 220 °C. (α_brass = 1.9 × 10⁻⁵ K⁻¹)",
      "steps": [
        "Given: d = 4.000 cm; ΔT = 200 K",
        "Required: d′",
        "Principle: The hole expands like the material it replaced. — Every length on the plate scales by (1 + αΔT).",
        "Δd = αdΔT = 1.9 × 10⁻⁵ × 4.000 × 200 = 0.0152 cm.",
        "d′ = 4.0152 cm (the hole gets bigger).",
        "Alternative: Imagine the disc that was cut out: heated, it would grow by the same amount and still fit the hole.",
        "Trap: Thinking the hole shrinks as the metal expands into it."
      ],
      "answer": "4.0152 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-linear-expansion"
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
      "problem": "A steel ball has a volume of 100 cm³ at 0 °C. Find the increase in its volume at 100 °C. (α = 1.2 × 10⁻⁵ K⁻¹)",
      "steps": [
        "Given: V = 100 cm³; ΔT = 100 K",
        "Required: ΔV",
        "Principle: ΔV = γVΔT, γ = 3α. — An isotropic solid expands equally in all directions.",
        "γ = 3.6 × 10⁻⁵ K⁻¹.",
        "ΔV = 3.6 × 10⁻⁵ × 100 × 100 = 0.36 cm³.",
        "Alternative: Radius grows by αΔT = 0.12%; volume by about 3 × 0.12% = 0.36%.",
        "Trap: Using α instead of 3α (0.12 cm³)."
      ],
      "answer": "0.36 cm³",
      "answerUnit": "cm³",
      "formulaRefs": [
        "f-volume-expansion"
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
      "level": "jee-main",
      "problem": "A clock with a brass pendulum (α = 2 × 10⁻⁵ K⁻¹) keeps correct time at 20 °C. How many seconds does it lose or gain per day at 30 °C?",
      "steps": [
        "Given: α = 2 × 10⁻⁵ K⁻¹; ΔT = 10 K",
        "Required: time lost per day",
        "Principle: T ∝ √L ⇒ ΔT_p/T_p = ½αΔT. — A longer pendulum swings more slowly.",
        "Fractional increase in period = ½ × 2 × 10⁻⁵ × 10 = 10⁻⁴.",
        "Each true day the clock counts fewer seconds: loss ≈ 10⁻⁴ × 86 400 = 8.64 s.",
        "Alternative: Exactly, loss = 86 400(1 − 1/(1 + 10⁻⁴)) ≈ 8.64 s.",
        "Trap: Forgetting the ½ from the square root, or saying the clock gains."
      ],
      "answer": "8.64 s lost per day",
      "answerUnit": "s",
      "formulaRefs": [
        "f-linear-expansion"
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
      "level": "neet",
      "problem": "How much heat is needed to warm 2 kg of water from 20 °C to 80 °C? (c = 4186 J kg⁻¹ K⁻¹)",
      "steps": [
        "Given: m = 2 kg; ΔT = 60 K",
        "Required: Q",
        "Principle: Q = mcΔT. — No change of state occurs.",
        "Q = 2 × 4186 × 60.",
        "Q = 5.02 × 10⁵ J.",
        "Alternative: In calories: 2000 g × 60 °C = 1.2 × 10⁵ cal ≈ 5.02 × 10⁵ J.",
        "Trap: Using the final temperature (80) instead of the rise (60)."
      ],
      "answer": "5.02 × 10⁵ J",
      "answerUnit": "J",
      "formulaRefs": [
        "f-specific-heat"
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
      "problem": "A 0.2 kg metal block at 100 °C is dropped into 0.3 kg of water at 20 °C in a calorimeter of water equivalent 0.02 kg. The final temperature is 25 °C. Find the specific heat of the metal. (c_w = 4200 J kg⁻¹ K⁻¹)",
      "steps": [
        "Given: m_s = 0.2 kg; m_w = 0.3 kg; w = 0.02 kg",
        "Required: c_s",
        "Principle: Heat lost = heat gained. — The system is insulated.",
        "Heat gained = (0.3 + 0.02) × 4200 × 5 = 6720 J.",
        "Heat lost = 0.2 × c_s × 75 = 15c_s.",
        "c_s = 6720/15 = 448 J kg⁻¹ K⁻¹.",
        "Alternative: The value is close to that of iron (≈ 450 J kg⁻¹ K⁻¹).",
        "Trap: Leaving out the calorimeter's water equivalent."
      ],
      "answer": "448 J kg⁻¹ K⁻¹",
      "answerUnit": "J kg⁻¹ K⁻¹",
      "formulaRefs": [
        "f-calorimetry",
        "f-specific-heat"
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
      "problem": "0.1 kg of ice at 0 °C is added to 0.5 kg of water at 40 °C in an insulated vessel of negligible heat capacity. Find the final temperature. (c = 4200 J kg⁻¹ K⁻¹, L_f = 3.36 × 10⁵ J kg⁻¹)",
      "steps": [
        "Given: m_ice = 0.1 kg; m_w = 0.5 kg at 40 °C",
        "Required: final temperature",
        "Principle: Check whether all the ice melts, then balance heat. — A phase change may or may not complete.",
        "Heat to melt all the ice: 0.1 × 3.36 × 10⁵ = 33 600 J.",
        "Heat available cooling the water to 0 °C: 0.5 × 4200 × 40 = 84 000 J > 33 600 J, so all the ice melts.",
        "0.5 × 4200 × (40 − T) = 33 600 + 0.1 × 4200 × T ⇒ 84 000 − 2100T = 33 600 + 420T.",
        "T = 50 400/2520 = 20 °C.",
        "Alternative: Think of the melted ice as 0.1 kg of water at 0 °C mixing with the water, which has already given up 33 600 J (now at 24 °C): (0.5 × 24 + 0.1 × 0)/0.6 = 20 °C.",
        "Trap: Forgetting that the melted ice must also be warmed."
      ],
      "answer": "20 °C",
      "answerUnit": "°C",
      "formulaRefs": [
        "f-calorimetry",
        "f-latent-heat"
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
      "problem": "10 g of steam at 100 °C is passed into 50 g of ice at 0 °C. Find the final temperature. (L_v = 540 cal g⁻¹, L_f = 80 cal g⁻¹, c = 1 cal g⁻¹ °C⁻¹)",
      "steps": [
        "Given: 10 g steam; 50 g ice",
        "Required: final temperature",
        "Principle: Heat balance with two phase changes. — Steam gives much more heat per gram than water.",
        "Heat to melt all the ice: 50 × 80 = 4000 cal. Steam condensing alone gives 5400 cal, so all the ice melts.",
        "Let the final temperature be T: 10 × 540 + 10(100 − T) = 50 × 80 + 50T.",
        "6400 − 10T = 4000 + 50T ⇒ T = 2400/60 = 40 °C.",
        "Alternative: Check: steam gives 5400 + 600 = 6000 cal; ice takes 4000 + 2000 = 6000 cal.",
        "Trap: Assuming all the steam condenses before checking — here it does, but with more steam the mixture would stop at 100 °C."
      ],
      "answer": "40 °C",
      "answerUnit": "°C",
      "formulaRefs": [
        "f-calorimetry",
        "f-latent-heat"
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
      "problem": "A copper rod 0.5 m long with cross-section 4 cm² has its ends at 100 °C and 0 °C and is lagged along its sides. Find the heat current. (K = 400 W m⁻¹ K⁻¹)",
      "steps": [
        "Given: L = 0.5 m; A = 4 × 10⁻⁴ m²; ΔT = 100 K",
        "Required: H",
        "Principle: H = KAΔT/L. — Steady-state conduction.",
        "H = 400 × 4 × 10⁻⁴ × 100/0.5.",
        "H = 32 W.",
        "Alternative: R = L/KA = 0.5/0.16 = 3.125 K W⁻¹; H = 100/3.125 = 32 W.",
        "Trap: Leaving the area in cm²."
      ],
      "answer": "32 W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-conduction"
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
      "level": "jee-main",
      "problem": "A copper rod (K = 400 W m⁻¹ K⁻¹) and a steel rod (K = 50 W m⁻¹ K⁻¹) of equal length and cross-section are joined end to end. The free ends are held at 100 °C (copper) and 0 °C (steel). Find the junction temperature in the steady state.",
      "steps": [
        "Given: K₁ = 400; K₂ = 50; equal L, A",
        "Required: T_j",
        "Principle: Same heat current through both rods. — No heat accumulates at the junction.",
        "400(100 − T) = 50(T − 0).",
        "40 000 = 450T ⇒ T ≈ 88.9 °C.",
        "Alternative: Temperature drops divide in the ratio of resistances 1 : 8: 100 × 1/9 = 11.1 K across copper.",
        "Trap: Taking the average, 50 °C."
      ],
      "answer": "88.9 °C",
      "answerUnit": "°C",
      "formulaRefs": [
        "f-thermal-resistance",
        "f-conduction"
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
      "problem": "A wall of area 10 m² consists of two layers, each 0.1 m thick, with conductivities 0.8 and 0.4 W m⁻¹ K⁻¹. The inside is 20 K warmer than the outside. Find the heat loss.",
      "steps": [
        "Given: A = 10 m²; L₁ = L₂ = 0.1 m; K₁ = 0.8; K₂ = 0.4",
        "Required: H",
        "Principle: Series resistances add. — The same heat passes through both layers.",
        "R₁ = 0.1/(0.8 × 10) = 0.0125 K W⁻¹; R₂ = 0.1/(0.4 × 10) = 0.025 K W⁻¹.",
        "R = 0.0375 K W⁻¹; H = 20/0.0375 ≈ 533 W.",
        "Alternative: K_eq = 2K₁K₂/(K₁ + K₂) = 0.533; H = 0.533 × 10 × 20/0.2 = 533 W.",
        "Trap: Averaging the conductivities (0.6), which overestimates the loss."
      ],
      "answer": "533 W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-thermal-resistance"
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
      "problem": "A black sphere of radius 10 cm is at 1000 K. Find the power it radiates. (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴)",
      "steps": [
        "Given: r = 0.1 m; T = 1000 K; e = 1",
        "Required: P",
        "Principle: P = σAT⁴. — A black body has e = 1.",
        "A = 4π(0.1)² = 0.1257 m².",
        "P = 5.67 × 10⁻⁸ × 0.1257 × 10¹² ≈ 7.13 × 10³ W.",
        "Alternative: At 2000 K it would radiate 16 times as much.",
        "Trap: Using πr² (the cross-section) instead of the surface area 4πr²."
      ],
      "answer": "7.13 × 10³ W",
      "answerUnit": "W",
      "formulaRefs": [
        "f-stefan"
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
      "problem": "The radiation from a star peaks at 290 nm. Estimate its surface temperature. (b = 2.9 × 10⁻³ m K)",
      "steps": [
        "Given: λ_m = 2.9 × 10⁻⁷ m",
        "Required: T",
        "Principle: λ_m T = b. — Treat the star as a black body.",
        "T = 2.9 × 10⁻³/2.9 × 10⁻⁷.",
        "T = 1 × 10⁴ K (a blue-white star).",
        "Alternative: The Sun peaks near 500 nm: T ≈ 5800 K; a shorter peak means a hotter star.",
        "Trap: Leaving λ in nm."
      ],
      "answer": "1 × 10⁴ K",
      "answerUnit": "K",
      "formulaRefs": [
        "f-wien"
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
      "id": "se-15",
      "level": "neet",
      "problem": "A body cools from 70 °C to 60 °C in 5 min in a room at 20 °C. How long will it take to cool from 60 °C to 50 °C?",
      "steps": [
        "Given: 70 → 60 °C in 5 min; T₀ = 20 °C",
        "Required: t for 60 → 50 °C",
        "Principle: (T₁ − T₂)/t = k[(T₁ + T₂)/2 − T₀]. — Small temperature drops: the average form is accurate.",
        "First interval: 10/5 = k(65 − 20) ⇒ k = 2/45 min⁻¹.",
        "Second: 10/t = (2/45)(55 − 20) = 70/45 ⇒ t = 450/70 ≈ 6.43 min.",
        "Alternative: Ratio method: t₂/t₁ = (65 − 20)/(55 − 20) = 45/35 ⇒ t₂ = 5 × 9/7 ≈ 6.43 min.",
        "Trap: Assuming equal times for equal drops."
      ],
      "answer": "6.43 min",
      "answerUnit": "min",
      "formulaRefs": [
        "f-newton-cooling"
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
      "level": "jee-advanced",
      "problem": "Treating the Sun (surface temperature 5800 K, radius 7.0 × 10⁸ m) and the Earth as black bodies, and the Earth's temperature as uniform, estimate the Earth's equilibrium temperature. Sun–Earth distance 1.5 × 10¹¹ m.",
      "steps": [
        "Given: T_s = 5800 K; R_s = 7.0 × 10⁸ m; d = 1.5 × 10¹¹ m",
        "Required: T_E",
        "Principle: Absorbed power = emitted power. — In equilibrium the Earth's temperature is steady.",
        "Sun's output: σT_s⁴ × 4πR_s². Intensity at Earth: σT_s⁴R_s²/d².",
        "Absorbed: σT_s⁴(R_s²/d²) × πR_E²; emitted: σT_E⁴ × 4πR_E².",
        "T_E = T_s√(R_s/2d) = 5800 × √(7.0 × 10⁸/3.0 × 10¹¹) = 5800 × 0.0483 ≈ 280 K.",
        "Alternative: The Earth's radius cancels: any black sphere at this distance reaches the same temperature.",
        "Trap: Using the Earth's full surface area for absorption instead of its cross-section."
      ],
      "answer": "280 K",
      "answerUnit": "K",
      "formulaRefs": [
        "f-stefan"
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
      "problem": "Ice 5 cm thick covers a pond; the air above is at −10 °C and the water below is at 0 °C. How long will the ice take to thicken to 10 cm? (K_ice = 2.2 W m⁻¹ K⁻¹, ρ = 900 kg m⁻³, L_f = 3.36 × 10⁵ J kg⁻¹)",
      "steps": [
        "Given: x₁ = 0.05 m; x₂ = 0.10 m; θ = 10 K",
        "Required: t",
        "Principle: Latent heat released at the lower surface is conducted through the ice. — The ice layer is the thermal resistance, and it grows.",
        "In time dt a layer dx forms per unit area: ρL dx = (Kθ/x) dt.",
        "t = (ρL/Kθ)∫x dx = ρL(x₂² − x₁²)/(2Kθ).",
        "t = 900 × 3.36 × 10⁵ × (0.01 − 0.0025)/(2 × 2.2 × 10) = 2.268 × 10⁶/44 ≈ 5.15 × 10⁴ s ≈ 14 h.",
        "Alternative: Growing from 0 to 5 cm would take only a third of this time: x² scaling.",
        "Trap: Using a constant thickness, which gives a time linear in Δx."
      ],
      "answer": "5.15 × 10⁴ s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-conduction",
        "f-latent-heat"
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
      "question": "The temperature at which the Celsius and Fahrenheit scales give the same reading is",
      "options": [
        "0°",
        "−40°",
        "40°",
        "−32°"
      ],
      "correctIndex": 1,
      "solution": "Set t_F = t_C = t: t = 1.8t + 32 ⇒ −0.8t = 32 ⇒ t = −40.",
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
      "question": "A temperature difference of 1 K is equal to a difference of",
      "options": [
        "1.8 °F",
        "1 °F",
        "33.8 °F",
        "0.56 °F"
      ],
      "correctIndex": 0,
      "solution": "180 Fahrenheit divisions span the same interval as 100 kelvins, so 1 K = 1.8 °F as a difference. (The +32 offset applies only to readings, not differences.)",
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
      "question": "For an isotropic solid, the ratio of the coefficient of volume expansion to that of linear expansion is",
      "options": [
        "2",
        "1",
        "1/3",
        "3"
      ],
      "correctIndex": 3,
      "solution": "A cube of side L(1 + αΔT) has volume ≈ L³(1 + 3αΔT), so γ = 3α.",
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
      "question": "A metal plate with a circular hole is heated uniformly. The diameter of the hole",
      "options": [
        "stays the same",
        "increases or decreases depending on the metal",
        "increases",
        "decreases"
      ],
      "correctIndex": 2,
      "solution": "Every length on the plate, including the hole's diameter, is multiplied by (1 + αΔT). The hole expands just as the disc that was removed would.",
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
      "question": "Assertion (A): In very cold weather, a lake freezes from the top downward.\n\nReason (R): Water has its maximum density at about 4 °C, so water colder than 4 °C stays at the surface.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Once the lake reaches 4 °C, further cooled surface water is less dense and stays on top; it freezes there, and the ice (less dense still) floats. Both true; the reason explains the assertion.",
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
      "question": "The heat needed to warm 500 g of water from 10 °C to 60 °C is (c = 4200 J kg⁻¹ K⁻¹)",
      "options": [
        "1.05 × 10⁵ J",
        "2.1 × 10⁴ J",
        "1.05 × 10⁴ J",
        "2.1 × 10⁵ J"
      ],
      "correctIndex": 0,
      "solution": "Q = mcΔT = 0.5 × 4200 × 50 = 1.05 × 10⁵ J.",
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
      "question": "The heat needed to melt 2 kg of ice at 0 °C is (L_f = 3.34 × 10⁵ J kg⁻¹)",
      "options": [
        "3.34 × 10⁵ J",
        "1.67 × 10⁵ J",
        "6.68 × 10⁶ J",
        "6.68 × 10⁵ J"
      ],
      "correctIndex": 3,
      "solution": "Q = mL = 2 × 3.34 × 10⁵ = 6.68 × 10⁵ J, with no change in temperature.",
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
      "question": "Statement I: Water boils below 100 °C at the top of a high mountain.\nStatement II: A pressure cooker cooks food faster because it raises the boiling point of water.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 2,
      "solution": "The boiling point falls as pressure falls (high altitude) and rises as pressure rises (sealed cooker). Both statements are true.",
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
      "question": "The absolute temperature of a black body is doubled. The power it radiates becomes",
      "options": [
        "8 times",
        "16 times",
        "4 times",
        "2 times"
      ],
      "correctIndex": 1,
      "solution": "Stefan–Boltzmann: P = σAT⁴ ∝ T⁴ for a fixed area. Doubling T multiplies P by 2⁴ = 16.",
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
      "question": "If the absolute temperature of a black body is doubled, the wavelength of maximum emission",
      "options": [
        "doubles",
        "becomes one quarter",
        "is unchanged",
        "halves"
      ],
      "correctIndex": 3,
      "solution": "λ_m T = constant, so λ_m ∝ 1/T: doubling T halves λ_m.",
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
      "question": "Two rods of equal length and cross-section, with conductivities K and 2K, are joined end to end. The equivalent conductivity of the combination is",
      "options": [
        "2K/3",
        "4K/3",
        "3K/2",
        "3K"
      ],
      "correctIndex": 1,
      "solution": "Series: R = L/KA + L/2KA = 3L/2KA = 2L/(K_eq A) ⇒ K_eq = 4K/3 (= 2K₁K₂/(K₁ + K₂)).",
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
      "question": "A rod of length 0.4 m and cross-section 2 cm² (K = 200 W m⁻¹ K⁻¹) has its ends at a temperature difference of 80 K. The heat current is",
      "options": [
        "4 W",
        "80 W",
        "8 W",
        "16 W"
      ],
      "correctIndex": 2,
      "solution": "H = KAΔT/L = 200 × 2 × 10⁻⁴ × 80/0.4 = 8 W.",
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
      "question": "1 kg of water at 20 °C is mixed with 2 kg of water at 80 °C (no heat lost). The final temperature is",
      "options": [
        "50 °C",
        "40 °C",
        "70 °C",
        "60 °C"
      ],
      "correctIndex": 3,
      "solution": "1 × (T − 20) = 2 × (80 − T) ⇒ 3T = 180 ⇒ T = 60 °C. The mass-weighted mean, not the simple mean (50 °C).",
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
      "question": "A body at 80 °C in a room at 20 °C cools at 3 °C min⁻¹. When it is at 50 °C, its rate of cooling is about",
      "options": [
        "1.5 °C min⁻¹",
        "3 °C min⁻¹",
        "2 °C min⁻¹",
        "0.75 °C min⁻¹"
      ],
      "correctIndex": 0,
      "solution": "Rate ∝ excess temperature: 60 K → 3 °C min⁻¹, so 30 K → 1.5 °C min⁻¹.",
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
      "question": "Assertion (A): A body that is a good absorber of radiation is also a good emitter.\n\nReason (R): Black surfaces get hotter in sunlight than white surfaces.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "The assertion is Kirchhoff's law. The reason is also true (black absorbs more), but it describes absorption only; it does not explain why good absorbers must also be good emitters (that follows from thermal equilibrium).",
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
      "question": "Sea breezes during the day are caused by",
      "options": [
        "evaporation alone",
        "convection",
        "conduction",
        "radiation alone"
      ],
      "correctIndex": 1,
      "solution": "Land warms faster than the sea; air over the land rises and cooler air from the sea flows in to replace it — a convection current.",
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
      "question": "Woollen clothes keep the body warm in winter mainly because",
      "options": [
        "wool produces heat",
        "wool is a good conductor of heat",
        "wool reflects all radiation",
        "air trapped in the fibres is a very poor conductor of heat"
      ],
      "correctIndex": 3,
      "solution": "Wool traps still air, whose thermal conductivity (about 0.024 W m⁻¹ K⁻¹) is very low; this layer reduces conduction (and convection) from the body.",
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
      "question": "Mercury (γ = 1.8 × 10⁻⁴ K⁻¹) is heated in a glass flask (α_glass = 9 × 10⁻⁶ K⁻¹). The coefficient of apparent expansion of the mercury is",
      "options": [
        "2.07 × 10⁻⁴ K⁻¹",
        "1.8 × 10⁻⁴ K⁻¹",
        "1.71 × 10⁻⁴ K⁻¹",
        "1.53 × 10⁻⁴ K⁻¹"
      ],
      "correctIndex": 3,
      "solution": "γ_app = γ_l − γ_glass = 1.8 × 10⁻⁴ − 3 × 9 × 10⁻⁶ = 1.53 × 10⁻⁴ K⁻¹. (1.71 × 10⁻⁴ wrongly subtracts α instead of 3α.)",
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
      "question": "The heat needed to convert 100 g of ice at −10 °C into water at 0 °C is (c_ice = 0.5 cal g⁻¹ °C⁻¹, L_f = 80 cal g⁻¹)",
      "options": [
        "8500 cal",
        "8000 cal",
        "9000 cal",
        "500 cal"
      ],
      "correctIndex": 0,
      "solution": "Warm the ice: 100 × 0.5 × 10 = 500 cal; melt it: 100 × 80 = 8000 cal. Total 8500 cal.",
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
      "question": "Two black spheres of radii r and 2r are at the same temperature. The ratio of the powers they radiate is",
      "options": [
        "1 : 8",
        "1 : 16",
        "1 : 4",
        "1 : 2"
      ],
      "correctIndex": 2,
      "solution": "P = σ(4πr²)T⁴ ∝ r² at the same T: 1 : 4.",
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
      "question": "Assertion (A): In the steady state, the temperature falls linearly along a uniform rod whose sides are insulated.\n\nReason (R): In the steady state the heat current is the same through every cross-section of the rod.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Same H everywhere and H = −KA dT/dx with constant K and A ⇒ dT/dx constant ⇒ linear profile. Both true; the reason explains it.",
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
      "question": "A sphere, a cube and a thin square plate, made of the same material with equal masses, are heated to the same temperature and left to cool in the same room. Initially, the one that cools most slowly is",
      "options": [
        "the cube",
        "the thin plate",
        "none — all cool at the same rate",
        "the sphere"
      ],
      "correctIndex": 3,
      "solution": "Equal mass ⇒ equal heat capacity. Rate of heat loss ∝ surface area, and the sphere has the least area for a given volume, so it cools slowest; the plate cools fastest.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: As a body is heated, the wavelength at which it radiates most strongly shifts to shorter wavelengths.\nStatement II: The total power radiated by a black body is proportional to the square of its absolute temperature.",
      "options": [
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 1,
      "solution": "Wien's law: λ_m ∝ 1/T, so I is true. Stefan's law gives P ∝ T⁴, not T², so II is false.",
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
      "question": "A liquid cools from 80 °C to 60 °C in 10 min in a room at 20 °C. Using the average form of Newton's law, the time to cool from 60 °C to 40 °C is about",
      "options": [
        "10 min",
        "20 min",
        "12.5 min",
        "16.7 min"
      ],
      "correctIndex": 3,
      "solution": "20/10 = k(70 − 20) ⇒ k = 0.04 min⁻¹. 20/t = 0.04(50 − 20) = 1.2 ⇒ t ≈ 16.7 min.",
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
      "question": "A straight brass–steel bimetallic strip (α_brass > α_steel) is cooled below room temperature. It",
      "options": [
        "stays straight but shortens",
        "twists about its length",
        "bends with the brass on the inner (concave) side",
        "bends with the brass on the outer (convex) side"
      ],
      "correctIndex": 2,
      "solution": "On cooling, brass contracts more than steel, so the brass side becomes the shorter, inner side of the curve.",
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
      "number": 9,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): When a flask of liquid is placed in hot water, the liquid level in its neck may first fall slightly before rising.\n\nReason (R): The flask is heated and expands before the heat reaches the liquid inside.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "The glass warms first, enlarging the flask so the level drops; then the liquid warms and, having the larger expansion coefficient, rises. Both true; the reason explains the assertion.",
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
      "id": "exp-specific-heat",
      "title": "Specific heat of a solid by the method of mixtures",
      "aim": "Determine the specific heat capacity of a given solid.",
      "method": [
        "Weigh the empty calorimeter with stirrer, then with water; note the water temperature.",
        "Heat the solid in boiling water (or a steam jacket) to a known temperature.",
        "Transfer it quickly into the calorimeter, stir, and record the highest steady temperature.",
        "Apply m_s c_s(t_s − t_f) = (m_w c_w + m_c c_c)(t_f − t_w) to find c_s.",
        "Precautions: transfer the solid quickly; avoid splashing; shield the calorimeter from draughts; stir gently."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-cooling-curve",
      "title": "Cooling curve of hot water",
      "aim": "Study the relation between the rate of cooling and the temperature excess of hot water.",
      "method": [
        "Fill a calorimeter with hot water and place it in a room at a steady temperature T₀.",
        "Record the water temperature every 30 s as it cools.",
        "Plot T against t (the cooling curve) and ln(T − T₀) against t.",
        "A straight ln(T − T₀) graph confirms Newton's law; its slope gives −k.",
        "Precautions: stir gently before each reading; keep the room free of draughts; use small temperature excesses."
      ],
      "provenance": {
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
      "text": "Temperature scales and conversions.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Gas thermometer; absolute zero.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Linear, area, volume expansion; α, β, γ relation (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Anomalous expansion of water; bimetallic strip; pendulum clocks.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Specific heat; calorimetry with phase change.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Latent heat; heating curve; effect of pressure.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Conduction; thermal resistance in series and parallel (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Convection.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Radiation: Kirchhoff, Stefan–Boltzmann, Wien.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Newton's law of cooling (derivation from Stefan).",
      "provenance": {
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

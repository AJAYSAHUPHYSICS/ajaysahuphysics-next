// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11UnitsAndMeasurements: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-units-and-measurements",
  "cls": "11",
  "slug": "physical-world-and-measurement",
  "title": "Units and Measurements",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 1 Units and Measurement (rationalised); instruments from the CBSE practical list",
    "neetUnit": "Unit 1 Physics and Measurement; Unit 20 Experimental Skills (vernier calipers, screw gauge)",
    "jeeMainUnit": "Unit 1 Units and Measurements; Unit 20 Experimental Skills (vernier calipers, screw gauge)",
    "jeeAdvancedArea": "General Physics: units and dimensions, dimensional analysis, least count, significant figures, error analysis (to confirm)",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "Physics is a quantitative science: every law is tested by measuring something and comparing numbers. This chapter builds the toolkit used in every later chapter. It begins with what a physical quantity is, why it needs a unit, and how the International System of Units (SI) is built from seven base units. It then asks how good a measurement is: the difference between accuracy and precision, the kinds of error, how to quote an error and how errors combine when measured values are added, multiplied or raised to powers. Significant figures give a compact way of showing how precise a number is. Two instruments — the vernier calipers and the screw gauge — show how a small auxiliary scale improves the least count, and how zero errors are corrected. The final part introduces dimensions: writing every quantity in terms of mass, length, time and the other base quantities, and using that to check equations, convert units and even predict the form of a physical law.",
    "learningOutcomes": [
      "Distinguish base and derived quantities and name the seven SI base units with their symbols.",
      "Use SI prefixes and the plane and solid angle correctly, and convert between systems of units.",
      "Distinguish accuracy from precision and classify errors as systematic or random.",
      "Calculate mean value, mean absolute error, relative and percentage error from repeated readings.",
      "Combine errors for sums, differences, products, quotients and powers.",
      "Apply the rules of significant figures to counting, rounding and arithmetic.",
      "Read a vernier calipers and a screw gauge, find their least count and correct for zero error.",
      "Write dimensional formulae and use dimensional analysis to check equations, convert units and deduce relations."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-units",
      "title": "Units",
      "ncertChapter": "XI-1 Units and Measurement (rationalised)",
      "sectionIds": [
        "physical-quantities",
        "si-units"
      ]
    },
    {
      "id": "part-measurement",
      "title": "Measurement, Errors and Significant Figures",
      "sectionIds": [
        "errors",
        "combination-of-errors",
        "significant-figures",
        "vernier",
        "screw-gauge"
      ]
    },
    {
      "id": "part-dimensions",
      "title": "Dimensions",
      "sectionIds": [
        "dimensions",
        "dimensional-analysis"
      ]
    }
  ],
  "notes": [
    {
      "id": "physical-quantities",
      "heading": "Physical quantities and units",
      "body": "A physical quantity is any property of a body or process that can be measured and expressed as a number together with a unit — length, mass, time, speed, force, temperature and so on. \"Beauty\" or \"comfort\" are not physical quantities, because there is no agreed way of measuring them.\n\nTo measure a quantity we compare it with a fixed, agreed reference of the same kind, called a unit. The result is written as\n\n  Q = n u,\n\nwhere n is the numerical value and u is the unit. A rod 2.5 m long has n = 2.5 and u = metre. The same rod is 250 cm long: the quantity Q is unchanged, so when the unit is made smaller the number grows in proportion. For any two units of the same quantity,\n\n  n₁u₁ = n₂u₂, so n ∝ 1/u.\n\nBase and derived quantities. A small set of quantities is chosen as independent; these are the base (fundamental) quantities, and their units are base units. Every other quantity is defined from them by an equation and is a derived quantity with a derived unit. Speed is distance ÷ time, so its unit is m s⁻¹; force is mass × acceleration, so its unit is kg m s⁻², named the newton (N).\n\nA good unit should be well defined, easy to reproduce anywhere, and unchanging with time and place. Older standards based on physical objects (a metal bar, a metal cylinder) failed the last test and have been replaced by definitions based on fixed values of constants of nature.\n\nSystems of units. A complete set of base and derived units is a system of units. Older systems include the CGS system (centimetre, gram, second) and the FPS system (foot, pound, second); the MKS system (metre, kilogram, second) grew into today's SI.",
      "points": [
        "Physical quantity = numerical value × unit: Q = n u.",
        "n₁u₁ = n₂u₂: a smaller unit gives a larger number.",
        "Base quantities are independent; derived quantities are defined from them.",
        "Good units are well defined, reproducible and invariant."
      ],
      "formulaRefs": [
        "f-measure"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "si-units",
      "heading": "The International System of Units (SI)",
      "body": "The Système International d'Unités (SI), adopted internationally and used in this course, has seven base quantities:\n\nBase quantity · SI unit · Symbol\nlength · metre · m\nmass · kilogram · kg\ntime · second · s\nelectric current · ampere · A\nthermodynamic temperature · kelvin · K\namount of substance · mole · mol\nluminous intensity · candela · cd\n\nSince 2019 all seven are defined by fixing exact numerical values of constants such as the speed of light c, the Planck constant h, the elementary charge e and the Boltzmann constant k; for example, the metre is the distance travelled by light in vacuum in 1/299 792 458 of a second. The physical artefacts used before (such as the platinum–iridium kilogram) are no longer the definitions.\n\nTwo dimensionless units. The radian measures a plane angle: an arc of length l on a circle of radius r subtends θ = l/r rad at the centre, so a full circle is 2π rad. The steradian measures a solid angle: a patch of area ΔA on a sphere of radius r subtends ΔΩ = ΔA/r² sr at the centre, so a whole sphere is 4π sr. Both are ratios of lengths (or areas) and have no dimensions.\n\nPrefixes. Powers of ten are written with prefixes: pico p (10⁻¹²), nano n (10⁻⁹), micro μ (10⁻⁶), milli m (10⁻³), centi c (10⁻²), kilo k (10³), mega M (10⁶), giga G (10⁹), tera T (10¹²).\n\nWriting SI units. Unit symbols are never pluralised and take no full stop (5 kg, not 5 kgs.). A unit named after a person has a capital symbol but a lower-case name (newton, N; pascal, Pa). Leave a space between number and unit (9.8 m s⁻²), and use one solidus at most (J kg⁻¹ K⁻¹, not J/kg/K).\n\nConvenient non-SI units still met in physics: 1 ångström (Å) = 10⁻¹⁰ m; 1 fermi (fm) = 10⁻¹⁵ m; 1 astronomical unit (AU) ≈ 1.496 × 10¹¹ m (mean Earth–Sun distance); 1 light-year ≈ 9.46 × 10¹⁵ m (distance light travels in a year); 1 parsec ≈ 3.08 × 10¹⁶ m; 1 unified atomic mass unit (u) ≈ 1.66 × 10⁻²⁷ kg.",
      "points": [
        "Seven base units: m, kg, s, A, K, mol, cd.",
        "Plane angle θ = l/r (rad); solid angle Ω = A/r² (sr); both dimensionless.",
        "Full circle 2π rad; full sphere 4π sr.",
        "1 ly ≈ 9.46 × 10¹⁵ m; 1 pc ≈ 3.08 × 10¹⁶ m; 1 AU ≈ 1.5 × 10¹¹ m.",
        "Symbols: no plural, no full stop; capital symbol for units named after people."
      ],
      "figures": [
        {
          "id": "fig-d01-si-base-units",
          "src": "/content/c11-units-and-measurements/D01-base-quantities.svg",
          "alt": "A central circle labelled SI joined by lines to seven boxes arranged around it, one for each base quantity with its unit and symbol: length — metre (m); mass — kilogram (kg); time — second (s); electric current — ampere (A); thermodynamic temperature — kelvin (K); amount of substance — mole (mol); luminous intensity — candela (cd). A caption notes that every other unit is a product of powers of these seven.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d02-angles",
          "src": "/content/c11-units-and-measurements/D02-angles.svg",
          "alt": "Left: a circle of radius r with two radii enclosing an arc of length l, highlighted; the angle θ at the centre equals l/r radians. Right: a sphere of radius r with a small patch of area ΔA on its surface, joined to the centre by a cone; the solid angle ΔΩ at the centre equals ΔA/r² steradians.",
          "provenance": {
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
        "f-angle"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "errors",
      "heading": "Accuracy, precision and errors",
      "body": "No measurement is exact. The error of a measurement is the difference between the measured value and the true value, which we never know exactly.\n\nAccuracy and precision. Accuracy is how close a measurement is to the true value. Precision is how close repeated measurements are to one another — set by the resolution of the instrument and the care of the observer. A set of readings can be precise but inaccurate (tightly bunched but far from the true value, e.g. a miscalibrated balance), or accurate on average but imprecise (scattered around the true value).\n\nKinds of error.\n\n- Systematic errors push every reading the same way. They come from the instrument (a zero error, a stretched tape), from the method (ignoring air resistance, heat lost to the surroundings) or from the observer (parallax from always reading a scale at an angle). Repetition does not reduce them; they are removed by better instruments, by corrections, or by better technique.\n- Random errors vary unpredictably from one reading to the next (small fluctuations in conditions, the observer's judgement of the last digit). They are reduced by taking many readings and averaging.\n- Least-count error comes from the finest division of the instrument (its least count). It is reduced by using an instrument with a smaller least count.\n\nQuoting the error of repeated readings. Suppose a quantity is measured n times, giving a₁, a₂, …, a_n.\n\n- Best estimate (mean): a_mean = (a₁ + a₂ + … + a_n)/n.\n- Absolute error of each reading: Δa_i = |a_i − a_mean|.\n- Mean absolute error: Δa_mean = (Δa₁ + Δa₂ + … + Δa_n)/n.\n\nThe result is written a = a_mean ± Δa_mean. The relative (fractional) error is δa = Δa_mean/a_mean, and the percentage error is δa × 100 %. A relative error is a better measure of quality than an absolute one: an error of 1 mm is poor in measuring a 1 cm bolt but excellent in measuring a 10 m corridor.",
      "points": [
        "Accuracy: closeness to the true value; precision: closeness of repeated readings.",
        "Systematic errors bias every reading one way; averaging does not remove them.",
        "Random errors are reduced by averaging many readings.",
        "a = a_mean ± Δa_mean; percentage error = (Δa_mean/a_mean) × 100 %."
      ],
      "figures": [
        {
          "id": "fig-d03-accuracy-precision",
          "src": "/content/c11-units-and-measurements/D03-accuracy-precision.svg",
          "alt": "Four targets, each with five measurement marks; the bull's-eye stands for the true value. First: marks tightly grouped at the centre (accurate and precise). Second: marks tightly grouped but well away from the centre (precise but not accurate). Third: marks widely scattered around the centre, averaging close to it (accurate on average but not precise). Fourth: marks scattered and off-centre (neither accurate nor precise).",
          "provenance": {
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
        "f-mean-error",
        "f-relative-error"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "combination-of-errors",
      "heading": "Combination of errors",
      "body": "Most quantities are calculated from several measured ones. We need the largest error the result can have. The rules below give that maximum error, assuming the worst case in which individual errors add up rather than cancel.\n\nSum and difference. If Z = A + B or Z = A − B, the absolute errors add:\n\n  ΔZ = ΔA + ΔB.\n\nFor a difference this is important: if A and B are nearly equal, Z is small but ΔZ is not, so the relative error of a difference can be very large.\n\nProduct and quotient. If Z = AB or Z = A/B, the relative errors add:\n\n  ΔZ/Z = ΔA/A + ΔB/B.\n\nPowers. If Z = A^p B^q / C^r, then\n\n  ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C).\n\nErrors always add — the error in a quotient is not the difference of the errors. A quantity raised to a high power contributes most to the error of the result, so it should be measured most carefully: in finding the volume of a sphere from its radius (V ∝ r³), a 1 % error in r becomes a 3 % error in V. Constants such as π or a pure number carry no error.\n\nDerivation — Maximum relative error in a product and in a power\n1. Let Z = AB with measured values A ± ΔA and B ± ΔB. Then Z ± ΔZ = (A ± ΔA)(B ± ΔB) = AB ± BΔA ± AΔB ± ΔA ΔB.\n2. Divide by Z = AB: 1 ± ΔZ/Z = 1 ± ΔA/A ± ΔB/B ± (ΔA/A)(ΔB/B).\n3. The relative errors are small, so their product is negligible. Taking the worst case, with both errors in the same direction, ΔZ/Z = ΔA/A + ΔB/B.\n4. For a quotient Z = A/B, write it as A × B⁻¹; to first order (B ± ΔB)⁻¹ = B⁻¹(1 ∓ ΔB/B), and the worst case again adds the relative errors.\n5. A power Z = A^p is a product of p equal factors, each with relative error ΔA/A, so ΔZ/Z = p ΔA/A; combining with the product rule gives the general result.\nResult: Z = A^p B^q / C^r ⇒ ΔZ/Z = p ΔA/A + q ΔB/B + r ΔC/C (maximum relative error).",
      "points": [
        "Sum or difference: absolute errors add.",
        "Product or quotient: relative errors add.",
        "Power p multiplies the relative error by p.",
        "Errors never subtract; measure the highest-power quantity most carefully."
      ],
      "formulaRefs": [
        "f-error-sum",
        "f-error-product",
        "f-error-power"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "significant-figures",
      "heading": "Significant figures",
      "body": "The way a number is written shows how precisely it is known. The significant figures of a measured value are the digits that are reliably known plus the first uncertain digit. A length written as 4.30 cm claims precision to 0.01 cm; written as 4.3 cm it claims only 0.1 cm.\n\nCounting rules.\n\n1. All non-zero digits are significant (2.47 has 3).\n2. Zeros between non-zero digits are significant (3.008 has 4).\n3. Leading zeros — zeros before the first non-zero digit — are not significant; they only fix the decimal point (0.0062 has 2).\n4. Trailing zeros after a decimal point are significant (6.200 has 4; 0.050 has 2).\n5. Trailing zeros in a whole number without a decimal point are ambiguous (is 4500 two, three or four?). Scientific notation removes the doubt: 4.5 × 10³ has 2, 4.500 × 10³ has 4.\n\nChanging units never changes the number of significant figures: 3.20 m = 320 cm is ambiguous, but 3.20 m = 3.20 × 10² cm keeps three. In scientific notation a × 10^b (1 ≤ a < 10), every digit of a is significant; the power of ten (b) is the order of magnitude. When a is large it is rounded up to b + 1. The cut-off is a convention: the one most often used in school texts is a > 5, while others use a > √10 ≈ 3.16 (the midpoint on a logarithmic scale).\n\nArithmetic.\n\n- Multiplication and division: the result keeps as many significant figures as the factor with the fewest. 2.5 m × 1.234 m = 3.085 m² → 3.1 m².\n- Addition and subtraction: the result keeps as many decimal places as the term with the fewest. 12.6 g + 0.347 g = 12.947 g → 12.9 g.\n- Exact numbers (the 2 in 2πr, counted objects) have unlimited significant figures and do not limit the result.\n\nRounding. Drop the unwanted digits: if the first dropped digit is more than 5, raise the last kept digit by one; if less than 5, leave it. If the dropped part is exactly 5, a common convention is to leave the kept digit unchanged if it is even and raise it if it is odd (2.65 → 2.6; 2.75 → 2.8), so that rounding up and down balance over many numbers. In a multi-step calculation, keep one extra digit in the intermediate results and round only the final answer.",
      "points": [
        "Non-zero digits and enclosed zeros count; leading zeros do not.",
        "Trailing zeros after a decimal point count.",
        "× and ÷: fewest significant figures; + and −: fewest decimal places.",
        "Exact numbers never limit the significant figures.",
        "Round only the final answer; changing units does not change significant figures."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "vernier",
      "heading": "The vernier calipers",
      "body": "A metre rule can be read to 1 mm. The vernier calipers reads lengths to 0.1 mm or better by adding a small sliding scale, the vernier scale, alongside the main scale.\n\nPrinciple. The vernier scale has N divisions whose total length equals (N − 1) main-scale divisions. Each vernier division is therefore slightly shorter than a main-scale division, and the difference is the least count:\n\n  LC = 1 MSD − 1 VSD = (1/N) MSD.\n\nWith 1 MSD = 1 mm and 10 vernier divisions spanning 9 mm, LC = 0.1 mm; with 20 divisions spanning 19 mm, LC = 0.05 mm.\n\nTaking a reading. Close the jaws gently on the object. Read the main scale just before the vernier zero: this is the main scale reading (MSR). Find the vernier line that lines up exactly with some main-scale line; its number n is the vernier coincidence. Then\n\n  observed reading = MSR + n × LC.\n\nZero error. With the jaws closed, the vernier zero should coincide with the main-scale zero. If it lies to the right of the main zero, every reading is too large: the zero error is positive, equal to +n₀ × LC, where n₀ is the coinciding vernier line. If the vernier zero lies to the left, the zero error is negative, equal to −(N − n₀) × LC. In both cases\n\n  corrected reading = observed reading − (zero error), with the sign of the zero error included.\n\nThe calipers has outside jaws for external diameters, inside jaws for internal diameters, and a depth rod.\n\nDerivation — Least count of a vernier scale\n1. Let one main-scale division be s and let N vernier divisions cover (N − 1) main-scale divisions.\n2. Length of one vernier division: v = (N − 1)s/N.\n3. Difference between one main-scale and one vernier division: s − v = s − (N − 1)s/N = s/N.\n4. If the n-th vernier line coincides with a main-scale line, the vernier zero lies n(s − v) beyond the main-scale line just before it, so the reading is MSR + n × s/N.\nResult: LC = 1 MSD − 1 VSD = MSD/N; reading = MSR + n × LC (then correct for zero error).",
      "points": [
        "N VSD = (N − 1) MSD ⇒ LC = MSD/N.",
        "Reading = MSR + n × LC.",
        "Vernier zero right of main zero: positive zero error +n₀ × LC.",
        "Vernier zero left of main zero: negative zero error −(N − n₀) × LC.",
        "Corrected = observed − zero error (with sign)."
      ],
      "figures": [
        {
          "id": "fig-d04-vernier",
          "src": "/content/c11-units-and-measurements/D04-vernier.svg",
          "alt": "Close-up of a vernier calipers scale. The main scale is marked in millimetres, with 2, 3 and 4 marking 20, 30 and 40 mm. The sliding vernier scale has 10 divisions spanning 9 mm, so its least count is 0.1 mm. The vernier zero lies just past the 23 mm mark, so the main-scale reading is 23 mm, and the 6th vernier line lines up exactly with a main-scale line. The reading is 23 mm + 6 × 0.1 mm = 23.6 mm.",
          "provenance": {
            "origin": "original",
            "sources": [],
            "author": "AjaySahuPhysics (AI-assisted draft)",
            "aiAssisted": true,
            "review": {
              "reviewer": null,
              "status": "pending"
            }
          }
        },
        {
          "id": "fig-d07-zero-error",
          "src": "/content/c11-units-and-measurements/D07-zero-error.svg",
          "alt": "Two vernier scales with the jaws closed. Left, positive zero error: the vernier zero lies to the right of the main-scale zero and the 4th vernier line coincides with a main-scale line, so the zero error is +4 × 0.1 mm = +0.4 mm. Right, negative zero error: the vernier zero lies to the left of the main-scale zero and the 7th vernier line coincides, so the zero error is −(10 − 7) × 0.1 mm = −0.3 mm. A caption states that the corrected reading is the observed reading minus the zero error, with its sign.",
          "provenance": {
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
        "f-vernier"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "screw-gauge",
      "heading": "The screw gauge",
      "body": "For still smaller lengths — the diameter of a wire, the thickness of a sheet — a screw gauge (micrometer) is used. It works on the principle that a screw advances by a fixed distance, the pitch, for each complete turn.\n\nPitch and least count. The pitch is the distance moved along the linear (main) scale on the sleeve for one rotation of the thimble. The thimble carries a circular scale of N equal divisions. Turning the thimble by one division moves the screw by pitch/N:\n\n  LC = pitch / N.\n\nA gauge with a 0.5 mm pitch and 50 circular divisions has LC = 0.01 mm. The pitch is found by turning the thimble through a known number of rotations and noting the distance moved on the linear scale.\n\nTaking a reading. Place the wire between the anvil and the spindle and turn the ratchet until it slips, so that the pressure is always the same. Note the last visible mark on the linear scale (the linear or pitch scale reading, PSR) and the circular-scale division lying on the reference line (the circular scale reading, CSR). Then\n\n  observed reading = PSR + CSR × LC.\n\nZero error. With the studs touching, the zero of the circular scale should lie on the reference line. If instead the gauge already shows a positive reading, the zero error is positive; if the circular zero has not yet reached the line, the reading is short of zero and the error is negative. As with the vernier, corrected reading = observed reading − (zero error).\n\nBacklash error. Wear in the threads lets the screw turn slightly without advancing when its direction is reversed. It is avoided by always turning the screw in one direction while taking a reading.",
      "points": [
        "LC = pitch / number of circular divisions.",
        "Reading = PSR + CSR × LC.",
        "Use the ratchet for constant pressure.",
        "Corrected = observed − zero error (with sign).",
        "Avoid backlash by turning in one direction only."
      ],
      "figures": [
        {
          "id": "fig-d05-screw-gauge",
          "src": "/content/c11-units-and-measurements/D05-screw-gauge.svg",
          "alt": "Close-up of a screw gauge. The sleeve carries a horizontal reference line with millimetre marks above it, numbered 0 to 3, and half-millimetre marks below it. The edge of the thimble has just passed the 3.5 mm mark, so the pitch-scale reading is 3.5 mm. The thimble carries a circular scale of 50 divisions; division 27 lies on the reference line. With a pitch of 0.5 mm the least count is 0.01 mm, and the reading is 3.5 mm + 27 × 0.01 mm = 3.77 mm.",
          "provenance": {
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
        "f-screw"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dimensions",
      "heading": "Dimensions and dimensional formulae",
      "body": "Every derived quantity can be written as a product of powers of the base quantities. In mechanics the base quantities are mass, length and time, written [M], [L] and [T]; electric current [A], temperature [K], amount of substance [mol] and luminous intensity [cd] complete the set.\n\nThe powers to which the base quantities are raised are the dimensions of the quantity, and the expression is its dimensional formula. Velocity = length/time, so [v] = [M⁰ L T⁻¹]: velocity has dimension 1 in length, −1 in time and 0 in mass. Force = mass × acceleration, so [F] = [M L T⁻²].\n\nQuantity · Defining relation · Dimensional formula · SI unit\narea, volume · l², l³ · [L²], [L³] · m², m³\ndensity · m/V · [M L⁻³] · kg m⁻³\nvelocity, acceleration · dx/dt, dv/dt · [L T⁻¹], [L T⁻²] · m s⁻¹, m s⁻²\nmomentum, impulse · mv, FΔt · [M L T⁻¹] · kg m s⁻¹ = N s\nforce · ma · [M L T⁻²] · N\nwork, energy, torque · Fd, r × F · [M L² T⁻²] · J (N m for torque)\npower · W/t · [M L² T⁻³] · W\npressure, stress, elastic modulus · F/A · [M L⁻¹ T⁻²] · Pa\nfrequency, angular velocity · 1/T, θ/t · [T⁻¹] · Hz, rad s⁻¹\nangular momentum, Planck constant · mvr, E/ν · [M L² T⁻¹] · J s\nsurface tension, spring constant · F/l · [M T⁻²] · N m⁻¹\ncoefficient of viscosity · F/(A dv/dx) · [M L⁻¹ T⁻¹] · Pa s\ngravitational constant · F r²/(m₁m₂) · [M⁻¹ L³ T⁻²] · N m² kg⁻²\ncharge · It · [A T] · C\npotential difference · W/q · [M L² T⁻³ A⁻¹] · V\nresistance · V/I · [M L² T⁻³ A⁻²] · Ω\nspecific heat capacity · Q/(mΔT) · [L² T⁻² K⁻¹] · J kg⁻¹ K⁻¹\ngas constant R · PV/(nT) · [M L² T⁻² K⁻¹ mol⁻¹] · J mol⁻¹ K⁻¹\n\nDimensionless quantities — strain, refractive index, relative density, angle, and any ratio of like quantities — have dimensional formula [M⁰ L⁰ T⁰]. A dimensionless quantity may still carry a unit (the radian). Conversely, quantities with the same dimensions need not be the same physical quantity: work and torque are both [M L² T⁻²].",
      "points": [
        "Dimensional formula: powers of [M], [L], [T], [A], [K], [mol], [cd].",
        "[F] = [M L T⁻²]; [E] = [M L² T⁻²]; [P] = [M L⁻¹ T⁻²].",
        "[h] = [angular momentum] = [M L² T⁻¹]; [G] = [M⁻¹ L³ T⁻²].",
        "Angles, strain and ratios are dimensionless.",
        "Same dimensions do not mean the same quantity (work and torque)."
      ],
      "formulaRefs": [
        "f-dim-formula"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "dimensional-analysis",
      "heading": "Dimensional analysis and its uses",
      "body": "The principle of homogeneity states that quantities can be added, subtracted or equated only if they have the same dimensions. Every term in a correct physical equation therefore has the same dimensions. This simple rule has three uses.\n\n1. Checking an equation. In s = ut + ½at², each term has dimensions [L]: [ut] = [L T⁻¹][T] and [at²] = [L T⁻²][T²]. An equation that fails this test is certainly wrong. One that passes may still be wrong: dimensions cannot detect a wrong numerical factor (½ or 2π) or a missing dimensionless term.\n\nArguments of functions such as sin x, eˣ and log x must be dimensionless, so in y = A sin(ωt − kx) the products ωt and kx have no dimensions: [ω] = [T⁻¹] and [k] = [L⁻¹].\n\n2. Converting units. A quantity with dimensional formula [M^a L^b T^c] has numerical value n₁ in units (M₁, L₁, T₁) and n₂ in units (M₂, L₂, T₂). Because the quantity itself is the same,\n\n  n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c.\n\nFor example, 1 N = 1 kg m s⁻²; in CGS units n₂ = 1 × (1000 g/1 g)¹ (100 cm/1 cm)¹ (1 s/1 s)⁻² = 10⁵, so 1 N = 10⁵ dyn.\n\n3. Deducing the form of a relation. If we can guess which quantities a result depends on, matching dimensions fixes the powers. The period of a simple pendulum might depend on the mass m of the bob, the length l and g. Writing T = k m^x l^y g^z and matching powers gives x = 0, y = ½, z = −½, so T = k√(l/g); experiment (or a full theory) gives k = 2π.\n\nLimitations. Dimensional analysis gives no numerical constants; it cannot be used when a quantity depends on more variables than there are base dimensions to match (three in mechanics) unless extra information is available; it cannot deduce relations containing sums of terms, exponentials or trigonometric functions; and it cannot tell apart quantities with the same dimensions.\n\nDerivation — Period of a simple pendulum by dimensional analysis\n1. Assume T = k m^x l^y g^z, with k a dimensionless constant.\n2. Dimensions: [T] = [M]^x [L]^y [L T⁻²]^z = [M^x L^(y+z) T^(−2z)].\n3. Matching powers of M, L and T: x = 0; y + z = 0; −2z = 1.\n4. So z = −½, y = ½ and x = 0: T = k √(l/g). The period does not depend on the mass of the bob.\nResult: T = k√(l/g) (experiment gives k = 2π).",
      "points": [
        "Only like dimensions can be added or equated.",
        "A dimensionally correct equation may still be wrong by a numerical factor.",
        "Arguments of sin, exp and log are dimensionless.",
        "n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c.",
        "Matching powers of M, L, T gives at most three unknown exponents."
      ],
      "figures": [
        {
          "id": "fig-d06-pendulum",
          "src": "/content/c11-units-and-measurements/D06-pendulum.svg",
          "alt": "Left: a simple pendulum, a bob of mass m on a string of length l hanging from a fixed support and displaced through a small angle from the vertical; an arrow shows the acceleration due to gravity g acting downward. Right: the dimensional working. Assume T = k m^x l^y g^z. Then [T] = [M]^x [L]^y [L T⁻²]^z. Matching powers: M gives x = 0, L gives y + z = 0, T gives −2z = 1. So z = −½, y = ½ and T = k√(l/g).",
          "provenance": {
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
        "f-homogeneity",
        "f-conversion"
      ],
      "provenance": {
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
      "text": "Q = n u; n₁u₁ = n₂u₂, so a smaller unit gives a larger number.",
      "ref": "physical-quantities",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Base quantities are independent; all others are derived from them.",
      "ref": "physical-quantities",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "SI base units: m, kg, s, A, K, mol, cd — defined by fixed constants since 2019.",
      "ref": "si-units",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "θ = l/r rad, ΔΩ = ΔA/r² sr; 2π rad in a circle, 4π sr in a sphere.",
      "ref": "si-units",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "1 ly ≈ 9.46 × 10¹⁵ m; 1 pc ≈ 3.08 × 10¹⁶ m; 1 Å = 10⁻¹⁰ m; 1 fm = 10⁻¹⁵ m.",
      "ref": "si-units",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Accuracy: nearness to the true value; precision: nearness of repeated readings.",
      "ref": "errors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Systematic errors are not reduced by averaging; random errors are.",
      "ref": "errors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Δa_mean = mean of |a_i − a_mean|; percentage error = Δa_mean/a_mean × 100 %.",
      "ref": "errors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sum/difference: absolute errors add; product/quotient: relative errors add.",
      "ref": "combination-of-errors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Z = A^p B^q/C^r ⇒ ΔZ/Z = pΔA/A + qΔB/B + rΔC/C.",
      "ref": "combination-of-errors",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Leading zeros never count; trailing zeros after a decimal point do.",
      "ref": "significant-figures",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "× and ÷: fewest significant figures; + and −: fewest decimal places.",
      "ref": "significant-figures",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vernier: LC = MSD/N; reading = MSR + n × LC − zero error.",
      "ref": "vernier",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Screw gauge: LC = pitch/N; reading = PSR + CSR × LC − zero error.",
      "ref": "screw-gauge",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "[F] = M L T⁻²; [E] = M L² T⁻²; [h] = M L² T⁻¹; [G] = M⁻¹ L³ T⁻².",
      "ref": "dimensions",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Angles, strain and refractive index are dimensionless.",
      "ref": "dimensions",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Homogeneity checks equations but cannot find numerical constants.",
      "ref": "dimensional-analysis",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "n₂ = n₁(M₁/M₂)^a(L₁/L₂)^b(T₁/T₂)^c.",
      "ref": "dimensional-analysis",
      "provenance": {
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
      "id": "f-measure",
      "label": "Measured value and change of unit",
      "expression": "Q = n u; n₁u₁ = n₂u₂",
      "variables": [
        {
          "symbol": "n",
          "name": "numerical value",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "u",
          "name": "unit",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "the same quantity expressed in two units"
      ],
      "derivedFrom": "Definition of measurement",
      "commonMistakes": [
        "multiplying instead of dividing when changing to a smaller unit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-angle",
      "label": "Plane and solid angle",
      "expression": "θ = l/r (rad); ΔΩ = ΔA/r² (sr)",
      "variables": [
        {
          "symbol": "θ",
          "name": "plane angle",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "l",
          "name": "arc length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "r",
          "name": "radius",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "ΔΩ",
          "name": "solid angle",
          "unit": "sr",
          "dimension": "[1]"
        },
        {
          "symbol": "ΔA",
          "name": "area of the patch on the sphere",
          "unit": "m²",
          "dimension": "[L2]"
        }
      ],
      "conditions": [
        "arc and patch measured on a circle or sphere of radius r"
      ],
      "derivedFrom": "Definitions of radian and steradian",
      "commonMistakes": [
        "using degrees in θ = l/r"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-mean-error",
      "label": "Mean value and mean absolute error",
      "expression": "a_mean = (Σ a_i)/n; Δa_i = |a_i − a_mean|; Δa_mean = (Σ Δa_i)/n",
      "variables": [
        {
          "symbol": "a_i",
          "name": "individual reading",
          "unit": "unit of a",
          "dimension": "[L]"
        },
        {
          "symbol": "Δa_mean",
          "name": "mean absolute error",
          "unit": "unit of a",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "n repeated readings of the same quantity"
      ],
      "derivedFrom": "Averaging repeated readings",
      "commonMistakes": [
        "keeping the signs of the deviations so that they cancel"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-relative-error",
      "label": "Relative and percentage error",
      "expression": "δa = Δa_mean/a_mean; percentage error = δa × 100 %",
      "variables": [
        {
          "symbol": "δa",
          "name": "relative (fractional) error",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "a_mean",
          "name": "mean value",
          "unit": "unit of a",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "a_mean ≠ 0"
      ],
      "derivedFrom": "Error compared with the size of the quantity",
      "commonMistakes": [
        "quoting a percentage error with a unit"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-error-sum",
      "label": "Error in a sum or difference",
      "expression": "Z = A ± B ⇒ ΔZ = ΔA + ΔB",
      "variables": [
        {
          "symbol": "ΔZ",
          "name": "maximum absolute error in Z",
          "unit": "unit of Z",
          "dimension": "[L]"
        },
        {
          "symbol": "ΔA, ΔB",
          "name": "absolute errors",
          "unit": "unit of Z",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "maximum (worst-case) error"
      ],
      "derivedFrom": "Worst case of (A ± ΔA) ± (B ± ΔB)",
      "commonMistakes": [
        "subtracting errors for a difference"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-error-product",
      "label": "Error in a product or quotient",
      "expression": "Z = AB or A/B ⇒ ΔZ/Z = ΔA/A + ΔB/B",
      "variables": [
        {
          "symbol": "ΔZ/Z",
          "name": "relative error in Z",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "ΔA/A, ΔB/B",
          "name": "relative errors",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "small relative errors; maximum error"
      ],
      "derivedFrom": "Expanding (A ± ΔA)(B ± ΔB) to first order",
      "commonMistakes": [
        "subtracting relative errors for a quotient"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-error-power",
      "label": "Error in a power",
      "expression": "Z = A^p B^q / C^r ⇒ ΔZ/Z = p ΔA/A + q ΔB/B + r ΔC/C",
      "variables": [
        {
          "symbol": "p, q, r",
          "name": "powers",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "ΔZ/Z",
          "name": "relative error in Z",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "small relative errors; maximum error"
      ],
      "derivedFrom": "Product rule applied p times",
      "commonMistakes": [
        "using r with a minus sign for a quantity in the denominator"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-vernier",
      "label": "Vernier calipers",
      "expression": "LC = 1 MSD − 1 VSD = MSD/N; reading = MSR + n × LC − (zero error)",
      "variables": [
        {
          "symbol": "LC",
          "name": "least count",
          "unit": "mm",
          "dimension": "[L]"
        },
        {
          "symbol": "N",
          "name": "number of vernier divisions covering N − 1 MSD",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "n",
          "name": "coinciding vernier division",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "N VSD = (N − 1) MSD"
      ],
      "derivedFrom": "Difference of one main and one vernier division",
      "commonMistakes": [
        "adding a positive zero error instead of subtracting it"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-screw",
      "label": "Screw gauge",
      "expression": "LC = pitch/N; reading = PSR + CSR × LC − (zero error)",
      "variables": [
        {
          "symbol": "pitch",
          "name": "advance per rotation",
          "unit": "mm",
          "dimension": "[L]"
        },
        {
          "symbol": "N",
          "name": "divisions on the circular scale",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "CSR",
          "name": "circular-scale division on the reference line",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "screw turned in one direction (no backlash)"
      ],
      "derivedFrom": "One circular division moves the spindle pitch/N",
      "commonMistakes": [
        "taking the pitch as 1 mm when the linear scale is marked in half-millimetres"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-dim-formula",
      "label": "Dimensional formula (example: force)",
      "expression": "[F] = [m][a] = [M L T⁻²]",
      "variables": [
        {
          "symbol": "[M], [L], [T]",
          "name": "dimensions of mass, length, time",
          "unit": "kg, m, s",
          "dimension": "[1]"
        },
        {
          "symbol": "F",
          "name": "force",
          "unit": "N",
          "dimension": "[M L T-2]"
        }
      ],
      "conditions": [
        "write the defining relation, then replace each quantity by its dimensions"
      ],
      "derivedFrom": "F = ma",
      "commonMistakes": [
        "giving numbers such as ½ or π a dimension"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-homogeneity",
      "label": "Principle of homogeneity (example)",
      "expression": "s = ut + ½at²: [L] = [L T⁻¹][T] = [L T⁻²][T²]",
      "variables": [
        {
          "symbol": "s",
          "name": "displacement",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "u",
          "name": "initial velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "a",
          "name": "acceleration",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        },
        {
          "symbol": "t",
          "name": "time",
          "unit": "s",
          "dimension": "[T]"
        }
      ],
      "conditions": [
        "every added or equated term has the same dimensions"
      ],
      "derivedFrom": "Only like quantities can be added",
      "commonMistakes": [
        "concluding that a dimensionally correct equation must be right"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-conversion",
      "label": "Conversion between systems of units",
      "expression": "n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c",
      "variables": [
        {
          "symbol": "n₁, n₂",
          "name": "numerical values in the two systems",
          "unit": "—",
          "dimension": "[1]"
        },
        {
          "symbol": "a, b, c",
          "name": "dimensions of the quantity",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "quantity of dimensional formula [M^a L^b T^c]"
      ],
      "derivedFrom": "n₁u₁ = n₂u₂ with u = [M]^a[L]^b[T]^c",
      "commonMistakes": [
        "inverting the unit ratios"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pendulum-dim",
      "label": "Pendulum period from dimensions",
      "expression": "T = k √(l/g)",
      "variables": [
        {
          "symbol": "T",
          "name": "period",
          "unit": "s",
          "dimension": "[T]"
        },
        {
          "symbol": "l",
          "name": "length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "g",
          "name": "acceleration due to gravity",
          "unit": "m s⁻²",
          "dimension": "[L T-2]"
        },
        {
          "symbol": "k",
          "name": "dimensionless constant (2π)",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "small oscillations; period depends only on m, l and g"
      ],
      "derivedFrom": "Matching powers of M, L, T",
      "commonMistakes": [
        "expecting dimensional analysis to give k = 2π"
      ],
      "provenance": {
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
      "id": "g-units",
      "title": "G1 — Units and angles",
      "formulaIds": [
        "f-measure",
        "f-angle"
      ]
    },
    {
      "id": "g-errors",
      "title": "G2 — Errors and their combination",
      "formulaIds": [
        "f-mean-error",
        "f-relative-error",
        "f-error-sum",
        "f-error-product",
        "f-error-power"
      ]
    },
    {
      "id": "g-instruments",
      "title": "G3 — Vernier calipers and screw gauge",
      "formulaIds": [
        "f-vernier",
        "f-screw"
      ]
    },
    {
      "id": "g-dimensions",
      "title": "G4 — Dimensions and dimensional analysis",
      "formulaIds": [
        "f-dim-formula",
        "f-homogeneity",
        "f-conversion",
        "f-pendulum-dim"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-measure",
    "f-angle",
    "f-mean-error",
    "f-relative-error",
    "f-error-sum",
    "f-error-product",
    "f-error-power",
    "f-vernier"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-16",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A train runs at 72 km h⁻¹. Express its speed in m s⁻¹.",
      "steps": [
        "Given: v = 72 km h⁻¹; 1 km = 1000 m; 1 h = 3600 s",
        "Required: v in m s⁻¹",
        "Principle: Replace each unit by its value in the new units: n₁u₁ = n₂u₂. — The speed itself does not change; only the unit in which it is counted.",
        "72 km h⁻¹ = 72 × 1000 m / 3600 s.",
        "= 72 000/3600 m s⁻¹ = 20 m s⁻¹.",
        "Alternative: Shortcut: multiply km h⁻¹ by 5/18.",
        "Trap: Multiplying by 3.6 instead of dividing, which gives 259 m s⁻¹."
      ],
      "answer": "20 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-measure"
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
      "problem": "How many significant figures are there in the measured value 0.007020 kg?",
      "steps": [
        "Given: 0.007020 kg",
        "Required: number of significant figures",
        "Principle: Leading zeros are not significant; zeros between non-zero digits and trailing zeros after the decimal point are. — The leading zeros only place the decimal point; the final zero shows the value was read to 10⁻⁶ kg.",
        "Ignore the three leading zeros in 0.00…",
        "Count 7, 0 (enclosed) and 2, 0 (trailing after the decimal point): 4 figures.",
        "In scientific notation the value is 7.020 × 10⁻³ kg, which shows 4 figures directly.",
        "Alternative: Written as 7.020 g it still has 4 significant figures: changing units does not change them.",
        "Trap: Counting the leading zeros (answer 7) or dropping the final zero (answer 3)."
      ],
      "answer": "4 significant figures",
      "answerUnit": "significant figures",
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
      "problem": "The period of an oscillating spring is timed five times: 1.92 s, 1.98 s, 2.04 s, 1.95 s and 2.01 s. Find the mean period, the mean absolute error and the percentage error, and write the result.",
      "steps": [
        "Given: readings 1.92, 1.98, 2.04, 1.95, 2.01 s",
        "Required: T_mean, ΔT_mean, percentage error",
        "Principle: a_mean = Σa_i/n; Δa_mean = Σ|a_i − a_mean|/n. — Averaging reduces random error; the mean absolute error measures the spread.",
        "Sum = 9.90 s, so T_mean = 9.90/5 = 1.98 s.",
        "Deviations: 0.06, 0.00, 0.06, 0.03, 0.03 s; their sum is 0.18 s.",
        "ΔT_mean = 0.18/5 = 0.036 s ≈ 0.04 s.",
        "Percentage error = 0.036/1.98 × 100 ≈ 1.8 %; result T = 1.98 ± 0.04 s.",
        "Alternative: The error is rounded to one significant figure and the mean is quoted to the same decimal place.",
        "Trap: Keeping the signs of the deviations, which always add to zero."
      ],
      "answer": "1.98 ± 0.04 s",
      "answerUnit": "s",
      "formulaRefs": [
        "f-mean-error",
        "f-relative-error"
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
      "problem": "In a vernier calipers, 1 main-scale division is 1 mm and 20 vernier divisions coincide with 19 main-scale divisions. Find the least count.",
      "steps": [
        "Given: 1 MSD = 1 mm; 20 VSD = 19 MSD",
        "Required: LC",
        "Principle: LC = 1 MSD − 1 VSD = MSD/N. — Each step of one vernier division along the scale gains 1 MSD − 1 VSD on the main scale.",
        "1 VSD = 19/20 mm = 0.95 mm.",
        "LC = 1 − 0.95 = 0.05 mm (= 1 mm/20).",
        "Alternative: A 10-division vernier on the same main scale has LC = 0.1 mm.",
        "Trap: Answering 0.95 mm, the length of one vernier division."
      ],
      "answer": "0.05 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-vernier"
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
      "problem": "A screw gauge has a pitch of 0.5 mm and 50 divisions on its circular scale, and no zero error. Measuring a rod, the pitch-scale reading is 3.5 mm and division 27 of the circular scale is on the reference line. Find the diameter.",
      "steps": [
        "Given: pitch = 0.5 mm; N = 50; PSR = 3.5 mm; CSR = 27",
        "Required: d",
        "Principle: LC = pitch/N; reading = PSR + CSR × LC. — Each circular division advances the spindle by pitch/N.",
        "LC = 0.5/50 = 0.01 mm.",
        "d = 3.5 + 27 × 0.01 = 3.77 mm.",
        "Alternative: The answer has three significant figures, the last one set by the least count.",
        "Trap: Using 0.5 mm as the least count or forgetting the half-millimetre mark (3.27 mm)."
      ],
      "answer": "3.77 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-screw"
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
      "problem": "Using F = G m₁m₂/r², find the dimensional formula and the SI unit of G.",
      "steps": [
        "Given: F = G m₁m₂/r²",
        "Required: [G] and its unit",
        "Principle: Rearrange the defining relation and replace each quantity by its dimensions. — G must make the right-hand side a force.",
        "G = F r²/(m₁m₂).",
        "[G] = [M L T⁻²][L²]/[M²] = [M⁻¹ L³ T⁻²].",
        "Unit: N m² kg⁻² (= m³ kg⁻¹ s⁻²).",
        "Alternative: The numerical value of G (6.67 × 10⁻¹¹ in SI) depends on the units; its dimensions do not.",
        "Trap: Writing [M L³ T⁻²] by forgetting that the two masses are in the denominator."
      ],
      "answer": "[M⁻¹ L³ T⁻²]; N m² kg⁻²",
      "answerUnit": "N m² kg⁻²",
      "formulaRefs": [
        "f-dim-formula"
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
      "problem": "A metal cylinder has mass 40.0 ± 0.2 g, radius 1.00 ± 0.01 cm and length 5.00 ± 0.05 cm. Find the maximum percentage error in its density.",
      "steps": [
        "Given: m = 40.0 ± 0.2 g; r = 1.00 ± 0.01 cm; L = 5.00 ± 0.05 cm",
        "Required: Δρ/ρ × 100",
        "Principle: ρ = m/(πr²L), so Δρ/ρ = Δm/m + 2Δr/r + ΔL/L. — Relative errors add for products and quotients; the power 2 doubles the error in r.",
        "Δm/m = 0.2/40.0 = 0.5 %.",
        "2Δr/r = 2 × 0.01/1.00 = 2 %.",
        "ΔL/L = 0.05/5.00 = 1 %.",
        "Δρ/ρ = 0.5 + 2 + 1 = 3.5 %.",
        "Alternative: The radius contributes most, so it is the measurement to improve first.",
        "Trap: Subtracting the errors of the quantities in the denominator."
      ],
      "answer": "3.5 %",
      "answerUnit": "%",
      "formulaRefs": [
        "f-error-power"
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
      "problem": "Two lengths are measured as l₁ = 25.4 ± 0.2 cm and l₂ = 12.1 ± 0.1 cm. Find l₁ − l₂ with its error, and the percentage error of the difference.",
      "steps": [
        "Given: l₁ = 25.4 ± 0.2 cm; l₂ = 12.1 ± 0.1 cm",
        "Required: l₁ − l₂ ± Δ",
        "Principle: For a difference the absolute errors add. — In the worst case one length is over-read and the other under-read.",
        "l₁ − l₂ = 13.3 cm.",
        "Δ = 0.2 + 0.1 = 0.3 cm, so l₁ − l₂ = 13.3 ± 0.3 cm.",
        "Percentage error = 0.3/13.3 × 100 ≈ 2.3 %, larger than that of either length (0.8 %).",
        "Alternative: The closer the two lengths, the larger the relative error of their difference.",
        "Trap: Writing the error as 0.2 − 0.1 = 0.1 cm."
      ],
      "answer": "13.3 ± 0.3 cm",
      "answerUnit": "cm",
      "formulaRefs": [
        "f-error-sum"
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
      "level": "board",
      "problem": "A rectangular plate measures 4.234 m by 1.05 m. Give its area to the correct number of significant figures.",
      "steps": [
        "Given: l = 4.234 m (4 s.f.); b = 1.05 m (3 s.f.)",
        "Required: A",
        "Principle: In multiplication the result keeps the number of significant figures of the least precise factor. — The result cannot be more precise than the worst measurement.",
        "4.234 × 1.05 = 4.4457 m².",
        "The fewest significant figures is 3 (in 1.05).",
        "Round to 3 figures: A = 4.45 m².",
        "Alternative: The perimeter, 2(4.234 + 1.05) = 10.57 m, follows the decimal-place rule instead (two decimal places).",
        "Trap: Writing all five digits, 4.4457 m²."
      ],
      "answer": "4.45 m²",
      "answerUnit": "m²",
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
      "problem": "In SI, h = 6.63 × 10⁻³⁴ J s. Find its value in CGS units (erg s).",
      "steps": [
        "Given: n₁ = 6.63 × 10⁻³⁴; [h] = [M L² T⁻¹]; 1 kg = 1000 g; 1 m = 100 cm",
        "Required: n₂",
        "Principle: n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c. — The quantity is the same; its number changes with the size of the units.",
        "a = 1, b = 2, c = −1; M₁/M₂ = 1000, L₁/L₂ = 100, T₁/T₂ = 1.",
        "n₂ = 6.63 × 10⁻³⁴ × (1000)¹ × (100)² × 1.",
        "= 6.63 × 10⁻³⁴ × 10³ × 10⁴ = 6.63 × 10⁻²⁷.",
        "Alternative: Check: 1 J = 10⁷ erg, so 6.63 × 10⁻³⁴ J s = 6.63 × 10⁻²⁷ erg s directly.",
        "Trap: Using (1/1000) for the mass ratio, which gives 6.63 × 10⁻³³."
      ],
      "answer": "6.63 × 10⁻²⁷ erg s",
      "answerUnit": "erg s",
      "formulaRefs": [
        "f-conversion"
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
      "problem": "The speed v of a transverse wave on a stretched string is thought to depend on the tension F and the mass per unit length μ. Find the form of the relation.",
      "steps": [
        "Given: [F] = [M L T⁻²]; [μ] = [M L⁻¹]",
        "Required: v in terms of F and μ",
        "Principle: Write v = k F^x μ^y and match the powers of M, L and T. — Every term of a correct equation has the same dimensions.",
        "[L T⁻¹] = [M L T⁻²]^x [M L⁻¹]^y = [M^(x+y) L^(x−y) T^(−2x)].",
        "T: −2x = −1, so x = ½. M: x + y = 0, so y = −½.",
        "Check L: x − y = ½ + ½ = 1 ✔. So v = k√(F/μ).",
        "Alternative: A full analysis gives k = 1.",
        "Trap: Expecting the method to give the constant k."
      ],
      "answer": "v = k√(F/μ)",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-homogeneity"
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
      "problem": "A vernier calipers (LC = 0.1 mm) has the zero error shown on the left of figure D07: with the jaws closed, the vernier zero is to the right of the main zero and the 4th vernier line coincides. Measuring a block, the main-scale reading is 23 mm and the 6th vernier line coincides. Find the true length.",
      "steps": [
        "Given: LC = 0.1 mm; zero error: 4th line, vernier zero to the right; MSR = 23 mm, n = 6",
        "Required: corrected length",
        "Principle: Corrected = observed − zero error (with its sign). — A positive zero error makes every reading too large by the same amount.",
        "Zero error = +4 × 0.1 = +0.4 mm.",
        "Observed = 23 + 6 × 0.1 = 23.6 mm.",
        "Corrected = 23.6 − (+0.4) = 23.2 mm.",
        "Alternative: With the negative zero error of the right-hand panel (−0.3 mm) the same observed reading would give 23.9 mm.",
        "Trap: Adding the positive zero error, giving 24.0 mm."
      ],
      "answer": "23.2 mm",
      "answerUnit": "mm",
      "formulaRefs": [
        "f-vernier"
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
      "problem": "A student finds g from T = 2π√(L/g). The length is 50.0 cm, measured to 0.1 cm. The time for 20 oscillations is 28.4 s, measured with a watch of resolution 0.2 s. Find the maximum percentage error in g.",
      "steps": [
        "Given: L = 50.0 ± 0.1 cm; t₂₀ = 28.4 ± 0.2 s",
        "Required: Δg/g × 100",
        "Principle: g = 4π²L/T², so Δg/g = ΔL/L + 2ΔT/T; and ΔT/T = Δt/t for T = t/20. — Timing many oscillations divides the same reading error among them, but the fractional error of T equals that of t.",
        "ΔL/L = 0.1/50.0 = 0.2 %.",
        "ΔT/T = Δt/t = 0.2/28.4 = 0.704 %.",
        "Δg/g = 0.2 + 2 × 0.704 = 1.61 % ≈ 1.6 %.",
        "Alternative: Timing 40 oscillations would halve the timing contribution to about 0.7 %.",
        "Trap: Using Δt/20 as ΔT but forgetting to use T = t/20, which makes the timing error 20 times too small."
      ],
      "answer": "1.6 %",
      "answerUnit": "%",
      "formulaRefs": [
        "f-error-power",
        "f-pendulum-dim"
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
      "problem": "A screw gauge (pitch 1 mm, 100 circular divisions) reads +0.03 mm with its studs touching. With a wire in place, the pitch-scale reading is 2 mm and division 46 is on the reference line. Find the cross-sectional area of the wire and its percentage error, taking the error in the diameter as one least count.",
      "steps": [
        "Given: pitch = 1 mm, N = 100; zero error = +0.03 mm; PSR = 2 mm, CSR = 46",
        "Required: A = πd²/4 and ΔA/A",
        "Principle: LC = pitch/N; corrected d = PSR + CSR × LC − zero error; ΔA/A = 2Δd/d. — Area depends on the square of the diameter, so its relative error is doubled.",
        "LC = 1/100 = 0.01 mm.",
        "Observed = 2 + 46 × 0.01 = 2.46 mm; corrected d = 2.46 − 0.03 = 2.43 mm.",
        "A = π(2.43 × 10⁻³)²/4 = 4.64 × 10⁻⁶ m².",
        "ΔA/A = 2 × 0.01/2.43 = 0.82 %.",
        "Alternative: Without the zero correction the area would be 4.75 × 10⁻⁶ m², an error of about 2.5 %.",
        "Trap: Adding the positive zero error (d = 2.49 mm)."
      ],
      "answer": "4.64 × 10⁻⁶ m² (± 0.82 %)",
      "answerUnit": "m²",
      "formulaRefs": [
        "f-screw",
        "f-error-power"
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
      "level": "neet",
      "problem": "A corrected equation of state for a real gas is (P + a/V²)(V − b) = RT, where P is pressure and V is volume. Find the dimensions of a and b.",
      "steps": [
        "Given: (P + a/V²)(V − b) = RT",
        "Required: [a], [b]",
        "Principle: Only quantities with the same dimensions can be added or subtracted. — a/V² is added to a pressure and b is subtracted from a volume.",
        "[a/V²] = [P] = [M L⁻¹ T⁻²], so [a] = [M L⁻¹ T⁻²][L⁶] = [M L⁵ T⁻²].",
        "[b] = [V] = [L³].",
        "Hence [a/b] = [M L² T⁻²], the dimensions of energy.",
        "Alternative: Here V is the volume of one mole; with n moles the equation and units change but the method is the same.",
        "Trap: Giving a the dimensions of pressure, forgetting the V² beneath it."
      ],
      "answer": "[a] = [M L⁵ T⁻²]; [b] = [L³]",
      "answerUnit": "Pa m⁶; m³",
      "formulaRefs": [
        "f-homogeneity"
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
      "problem": "Very short ripples on water are driven by surface tension. Their speed v is thought to depend on the surface tension S, the density ρ and the wavelength λ. Find the form of the relation, and the factor by which v changes if the wavelength is halved.",
      "steps": [
        "Given: [S] = [M T⁻²]; [ρ] = [M L⁻³]; [λ] = [L]",
        "Required: v(S, ρ, λ) and v₂/v₁",
        "Principle: Match the powers of M, L and T in v = k S^x ρ^y λ^z. — Three base dimensions fix three unknown powers.",
        "[L T⁻¹] = [M T⁻²]^x [M L⁻³]^y [L]^z.",
        "T: −2x = −1 ⇒ x = ½. M: x + y = 0 ⇒ y = −½. L: −3y + z = 1 ⇒ z = −½.",
        "v = k√(S/(ρλ)).",
        "v₂/v₁ = (λ₂/λ₁)^(−1/2) = (½)^(−1/2) = √2 = 1.414.",
        "Alternative: Shorter capillary ripples travel faster, the opposite of long gravity waves.",
        "Trap: Taking z = +½ by analogy with v ∝ √(gλ) for long waves."
      ],
      "answer": "1.414 (v = k√(S/(ρλ)))",
      "answerUnit": "ratio",
      "formulaRefs": [
        "f-homogeneity"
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
      "problem": "In a new system the unit of mass is 5 kg, the unit of length is 100 m and the unit of time is 10 s. How many new units of energy make 1 J?",
      "steps": [
        "Given: [E] = [M L² T⁻²]; M₂ = 5 kg, L₂ = 100 m, T₂ = 10 s",
        "Required: n₂ for 1 J",
        "Principle: n₂ = n₁ (M₁/M₂)^a (L₁/L₂)^b (T₁/T₂)^c with a = 1, b = 2, c = −2. — Bigger units of mass and length make the number smaller; a bigger unit of time, appearing as T⁻², makes it larger.",
        "M₁/M₂ = 1/5; L₁/L₂ = 1/100; T₁/T₂ = 1/10.",
        "n₂ = 1 × (1/5)¹ × (1/100)² × (1/10)⁻².",
        "= 0.2 × 10⁻⁴ × 100 = 2 × 10⁻³.",
        "Alternative: Conversely, one new energy unit is 5 kg × (100 m)² / (10 s)² = 500 J.",
        "Trap: Writing (1/10)² instead of (1/10)⁻², which gives 2 × 10⁻⁷."
      ],
      "answer": "2 × 10⁻³ new units",
      "answerUnit": "new energy units",
      "formulaRefs": [
        "f-conversion"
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
      "question": "Which of these is one of the seven SI base quantities?",
      "options": [
        "energy",
        "amount of substance",
        "force",
        "velocity"
      ],
      "correctIndex": 1,
      "solution": "The base quantities are length, mass, time, electric current, temperature, amount of substance and luminous intensity. Force, velocity and energy are derived.",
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
      "question": "The SI base unit of luminous intensity is the",
      "options": [
        "candela",
        "lumen",
        "lux",
        "watt"
      ],
      "correctIndex": 0,
      "solution": "Luminous intensity is a base quantity with unit candela (cd). The lumen and lux are derived photometric units; the watt is the unit of power.",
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
      "question": "The number of significant figures in the measured value 0.05030 m is",
      "options": [
        "5",
        "3",
        "6",
        "4"
      ],
      "correctIndex": 3,
      "solution": "The two leading zeros are not significant. The digits 5, 0 (enclosed), 3 and the trailing 0 after the decimal point are: 4 significant figures (5.030 × 10⁻² m).",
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
      "question": "Assertion (A): An equation can be dimensionally correct and still be physically wrong.\n\nReason (R): Dimensional analysis cannot detect a wrong dimensionless factor such as ½ or 2π.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "s = ut + at² passes the dimensional test but the correct equation has ½at². The reason is exactly why a dimensional check is necessary but not sufficient. Both true; R explains A.",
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
      "question": "The dimensional formula of pressure is",
      "options": [
        "[M L⁻² T⁻²]",
        "[M L⁻¹ T⁻²]",
        "[M L T⁻²]",
        "[M L² T⁻²]"
      ],
      "correctIndex": 1,
      "solution": "Pressure = force/area: [M L T⁻²]/[L²] = [M L⁻¹ T⁻²]. The same formula applies to stress and elastic moduli.",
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
      "question": "The radius of a sphere is measured with a 2 % error. The maximum percentage error in its volume is",
      "options": [
        "6 %",
        "2 %",
        "4 %",
        "8 %"
      ],
      "correctIndex": 0,
      "solution": "V = (4/3)πr³, so ΔV/V = 3Δr/r = 3 × 2 % = 6 %. The constants 4/3 and π carry no error.",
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
      "question": "Which pair of quantities has the same dimensions?",
      "options": [
        "force and power",
        "momentum and energy",
        "pressure and force",
        "work and torque"
      ],
      "correctIndex": 3,
      "solution": "Work (force × distance) and torque (force × lever arm) are both [M L² T⁻²], although they are different physical quantities.",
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
      "question": "Statement I: The precision of a measurement depends on the least count of the instrument.\nStatement II: Systematic errors are reduced by taking the mean of many readings.",
      "options": [
        "Both statements are false",
        "Both statements are true",
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true"
      ],
      "correctIndex": 2,
      "solution": "A smaller least count lets readings be resolved more finely, so I is true. A systematic error shifts every reading the same way, so averaging leaves it unchanged: II is false.",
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
      "question": "One main-scale division of a vernier calipers is 0.5 mm, and 25 vernier divisions coincide with 24 main-scale divisions. The least count is",
      "options": [
        "0.01 mm",
        "0.02 mm",
        "0.05 mm",
        "0.48 mm"
      ],
      "correctIndex": 1,
      "solution": "LC = 1 MSD − 1 VSD = 0.5 mm − (24/25)(0.5 mm) = 0.5/25 = 0.02 mm.",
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
      "question": "The solid angle subtended at its centre by the whole surface of a sphere is",
      "options": [
        "2π sr",
        "π sr",
        "8π sr",
        "4π sr"
      ],
      "correctIndex": 3,
      "solution": "ΔΩ = ΔA/r² = 4πr²/r² = 4π sr, independent of the radius.",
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
      "number": 11,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "The value 2.6852 rounded to three significant figures is",
      "options": [
        "2.69",
        "2.68",
        "2.7",
        "2.685"
      ],
      "correctIndex": 0,
      "solution": "Keep 2.68; the dropped part 52 is more than half a unit in the last place, so the 8 is raised: 2.69.",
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
      "number": 12,
      "level": "neet",
      "label": "NEET-style practice question",
      "question": "Masses of 2.48 g, 13.6 g and 0.054 g are placed together on a pan. The total mass, correctly reported, is",
      "options": [
        "16 g",
        "16.1 g",
        "16.13 g",
        "16.134 g"
      ],
      "correctIndex": 1,
      "solution": "The sum is 16.134 g. In addition the result keeps the fewest decimal places of any term — one, from 13.6 g — so the total is 16.1 g.",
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
      "question": "Planck's constant has the same dimensions as",
      "options": [
        "energy",
        "power",
        "angular momentum",
        "linear momentum"
      ],
      "correctIndex": 2,
      "solution": "h = E/ν: [M L² T⁻²]/[T⁻¹] = [M L² T⁻¹]. Angular momentum mvr also has [M L² T⁻¹].",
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
      "question": "Assertion (A): Timing 50 oscillations instead of one reduces the percentage error in the measured period.\n\nReason (R): The reading error of the stopwatch is the same however many oscillations are timed, so it is shared among all of them.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "With t = 50T and fixed Δt, ΔT = Δt/50, so ΔT/T = Δt/t is 50 times smaller than for one oscillation. Both true; R explains A.",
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
      "question": "Z = A²B/C. The percentage errors in A, B and C are 1 %, 2 % and 3 %. The maximum percentage error in Z is",
      "options": [
        "7 %",
        "3 %",
        "1 %",
        "5 %"
      ],
      "correctIndex": 0,
      "solution": "ΔZ/Z = 2ΔA/A + ΔB/B + ΔC/C = 2 + 2 + 3 = 7 %. The error of C adds even though C is in the denominator.",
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
      "question": "Which of the following is written correctly according to SI conventions?",
      "options": [
        "a speed of 15 M/S",
        "a speed of 15 m s⁻¹",
        "a speed of 15 m.s.⁻¹",
        "a speed of 15 mts per sec"
      ],
      "correctIndex": 1,
      "solution": "Unit symbols are lower case unless named after a person, take no full stops and no plural, and are separated from the number by a space: 15 m s⁻¹.",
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
      "question": "One light-year is approximately",
      "options": [
        "9.46 × 10¹⁵ m",
        "3.08 × 10¹⁶ m",
        "1.5 × 10¹¹ m",
        "3 × 10⁸ m"
      ],
      "correctIndex": 0,
      "solution": "Distance = c × 1 year = 3 × 10⁸ m s⁻¹ × 3.156 × 10⁷ s ≈ 9.46 × 10¹⁵ m. 3.08 × 10¹⁶ m is a parsec and 1.5 × 10¹¹ m an astronomical unit.",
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
      "question": "Which equation is dimensionally consistent (v, u velocities, a acceleration, s distance, t time)?",
      "options": [
        "v = u + as",
        "s = ut + at³",
        "v² = u + 2at",
        "v² = u² + 2as"
      ],
      "correctIndex": 3,
      "solution": "[v²] = [L² T⁻²] and [as] = [L T⁻²][L] = [L² T⁻²]: all terms match. In the others a term has the wrong dimensions (as is [L² T⁻²], not a velocity; at³ is [L T]; u is not [L² T⁻²]).",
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
      "question": "The circular scale of a micrometer screw gauge has 100 divisions, and one full turn moves the spindle forward by 1 mm. Its least count is",
      "options": [
        "1 mm",
        "0.001 mm",
        "0.01 mm",
        "0.1 mm"
      ],
      "correctIndex": 2,
      "solution": "LC = pitch/number of circular divisions = 1 mm/100 = 0.01 mm.",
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
      "id": "xp-p21",
      "number": 1,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "In the relation F = a√x + bt², F is a force, x a distance and t a time. The dimensions of a/b are",
      "options": [
        "[L^(1/2) T⁻²]",
        "[M⁰ L T⁻²]",
        "[L^(−1/2) T⁻²]",
        "[L^(−1/2) T²]"
      ],
      "correctIndex": 3,
      "solution": "[a] = [F]/[x^(1/2)] = [M L^(1/2) T⁻²]; [b] = [F]/[t²] = [M L T⁻⁴]. So [a/b] = [L^(−1/2) T²].",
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
      "number": 2,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The escape speed v from the surface of a planet may depend on the gravitational constant G, the planet's mass M and its radius R. Dimensional analysis gives",
      "options": [
        "v ∝ √(GMR)",
        "v ∝ √(GM/R)",
        "v ∝ √(GR/M)",
        "v ∝ GM/R"
      ],
      "correctIndex": 1,
      "solution": "v = k Gᵃ Mᵇ Rᶜ with [G] = [M⁻¹ L³ T⁻²]. T: −2a = −1, a = ½. M: −a + b = 0, b = ½. L: 3a + c = 1, c = −½. So v ∝ √(GM/R); the full result is v = √(2GM/R).",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: The measured value 0.0500 kg has three significant figures.\nStatement II: The number 4700, written without a decimal point, definitely has two significant figures.",
      "options": [
        "Statement I is true and Statement II is false",
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Both statements are true"
      ],
      "correctIndex": 0,
      "solution": "In 0.0500 the leading zeros do not count and the two trailing zeros after the decimal point do: 3 figures, so I is true. Trailing zeros in 4700 are ambiguous (2, 3 or 4 figures); only scientific notation settles it, so II is false.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): Work and torque are the same physical quantity.\n\nReason (R): Work and torque have the same dimensions.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 3,
      "solution": "Both are [M L² T⁻²], so R is true. But work is a scalar (force along a displacement) and torque is a vector (moment of a force), so A is false. Same dimensions do not imply the same quantity.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A voltmeter reads 5.0 ± 0.1 V and an ammeter 2.0 ± 0.1 A across and through a resistor. The maximum percentage error in R = V/I is",
      "options": [
        "2.5 %",
        "7 %",
        "3 %",
        "5 %"
      ],
      "correctIndex": 1,
      "solution": "ΔR/R = ΔV/V + ΔI/I = 2 % + 5 % = 7 %. Relative errors add for a quotient.",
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
      "number": 6,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Dimensional analysis alone cannot be used to obtain",
      "options": [
        "a relation containing a trigonometric function, such as y = a sin ωt",
        "the form of the period of a simple pendulum",
        "the form of the speed of a wave on a string",
        "the dimensions of an unknown constant in a correct equation"
      ],
      "correctIndex": 0,
      "solution": "Sines, exponentials and logarithms have dimensionless arguments and cannot be built by matching powers. The other three are standard uses of the method.",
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
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Using Coulomb's law F = q₁q₂/(4πε₀r²), the dimensional formula of ε₀ is",
      "options": [
        "[M⁻¹ L³ T⁴ A²]",
        "[M⁻¹ L⁻³ T⁴ A²]",
        "[M L³ T⁻⁴ A⁻²]",
        "[M⁻¹ L⁻² T² A]"
      ],
      "correctIndex": 1,
      "solution": "ε₀ = q²/(4πFr²); [q] = [A T]. So [ε₀] = [A² T²]/([M L T⁻²][L²]) = [M⁻¹ L⁻³ T⁴ A²].",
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
      "question": "A length built only from h, G and c (the Planck length) is proportional to",
      "options": [
        "√(Gc³/h)",
        "hG/c²",
        "√(hG/c³)",
        "√(hc/G)"
      ],
      "correctIndex": 2,
      "solution": "[hG] = [M L² T⁻¹][M⁻¹ L³ T⁻²] = [L⁵ T⁻³]; dividing by [c³] = [L³ T⁻³] leaves [L²]; the square root is a length.",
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
      "number": 9,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "A pendulum of length 0.250 m (error 1 mm) has a period of 1.00 s measured with an error of 0.01 s. The maximum percentage error in g = 4π²L/T² is",
      "options": [
        "2.0 %",
        "0.4 %",
        "2.4 %",
        "1.4 %"
      ],
      "correctIndex": 2,
      "solution": "ΔL/L = 0.001/0.250 = 0.4 %; 2ΔT/T = 2 × 1 % = 2.0 %. Δg/g = 0.4 + 2.0 = 2.4 %. Forgetting the factor 2 on T gives 1.4 %.",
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
      "id": "x1",
      "title": "Diameter of a sphere and internal diameter of a beaker with vernier calipers",
      "aim": "To measure the diameter of a small sphere and the internal diameter of a beaker using vernier calipers, and to find the volume of the sphere with its error.",
      "method": [
        "Find the least count from the number of vernier divisions and the main-scale division.",
        "Close the jaws and record the zero error with its sign; repeat three times and take the mean.",
        "Grip the sphere between the outer jaws, record MSR and the vernier coincidence, and repeat at several orientations.",
        "Use the inner jaws to measure the internal diameter of the beaker in two perpendicular directions.",
        "Correct each reading for zero error, take the mean, and find the volume (π d³/6) and its percentage error (three times that of d)."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "x2",
      "title": "Diameter of a wire with a screw gauge",
      "aim": "To measure the diameter of a given wire using a screw gauge and to find its area of cross-section.",
      "method": [
        "Find the pitch by turning the thimble through a known number of rotations, and the least count as pitch/number of circular divisions.",
        "With the studs touching (using the ratchet), record the zero error with its sign.",
        "Place the wire between the studs, turn the ratchet until it slips, and record PSR and CSR; always turn in one direction to avoid backlash.",
        "Repeat at several points along the wire and in two perpendicular directions at each point.",
        "Correct for zero error, take the mean diameter d, and find the cross-sectional area πd²/4 with its percentage error (twice that of d)."
      ],
      "provenance": {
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
      "text": "Physical quantities, base and derived units, systems of units.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "SI base units, prefixes, radian and steradian, practical units.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Accuracy, precision, systematic and random errors; mean absolute and percentage error (NEET/JEE).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Combination of errors (derivation) (NEET/JEE).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Significant figures: counting, rounding, arithmetic.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Vernier calipers (derivation of least count) and screw gauge, with zero errors.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Dimensional formulae; homogeneity; unit conversion; deducing relations (derivation) and limitations.",
      "provenance": {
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

// GENERATED from the private Project Atlas content library (content-library/tools/export-to-website.mjs). Do not edit by hand.
// PROVISIONAL / BETA: AI-assisted and AI-reviewed; independent human academic review is pending.
// Every block: origin "original", aiAssisted true, review { reviewer: null, status: "pending" }. No approval is claimed.
import type { ChapterPackage } from "@/lib/content-v2/chapter-package";

export const c11Waves: ChapterPackage = {
  "schemaVersion": 1,
  "id": "c11-waves",
  "cls": "11",
  "slug": "waves",
  "title": "Waves",
  "syllabus": {
    "ncertChapter": "Class 11 Ch. 14 Waves (rationalised)",
    "neetUnit": "Unit 10 Oscillations and Waves",
    "jeeMainUnit": "Unit 10 Oscillations and Waves",
    "jeeAdvancedArea": "Mechanics — wave motion, superposition, progressive and stationary waves, strings and air columns, resonance, beats, speed of sound, Doppler effect",
    "checkedAgainst": []
  },
  "status": "provisional",
  "sources": [],
  "overview": {
    "summary": "A wave carries energy and information from place to place without carrying matter along with it. This chapter treats mechanical waves: it distinguishes transverse and longitudinal waves, writes the equation of a travelling sinusoidal wave, finds the speed of waves on a string and of sound in a gas, and then uses the principle of superposition to explain interference, reflection, standing waves on strings and in pipes, and beats. It ends with the Doppler effect.",
    "learningOutcomes": [
      "Distinguish transverse and longitudinal waves and describe how a medium carries a wave.",
      "Write and interpret y = A sin(kx − ωt + φ); relate v, ν, λ, ω and k.",
      "Find the speed of a wave on a string and of sound in a gas, including Laplace's correction.",
      "Apply the principle of superposition to interference and to reflection at fixed and free boundaries.",
      "Describe standing waves and find the normal modes of strings and of open and closed pipes.",
      "Explain beats and use the beat frequency.",
      "Use the Doppler formula for moving sources and observers."
    ],
    "provenance": {
      "origin": "original",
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
      "id": "part-travelling",
      "title": "Travelling Waves",
      "sectionIds": [
        "wave-types",
        "wave-description",
        "phase-particle-velocity",
        "speed-string",
        "speed-sound"
      ]
    },
    {
      "id": "part-superposition",
      "title": "Superposition and Standing Waves",
      "sectionIds": [
        "superposition-interference",
        "reflection",
        "standing-waves",
        "string-modes",
        "air-columns"
      ]
    },
    {
      "id": "part-beats-doppler",
      "title": "Beats and the Doppler Effect",
      "sectionIds": [
        "beats",
        "doppler"
      ]
    }
  ],
  "notes": [
    {
      "id": "wave-types",
      "heading": "Transverse and longitudinal waves",
      "body": "A mechanical wave is a disturbance that travels through a material medium. Each particle of the medium only oscillates about its own equilibrium position; it is the pattern of disturbance, with its energy and momentum, that travels. A cork on a pond bobs up and down as ripples pass; it is not carried along by them.\n\n- In a transverse wave, particles oscillate perpendicular to the direction of travel — waves on a stretched string, or ripples on water (approximately). They need a medium that resists change of shape (shear), so they travel through solids and along strings but not through the bulk of a liquid or gas.\n- In a longitudinal wave, particles oscillate along the direction of travel, producing compressions and rarefactions — sound in air, and waves along a slinky pushed at one end. They need a medium that resists compression, so they travel through solids, liquids and gases.\n\nEarthquakes send both kinds: faster longitudinal (P) waves and slower transverse (S) waves; S waves cannot cross the Earth's liquid outer core.\n\nElectromagnetic waves (light, radio) need no medium at all; they are treated in Chapter 24.",
      "points": [
        "Waves carry energy and momentum, not matter.",
        "Transverse: oscillation ⟂ travel; needs shear rigidity.",
        "Longitudinal: oscillation ∥ travel; compressions and rarefactions."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "wave-description",
      "heading": "Displacement relation for a progressive wave",
      "body": "A sinusoidal wave travelling in the +x direction is described by\n\n  y(x, t) = A sin(kx − ωt + φ).\n\n- A: amplitude, the largest displacement of any particle.\n- k = 2π/λ: the angular wave number; λ is the wavelength, the distance between successive points in the same phase (two crests).\n- ω = 2π/T = 2πν: angular frequency; every particle performs SHM with this frequency.\n- φ: phase constant.\n\nA crest is a point of fixed phase: kx − ωt = constant. Differentiating, dx/dt = ω/k, so the wave moves with speed\n\n  v = ω/k = νλ = λ/T.\n\nThe wave travels one wavelength in one period. Replacing (kx − ωt) by (kx + ωt) gives a wave travelling in the −x direction. More generally, any function of (x − vt) describes a shape moving in the +x direction at speed v without change of form.\n\nAt a fixed x the graph of y against t is a sine curve (each particle oscillates); at a fixed t the graph of y against x is a snapshot of the whole wave (Fig. D01).",
      "points": [
        "y = A sin(kx − ωt + φ) travels in +x; (kx + ωt) in −x.",
        "k = 2π/λ; ω = 2πν; v = ω/k = νλ.",
        "Any f(x − vt) is a wave moving at v in +x."
      ],
      "figures": [
        {
          "id": "fig-d01-wave-snapshot",
          "src": "/content/c11-waves/D01-wave-snapshot.svg",
          "alt": "Displacement y against position x at one instant for a sinusoidal wave moving in the +x direction. The wavelength λ is marked between two neighbouring crests and the amplitude A from the axis to a trough. A dashed copy of the curve, shifted slightly to the right, shows the wave a moment later.",
          "provenance": {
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
        "f-wave-equation",
        "f-wave-speed"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "phase-particle-velocity",
      "heading": "Phase difference and particle velocity",
      "body": "Two points separated by Δx along the wave oscillate with a phase difference\n\n  Δφ = kΔx = (2π/λ)Δx.\n\nPoints λ apart are in phase; points λ/2 apart are in antiphase. Likewise, one point at two instants Δt apart has phase difference ωΔt = (2π/T)Δt.\n\nThe particle velocity is the rate of change of displacement of one particle:\n\n  v_p = ∂y/∂t = −Aω cos(kx − ωt + φ), with maximum Aω.\n\nThis is quite different from the wave speed v = ω/k, which is fixed by the medium. Comparing ∂y/∂t with the slope ∂y/∂x = Ak cos(kx − ωt + φ) gives\n\n  v_p = −v (∂y/∂x).\n\nFor a wave moving in +x, particles where the snapshot slopes upward (∂y/∂x > 0) are moving down, and vice versa. The ratio v_p,max/v = Aω/(ω/k) = Ak = 2πA/λ is small for gentle waves.\n\nThe intensity (power per unit area) of a wave is proportional to A²ω², i.e. to the square of the amplitude and the square of the frequency.",
      "points": [
        "Δφ = (2π/λ)Δx; Δφ = (2π/T)Δt.",
        "Particle velocity v_p = −v ∂y/∂x; max Aω.",
        "Wave speed ≠ particle speed.",
        "Intensity ∝ A²ω²."
      ],
      "formulaRefs": [
        "f-phase-path"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "speed-string",
      "heading": "Speed of a wave on a string",
      "body": "The speed of a wave depends on the medium: on a restoring property (tension, elasticity) and an inertial property (mass per unit length, density). For a string under tension T with linear mass density μ (mass per unit length),\n\n  v = √(T/μ).\n\nDimensional analysis already suggests this: T/μ has dimensions of (speed)². The derivation below uses a small pulse viewed in a frame moving with it. The speed does not depend on the shape, amplitude or frequency of the wave — only on T and μ. A heavier string or lower tension gives slower waves.\n\nDerivation — Speed of a transverse pulse on a string\n1. Move with the pulse at speed v: the string now slides through the stationary pulse shape at speed v.\n2. Near the top of the pulse, a small element of length Δl forms an arc of radius R subtending angle 2θ, so Δl = 2Rθ and its mass is μΔl.\n3. The tension at each end pulls at angle θ below the horizontal; the net force towards the centre of the arc is 2T sin θ ≈ 2Tθ.\n4. This force supplies the centripetal force for the element moving at v round the arc: 2Tθ = (μ × 2Rθ)v²/R.\n5. So T = μv², giving v = √(T/μ).\nResult: v = √(T/μ), independent of the pulse's shape and amplitude.",
      "points": [
        "v = √(T/μ); μ = mass per unit length.",
        "For a wire of density ρ and area A: μ = ρA.",
        "Independent of amplitude and frequency."
      ],
      "figures": [
        {
          "id": "fig-d02-string-pulse",
          "src": "/content/c11-waves/D02-string-pulse.svg",
          "alt": "In a frame moving with a pulse, the string slides through the pulse shape at speed v. The top of the pulse is a circular arc of radius R. A small element subtending angle 2θ at the centre is pulled by tension T at each end, along the string; the net force 2T sin θ points towards the centre of the arc and provides the centripetal force on the element.",
          "provenance": {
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
        "f-string-speed"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "speed-sound",
      "heading": "Speed of sound",
      "body": "For a longitudinal wave the restoring property is the bulk modulus B (resistance to compression), and the inertial property is the density ρ:\n\n  v = √(B/ρ) (fluids); v = √(Y/ρ) (thin solid rod, Y = Young's modulus).\n\nNewton's formula. Newton assumed the compressions and rarefactions are isothermal, so B = p, giving v = √(p/ρ). For air at 0 °C (p = 1.01 × 10⁵ Pa, ρ = 1.29 kg m⁻³) this gives 280 m s⁻¹ — about 15% below the measured 331 m s⁻¹.\n\nLaplace's correction. The pressure changes are so rapid that there is no time for heat to flow: the process is adiabatic. Then B = γp, and\n\n  v = √(γp/ρ) = √(γRT/M).\n\nWith γ = 1.4 this gives 331 m s⁻¹ for air at 0 °C, in agreement with experiment.\n\nConsequences of v = √(γRT/M):\n- v ∝ √T: sound is faster in warm air (about 0.6 m s⁻¹ per °C near room temperature).\n- At constant temperature, v does not depend on pressure (p/ρ stays constant).\n- Moist air has a lower average M, so sound travels slightly faster in humid air.\n- Lighter gases carry sound faster (hydrogen ≈ 1.3 km s⁻¹).\n\nSound is typically much faster in liquids (water ≈ 1500 m s⁻¹) and solids (steel ≈ 5000 m s⁻¹), whose moduli are far larger relative to their densities.",
      "points": [
        "v = √(B/ρ); solid rod √(Y/ρ).",
        "Newton √(p/ρ) too low; Laplace √(γp/ρ) correct.",
        "v = √(γRT/M): ∝ √T, independent of p at fixed T.",
        "Humidity raises v slightly."
      ],
      "formulaRefs": [
        "f-sound-speed"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "superposition-interference",
      "heading": "Superposition and interference",
      "body": "Principle of superposition: when two or more waves overlap, the resultant displacement at each point is the algebraic (vector) sum of the displacements due to each wave alone. Each wave then continues as if the other were not there. This holds for small amplitudes, where the medium responds linearly.\n\nConsider two waves of the same frequency and wavelength travelling the same way, with amplitudes a₁ and a₂ and phase difference φ. Their sum is a wave of the same frequency with amplitude\n\n  A = √(a₁² + a₂² + 2a₁a₂ cos φ).\n\nFor equal amplitudes a: A = 2a cos(φ/2).\n\n- Constructive interference: φ = 0, 2π, 4π, …: A = a₁ + a₂ (maximum).\n- Destructive interference: φ = π, 3π, …: A = |a₁ − a₂| (minimum; zero if equal).\n\nSince intensity ∝ (amplitude)², I = I₁ + I₂ + 2√(I₁I₂) cos φ, with I_max = (√I₁ + √I₂)² and I_min = (√I₁ − √I₂)².\n\nIf the waves come from two sources, a path difference Δx gives a phase difference φ = (2π/λ)Δx: constructive when Δx = nλ, destructive when Δx = (n + ½)λ.",
      "points": [
        "Displacements add (superposition).",
        "A = √(a₁² + a₂² + 2a₁a₂ cos φ); equal a: 2a cos(φ/2).",
        "Path difference nλ: constructive; (n + ½)λ: destructive.",
        "I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)²."
      ],
      "formulaRefs": [
        "f-interference"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "reflection",
      "heading": "Reflection of waves",
      "body": "When a wave reaches a boundary, part or all of it is reflected.\n\n- Rigid (fixed) end. A pulse on a string tied to a wall is reflected inverted: the wall pulls back on the string, and the displacement at the fixed end must stay zero, which requires the reflected wave to cancel the incident one there. This is a phase change of π. With the wall at x = 0, an incident wave y = a sin(kx − ωt) is reflected as y = −a sin(−kx − ωt) = a sin(kx + ωt): the reflected wave is the inverted mirror image of the incident one, and at x = 0 the two displacements (−a sin ωt and +a sin ωt) cancel at every instant.\n- Free end. If the end of the string is tied to a light ring free to slide on a smooth rod, the pulse is reflected upright, with no phase change; the free end has the largest displacement.\n\nFor sound in a pipe, a closed end is like a rigid end for displacement (air cannot move into the wall), so it is a displacement node; an open end behaves approximately like a free end — a displacement antinode.\n\nBetween two media (a light string joined to a heavy one), part of the wave is transmitted and part reflected. Going from a lighter (faster) to a denser (slower) medium, the reflected wave is inverted; going from denser to lighter, it is not. The transmitted wave is never inverted, and its frequency is the same as the incident wave's.",
      "points": [
        "Rigid end: reflected inverted (phase change π).",
        "Free end: reflected upright (no phase change).",
        "Closed pipe end = displacement node; open end ≈ antinode.",
        "Frequency is unchanged on reflection and transmission."
      ],
      "figures": [
        {
          "id": "fig-d03-reflection",
          "src": "/content/c11-waves/D03-reflection.svg",
          "alt": "Top: a pulse travelling right along a string tied to a rigid wall returns inverted after reflection. Bottom: a pulse travelling towards an end attached to a ring that slides freely on a vertical rod returns upright.",
          "provenance": {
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
      "id": "standing-waves",
      "heading": "Standing waves",
      "body": "Two identical waves travelling in opposite directions — for instance an incident wave and its reflection — superpose to form a standing (stationary) wave. With y₁ = a sin(kx − ωt) and y₂ = a sin(kx + ωt):\n\n  y = y₁ + y₂ = 2a sin kx cos ωt.\n\nThis is not a travelling wave: the pattern does not move. Each point oscillates in SHM with amplitude 2a|sin kx|, which depends on position (Fig. D04).\n\n- Nodes: sin kx = 0 ⇒ x = 0, λ/2, λ, … — points that never move.\n- Antinodes: |sin kx| = 1 ⇒ x = λ/4, 3λ/4, … — points of largest amplitude 2a.\n- Adjacent nodes (or antinodes) are λ/2 apart; a node and the next antinode are λ/4 apart.\n- All particles between two adjacent nodes move in phase; particles in neighbouring loops move in antiphase.\n\nNo energy is carried past a node: in a standing wave energy is stored, passing between kinetic and potential forms within each loop.\n\nDerivation — Standing wave from two opposite travelling waves\n1. Take y₁ = a sin(kx − ωt) travelling in +x and y₂ = a sin(kx + ωt) travelling in −x.\n2. Use sin A + sin B = 2 sin((A + B)/2) cos((A − B)/2) with A = kx − ωt, B = kx + ωt.\n3. (A + B)/2 = kx and (A − B)/2 = −ωt, so y = 2a sin kx cos(−ωt) = 2a sin kx cos ωt.\n4. The amplitude 2a|sin kx| is zero where kx = nπ (x = nλ/2, nodes) and largest where kx = (n + ½)π (antinodes).\nResult: y = 2a sin kx cos ωt; nodes at x = nλ/2, antinodes at x = (2n + 1)λ/4.",
      "points": [
        "y = 2a sin kx cos ωt — amplitude depends on x.",
        "Nodes λ/2 apart; node to antinode λ/4.",
        "Same loop in phase; adjacent loops in antiphase.",
        "No net energy transport."
      ],
      "figures": [
        {
          "id": "fig-d04-standing-wave",
          "src": "/content/c11-waves/D04-standing-wave.svg",
          "alt": "Several snapshots of a standing wave y = 2a sin kx cos ωt over two wavelengths. All curves pass through fixed nodes N spaced λ/2 apart; midway between them are antinodes A where the oscillation is largest. The dashed envelope shows the amplitude 2a|sin kx| at each point.",
          "provenance": {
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
        "f-standing-wave"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "string-modes",
      "heading": "Normal modes of a string",
      "body": "A string of length L fixed at both ends must have a node at each end. So only standing waves that fit a whole number of half-wavelengths are allowed:\n\n  L = nλ/2 ⇒ λ_n = 2L/n, ν_n = nv/2L = (n/2L)√(T/μ), n = 1, 2, 3, …\n\nThese are the normal modes (Fig. D05). The lowest, n = 1, is the fundamental or first harmonic, ν₁ = v/2L; the others are its integer multiples, the harmonics (n = 2 is the second harmonic, or first overtone). A string fixed at both ends produces all harmonics.\n\nThe laws of a vibrating string follow from ν₁ = (1/2L)√(T/μ):\n- ν ∝ 1/L (at fixed T, μ) — pressing a guitar string to shorten it raises the pitch;\n- ν ∝ √T — tightening raises the pitch;\n- ν ∝ 1/√μ — thicker strings give lower notes.\n\nWhen plucked, a string vibrates in a mixture of modes; the relative strengths of the harmonics give each instrument its quality (timbre).",
      "points": [
        "Fixed ends: λ_n = 2L/n; ν_n = nv/2L — all harmonics.",
        "ν ∝ (1/L)√(T/μ).",
        "Mode n has n loops, n + 1 nodes."
      ],
      "figures": [
        {
          "id": "fig-d05-string-modes",
          "src": "/content/c11-waves/D05-string-modes.svg",
          "alt": "Three copies of a string of length L clamped at both ends, vibrating in its first three modes. Mode 1 has one loop (λ = 2L, frequency ν₁); mode 2 has two loops with a node in the middle (λ = L, 2ν₁); mode 3 has three loops (λ = 2L/3, 3ν₁).",
          "provenance": {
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
        "f-string-modes"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "air-columns",
      "heading": "Normal modes of air columns",
      "body": "The air in a pipe has standing sound waves with a displacement node at a closed end and an antinode at an open end (Fig. D06).\n\nClosed at one end (length L): node at the closed end, antinode at the open end. The pipe must hold an odd number of quarter-wavelengths:\n\n  L = (2n − 1)λ/4 ⇒ ν = (2n − 1)v/4L = v/4L, 3v/4L, 5v/4L, …\n\nOnly odd harmonics are present; the fundamental is v/4L.\n\nOpen at both ends: antinodes at both ends, so L = nλ/2 and\n\n  ν = nv/2L = v/2L, 2v/2L, 3v/2L, …\n\nAll harmonics are present, and the fundamental is twice that of a closed pipe of the same length.\n\nEnd correction. The antinode at an open end lies a little outside the pipe, by about e ≈ 0.3d (0.6 × radius), where d is the internal diameter. Effective lengths are L + e for a closed pipe and L + 2e for an open pipe.\n\nResonance tube. In the laboratory a tube's length of air column is varied (by moving a water level) until it resonates with a tuning fork. Successive resonance lengths l₁ and l₂ differ by λ/2, which eliminates the end correction: λ = 2(l₂ − l₁), v = 2ν(l₂ − l₁), and e = (l₂ − 3l₁)/2.",
      "points": [
        "Closed pipe: ν = (2n − 1)v/4L — odd harmonics only.",
        "Open pipe: ν = nv/2L — all harmonics.",
        "End correction e ≈ 0.3d per open end.",
        "Resonance tube: λ = 2(l₂ − l₁)."
      ],
      "figures": [
        {
          "id": "fig-d06-pipe-modes",
          "src": "/content/c11-waves/D06-pipe-modes.svg",
          "alt": "Left: a pipe closed at its left end. In the fundamental, a displacement node at the closed end and an antinode at the open end give L = λ/4; the next mode, the third harmonic, has L = 3λ/4. Right: a pipe open at both ends, with antinodes at both ends; the fundamental has L = λ/2 and the second harmonic L = λ.",
          "provenance": {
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
        "f-pipe-modes",
        "f-end-correction"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "beats",
      "heading": "Beats",
      "body": "When two sound waves of slightly different frequencies ν₁ and ν₂ reach the ear together, the loudness rises and falls periodically. These variations are beats. Superposing equal-amplitude waves at one point:\n\n  s = a cos 2πν₁t + a cos 2πν₂t = [2a cos π(ν₁ − ν₂)t] cos π(ν₁ + ν₂)t.\n\nThe result oscillates at the average frequency (ν₁ + ν₂)/2 with a slowly varying amplitude (Fig. D07). Loudness depends on the magnitude of the amplitude, which peaks twice in each cycle of the cosine envelope, so the beat frequency is\n\n  ν_beat = |ν₁ − ν₂|.\n\nThe ear can count beats up to about 10 per second; faster beats merge into a rough tone.\n\nUsing beats. Musicians tune an instrument against a reference until the beats disappear. To find an unknown frequency: count the beats with a fork of known frequency, then load the unknown fork with a little wax (which lowers its frequency) or file it (which raises it) and see whether the beat rate rises or falls — this tells which of the two possible frequencies is correct.\n\nDerivation — Beat frequency\n1. At one point, s = a cos 2πν₁t + a cos 2πν₂t.\n2. Use cos A + cos B = 2 cos((A − B)/2) cos((A + B)/2): s = [2a cos π(ν₁ − ν₂)t] cos π(ν₁ + ν₂)t.\n3. The second factor oscillates rapidly at the mean frequency (ν₁ + ν₂)/2; the first is a slowly varying amplitude.\n4. Loudness depends on |2a cos π(ν₁ − ν₂)t|, which reaches its maximum each time π(ν₁ − ν₂)t increases by π, i.e. every 1/|ν₁ − ν₂| seconds.\nResult: ν_beat = |ν₁ − ν₂|.",
      "points": [
        "ν_beat = |ν₁ − ν₂|.",
        "Resultant at the mean frequency with a slowly varying amplitude.",
        "Waxing lowers a fork's frequency; filing raises it."
      ],
      "figures": [
        {
          "id": "fig-d07-beats",
          "src": "/content/c11-waves/D07-beats.svg",
          "alt": "Top: two waves of slightly different frequencies plotted together against time; they drift into and out of step. Bottom: their sum, an oscillation at the mean frequency whose amplitude rises and falls periodically within a dashed envelope. One beat period, 1/|ν₁ − ν₂|, is marked between neighbouring maxima of loudness.",
          "provenance": {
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
        "f-beats"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "doppler",
      "heading": "Doppler effect",
      "body": "The Doppler effect is the change in observed frequency when the source of a wave or the observer moves relative to the medium. A siren sounds higher as an ambulance approaches and lower as it moves away.\n\nMoving source (speed v_s, medium at rest): during one period the source moves v_sT, so the wavefronts ahead of it are bunched (Fig. D08). The wavelength in front is (v − v_s)/ν, and a stationary observer ahead hears ν′ = νv/(v − v_s).\n\nMoving observer (speed v_o towards the source): the observer meets wavefronts more often, at rate (v + v_o)/λ, so ν′ = ν(v + v_o)/v. The wavelength in the medium is unchanged.\n\nCombining, for motion along the line joining them:\n\n  ν′ = ν (v + v_o)/(v − v_s),\n\nwith v_o positive when the observer moves towards the source and v_s positive when the source moves towards the observer (reverse the signs for motion away). If the medium itself moves with wind speed w along the line, replace v by v ± w.\n\nFor motion at an angle, only the component of each velocity along the line joining source and observer counts. When v_s, v_o ≪ v, the fractional change is Δν/ν ≈ (relative approach speed)/v.\n\nUses include police radar speed guns, Doppler ultrasound for blood flow, and (with light) measuring the speeds of stars.",
      "points": [
        "ν′ = ν(v + v_o)/(v − v_s), approach positive.",
        "Moving source changes λ; moving observer changes the rate of meeting crests.",
        "Only velocity components along the line of sight count."
      ],
      "figures": [
        {
          "id": "fig-d08-doppler",
          "src": "/content/c11-waves/D08-doppler.svg",
          "alt": "A sound source moving to the right at speed v_s emits circular wavefronts, each centred where the source was when it was emitted. The wavefronts are crowded together ahead of the source (shorter wavelength, higher frequency heard) and spread out behind it (longer wavelength, lower frequency heard).",
          "provenance": {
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
        "f-doppler"
      ],
      "provenance": {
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
      "text": "Waves carry energy, not matter; transverse ⟂, longitudinal ∥.",
      "ref": "wave-types",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "y = A sin(kx − ωt + φ) travels in +x; v = ω/k = νλ.",
      "ref": "wave-description",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Frequency is fixed by the source; speed by the medium.",
      "ref": "wave-description",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Δφ = (2π/λ)Δx; v_p = −v ∂y/∂x; v_p,max = Aω.",
      "ref": "phase-particle-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Intensity ∝ A²ω².",
      "ref": "phase-particle-velocity",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "String: v = √(T/μ).",
      "ref": "speed-string",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Sound: v = √(γp/ρ) = √(γRT/M); ∝ √T; no p dependence.",
      "ref": "speed-sound",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "A = √(a₁² + a₂² + 2a₁a₂ cos φ); Δx = nλ constructive.",
      "ref": "superposition-interference",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Rigid end: inverted (π); free end: upright.",
      "ref": "reflection",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Standing wave 2a sin kx cos ωt; node–node λ/2.",
      "ref": "standing-waves",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "String: ν_n = nv/2L, all harmonics.",
      "ref": "string-modes",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Closed pipe: (2n − 1)v/4L, odd only; open: nv/2L.",
      "ref": "air-columns",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "End correction ≈ 0.3d; resonance tube λ = 2(l₂ − l₁).",
      "ref": "air-columns",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Beats: |ν₁ − ν₂|; wax lowers, filing raises.",
      "ref": "beats",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Doppler: ν′ = ν(v + v_o)/(v − v_s), approach +.",
      "ref": "doppler",
      "provenance": {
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
      "id": "f-wave-equation",
      "label": "Progressive wave",
      "expression": "y = A sin(kx − ωt + φ) (+x); A sin(kx + ωt + φ) (−x)",
      "variables": [
        {
          "symbol": "k",
          "name": "angular wave number 2π/λ",
          "unit": "rad m⁻¹",
          "dimension": "[L-1]"
        },
        {
          "symbol": "ω",
          "name": "angular frequency",
          "unit": "rad s⁻¹",
          "dimension": "[T-1]"
        },
        {
          "symbol": "A",
          "name": "amplitude",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "sinusoidal wave in a uniform medium"
      ],
      "derivedFrom": "SHM at each point with phase lag kx",
      "commonMistakes": [
        "reading the direction from the sign of A rather than from the relative signs of kx and ωt"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-wave-speed",
      "label": "Wave speed",
      "expression": "v = νλ = ω/k = λ/T",
      "variables": [
        {
          "symbol": "v",
          "name": "wave speed",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "λ",
          "name": "wavelength",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "ν",
          "name": "frequency",
          "unit": "Hz",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "any periodic wave"
      ],
      "derivedFrom": "Crest moves λ in one period",
      "commonMistakes": [
        "thinking frequency changes when a wave enters a new medium"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-phase-path",
      "label": "Phase difference; particle velocity",
      "expression": "Δφ = (2π/λ)Δx; v_p = ∂y/∂t = −v ∂y/∂x; v_p,max = Aω",
      "variables": [
        {
          "symbol": "Δx",
          "name": "path difference",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "v_p",
          "name": "particle velocity",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "sinusoidal wave"
      ],
      "derivedFrom": "Differentiate y(x, t)",
      "commonMistakes": [
        "confusing particle speed with wave speed"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-string-speed",
      "label": "Speed on a string",
      "expression": "v = √(T/μ)",
      "variables": [
        {
          "symbol": "T",
          "name": "tension",
          "unit": "N",
          "dimension": "[M L T-2]"
        },
        {
          "symbol": "μ",
          "name": "mass per unit length",
          "unit": "kg m⁻¹",
          "dimension": "[M L-1]"
        }
      ],
      "conditions": [
        "flexible string, small amplitude"
      ],
      "derivedFrom": "Centripetal force on a curved element",
      "commonMistakes": [
        "using total mass instead of mass per unit length"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-sound-speed",
      "label": "Speed of sound",
      "expression": "v = √(B/ρ) = √(γp/ρ) = √(γRT/M); solid rod √(Y/ρ)",
      "variables": [
        {
          "symbol": "B",
          "name": "bulk modulus",
          "unit": "Pa",
          "dimension": "[M L-1 T-2]"
        },
        {
          "symbol": "ρ",
          "name": "density",
          "unit": "kg m⁻³",
          "dimension": "[M L-3]"
        },
        {
          "symbol": "γ",
          "name": "C_p/C_v",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "adiabatic compressions (Laplace)"
      ],
      "derivedFrom": "Restoring modulus over density",
      "commonMistakes": [
        "saying sound is faster at higher pressure"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-interference",
      "label": "Interference of two waves",
      "expression": "A = √(a₁² + a₂² + 2a₁a₂ cos φ); I = I₁ + I₂ + 2√(I₁I₂) cos φ",
      "variables": [
        {
          "symbol": "φ",
          "name": "phase difference",
          "unit": "rad",
          "dimension": "[1]"
        },
        {
          "symbol": "a₁, a₂",
          "name": "amplitudes",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "same frequency, coherent"
      ],
      "derivedFrom": "Superposition (phasor addition)",
      "commonMistakes": [
        "adding intensities when waves are coherent"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-standing-wave",
      "label": "Standing wave",
      "expression": "y = 2a sin kx cos ωt; nodes at x = nλ/2, antinodes at (2n + 1)λ/4",
      "variables": [
        {
          "symbol": "a",
          "name": "amplitude of each travelling wave",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "two equal waves in opposite directions"
      ],
      "derivedFrom": "y₁ + y₂ with sin(A ± B) expansions",
      "commonMistakes": [
        "treating a standing wave as a travelling wave"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-string-modes",
      "label": "Modes of a string fixed at both ends",
      "expression": "ν_n = nv/2L = (n/2L)√(T/μ), n = 1, 2, 3, …",
      "variables": [
        {
          "symbol": "L",
          "name": "vibrating length",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "n",
          "name": "harmonic number",
          "unit": "—",
          "dimension": "[1]"
        }
      ],
      "conditions": [
        "nodes at both ends"
      ],
      "derivedFrom": "L = nλ/2",
      "commonMistakes": [
        "counting the number of nodes instead of loops"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-pipe-modes",
      "label": "Modes of air columns",
      "expression": "closed: ν = (2n − 1)v/4L; open: ν = nv/2L",
      "variables": [
        {
          "symbol": "L",
          "name": "length of air column",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "closed end = node, open end = antinode"
      ],
      "derivedFrom": "L = (2n − 1)λ/4 or nλ/2",
      "commonMistakes": [
        "giving a closed pipe even harmonics"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-end-correction",
      "label": "End correction and resonance tube",
      "expression": "e ≈ 0.3d; λ = 2(l₂ − l₁); e = (l₂ − 3l₁)/2",
      "variables": [
        {
          "symbol": "d",
          "name": "internal diameter",
          "unit": "m",
          "dimension": "[L]"
        },
        {
          "symbol": "l₁, l₂",
          "name": "first and second resonance lengths",
          "unit": "m",
          "dimension": "[L]"
        }
      ],
      "conditions": [
        "open end of a pipe"
      ],
      "derivedFrom": "Antinode lies just outside the open end",
      "commonMistakes": [
        "applying the end correction at a closed end"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-beats",
      "label": "Beat frequency",
      "expression": "ν_beat = |ν₁ − ν₂|",
      "variables": [
        {
          "symbol": "ν₁, ν₂",
          "name": "nearly equal frequencies",
          "unit": "Hz",
          "dimension": "[T-1]"
        }
      ],
      "conditions": [
        "two waves of slightly different frequency"
      ],
      "derivedFrom": "Sum of two cosines",
      "commonMistakes": [
        "halving the difference (the envelope frequency is half, the beat frequency is not)"
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "f-doppler",
      "label": "Doppler effect (sound)",
      "expression": "ν′ = ν(v + v_o)/(v − v_s), approach positive",
      "variables": [
        {
          "symbol": "v_o",
          "name": "observer speed towards source",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        },
        {
          "symbol": "v_s",
          "name": "source speed towards observer",
          "unit": "m s⁻¹",
          "dimension": "[L T-1]"
        }
      ],
      "conditions": [
        "speeds along the line of sight, relative to the medium"
      ],
      "derivedFrom": "Wavelength change (source) and crest-meeting rate (observer)",
      "commonMistakes": [
        "using the same sign rule for source and observer"
      ],
      "provenance": {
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
      "id": "g-travelling",
      "title": "G1 — Travelling waves and wave speed",
      "formulaIds": [
        "f-wave-equation",
        "f-wave-speed",
        "f-phase-path",
        "f-string-speed",
        "f-sound-speed"
      ]
    },
    {
      "id": "g-superposition",
      "title": "G2 — Superposition, standing waves, strings and pipes",
      "formulaIds": [
        "f-interference",
        "f-standing-wave",
        "f-string-modes",
        "f-pipe-modes",
        "f-end-correction"
      ]
    },
    {
      "id": "g-doppler",
      "title": "G3 — Beats and Doppler effect",
      "formulaIds": [
        "f-beats",
        "f-doppler"
      ]
    }
  ],
  "quickRevisionFormulaIds": [
    "f-wave-equation",
    "f-wave-speed",
    "f-string-speed",
    "f-sound-speed",
    "f-interference",
    "f-standing-wave",
    "f-string-modes",
    "f-pipe-modes"
  ],
  "version": "0.1.0-draft",
  "lastUpdated": "2026-12-15",
  "solvedExamples": [
    {
      "id": "se-01",
      "level": "board",
      "problem": "A wave on a string is y = 0.02 sin(4πx − 200πt), with x and y in metres and t in seconds. Find its amplitude, wavelength, frequency, speed and direction of travel.",
      "steps": [
        "Given: y = 0.02 sin(4πx − 200πt)",
        "Required: A, λ, ν, v, direction",
        "Principle: Compare with y = A sin(kx − ωt). — Each constant has a fixed meaning.",
        "A = 0.02 m; k = 4π ⇒ λ = 2π/k = 0.5 m; ω = 200π ⇒ ν = 100 Hz.",
        "v = ω/k = 200π/4π = 50 m s⁻¹, in the +x direction (kx and ωt have opposite signs).",
        "Alternative: v = νλ = 100 × 0.5 = 50 m s⁻¹.",
        "Trap: Reading λ as 4π or 1/4."
      ],
      "answer": "50 m s⁻¹ in +x; A = 0.02 m, λ = 0.5 m, ν = 100 Hz",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-wave-equation",
        "f-wave-speed"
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
      "problem": "A tuning fork of frequency 425 Hz produces sound in air where the speed of sound is 340 m s⁻¹. Find the wavelength. What is the wavelength of the same sound in water (v = 1500 m s⁻¹)?",
      "steps": [
        "Given: ν = 425 Hz; v_air = 340 m s⁻¹; v_water = 1500 m s⁻¹",
        "Required: λ in air and in water",
        "Principle: λ = v/ν; the frequency is fixed by the source. — Only the speed changes between media.",
        "λ_air = 340/425 = 0.80 m.",
        "λ_water = 1500/425 ≈ 3.53 m.",
        "Alternative: The ratio of wavelengths equals the ratio of speeds.",
        "Trap: Changing the frequency in the new medium."
      ],
      "answer": "0.80 m; ≈ 3.53 m in water",
      "answerUnit": "m",
      "formulaRefs": [
        "f-wave-speed"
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
      "problem": "A wave of frequency 500 Hz travels at 300 m s⁻¹. Find the phase difference between two points 0.15 m apart along its path.",
      "steps": [
        "Given: ν = 500 Hz; v = 300 m s⁻¹; Δx = 0.15 m",
        "Required: Δφ",
        "Principle: Δφ = (2π/λ)Δx. — Phase changes by 2π over one wavelength.",
        "λ = 300/500 = 0.6 m.",
        "Δφ = (2π/0.6) × 0.15 = π/2 rad.",
        "Alternative: 0.15 m is a quarter of λ, so a quarter cycle: π/2.",
        "Trap: Using Δφ = Δx/λ without the 2π."
      ],
      "answer": "1.57 rad (π/2)",
      "answerUnit": "rad",
      "formulaRefs": [
        "f-phase-path"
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
      "problem": "A steel wire 2.0 m long has mass 10 g and is under a tension of 200 N. Find the speed of transverse waves on it.",
      "steps": [
        "Given: L = 2.0 m; m = 0.010 kg; T = 200 N",
        "Required: v",
        "Principle: v = √(T/μ), μ = m/L. — Tension restores; mass per length resists.",
        "μ = 0.010/2.0 = 5.0 × 10⁻³ kg m⁻¹.",
        "v = √(200/0.005) = √(4 × 10⁴) = 200 m s⁻¹.",
        "Alternative: Doubling the tension would raise v by √2.",
        "Trap: Using the total mass instead of μ."
      ],
      "answer": "200 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-string-speed"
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
      "problem": "For air at 0 °C, p = 1.01 × 10⁵ Pa and ρ = 1.29 kg m⁻³. Find the speed of sound from Newton's formula and from Laplace's formula (γ = 1.4).",
      "steps": [
        "Given: p = 1.01 × 10⁵ Pa; ρ = 1.29 kg m⁻³; γ = 1.4",
        "Required: v_N, v_L",
        "Principle: v_N = √(p/ρ); v_L = √(γp/ρ). — Compressions in sound are adiabatic, not isothermal.",
        "v_N = √(1.01 × 10⁵/1.29) = √(7.83 × 10⁴) ≈ 280 m s⁻¹.",
        "v_L = √1.4 × 280 ≈ 331 m s⁻¹, matching experiment.",
        "Alternative: √(γRT/M) = √(1.4 × 8.314 × 273/0.029) ≈ 331 m s⁻¹.",
        "Trap: Thinking the speed rises with pressure."
      ],
      "answer": "331 m s⁻¹ (Laplace); Newton gives 280 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-sound-speed"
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
      "problem": "The speed of sound in air is 331 m s⁻¹ at 0 °C. Find it at 35 °C.",
      "steps": [
        "Given: v₀ = 331 m s⁻¹; T₀ = 273 K; T = 308 K",
        "Required: v",
        "Principle: v ∝ √T. — v = √(γRT/M) at fixed composition.",
        "v = 331 × √(308/273) = 331 × 1.0622.",
        "v ≈ 352 m s⁻¹.",
        "Alternative: Rule of thumb +0.6 m s⁻¹ per °C: 331 + 21 = 352 m s⁻¹.",
        "Trap: Using Celsius temperatures in the ratio."
      ],
      "answer": "352 m s⁻¹",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-sound-speed"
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
      "problem": "Two coherent waves of equal frequency, with intensities I and 4I, superpose with a phase difference φ. Find the maximum and minimum resultant intensities, and the intensity when φ = π/2.",
      "steps": [
        "Given: I₁ = I; I₂ = 4I",
        "Required: I_max, I_min, I(π/2)",
        "Principle: I = I₁ + I₂ + 2√(I₁I₂) cos φ. — Amplitudes add; intensity ∝ A².",
        "I_max = (√I + 2√I)² = 9I; I_min = (2√I − √I)² = I.",
        "φ = π/2: I = I + 4I + 0 = 5I.",
        "Alternative: Amplitude ratio 1 : 2 ⇒ A_max : A_min = 3 : 1 ⇒ I ratio 9 : 1.",
        "Trap: Adding intensities directly (5I) for every φ."
      ],
      "answer": "9I (max); I (min); 5I at φ = π/2",
      "answerUnit": "—",
      "formulaRefs": [
        "f-interference"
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
      "problem": "A standing wave is y = 0.04 sin(5πx) cos(100πt) (SI units). Find the distance between adjacent nodes and the amplitude at x = 0.1 m.",
      "steps": [
        "Given: k = 5π m⁻¹; 2a = 0.04 m",
        "Required: node spacing, amplitude at x = 0.1 m",
        "Principle: Nodes where sin kx = 0; amplitude 2a|sin kx|. — Standard standing-wave form.",
        "λ = 2π/5π = 0.4 m; node spacing = λ/2 = 0.2 m.",
        "At x = 0.1 m: |sin(0.5π)| = 1 ⇒ amplitude 0.04 m (an antinode).",
        "Alternative: Antinodes lie midway between nodes: 0.1, 0.3, … m.",
        "Trap: Taking the node spacing as λ."
      ],
      "answer": "0.2 m; amplitude 0.04 m at x = 0.1 m",
      "answerUnit": "m",
      "formulaRefs": [
        "f-standing-wave"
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
      "problem": "A string 0.8 m long, fixed at both ends, carries transverse waves at 320 m s⁻¹. Find its fundamental frequency and the frequency of its third harmonic.",
      "steps": [
        "Given: L = 0.8 m; v = 320 m s⁻¹",
        "Required: ν₁, ν₃",
        "Principle: ν_n = nv/2L. — Nodes at both ends.",
        "ν₁ = 320/(2 × 0.8) = 200 Hz.",
        "ν₃ = 3 × 200 = 600 Hz.",
        "Alternative: λ₁ = 2L = 1.6 m; ν = v/λ.",
        "Trap: Using v/4L (closed-pipe formula)."
      ],
      "answer": "200 Hz; ν₃ = 600 Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-string-modes"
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
      "level": "jee-main",
      "problem": "A string's fundamental frequency is 220 Hz. By what percentage must its tension be increased to raise the frequency to 242 Hz?",
      "steps": [
        "Given: ν₁ = 220 Hz; ν₂ = 242 Hz",
        "Required: % change in T",
        "Principle: ν ∝ √T. — Same string and length.",
        "T₂/T₁ = (242/220)² = 1.1² = 1.21.",
        "Increase = 21%.",
        "Alternative: A 10% rise in frequency needs about a 21% rise in tension.",
        "Trap: Answering 10%."
      ],
      "answer": "21%",
      "answerUnit": "%",
      "formulaRefs": [
        "f-string-modes",
        "f-string-speed"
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
      "problem": "A pipe 50 cm long is (a) closed at one end, (b) open at both ends. Find the fundamental frequency and the next possible frequency in each case. (v = 340 m s⁻¹; ignore end corrections)",
      "steps": [
        "Given: L = 0.50 m; v = 340 m s⁻¹",
        "Required: frequencies",
        "Principle: Closed: (2n − 1)v/4L; open: nv/2L. — Node at a closed end, antinode at an open end.",
        "(a) ν₁ = 340/2 = 170 Hz; next = 3ν₁ = 510 Hz.",
        "(b) ν₁ = 340/1 = 340 Hz; next = 680 Hz.",
        "Alternative: Open fundamental is twice the closed fundamental for equal lengths.",
        "Trap: Giving 340 Hz as the closed pipe's second mode."
      ],
      "answer": "170 Hz and 510 Hz (closed); 340 Hz and 680 Hz (open)",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-pipe-modes"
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
      "problem": "With a 512 Hz tuning fork, a resonance tube resonates at air-column lengths 16.0 cm and 49.0 cm. Find the speed of sound and the end correction.",
      "steps": [
        "Given: ν = 512 Hz; l₁ = 0.160 m; l₂ = 0.490 m",
        "Required: v, e",
        "Principle: l₂ − l₁ = λ/2; e = (l₂ − 3l₁)/2. — The difference eliminates the end correction.",
        "λ = 2(0.490 − 0.160) = 0.660 m; v = 512 × 0.660 ≈ 338 m s⁻¹.",
        "e = (0.490 − 0.480)/2 = 0.005 m = 0.5 cm.",
        "Alternative: Check: l₁ + e = 16.5 cm = λ/4 ✓.",
        "Trap: Using v = 4νl₁ (ignores the end correction: 328 m s⁻¹)."
      ],
      "answer": "338 m s⁻¹; e = 0.5 cm",
      "answerUnit": "m s⁻¹",
      "formulaRefs": [
        "f-end-correction",
        "f-pipe-modes"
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
      "problem": "Two tuning forks of 256 Hz and 260 Hz are sounded together. How many beats are heard per second, and what is the time between successive loud sounds?",
      "steps": [
        "Given: ν₁ = 256 Hz; ν₂ = 260 Hz",
        "Required: ν_beat, T_beat",
        "Principle: ν_beat = |ν₁ − ν₂|. — Loudness peaks each time the waves come back into step.",
        "ν_beat = 260 − 256 = 4 Hz.",
        "T_beat = 1/4 = 0.25 s.",
        "Alternative: The resultant tone is at the mean frequency, 258 Hz.",
        "Trap: Answering 2 Hz (half the difference)."
      ],
      "answer": "4 beats per second; T = 0.25 s",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-beats"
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
      "level": "jee-main",
      "problem": "A fork A gives 5 beats per second with a 400 Hz fork. When A is loaded with a little wax, the beat rate falls to 3 per second. Find the frequency of A before loading.",
      "steps": [
        "Given: ν_ref = 400 Hz; 5 beats/s before, 3 after waxing",
        "Required: ν_A",
        "Principle: Waxing lowers ν_A. — The beat rate tells |ν_A − 400|; the change tells the sign.",
        "Possibilities: 405 Hz or 395 Hz.",
        "Waxing lowers ν_A. If ν_A = 405 Hz, lowering it moves it towards 400 Hz, so fewer beats ✓. If 395 Hz, more beats ✗.",
        "So ν_A = 405 Hz.",
        "Alternative: Had the beats increased on waxing, the answer would be 395 Hz.",
        "Trap: Thinking wax raises the frequency."
      ],
      "answer": "405 Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-beats"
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
      "problem": "An ambulance siren of frequency 500 Hz moves at 30 m s⁻¹ towards a stationary listener, then away. Find the frequencies heard. (v = 330 m s⁻¹)",
      "steps": [
        "Given: ν = 500 Hz; v_s = 30 m s⁻¹; v = 330 m s⁻¹",
        "Required: ν′ approaching, receding",
        "Principle: ν′ = νv/(v ∓ v_s). — A moving source bunches or spreads the wavefronts.",
        "Approaching: ν′ = 500 × 330/300 = 550 Hz.",
        "Receding: ν′ = 500 × 330/360 ≈ 458 Hz.",
        "Alternative: The drop as it passes is 550 − 458 ≈ 92 Hz.",
        "Trap: Using (v + v_s) on the numerator as for an observer."
      ],
      "answer": "550 Hz approaching; ≈ 458 Hz receding",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-doppler"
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
      "problem": "A car moving at 20 m s⁻¹ sounds a 400 Hz horn while approaching a cyclist moving towards it at 10 m s⁻¹. Find the frequency the cyclist hears. (v = 340 m s⁻¹)",
      "steps": [
        "Given: ν = 400 Hz; v_s = 20 m s⁻¹ (towards); v_o = 10 m s⁻¹ (towards)",
        "Required: ν′",
        "Principle: ν′ = ν(v + v_o)/(v − v_s). — Both approach, so both signs are positive.",
        "ν′ = 400 × (340 + 10)/(340 − 20) = 400 × 350/320.",
        "ν′ = 437.5 Hz.",
        "Alternative: Small-speed estimate: Δν/ν ≈ 30/340 ⇒ ≈ 435 Hz.",
        "Trap: Adding the speeds and treating it as a single moving source."
      ],
      "answer": "437.5 Hz",
      "answerUnit": "Hz",
      "formulaRefs": [
        "f-doppler"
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
      "problem": "A wire 0.5 m long with linear density 2 × 10⁻³ kg m⁻¹, fixed at both ends and vibrating in its fundamental, is in unison with the fundamental of a closed pipe 0.25 m long (v = 340 m s⁻¹, no end correction). Find the tension in the wire.",
      "steps": [
        "Given: L_w = 0.5 m; μ = 2 × 10⁻³ kg m⁻¹; L_p = 0.25 m",
        "Required: T",
        "Principle: Equate (1/2L_w)√(T/μ) and v/4L_p. — In unison means equal frequencies.",
        "Pipe: ν = 340/(4 × 0.25) = 340 Hz.",
        "Wire: 340 = (1/1.0)√(T/0.002) ⇒ √(T/0.002) = 340 m s⁻¹.",
        "T = 0.002 × 340² = 231 N.",
        "Alternative: The wave speed on the wire must equal 2L_w ν = 340 m s⁻¹.",
        "Trap: Using the open-pipe formula v/2L."
      ],
      "answer": "231 N",
      "answerUnit": "N",
      "formulaRefs": [
        "f-pipe-modes",
        "f-string-modes"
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
      "question": "Sound waves in air are",
      "options": [
        "electromagnetic",
        "both transverse and longitudinal",
        "longitudinal",
        "transverse"
      ],
      "correctIndex": 2,
      "solution": "Air resists compression but not shear, so sound in air consists of compressions and rarefactions along the direction of travel — longitudinal waves.",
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
      "question": "For the wave y = 0.05 sin(2πx − 50πt) (SI units), the speed of the wave is",
      "options": [
        "50 m s⁻¹",
        "100 m s⁻¹",
        "12.5 m s⁻¹",
        "25 m s⁻¹"
      ],
      "correctIndex": 3,
      "solution": "v = ω/k = 50π/2π = 25 m s⁻¹, travelling in +x.",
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
      "question": "A wave of frequency 200 Hz has wavelength 1.5 m. Its speed is",
      "options": [
        "300 m s⁻¹",
        "133 m s⁻¹",
        "200 m s⁻¹",
        "0.0075 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "v = νλ = 200 × 1.5 = 300 m s⁻¹.",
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
      "question": "If the tension in a string is made four times as large, the speed of transverse waves on it",
      "options": [
        "is unchanged",
        "doubles",
        "becomes four times",
        "halves"
      ],
      "correctIndex": 1,
      "solution": "v = √(T/μ) ∝ √T: √4 = 2, so the speed doubles.",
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
      "question": "The speed of sound in an ideal gas at constant temperature",
      "options": [
        "is proportional to √p",
        "is inversely proportional to p",
        "does not depend on the pressure",
        "is proportional to the pressure"
      ],
      "correctIndex": 2,
      "solution": "v = √(γp/ρ); at fixed T, ρ ∝ p, so p/ρ is constant and v does not change with pressure.",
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
      "question": "The distance between two consecutive nodes of a standing wave of wavelength λ is",
      "options": [
        "λ",
        "λ/4",
        "2λ",
        "λ/2"
      ],
      "correctIndex": 3,
      "solution": "Nodes occur where sin kx = 0, i.e. at x = 0, λ/2, λ, …: adjacent nodes are λ/2 apart.",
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
      "question": "Assertion (A): A pipe closed at one end produces only odd harmonics.\n\nReason (R): A closed pipe has a displacement node at the closed end and an antinode at the open end, so its length must be an odd number of quarter-wavelengths.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "L = (2n − 1)λ/4 ⇒ ν = (2n − 1)v/4L: only odd multiples of the fundamental. Both true; the reason explains the assertion.",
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
      "question": "The fundamental frequency of a pipe closed at one end is 200 Hz. The next higher frequency it can produce is",
      "options": [
        "800 Hz",
        "600 Hz",
        "400 Hz",
        "300 Hz"
      ],
      "correctIndex": 1,
      "solution": "Closed pipes give only odd harmonics: 200, 600, 1000 Hz, … The next after 200 Hz is 600 Hz.",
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
      "question": "Two sources of 300 Hz and 306 Hz sound together. The number of beats heard per second is",
      "options": [
        "12",
        "303",
        "6",
        "3"
      ],
      "correctIndex": 2,
      "solution": "The loudness peaks each time the two waves come back into step, which happens |ν₁ − ν₂| times a second: ν_beat = |306 − 300| = 6 Hz.",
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
      "question": "A string 1 m long, fixed at both ends, vibrates in its second harmonic. The wavelength is",
      "options": [
        "2 m",
        "0.5 m",
        "4 m",
        "1 m"
      ],
      "correctIndex": 3,
      "solution": "λ_n = 2L/n = 2 × 1/2 = 1 m (two loops fit in the string).",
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
      "question": "Statement I: A wave reflected from a rigid boundary undergoes a phase change of π.\nStatement II: The frequency of a wave changes on reflection.",
      "options": [
        "Statement I is false and Statement II is true",
        "Both statements are false",
        "Statement I is true and Statement II is false",
        "Both statements are true"
      ],
      "correctIndex": 2,
      "solution": "At a rigid end the reflected wave is inverted (phase change π): I is true. The frequency is set by the source and does not change on reflection: II is false.",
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
      "question": "An open pipe and a closed pipe have the same length. The ratio of their fundamental frequencies (open : closed) is",
      "options": [
        "4 : 1",
        "2 : 1",
        "1 : 2",
        "1 : 1"
      ],
      "correctIndex": 1,
      "solution": "Open: v/2L; closed: v/4L. Ratio = (v/2L)/(v/4L) = 2.",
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
      "question": "The speed of sound in a gas is 330 m s⁻¹ at 27 °C. At 327 °C it is about",
      "options": [
        "467 m s⁻¹",
        "660 m s⁻¹",
        "330 m s⁻¹",
        "1320 m s⁻¹"
      ],
      "correctIndex": 0,
      "solution": "v ∝ √T: T goes from 300 K to 600 K, so v rises by √2: 330 × 1.414 ≈ 467 m s⁻¹.",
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
      "question": "Assertion (A): Newton's formula for the speed of sound in air gives a value lower than the measured value.\n\nReason (R): Newton assumed that the compressions and rarefactions in a sound wave are adiabatic.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 2,
      "solution": "Newton's √(p/ρ) gives about 280 m s⁻¹ against 331 m s⁻¹ measured: the assertion is true. But Newton assumed isothermal changes; Laplace's correction was to treat them as adiabatic. The reason is false.",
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
      "question": "The length of a vibrating string is halved and its tension doubled. Its fundamental frequency becomes",
      "options": [
        "2 times",
        "4 times",
        "2√2 times",
        "√2 times"
      ],
      "correctIndex": 2,
      "solution": "ν ∝ √T/L: (√2)/(1/2) = 2√2 ≈ 2.83 times.",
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
      "question": "Transverse waves cannot travel through",
      "options": [
        "a solid rod",
        "the surface of a solid",
        "the bulk of a gas",
        "a stretched string"
      ],
      "correctIndex": 2,
      "solution": "Transverse waves need a medium that resists shear. A gas has no shear rigidity, so only longitudinal waves travel through it.",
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
      "question": "Laplace corrected Newton's formula for the speed of sound by treating the process as",
      "options": [
        "adiabatic",
        "isothermal",
        "isobaric",
        "isochoric"
      ],
      "correctIndex": 0,
      "solution": "Compressions and rarefactions are too fast for heat exchange, so they are adiabatic: B = γp, giving v = √(γp/ρ).",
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
      "question": "Which equation represents a wave travelling in the −x direction?",
      "options": [
        "y = A sin(kx + ωt)",
        "y = A sin(kx − ωt)",
        "y = A sin(ωt − kx)",
        "y = A sin kx cos ωt"
      ],
      "correctIndex": 0,
      "solution": "A phase of the form (kx + ωt) stays constant when x decreases as t increases, i.e. the pattern moves in −x. sin(ωt − kx) = −sin(kx − ωt) travels in +x; sin kx cos ωt is a standing wave.",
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
      "question": "Two coherent sources have intensities in the ratio 9 : 1. The ratio of maximum to minimum intensity in their interference pattern is",
      "options": [
        "9 : 1",
        "3 : 1",
        "16 : 1",
        "4 : 1"
      ],
      "correctIndex": 3,
      "solution": "Amplitude ratio 3 : 1. I_max/I_min = (3 + 1)²/(3 − 1)² = 16/4 = 4.",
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
      "number": 3,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Assertion (A): In a travelling wave, the particle velocity at a point is proportional to the slope of the wave there.\n\nReason (R): For a wave y = f(x − vt), ∂y/∂t = −v ∂y/∂x.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 0,
      "solution": "Differentiating f(x − vt): ∂y/∂t = −v f′ and ∂y/∂x = f′, so v_p = −v × slope. Both true; the reason explains the assertion.",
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
      "number": 4,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "A tuning fork of unknown frequency gives 4 beats per second with a 288 Hz fork. When the unknown fork is filed, the beat rate increases. Its original frequency was",
      "options": [
        "292 Hz",
        "284 Hz",
        "296 Hz",
        "280 Hz"
      ],
      "correctIndex": 0,
      "solution": "Possible values: 284 or 292 Hz. Filing raises the frequency. If 292 Hz, filing moves it further from 288 Hz — more beats ✓. If 284 Hz, beats would decrease.",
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
      "number": 5,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "Statement I: A standing wave transports energy from one end of the string to the other.\nStatement II: In a standing wave, the nodes are permanently at rest.",
      "options": [
        "Both statements are false",
        "Statement I is false and Statement II is true",
        "Both statements are true",
        "Statement I is true and Statement II is false"
      ],
      "correctIndex": 1,
      "solution": "The two travelling components carry equal energy in opposite directions, so there is no net transport — and nothing passes a node: I is false. Nodes have zero amplitude at all times: II is true.",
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
      "question": "Two waves y₁ = a sin(kx − ωt) and y₂ = a sin(kx − ωt + π/3) superpose. The amplitude of the resultant wave is",
      "options": [
        "2a",
        "a",
        "a/2",
        "√3 a"
      ],
      "correctIndex": 3,
      "solution": "A = 2a cos(φ/2) = 2a cos 30° = √3 a ≈ 1.73a.",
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
      "id": "xp-p30",
      "number": 7,
      "level": "jee-main",
      "label": "JEE Main-style practice question",
      "question": "The speed of sound in moist air compared with dry air at the same temperature and pressure is",
      "options": [
        "the same",
        "zero",
        "slightly greater",
        "slightly smaller"
      ],
      "correctIndex": 2,
      "solution": "Water vapour (M = 18) is lighter than the N₂/O₂ mix (M ≈ 29), so moist air is less dense; v = √(γp/ρ) is slightly greater.",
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
      "number": 8,
      "level": "jee-advanced",
      "label": "JEE Advanced-style practice question",
      "question": "Assertion (A): For the same speed, a source moving towards a stationary observer produces a larger frequency shift than an observer moving at that speed towards a stationary source.\n\nReason (R): The speed of sound in air increases with temperature.",
      "options": [
        "Both A and R are true, and R is the correct explanation of A.",
        "Both A and R are true, but R is not the correct explanation of A.",
        "A is true, but R is false.",
        "A is false, but R is true."
      ],
      "correctIndex": 1,
      "solution": "νv/(v − u) exceeds ν(v + u)/v because v² > (v + u)(v − u) = v² − u², so the assertion is true. The reason is also true (v ∝ √T), but it has nothing to do with the asymmetry, which arises because a moving source changes the wavelength in the medium while a moving observer changes only the relative speed of the waves.",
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
      "id": "exp-resonance-tube",
      "title": "Speed of sound with a resonance tube",
      "aim": "Find the speed of sound in air at room temperature using two resonance positions of an air column.",
      "method": [
        "Set up a resonance tube with a water reservoir to vary the length of the air column.",
        "Strike a tuning fork of known frequency ν and hold it over the open end; lower the water slowly until the sound is loudest — the first resonance length l₁.",
        "Lower the water further to find the second resonance length l₂.",
        "λ = 2(l₂ − l₁), so v = 2ν(l₂ − l₁); the end correction is e = (l₂ − 3l₁)/2.",
        "Precautions: hold the fork horizontally just above the tube; note the room temperature; repeat with another fork."
      ],
      "provenance": {
        "origin": "original",
        "sources": [],
        "author": "AjaySahuPhysics (AI-assisted draft)",
        "aiAssisted": true,
        "review": {
          "reviewer": null,
          "status": "pending"
        }
      }
    },
    {
      "id": "exp-sonometer",
      "title": "Frequency and length of a stretched string (sonometer)",
      "aim": "Verify that the fundamental frequency of a stretched string is inversely proportional to its vibrating length at constant tension.",
      "method": [
        "Stretch a wire over two bridges on a sonometer with a fixed hanging load (constant tension).",
        "Place a light paper rider at the middle of the wire and set a tuning fork's stem on the sonometer box.",
        "Move the bridges until the rider flies off — resonance; record the vibrating length L.",
        "Repeat with forks of different frequencies; the product νL should be constant.",
        "Precautions: keep the tension constant; adjust the length slowly near resonance; use a thin, uniform wire."
      ],
      "provenance": {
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
      "text": "Transverse vs longitudinal waves.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Progressive-wave equation; k, ω, v.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Phase difference; particle velocity.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Speed on a string (derivation).",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Speed of sound; Newton and Laplace; factors.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Superposition and interference.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Reflection at rigid and free ends.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Standing waves; nodes and antinodes.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Modes of strings.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Modes of closed and open pipes; end correction; resonance tube.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Beats.",
      "provenance": {
        "origin": "original",
        "sources": [],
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
      "text": "Doppler effect (JEE Advanced).",
      "provenance": {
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

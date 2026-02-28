"use client";

import { useState, useEffect } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const TOPICS = [
  {
    id: "overview",
    title: "📋 Exam Overview",
    subtitle: "What to expect",
    color: "#F59E0B",
    cards: [
      {
        q: "What are the two documents covering?",
        a: "Document 1 (MEE411): Engineering Metallurgy II — alloys, phase diagrams (Cu-Zn, Mg-Pb), invariant reactions, magnetism, polymers, Hume-Rothery rules, mechanical testing.\n\nDocument 2 (Physical Metallurgy): Chapters 15–20 — Nucleation, Precipitation Hardening, Twinning & Martensite, Pearlite & Bainite, Copper & Titanium Alloys."
      },
      {
        q: "Top 5 highest-priority topics (most likely on exam)?",
        a: "1. Phase diagrams — reading tie-lines, identifying phases, lever rule\n2. Precipitation hardening — the Al-Cu sequence (SSSS → GP → θ″ → θ′ → θ)\n3. Nucleation — critical radius formula, homogeneous vs heterogeneous\n4. Invariant reactions — eutectic, eutectoid, peritectic equations\n5. Hume-Rothery rules — predicting solid solution types"
      }
    ]
  },
  {
    id: "alloys-basics",
    title: "🔩 Alloys & Solid Solutions",
    subtitle: "Definitions & Hume-Rothery Rules",
    color: "#3B82F6",
    cards: [
      {
        q: "What is an alloy?",
        a: "A material of 2+ elements where at least one is a metal, with metallic properties. Has a base metal (solvent) + alloying elements (solutes). Can form solid solutions, intermetallic compounds, or phase mixtures."
      },
      {
        q: "What are the Hume-Rothery rules for solid solubility?",
        a: "For COMPLETE substitutional solubility, ALL 4 must be met:\n\n1. Atomic radius difference < 15%\n2. Same crystal structure\n3. Similar electronegativity\n4. Same or similar valence\n\nIf any rule is violated → INCOMPLETE solubility."
      },
      {
        q: "How do you determine INTERSTITIAL vs SUBSTITUTIONAL?",
        a: "If one atom is MUCH smaller than the other (like C in Fe, or H in Pt), it's INTERSTITIAL — small atoms fit into gaps in the lattice.\n\nIf atoms are similar size → SUBSTITUTIONAL (complete or incomplete based on Hume-Rothery)."
      },
      {
        q: "Quick reference: Common alloy system predictions?",
        a: "• Cr-V → Incomplete sub. (valence mismatch: +3 vs +5)\n• Mg-Zn → Incomplete sub. (radius diff > 15%: 16.8%)\n• Al-Zr → Incomplete sub. (valence mismatch)\n• Ag-Au → COMPLETE sub. (all rules satisfied!)\n• Pb-Pt → Incomplete sub. (radius diff > 15%: 20.7%)\n• Fe-C → INTERSTITIAL (C much smaller)\n• Pt-H → INTERSTITIAL (H much smaller)"
      }
    ]
  },
  {
    id: "phase-diagrams",
    title: "📊 Phase Diagrams",
    subtitle: "Cu-Zn, Mg-Pb, Fe-C",
    color: "#8B5CF6",
    cards: [
      {
        q: "How do you read a phase diagram? (The 3-step process)",
        a: "1. LOCATE your composition (x-axis) and temperature (y-axis)\n2. IDENTIFY which region you're in (single phase or two-phase)\n3. If two-phase: draw a HORIZONTAL TIE-LINE to both phase boundaries to read compositions of each phase"
      },
      {
        q: "What is the Lever Rule?",
        a: "Calculates the AMOUNT of each phase in a two-phase region:\n\nW₁ = (C₂ − C₀) / (C₂ − C₁)\n\nWhere C₀ = alloy composition, C₁ and C₂ = phase boundary compositions.\n\nThink of it like a seesaw — the fraction of a phase is proportional to the distance on the OPPOSITE side."
      },
      {
        q: "Cu-Zn: 74wt% Zn at different temperatures?",
        a: "• 850°C → Liquid (L) only, fully molten\n• 750°C → L + ε (two phases)\n• 680°C → ε + η\n• 600°C → ε + η (ε ≈ 78% Zn, η ≈ 87% Zn)\n• 500°C → ε + η (compositions shift slightly)"
      },
      {
        q: "Fe-C diagram: Key temperatures & compositions?",
        a: "• Eutectoid: 727°C, 0.76 wt% C → γ → α + Fe₃C (pearlite)\n• Max C in austenite (γ, FCC): ~2.14 wt%\n• Max C in ferrite (α, BCC): ~0.022 wt%\n• Cementite (Fe₃C): 6.67 wt% C\n\nHypoeutectoid: < 0.76% C\nHypereutectoid: > 0.76% C"
      },
      {
        q: "Using the lever rule: 0.32 wt% C steel — what fraction pearlite?",
        a: "Pearlite fraction = (C₀ − Cα) / (Ce − Cα)\n= (0.32 − 0.022) / (0.76 − 0.022)\n= 0.298 / 0.738\n= 0.40 = 40% pearlite\n\nRemaining 60% = proeutectoid ferrite"
      }
    ]
  },
  {
    id: "invariant",
    title: "⚡ Invariant Reactions",
    subtitle: "Eutectic, Eutectoid, Peritectic, Peritectoid",
    color: "#EF4444",
    cards: [
      {
        q: "What are the 4 invariant reactions? (MEMORIZE these equations!)",
        a: "1. EUTECTIC: L → α + β (liquid → two solids)\n2. EUTECTOID: γ → α + β (one solid → two solids)\n3. PERITECTIC: L + α → β (liquid + solid → new solid)\n4. PERITECTOID: α + β → γ (two solids → new solid)\n\nMemory trick: 'EU' = one thing splits into two. 'PERI' = two things combine into one. '-TECTIC' involves liquid. '-TECTOID' is all solid."
      },
      {
        q: "Classic example of each?",
        a: "• Eutectic: Pb-Sn at 183°C, 61.9% Sn → L → α + β\n• Eutectoid: Fe-C at 727°C, 0.76% C → γ → α + Fe₃C (pearlite!)\n• Peritectic: Cu-Zn at ~903°C → L + β → α\n• Peritectoid: Two solid phases reacting (less common)"
      },
      {
        q: "What does a eutectic look like on a phase diagram?",
        a: "V-shaped liquidus meeting a horizontal line (eutectic isotherm). Below this line, two solid phases coexist. The microstructure is typically fine lamellar or rod-like — called 'eutectic microstructure'."
      }
    ]
  },
  {
    id: "nucleation",
    title: "🔬 Nucleation (Ch. 15)",
    subtitle: "Critical radius, barriers, homogeneous vs heterogeneous",
    color: "#10B981",
    cards: [
      {
        q: "What is the critical radius and its formula?",
        a: "r_c = −2γ / ΔG_v\n\nWhere γ = surface energy, ΔG_v = volume free energy change per unit volume.\n\nThe critical radius is the MINIMUM size a nucleus must reach to be stable. Smaller nuclei dissolve back; larger ones grow spontaneously."
      },
      {
        q: "What is the critical nucleation barrier?",
        a: "ΔG_c = 16πγ³ / (3ΔG_v²)\n\nThis is the energy 'hill' that must be overcome for nucleation. Key insight: ΔG_c ∝ γ³/ΔG_v². More supercooling → larger ΔG_v → much smaller barrier."
      },
      {
        q: "Why does supercooling matter so much?",
        a: "ΔG_v = ΔH_f × ΔT / T_m\n\nMore supercooling (ΔT) → larger driving force (ΔG_v) → smaller critical radius → fewer atoms needed → nucleation becomes possible.\n\nAt ΔT = 5K for copper: ΔG_c/kT ≈ 8200 (impossible!)\nAt ΔT = 264K: ΔG_c/kT ≈ 50-60 (nucleation occurs!)"
      },
      {
        q: "Homogeneous vs Heterogeneous nucleation?",
        a: "HOMOGENEOUS: Nucleation in the bulk liquid. Requires large supercooling. Rarely happens in practice.\n\nHETEROGENEOUS: Nucleation on surfaces, walls, impurities. The catalytic factor f(θ) reduces the barrier dramatically.\n\nΔG_het = f(θ) × ΔG_hom\n\nf(θ) = (2 + cosθ)(1 − cosθ)² / 4\n\nSmall contact angle θ → f(θ) very small → MUCH easier nucleation. This is why metals ALWAYS nucleate on container walls."
      },
      {
        q: "How to convert per-atom energy to per-volume?",
        a: "ΔG_v = Δg_e / v_atom\n\nwhere v_atom = volume per atom\nv_atom = M / (ρ × N_A)\n\nM = atomic weight, ρ = density, N_A = Avogadro's number"
      }
    ]
  },
  {
    id: "precipitation",
    title: "💎 Precipitation Hardening (Ch. 16)",
    subtitle: "Al-Cu sequence, aging, Orowan mechanism",
    color: "#F97316",
    cards: [
      {
        q: "What is the precipitation sequence in Al-Cu? (MUST MEMORIZE)",
        a: "SSSS → GP zones → θ″ → θ′ → θ (Al₂Cu)\n\nSSS = Supersaturated Solid Solution\nGP = Guinier-Preston zones (Cu-rich clusters)\nθ″ = coherent, disk-shaped\nθ′ = semi-coherent (PEAK HARDNESS here!)\nθ = equilibrium Al₂Cu, incoherent (OVERAGED)"
      },
      {
        q: "What are the 3 steps of precipitation hardening heat treatment?",
        a: "1. SOLUTION TREAT: Heat to ~500-540°C to dissolve all Cu in α solid solution\n2. QUENCH: Rapidly cool (water) to trap supersaturated solution + excess vacancies\n3. AGE: Hold at intermediate temperature (e.g., 130°C) for controlled precipitation"
      },
      {
        q: "Why does hardness peak, then decrease (overaging)?",
        a: "INCREASING hardness: Fine coherent precipitates grow → strain fields block dislocations → harder\n\nPEAK: Optimal balance of precipitate size and coherency\n\nDECREASING (overaging): Precipitates coarsen (Ostwald ripening) → lose coherency → wider spacing → dislocations bow between them more easily (Orowan mechanism)"
      },
      {
        q: "What is the Orowan equation?",
        a: "σ = 5.9f^(1/2)/X × ln(X/b)\n\nf = volume fraction, X = particle diameter, b = Burgers vector\n\nAs X increases (coarsening), stress decreases → weaker. This explains overaging."
      },
      {
        q: "How does aging temperature affect peak hardness?",
        a: "LOWER temperature → HIGHER peak hardness but LONGER time\n• More supersaturation → more, finer precipitates → stronger\n• But slower diffusion → takes longer\n\nHIGHER temperature → LOWER peak but SHORTER time\n• Faster diffusion → quicker aging\n• But lower precipitate density, faster coarsening"
      },
      {
        q: "What are Precipitation-Free Zones (PFZs)?",
        a: "Regions near grain boundaries with NO precipitates, caused by:\n\n1. VACANCY DEPLETION: GBs absorb vacancies needed for nucleation\n2. SOLUTE DEPLETION: GB precipitates consume nearby solute\n\nFix: Rapid quench + two-step aging (low T first to nucleate uniformly, then normal T to grow)"
      }
    ]
  },
  {
    id: "twinning",
    title: "🪞 Twinning & Martensite (Ch. 17)",
    subtitle: "Deformation twinning, shape memory, pseudoelasticity",
    color: "#EC4899",
    cards: [
      {
        q: "How does twinning differ from slip?",
        a: "SLIP: Atoms move whole number of spacings. Gradual, smooth deformation. Same orientation after.\n\nTWINNING: Atoms move fractional spacings. Sudden, creates mirror image of lattice. Reorients the crystal. Shows as sudden 'jumps' in stress-strain curve."
      },
      {
        q: "Twinning shear in different crystal structures?",
        a: "FCC: {111}<112>, shear s = 1/√2 ≈ 0.707 (large!)\nBCC: {112}<111>, shear s = 1/√2 ≈ 0.707 (large!)\nHCP: {10ī2}, shear s ≈ 0.13-0.17 (much smaller!)\n\nSmaller shear → easier to twin. This is why HCP metals (Mg, Ti, Zn) twin readily while FCC metals (Cu, Al) rarely twin."
      },
      {
        q: "What is pseudoelasticity (superelasticity)?",
        a: "Ability to undergo LARGE recoverable strains (~8%) via stress-induced martensitic transformation.\n\nOccurs ABOVE A_f temperature. Apply stress → austenite transforms to martensite. Remove stress → martensite reverts to austenite → strain recovered.\n\nKey material: NiTi (Nitinol)"
      },
      {
        q: "What is the Shape Memory Effect?",
        a: "1. Cool below M_f → self-accommodating martensite forms\n2. Deform → martensite variants reorient (detwinning)\n3. Heat above A_f → martensite reverts to austenite → ORIGINAL SHAPE RECOVERED!\n\nDifference from pseudoelasticity: SME requires HEATING to recover. Pseudoelasticity recovers on unloading."
      },
      {
        q: "Why is martensite in steel irreversible but in NiTi it's reversible?",
        a: "STEEL: Carbon atoms diffuse and form carbides, locking the structure. Large volume change creates permanent dislocation tangles. Tempering reactions alter chemistry.\n\nNiTi: No composition change needed (same composition both phases). Small, recoverable shear. Low dislocation density. Thermoelastic transformation."
      }
    ]
  },
  {
    id: "pearlite-bainite",
    title: "🔥 Pearlite, Bainite & Martensite (Ch. 18)",
    subtitle: "TTT diagrams, JMA equation, microstructures",
    color: "#6366F1",
    cards: [
      {
        q: "What is the Johnson-Mehl-Avrami (JMA) equation?",
        a: "f(t) = 1 − exp(−πNG³t⁴/3)\n\nf = fraction transformed\nN = nucleation rate\nG = growth rate\nt = time\n\nProduces S-shaped (sigmoidal) curves. Used to predict transformation kinetics."
      },
      {
        q: "Pearlite vs Bainite vs Martensite — quick comparison?",
        a: "PEARLITE: Diffusion-controlled. Lamellar (ferrite + cementite layers). Forms at higher T, slower cooling. ~700-550°C.\n\nBAINITE: Partially diffusional. Ferrite laths/plates with carbide particles. 550-250°C.\n\nMARTENSITE: Fully diffusionless (displacive). Carbon trapped in BCT lattice. Very hard, brittle. Rapid quench only."
      },
      {
        q: "Upper bainite vs Lower bainite?",
        a: "UPPER (350-550°C): Ferrite laths with cementite BETWEEN laths. Carbon diffuses out to surrounding austenite. Coarser, lower toughness.\n\nLOWER (250-350°C): Ferrite plates with fine cementite WITHIN plates (at ~60° angle). Carbon precipitates inside because diffusion too slow to escape. Finer, BETTER toughness & strength."
      },
      {
        q: "Hypoeutectoid vs Hypereutectoid steel microstructures?",
        a: "HYPOEUTECTOID (< 0.76% C): Proeutectoid FERRITE at grain boundaries + pearlite colonies\n\nHYPEREUTECTOID (> 0.76% C): Proeutectoid CEMENTITE network at grain boundaries + pearlite colonies\n\nThe cementite network in hypereutectoid steel is BAD — makes it brittle!"
      }
    ]
  },
  {
    id: "copper-titanium",
    title: "🏗️ Copper & Titanium Alloys (Ch. 20)",
    subtitle: "Properties, applications, stabilizers",
    color: "#14B8A6",
    cards: [
      {
        q: "Key properties of copper?",
        a: "1. Excellent ELECTRICAL conductivity (2nd to silver)\n2. Excellent THERMAL conductivity (~400 W/m·K)\n3. Good corrosion resistance (protective patina)\n4. Good formability & ductility\n5. Non-toxic (food-safe)\n\nApplications: Electrical wiring, radiators, cooking utensils, plumbing"
      },
      {
        q: "What happens when cold-worked copper is annealed?",
        a: "Three stages:\n\n1. RECOVERY (100-200°C): Dislocations rearrange. Slight hardness drop.\n2. RECRYSTALLIZATION (200-350°C): New strain-free grains grow. DRAMATIC hardness drop.\n3. GRAIN GROWTH (>350°C): Grains coarsen. Slow continued softening.\n\nDriving force: Stored energy of cold work (dislocation strain energy)."
      },
      {
        q: "Titanium: Crystal structures & transformation?",
        a: "Below 882°C: α phase (HCP)\nAbove 882°C: β phase (BCC)\n\nThe β→α transformation is MARTENSITIC (diffusionless) — follows the Burgers relationship. No composition change needed (both pure Ti)."
      },
      {
        q: "Alpha stabilizers vs Beta stabilizers in Ti?",
        a: "ALPHA STABILIZERS (raise β-transus, expand α field):\nAl, O, N, C → provide HIGH-TEMPERATURE strength & creep resistance\n\nBETA STABILIZERS (lower β-transus, expand β field):\n• Isomorphous: Mo, V, Ta, Nb\n• Eutectoid: Fe, Mn, Cr, Cu, Ni\n→ provide ROOM-TEMPERATURE strength & hardenability\n\nTi-6Al-4V: Most common alloy (Al = α stab, V = β stab)"
      },
      {
        q: "Why are Zr and Hf 'sister elements' of Ti?",
        a: "Same group (IVB) in periodic table. Same crystal structures (HCP low T, BCC high T). Similar electronic configs, atomic sizes. Form complete solid solutions with Ti. Essentially NEUTRAL (neither α nor β stabilizing)."
      },
      {
        q: "Cu-Be alloys — why are they special?",
        a: "Among the STRONGEST copper alloys (peak strength >1400 MPa!). Precipitation hardening sequence: SSSS → GP zones → γ″ → γ′ → γ(CuBe). Used for springs, electrical contacts, non-sparking tools."
      }
    ]
  },
  {
    id: "magnetism",
    title: "🧲 Magnetism",
    subtitle: "Types, origins, Si-Fe benefits",
    color: "#A855F7",
    cards: [
      {
        q: "What are the 5 types of magnetism?",
        a: "1. DIAMAGNETIC: All electrons paired. Weak repulsion. (Cu, Au, Si)\n2. PARAMAGNETIC: Unpaired electrons, random orientation. Weak attraction. (Al, Ti)\n3. FERROMAGNETIC: Spontaneous parallel alignment in domains. Strong! (Fe, Ni, Co)\n4. ANTIFERROMAGNETIC: Adjacent moments antiparallel, equal → zero net. (Cr, MnO)\n5. FERRIMAGNETIC: Antiparallel but UNEQUAL → net magnetization. (Fe₃O₄, ferrites)"
      },
      {
        q: "Origin of magnetic properties?",
        a: "Two main sources from ELECTRONS:\n1. Electron ORBITAL motion → orbital magnetic moment\n2. Electron SPIN → spin magnetic moment (dominant!)\n\nNuclear moments are ~1000x weaker and negligible for bulk properties."
      },
      {
        q: "Why add Silicon to Iron? (3 benefits)",
        a: "1. INCREASED RESISTIVITY → reduces eddy current losses in AC applications\n2. REDUCED HYSTERESIS → narrower hysteresis loop, less energy lost per cycle (promotes larger grains)\n3. IMPROVED PERMEABILITY → magnetizes more easily\n\nThis is why Fe-Si (3-4.5% Si) is THE standard material for transformer cores and motor laminations."
      }
    ]
  },
  {
    id: "polymers",
    title: "🧪 Polymers & Processing",
    subtitle: "Screw calculations, processing factors",
    color: "#D946EF",
    cards: [
      {
        q: "Plasticizing screw output formula?",
        a: "Q = P / (Cₚ × ΔT)\n\nQ = output (lb/hr)\nP = motor power × efficiency (Btu/hr)\nΔT = processing temp − initial temp (°F)\nCₚ = specific heat (Btu/lb·°F)\n\nConversion: 1 hp = 2545 Btu/hr"
      },
      {
        q: "Why mold at lowest possible melt temperature?",
        a: "1. Higher THROUGHPUT (less energy per unit mass)\n2. Less thermal DEGRADATION\n3. Shorter CYCLE TIMES (less cooling needed)\n4. Lower ENERGY consumption\n5. Reduced RESIDUAL STRESSES"
      },
      {
        q: "Why does larger diameter screw have longer residence time?",
        a: "For same L/D ratio:\n• Volume ∝ D³ (scales with cube of diameter)\n• Output ∝ D² (scales with square)\n• Residence time = Volume/Output ∝ D³/D² = D\n\nResidence time increases LINEARLY with diameter."
      },
      {
        q: "Factors affecting polymer processing technique choice?",
        a: "1. Thermoplastic vs thermoset\n2. Shape complexity (simple → extrusion; complex → injection molding)\n3. Production volume (high → injection; low → thermoforming)\n4. Dimensional accuracy needed\n5. Material properties required\n6. Cost (tooling, cycle time, waste)"
      }
    ]
  },
  {
    id: "testing",
    title: "🔧 Materials Testing",
    subtitle: "NDT and destructive tests",
    color: "#0EA5E9",
    cards: [
      {
        q: "3 Non-Destructive Testing (NDT) methods?",
        a: "1. ULTRASONIC (UT): High-frequency sound waves → reflections reveal internal flaws\n2. RADIOGRAPHIC (RT): X-rays/gamma rays → density variations show defects\n3. MAGNETIC PARTICLE (MT): Magnetize part, apply iron particles → cluster at defects (ferromagnetic materials only)"
      },
      {
        q: "Tensile test procedure?",
        a: "1. Prepare dog-bone shaped specimen\n2. Clamp in universal testing machine\n3. Apply uniaxial tensile load at controlled strain rate\n4. Record force vs elongation\n5. Continue until fracture\n6. Plot stress-strain curve → get yield strength, UTS, elastic modulus, ductility, toughness"
      },
      {
        q: "Charpy impact test procedure?",
        a: "1. Notched specimen (10×10×55mm, V-notch)\n2. Place horizontally, notch away from striker\n3. Raise pendulum to known height (h₁)\n4. Release — strikes and fractures specimen\n5. Record final height (h₂)\n6. Energy absorbed = m·g·(h₁ − h₂) → impact toughness (Joules)"
      },
      {
        q: "What is strain hardening?",
        a: "Metal becomes HARDER and STRONGER as it's plastically deformed. Mechanism: dislocation density increases → dislocations interact and block each other.\n\nResult: ↑ yield strength, ↑ hardness, ↓ ductility, ↓ toughness\n\nHollomon equation: σ = Kεⁿ (n = strain hardening exponent, typically 0.1-0.5)"
      }
    ]
  },
  {
    id: "formulas",
    title: "📝 Key Formulas Cheat Sheet",
    subtitle: "All the equations you need",
    color: "#DC2626",
    cards: [
      {
        q: "Nucleation formulas?",
        a: "Critical radius: r_c = −2γ / ΔG_v\nCritical barrier: ΔG_c = 16πγ³ / (3ΔG_v²)\nDriving force: ΔG_v = ΔH_f × ΔT / T_m\nHeterogeneous factor: f(θ) = (2+cosθ)(1−cosθ)² / 4\nNucleation rate: I = N₀ × ν × exp(−Δg_a/kT) × exp(−ΔG_c/kT)"
      },
      {
        q: "Phase diagram formulas?",
        a: "Lever rule: W₁ = (C₂ − C₀) / (C₂ − C₁)\nHume-Rothery radius test: %diff = |r₁−r₂|/r_larger × 100 < 15%\nFe-C eutectoid: pearlite% = (C₀ − 0.022)/(0.76 − 0.022)"
      },
      {
        q: "Transformation & hardening formulas?",
        a: "JMA: f(t) = 1 − exp(−πNG³t⁴/3)\nOrowan: σ = 5.9f^(1/2)/X × ln(X/b)\nHollomon: σ = Kεⁿ\nDiffusion growth: x = α√(Dt)\nArrhenius diffusion: D = D₀ × exp(−Q/RT)"
      },
      {
        q: "Polymer processing formulas?",
        a: "Screw output: Q = P / (Cₚ × ΔT)\nPower: P = HP × efficiency × 2545 Btu/hr\nImpact energy: E = mg(h₁ − h₂)"
      }
    ]
  }
];

export default function StudyGuide() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mee411-mastered");
      if (saved) setMasteredCards(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("mee411-mastered", JSON.stringify(masteredCards));
    }
  }, [masteredCards, hydrated]);

  const totalCards = TOPICS.reduce((sum, t) => sum + t.cards.length, 0);
  const totalMastered = Object.keys(masteredCards).length;

  const toggleMastered = (topicId: string, cardIdx: number) => {
    const key = `${topicId}-${cardIdx}`;
    setMasteredCards(prev => {
      const next = { ...prev };
      if (next[key]) delete next[key];
      else next[key] = true;
      return next;
    });
  };

  const topicMasteredCount = (topicId: string) => {
    return TOPICS.find(t => t.id === topicId)?.cards.filter((_, i) => masteredCards[`${topicId}-${i}`]).length || 0;
  };

  if (selectedTopic) {
    const topic = TOPICS.find(t => t.id === selectedTopic)!;
    const card = topic.cards[currentCard];
    const cardKey = `${selectedTopic}-${currentCard}`;
    const isMastered = !!masteredCards[cardKey];

    return (
      <div style={{
        minHeight: "100vh",
        background: "#0F172A",
        color: "#E2E8F0",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        padding: "20px",
        maxWidth: 700,
        margin: "0 auto"
      }}>
        <button onClick={() => { setSelectedTopic(null); setCurrentCard(0); setShowAnswer(false); }}
          style={{
            background: "none", border: "none", color: "#94A3B8", cursor: "pointer",
            fontSize: 15, marginBottom: 16, padding: 0, display: "flex", alignItems: "center", gap: 6
          }}>
          ← Back to Topics
        </button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 22, color: topic.color }}>{topic.title}</h2>
            <p style={{ margin: "4px 0 0", fontSize: 13, color: "#64748B" }}>
              Card {currentCard + 1} of {topic.cards.length} · {topicMasteredCount(selectedTopic)} mastered
            </p>
          </div>
        </div>

        {/* Progress dots */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
          {topic.cards.map((_, i) => (
            <div key={i} onClick={() => { setCurrentCard(i); setShowAnswer(false); }}
              style={{
                width: 28, height: 6, borderRadius: 3, cursor: "pointer",
                background: masteredCards[`${selectedTopic}-${i}`] ? "#22C55E" :
                  i === currentCard ? topic.color : "#1E293B",
                transition: "all 0.2s"
              }} />
          ))}
        </div>

        {/* Question Card */}
        <div style={{
          background: "#1E293B",
          borderRadius: 16,
          padding: 28,
          border: `2px solid ${isMastered ? "#22C55E" : topic.color}30`,
          minHeight: 200,
          position: "relative"
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5,
            color: topic.color, marginBottom: 14
          }}>
            Question
          </div>
          <div style={{ fontSize: 17, lineHeight: 1.6, fontWeight: 500 }}>
            {card.q}
          </div>
        </div>

        {/* Answer */}
        {!showAnswer ? (
          <button onClick={() => setShowAnswer(true)}
            style={{
              width: "100%", padding: "16px", marginTop: 16,
              background: topic.color, color: "#FFF", border: "none",
              borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer",
              transition: "opacity 0.2s"
            }}>
            Show Answer
          </button>
        ) : (
          <div style={{
            background: "#1a2332",
            borderRadius: 16,
            padding: 28,
            marginTop: 16,
            border: "1px solid #334155"
          }}>
            <div style={{
              fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1.5,
              color: "#22C55E", marginBottom: 14
            }}>
              Answer
            </div>
            <div style={{ fontSize: 15, lineHeight: 1.8, whiteSpace: "pre-line", color: "#CBD5E1" }}>
              {card.a}
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button onClick={() => toggleMastered(selectedTopic, currentCard)}
            style={{
              flex: 1, padding: "14px", borderRadius: 12, border: "none",
              background: isMastered ? "#166534" : "#1E293B",
              color: isMastered ? "#86EFAC" : "#94A3B8",
              fontSize: 14, fontWeight: 600, cursor: "pointer"
            }}>
            {isMastered ? "✓ Mastered" : "Mark as Mastered"}
          </button>
          {currentCard < topic.cards.length - 1 && (
            <button onClick={() => { setCurrentCard(c => c + 1); setShowAnswer(false); }}
              style={{
                flex: 1, padding: "14px", borderRadius: 12, border: "none",
                background: topic.color + "20", color: topic.color,
                fontSize: 14, fontWeight: 600, cursor: "pointer"
              }}>
              Next Card →
            </button>
          )}
        </div>
      </div>
    );
  }

  // Topic selection view
  return (
    <div style={{
      minHeight: "100vh",
      background: "#0F172A",
      color: "#E2E8F0",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      padding: "20px",
      maxWidth: 700,
      margin: "0 auto"
    }}>
      <div style={{ textAlign: "center", marginBottom: 32, paddingTop: 12 }}>
        <h1 style={{ fontSize: 26, margin: 0, fontWeight: 800, letterSpacing: -0.5 }}>
          🎓 MEE411 Exam Crash Course
        </h1>
        <p style={{ color: "#64748B", fontSize: 14, marginTop: 8 }}>
          Engineering Metallurgy II & Physical Metallurgy
        </p>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 10,
          background: "#1E293B", borderRadius: 20, padding: "8px 18px", marginTop: 14,
          fontSize: 13, fontWeight: 600
        }}>
          <span style={{ color: "#22C55E" }}>✓ {totalMastered}</span>
          <span style={{ color: "#475569" }}>/</span>
          <span style={{ color: "#94A3B8" }}>{totalCards} cards</span>
          <div style={{
            width: 80, height: 6, background: "#1E293B", borderRadius: 3,
            border: "1px solid #334155", overflow: "hidden"
          }}>
            <div style={{
              width: `${(totalMastered / totalCards) * 100}%`,
              height: "100%", background: "#22C55E", borderRadius: 3,
              transition: "width 0.3s"
            }} />
          </div>
        </div>
        {totalMastered > 0 && (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button style={{
                background: "#EF444415", border: "1px solid #EF444430",
                color: "#F87171", fontSize: 12, fontWeight: 600, cursor: "pointer",
                padding: "6px 14px", borderRadius: 20, marginTop: 12,
                display: "inline-flex", alignItems: "center", gap: 6,
                transition: "all 0.2s",
                letterSpacing: 0.3,
              }}>
                <span style={{ fontSize: 13 }}>↺</span> Reset Progress
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent className="!bg-[#1E293B] !border-[#334155] !rounded-2xl !max-w-[380px] !p-0 !gap-0 !shadow-2xl !shadow-black/40">
              <AlertDialogHeader className="!p-6 !pb-4 !text-center !place-items-center">
                <div style={{
                  width: 56, height: 56, borderRadius: 16,
                  background: "#EF444418", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  marginBottom: 4, fontSize: 26,
                }}>
                  ⚠️
                </div>
                <AlertDialogTitle className="!text-[#F1F5F9] !text-lg !font-bold">
                  Reset all progress?
                </AlertDialogTitle>
                <AlertDialogDescription className="!text-[#94A3B8] !text-sm !leading-relaxed">
                  You&apos;ve mastered <span style={{ color: "#F87171", fontWeight: 700 }}>{totalMastered} {totalMastered === 1 ? "card" : "cards"}</span> so
                  far. This action will erase all your progress and cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter className="!p-4 !pt-0 !flex-col !gap-2 !sm:flex-col">
                <AlertDialogAction
                  onClick={() => setMasteredCards({})}
                  className="!bg-[#EF4444] hover:!bg-[#DC2626] !text-white !border-none !rounded-xl !h-11 !text-sm !font-semibold !w-full !cursor-pointer"
                >
                  Yes, reset {totalMastered} {totalMastered === 1 ? "card" : "cards"}
                </AlertDialogAction>
                <AlertDialogCancel className="!bg-transparent !border-[#334155] !text-[#94A3B8] hover:!bg-[#0F172A] hover:!text-[#CBD5E1] !rounded-xl !h-11 !text-sm !font-medium !w-full !mt-0 !cursor-pointer">
                  Keep studying
                </AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {TOPICS.map(topic => {
          const mastered = topicMasteredCount(topic.id);
          const total = topic.cards.length;
          return (
            <button
              key={topic.id}
              onClick={() => { setSelectedTopic(topic.id); setCurrentCard(0); setShowAnswer(false); }}
              style={{
                background: "#1E293B",
                border: `1px solid ${mastered === total && total > 0 ? "#22C55E40" : "#334155"}`,
                borderRadius: 14,
                padding: "18px 20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 16,
                textAlign: "left",
                transition: "all 0.15s",
                position: "relative",
                overflow: "hidden",
                color: "inherit",
                width: "100%"
              }}
            >
              <div style={{
                position: "absolute", left: 0, top: 0, bottom: 0,
                width: 4, background: topic.color, borderRadius: "14px 0 0 14px"
              }} />
              <div style={{ flex: 1, marginLeft: 4 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#F1F5F9" }}>
                  {topic.title}
                </div>
                <div style={{ fontSize: 13, color: "#64748B", marginTop: 3 }}>
                  {topic.subtitle} · {total} cards
                </div>
              </div>
              <div style={{
                fontSize: 13, fontWeight: 600, color: mastered === total && total > 0 ? "#22C55E" : "#94A3B8",
                whiteSpace: "nowrap"
              }}>
                {mastered}/{total}
              </div>
            </button>
          );
        })}
      </div>

      <div style={{
        marginTop: 32, padding: 20, background: "#1E293B",
        borderRadius: 14, border: "1px solid #334155"
      }}>
        <h3 style={{ fontSize: 15, margin: "0 0 10px", color: "#F59E0B" }}>💡 Exam Strategy</h3>
        <div style={{ fontSize: 14, lineHeight: 1.7, color: "#94A3B8" }}>
          <strong style={{ color: "#E2E8F0" }}>Priority order:</strong> Start with Phase Diagrams & Invariant Reactions (always on exam), then Precipitation Hardening & Nucleation (heavy calculation topics), then Hume-Rothery & Alloy types (quick wins), then the rest.
          <br /><br />
          <strong style={{ color: "#E2E8F0" }}>For calculations:</strong> Focus on r_c, ΔG_c, lever rule, JMA equation, and the screw output formula. Know the setup — you can derive the rest.
        </div>
      </div>
    </div>
  );
}

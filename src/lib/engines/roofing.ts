export type RoofMode = "pitch" | "rafter" | "shingle" | "square" | "metal";

export interface RoofInputs {
  mode: RoofMode;
  roofStyle: "gable" | "shed";
  inputMode: "pitch" | "rise-run";
  pitchRisePer12: number;
  riseFt: number;
  runFt: number;
  buildingSpanFt: number; // width across gable
  buildingLengthFt: number; // length along ridge
  overhangIn: number;
  ridgeThicknessIn: number;
  rafterSpacingIn: number;
  wastePercent: number;
  metalPanelWidthIn: number; // 36" standard ribbed or 16" standing seam
}

export interface RoofCalculation {
  pitchRatio: number; // x in x:12
  angleDeg: number;
  gradePercent: number;
  slopeMultiplier: number;
  effectiveRunFt: number;
  peakHeightFt: number;
  commonRafterLineFt: number;
  overhangLengthFt: number;
  totalRafterLengthFt: number;
  recommendedLumberFt: number;
  rafterCount: number;
  plumbCutDeg: number;
  seatCutDeg: number;
  flatFootprintSqFt: number;
  slopedAreaSqFt: number;
  slopedWithWasteSqFt: number;
  roofingSquares: number;
  shingleBundles: number;
  underlaymentRolls: number;
  dripEdgePieces: number;
  ridgeCapFt: number;
  metalPanelsCount: number;
  metalPanelLengthFt: number;
  metalScrewsCount: number;
  shoppingList: { item: string; qty: string; spec: string }[];
}

const LUMBER_LENGTHS_FT = [8, 10, 12, 14, 16, 18, 20, 22, 24];

export function calculateRoof(input: RoofInputs): RoofCalculation {
  const pitchRatio =
    input.inputMode === "rise-run" && input.runFt > 0
      ? (input.riseFt / input.runFt) * 12
      : Math.max(0.5, Math.min(24, input.pitchRisePer12));

  const angleRad = Math.atan2(pitchRatio, 12);
  const angleDeg = (angleRad * 180) / Math.PI;
  const gradePercent = (pitchRatio / 12) * 100;
  const slopeMultiplier = Math.hypot(pitchRatio, 12) / 12;

  const spanFt = Math.max(4, input.buildingSpanFt);
  const lengthFt = Math.max(4, input.buildingLengthFt);
  const overhangFt = Math.max(0, input.overhangIn) / 12;
  const ridgeHalfFt = input.roofStyle === "gable" ? input.ridgeThicknessIn / 2 / 12 : 0;

  // Horizontal run from outer wall face to ridge center
  const baseRunFt = input.roofStyle === "gable" ? spanFt / 2 : spanFt;
  const effectiveRunFt = Math.max(0.5, baseRunFt - ridgeHalfFt);
  const peakHeightFt = effectiveRunFt * (pitchRatio / 12);

  const commonRafterLineFt = effectiveRunFt * slopeMultiplier;
  const overhangLengthFt = overhangFt * slopeMultiplier;
  const totalRafterLengthFt = commonRafterLineFt + overhangLengthFt;
  const recommendedLumberFt =
    LUMBER_LENGTHS_FT.find((l) => l >= totalRafterLengthFt) ??
    Math.ceil(totalRafterLengthFt / 2) * 2;

  const spacingFt = Math.max(1, input.rafterSpacingIn / 12);
  const raftersPerSide = Math.floor(lengthFt / spacingFt) + 1;
  const rafterCount = input.roofStyle === "gable" ? raftersPerSide * 2 : raftersPerSide;

  const plumbCutDeg = 90 - angleDeg;
  const seatCutDeg = angleDeg;

  // Surface area including eaves & gable overhangs
  const widthWithOverhangFt =
    input.roofStyle === "gable" ? spanFt + overhangFt * 2 : spanFt + overhangFt * 2;
  const lengthWithOverhangFt = lengthFt + overhangFt * 2;

  const flatFootprintSqFt = widthWithOverhangFt * lengthWithOverhangFt;
  const slopedAreaSqFt = flatFootprintSqFt * slopeMultiplier;
  const wasteMult = 1 + Math.max(0, input.wastePercent) / 100;
  const slopedWithWasteSqFt = slopedAreaSqFt * wasteMult;

  const roofingSquares = slopedWithWasteSqFt / 100;
  const shingleBundles = Math.ceil(roofingSquares * 3); // 3 bundles = 1 square standard
  const underlaymentRolls = Math.ceil(slopedWithWasteSqFt / 1000); // synthetic 10-sq roll
  const perimeterFt =
    input.roofStyle === "gable"
      ? lengthWithOverhangFt * 2 + commonRafterLineFt * 4 + overhangLengthFt * 4
      : lengthWithOverhangFt * 2 + totalRafterLengthFt * 2;
  const dripEdgePieces = Math.ceil(perimeterFt / 10);
  const ridgeCapFt = input.roofStyle === "gable" ? Math.ceil(lengthWithOverhangFt) : 0;

  // Metal panels
  const panelWidthFt = Math.max(1, input.metalPanelWidthIn / 12);
  const panelsPerSlope = Math.ceil(lengthWithOverhangFt / panelWidthFt);
  const metalPanelsCount =
    input.roofStyle === "gable" ? panelsPerSlope * 2 : panelsPerSlope;
  const metalPanelLengthFt = totalRafterLengthFt + 0.17; // +2" drip overhang
  const metalScrewsCount = Math.ceil((slopedAreaSqFt / 100) * 80);

  const shoppingList: { item: string; qty: string; spec: string }[] = [];

  if (input.mode === "shingle" || input.mode === "square") {
    shoppingList.push(
      {
        item: "Architectural Roof Shingles",
        qty: `${shingleBundles} bundles`,
        spec: `${roofingSquares.toFixed(2)} squares (${Math.round(slopedWithWasteSqFt)} sq ft w/ ${input.wastePercent}% waste)`,
      },
      {
        item: "Synthetic Roof Underlayment",
        qty: `${underlaymentRolls} roll(s)`,
        spec: "4 ft × 250 ft (1,000 sq ft per roll)",
      },
      {
        item: "10 ft Aluminum Drip Edge Flashing",
        qty: `${dripEdgePieces} pieces`,
        spec: "Eaves + rake perimeter edges",
      },
      {
        item: "Ridge Cap Shingle Bundles",
        qty: `${Math.max(1, Math.ceil(ridgeCapFt / 25))} bundle(s)`,
        spec: `${ridgeCapFt} linear ft ridge (${input.roofStyle} roof)`,
      }
    );
  } else if (input.mode === "metal") {
    shoppingList.push(
      {
        item: `${input.metalPanelWidthIn}" Metal Roofing Panels`,
        qty: `${metalPanelsCount} panels`,
        spec: `Cut length ${metalPanelLengthFt.toFixed(2)} ft each (${panelsPerSlope}/slope)`,
      },
      {
        item: "10 ft Vented Ridge Cap",
        qty: `${Math.max(1, Math.ceil(ridgeCapFt / 10))} pieces`,
        spec: `Matches ${pitchRatio.toFixed(1)}:12 slope`,
      },
      {
        item: "Gasketed Metal-to-Wood Screws (#9 × 1-1/2\")",
        qty: `${metalScrewsCount} screws`,
        spec: `~80 screws per roofing square (${Math.ceil(metalScrewsCount / 250)}× 250-ct bags)`,
      },
      {
        item: "High-Temp Synthetic / Ice & Water Underlayment",
        qty: `${underlaymentRolls} roll(s)`,
        spec: "1,000 sq ft coverage per roll",
      }
    );
  } else {
    shoppingList.push(
      {
        item: `Common Rafter Lumber (2×8 or 2×10)`,
        qty: `${rafterCount} boards`,
        spec: `Order ${recommendedLumberFt} ft boards @ ${input.rafterSpacingIn}" O.C. (cut ${totalRafterLengthFt.toFixed(2)} ft)`,
      },
      {
        item: "Ridge Board (2×10 or 2×12)",
        qty: `${Math.ceil(lengthWithOverhangFt / 12)} boards`,
        spec: `${lengthWithOverhangFt.toFixed(1)} ft total ridge run`,
      },
      {
        item: "1/2\" CDX Roof Sheathing (4×8 Sheets)",
        qty: `${Math.ceil(slopedWithWasteSqFt / 32)} sheets`,
        spec: "32 sq ft per 4×8 sheet w/ waste",
      },
      {
        item: "Hurricane Ties (Simpson H2.5A)",
        qty: `${rafterCount} ties`,
        spec: "1 tie at every rafter-to-top-plate bearing",
      }
    );
  }

  return {
    pitchRatio,
    angleDeg,
    gradePercent,
    slopeMultiplier,
    effectiveRunFt,
    peakHeightFt,
    commonRafterLineFt,
    overhangLengthFt,
    totalRafterLengthFt,
    recommendedLumberFt,
    rafterCount,
    plumbCutDeg,
    seatCutDeg,
    flatFootprintSqFt,
    slopedAreaSqFt,
    slopedWithWasteSqFt,
    roofingSquares,
    shingleBundles,
    underlaymentRolls,
    dripEdgePieces,
    ridgeCapFt,
    metalPanelsCount,
    metalPanelLengthFt,
    metalScrewsCount,
    shoppingList,
  };
}

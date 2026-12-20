export type StairMode = "stringer" | "landing" | "deck" | "concrete";

export interface StairInputs {
  mode: StairMode;
  totalRiseIn: number;
  targetTreadRunIn: number;
  stairWidthIn: number;
  mountStyle: "standard" | "flush";
  treadThicknessIn: number;
  stringerSpacingIn: number;
  landingDepthIn: number;
  landingShape: "l-shape" | "straight";
  slabBaseThicknessIn: number;
  wastePercent: number;
}

export interface StairCalculation {
  numRisers: number;
  numTreads: number;
  riserHeightIn: number;
  treadRunIn: number;
  totalRunIn: number;
  stringerLengthIn: number;
  recommendedBoardFt: number;
  pitchDeg: number;
  stringerCount: number;
  throatDepthIn: number;
  comfortSum2RPlusT: number;
  ircChecks: {
    riserOk: boolean;
    treadOk: boolean;
    throatOk: boolean;
    allPass: boolean;
  };
  // Landing split (when mode === "landing")
  lowerRisers: number;
  upperRisers: number;
  lowerRunIn: number;
  upperRunIn: number;
  // Concrete volume (when mode === "concrete")
  concreteCubicFt: number;
  concreteCubicYd: number;
  bags40Lb: number;
  bags60Lb: number;
  bags80Lb: number;
  shoppingList: { item: string; qty: string; spec: string }[];
}

const STANDARD_BOARD_FEET = [8, 10, 12, 14, 16, 18, 20];

function pickBoardLengthFt(requiredInches: number): number {
  const requiredFt = requiredInches / 12;
  return STANDARD_BOARD_FEET.find((len) => len >= requiredFt) ?? Math.ceil(requiredFt / 2) * 2;
}

export function calculateStairs(input: StairInputs): StairCalculation {
  const totalRise = Math.max(12, Math.min(240, input.totalRiseIn));
  const targetTread = Math.max(8, Math.min(18, input.targetTreadRunIn));
  const width = Math.max(24, Math.min(144, input.stairWidthIn));

  // Ideal US riser ~7.25"–7.5", strictly <= 7.75" when possible
  let numRisers = Math.max(2, Math.round(totalRise / 7.35));
  if (totalRise / numRisers > 7.75) {
    numRisers = Math.ceil(totalRise / 7.75);
  }

  const riserHeightIn = totalRise / numRisers;
  const numTreads = input.mountStyle === "flush" ? numRisers : Math.max(1, numRisers - 1);
  const treadRunIn = targetTread;
  const totalRunIn = numTreads * treadRunIn;

  const pitchRad = Math.atan2(riserHeightIn, treadRunIn);
  const pitchDeg = (pitchRad * 180) / Math.PI;

  const stringerLengthIn = Math.hypot(
    riserHeightIn * numTreads,
    treadRunIn * numTreads
  );
  const recommendedBoardFt = pickBoardLengthFt(stringerLengthIn + 6);

  // Remaining throat on nominal 2x12 (11.25" deep) after cutting notch
  const notchDepthIn = (riserHeightIn * treadRunIn) / Math.hypot(riserHeightIn, treadRunIn);
  const throatDepthIn = Math.max(0, 11.25 - notchDepthIn);

  const spacing = Math.max(12, input.stringerSpacingIn);
  const stringerCount = Math.max(2, Math.floor(width / spacing) + 1);

  const comfortSum2RPlusT = 2 * riserHeightIn + treadRunIn;

  const ircChecks = {
    riserOk: riserHeightIn >= 4 && riserHeightIn <= 7.75,
    treadOk: treadRunIn >= 10,
    throatOk: input.mode === "concrete" ? true : throatDepthIn >= 3.5,
    allPass: false,
  };
  ircChecks.allPass = ircChecks.riserOk && ircChecks.treadOk && ircChecks.throatOk;

  // Landing calculations
  const lowerRisers = Math.ceil(numRisers / 2);
  const upperRisers = Math.max(1, numRisers - lowerRisers);
  const lowerTreads = Math.max(1, lowerRisers - 1);
  const upperTreads =
    input.mountStyle === "flush" ? upperRisers : Math.max(1, upperRisers - 1);
  const lowerRunIn = lowerTreads * treadRunIn;
  const upperRunIn = upperTreads * treadRunIn;

  // Concrete volume: sum of stepped solid columns + thick base pad under stairs
  let baseVolCubicIn = 0;
  for (let i = 1; i <= numRisers; i++) {
    const stepColHeight = i * riserHeightIn + input.slabBaseThicknessIn;
    baseVolCubicIn += treadRunIn * width * stepColHeight;
  }
  const concreteCubicFtRaw = baseVolCubicIn / 1728;
  const wasteMult = 1 + Math.max(0, input.wastePercent) / 100;
  const concreteCubicFt = concreteCubicFtRaw * wasteMult;
  const concreteCubicYd = concreteCubicFt / 27;

  // Standard bag yields: 40lb = 0.30 cu ft, 60lb = 0.45 cu ft, 80lb = 0.60 cu ft
  const bags40Lb = Math.ceil(concreteCubicFt / 0.3);
  const bags60Lb = Math.ceil(concreteCubicFt / 0.45);
  const bags80Lb = Math.ceil(concreteCubicFt / 0.6);

  const shoppingList: { item: string; qty: string; spec: string }[] = [];

  if (input.mode === "concrete") {
    shoppingList.push(
      {
        item: "Ready-Mix Concrete Volume",
        qty: `${concreteCubicYd.toFixed(2)} cu yd`,
        spec: `${concreteCubicFt.toFixed(1)} cu ft (incl. ${input.wastePercent}% waste)`,
      },
      {
        item: "80 lb Concrete Mix Bags (Alternative)",
        qty: `${bags80Lb} bags`,
        spec: "0.60 cu ft yield per bag",
      },
      {
        item: "60 lb Concrete Mix Bags (Alternative)",
        qty: `${bags60Lb} bags`,
        spec: "0.45 cu ft yield per bag",
      },
      {
        item: "#4 Rebar & Form Lumber",
        qty: `${Math.ceil((width * numRisers + totalRunIn * 2) / 120)} × 10 ft bars`,
        spec: "1/2\" Grade 60 rebar + 3/4\" plywood side forms",
      }
    );
  } else if (input.mode === "landing") {
    const lowerBoardFt = pickBoardLengthFt(
      Math.hypot(lowerRisers * riserHeightIn, lowerRunIn) + 6
    );
    const upperBoardFt = pickBoardLengthFt(
      Math.hypot(upperRisers * riserHeightIn, upperRunIn) + 6
    );
    shoppingList.push(
      {
        item: `Lower Run 2×12 Stringers`,
        qty: `${stringerCount} boards`,
        spec: `2×12 × ${lowerBoardFt} ft (${lowerRisers} risers)`,
      },
      {
        item: `Upper Run 2×12 Stringers`,
        qty: `${stringerCount} boards`,
        spec: `2×12 × ${upperBoardFt} ft (${upperRisers} risers)`,
      },
      {
        item: `Landing Platform Framing (2×8 + 4×4 Posts)`,
        qty: `4 posts + ${Math.ceil(input.landingDepthIn / 16) + 2} joists`,
        spec: `${Math.round(width)}" × ${Math.round(input.landingDepthIn)}" platform`,
      },
      {
        item: `Stair Treads (${Math.round(width)}" wide)`,
        qty: `${lowerTreads + upperTreads} treads`,
        spec: `${input.treadThicknessIn}\" thick × ${treadRunIn.toFixed(1)}\" deep`,
      }
    );
  } else if (input.mode === "deck") {
    shoppingList.push(
      {
        item: "Pressure-Treated 2×12 Stringers",
        qty: `${stringerCount} boards`,
        spec: `UC4A Ground-Contact PT 2×12 × ${recommendedBoardFt} ft`,
      },
      {
        item: "5/4×6 PT / Composite Deck Treads (2 boards/step)",
        qty: `${numTreads * 2} boards`,
        spec: `${Math.round(width)}" cut length per board`,
      },
      {
        item: "Concealed Stringer Hangers (LSC / LUS210)",
        qty: `${stringerCount} hangers`,
        spec: "Galvanized ZMAX / Stainless structural screws",
      },
      {
        item: "Concrete Landing Pad Mix (80 lb bags)",
        qty: `${Math.max(4, Math.ceil((width * 36 * 4) / 1728 / 0.6))} bags`,
        spec: `Minimum ${Math.round(width)}" × 36" × 4" bottom landing pad`,
      }
    );
  } else {
    shoppingList.push(
      {
        item: "Kiln-Dried / PT 2×12 Stringer Lumber",
        qty: `${stringerCount} boards`,
        spec: `2×12 × ${recommendedBoardFt} ft (throat ${throatDepthIn.toFixed(2)}")`,
      },
      {
        item: `Stair Treads (${Math.round(width)}" wide)`,
        qty: `${numTreads} treads`,
        spec: `${input.treadThicknessIn}" thick × ${(treadRunIn + 1).toFixed(1)}" w/ 1" nosing`,
      },
      {
        item: `Riser Boards (${Math.round(width)}" wide)`,
        qty: `${numRisers} risers`,
        spec: `3/4" × ${riserHeightIn.toFixed(2)}" tall`,
      },
      {
        item: "Construction Adhesive + 3\" Structural Screws",
        qty: "2 tubes + 1 box",
        spec: "Subfloor adhesive prevents tread squeaks",
      }
    );
  }

  return {
    numRisers,
    numTreads,
    riserHeightIn,
    treadRunIn,
    totalRunIn,
    stringerLengthIn,
    recommendedBoardFt,
    pitchDeg,
    stringerCount,
    throatDepthIn,
    comfortSum2RPlusT,
    ircChecks,
    lowerRisers,
    upperRisers,
    lowerRunIn,
    upperRunIn,
    concreteCubicFt,
    concreteCubicYd,
    bags40Lb,
    bags60Lb,
    bags80Lb,
    shoppingList,
  };
}

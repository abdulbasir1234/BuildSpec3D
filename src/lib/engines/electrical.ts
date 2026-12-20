// US NEC Chapter 9 & Table 310.16 reference data

export interface AwgSpec {
  awg: string;
  circularMils: number;
  thhnAreaSqIn: number; // NEC Chapter 9 Table 5 (THHN/THWN-2 compact/standard)
  thhnOuterDiamIn: number;
  cu60A: number;
  cu75A: number;
  cu90A: number;
  al60A: number | null;
  al75A: number | null;
  al90A: number | null;
  ohmPer1000FtCu: number; // DC/uncoated at 75°C NEC Ch 9 Table 8/9 approx
  ohmPer1000FtAl: number;
}

export const AWG_SPECS: AwgSpec[] = [
  { awg: "14", circularMils: 4110, thhnAreaSqIn: 0.0097, thhnOuterDiamIn: 0.111, cu60A: 15, cu75A: 20, cu90A: 25, al60A: null, al75A: null, al90A: null, ohmPer1000FtCu: 3.07, ohmPer1000FtAl: 5.06 },
  { awg: "12", circularMils: 6530, thhnAreaSqIn: 0.0133, thhnOuterDiamIn: 0.130, cu60A: 20, cu75A: 25, cu90A: 30, al60A: 15, al75A: 20, al90A: 25, ohmPer1000FtCu: 1.93, ohmPer1000FtAl: 3.18 },
  { awg: "10", circularMils: 10380, thhnAreaSqIn: 0.0211, thhnOuterDiamIn: 0.164, cu60A: 30, cu75A: 35, cu90A: 40, al60A: 25, al75A: 30, al90A: 35, ohmPer1000FtCu: 1.21, ohmPer1000FtAl: 2.00 },
  { awg: "8", circularMils: 16510, thhnAreaSqIn: 0.0366, thhnOuterDiamIn: 0.216, cu60A: 40, cu75A: 50, cu90A: 55, al60A: 30, al75A: 40, al90A: 45, ohmPer1000FtCu: 0.764, ohmPer1000FtAl: 1.26 },
  { awg: "6", circularMils: 26240, thhnAreaSqIn: 0.0507, thhnOuterDiamIn: 0.254, cu60A: 55, cu75A: 65, cu90A: 75, al60A: 40, al75A: 50, al90A: 60, ohmPer1000FtCu: 0.491, ohmPer1000FtAl: 0.808 },
  { awg: "4", circularMils: 41740, thhnAreaSqIn: 0.0824, thhnOuterDiamIn: 0.324, cu60A: 70, cu75A: 85, cu90A: 95, al60A: 55, al75A: 65, al90A: 75, ohmPer1000FtCu: 0.308, ohmPer1000FtAl: 0.508 },
  { awg: "3", circularMils: 52620, thhnAreaSqIn: 0.0973, thhnOuterDiamIn: 0.352, cu60A: 85, cu75A: 100, cu90A: 115, al60A: 65, al75A: 75, al90A: 85, ohmPer1000FtCu: 0.245, ohmPer1000FtAl: 0.403 },
  { awg: "2", circularMils: 66360, thhnAreaSqIn: 0.1158, thhnOuterDiamIn: 0.384, cu60A: 95, cu75A: 115, cu90A: 130, al60A: 75, al75A: 90, al90A: 100, ohmPer1000FtCu: 0.194, ohmPer1000FtAl: 0.319 },
  { awg: "1", circularMils: 83690, thhnAreaSqIn: 0.1562, thhnOuterDiamIn: 0.446, cu60A: 110, cu75A: 130, cu90A: 145, al60A: 85, al75A: 100, al90A: 115, ohmPer1000FtCu: 0.154, ohmPer1000FtAl: 0.253 },
  { awg: "1/0", circularMils: 105600, thhnAreaSqIn: 0.1855, thhnOuterDiamIn: 0.486, cu60A: 125, cu75A: 150, cu90A: 170, al60A: 100, al75A: 120, al90A: 135, ohmPer1000FtCu: 0.122, ohmPer1000FtAl: 0.201 },
  { awg: "2/0", circularMils: 133100, thhnAreaSqIn: 0.2223, thhnOuterDiamIn: 0.532, cu60A: 145, cu75A: 175, cu90A: 195, al60A: 115, al75A: 135, al90A: 150, ohmPer1000FtCu: 0.0967, ohmPer1000FtAl: 0.159 },
  { awg: "3/0", circularMils: 167800, thhnAreaSqIn: 0.2679, thhnOuterDiamIn: 0.584, cu60A: 165, cu75A: 200, cu90A: 225, al60A: 130, al75A: 155, al90A: 175, ohmPer1000FtCu: 0.0766, ohmPer1000FtAl: 0.126 },
  { awg: "4/0", circularMils: 211600, thhnAreaSqIn: 0.3237, thhnOuterDiamIn: 0.642, cu60A: 195, cu75A: 230, cu90A: 260, al60A: 150, al75A: 180, al90A: 205, ohmPer1000FtCu: 0.0608, ohmPer1000FtAl: 0.100 },
  { awg: "250", circularMils: 250000, thhnAreaSqIn: 0.3970, thhnOuterDiamIn: 0.711, cu60A: 215, cu75A: 255, cu90A: 290, al60A: 170, al75A: 205, al90A: 230, ohmPer1000FtCu: 0.0515, ohmPer1000FtAl: 0.0847 },
  { awg: "300", circularMils: 300000, thhnAreaSqIn: 0.4608, thhnOuterDiamIn: 0.766, cu60A: 240, cu75A: 285, cu90A: 320, al60A: 195, al75A: 230, al90A: 260, ohmPer1000FtCu: 0.0429, ohmPer1000FtAl: 0.0707 },
  { awg: "350", circularMils: 350000, thhnAreaSqIn: 0.5242, thhnOuterDiamIn: 0.817, cu60A: 260, cu75A: 310, cu90A: 350, al60A: 210, al75A: 250, al90A: 280, ohmPer1000FtCu: 0.0367, ohmPer1000FtAl: 0.0605 },
  { awg: "400", circularMils: 400000, thhnAreaSqIn: 0.5863, thhnOuterDiamIn: 0.864, cu60A: 280, cu75A: 335, cu90A: 380, al60A: 225, al75A: 270, al90A: 305, ohmPer1000FtCu: 0.0321, ohmPer1000FtAl: 0.0529 },
  { awg: "500", circularMils: 500000, thhnAreaSqIn: 0.7073, thhnOuterDiamIn: 0.949, cu60A: 320, cu75A: 380, cu90A: 430, al60A: 260, al75A: 310, al90A: 350, ohmPer1000FtCu: 0.0258, ohmPer1000FtAl: 0.0424 },
];

export type ConduitType = "EMT" | "PVC40" | "PVC80" | "RMC";

export interface ConduitTradeSize {
  tradeSize: string;
  internalAreaSqIn: Record<ConduitType, number>;
}

// NEC Chapter 9 Table 4 internal cross-sectional areas (100% total sq in)
export const CONDUIT_SIZES: ConduitTradeSize[] = [
  { tradeSize: '1/2"', internalAreaSqIn: { EMT: 0.304, PVC40: 0.285, PVC80: 0.217, RMC: 0.314 } },
  { tradeSize: '3/4"', internalAreaSqIn: { EMT: 0.533, PVC40: 0.508, PVC80: 0.409, RMC: 0.549 } },
  { tradeSize: '1"', internalAreaSqIn: { EMT: 0.864, PVC40: 0.832, PVC80: 0.688, RMC: 0.887 } },
  { tradeSize: '1-1/4"', internalAreaSqIn: { EMT: 1.496, PVC40: 1.453, PVC80: 1.237, RMC: 1.526 } },
  { tradeSize: '1-1/2"', internalAreaSqIn: { EMT: 2.036, PVC40: 1.986, PVC80: 1.711, RMC: 2.071 } },
  { tradeSize: '2"', internalAreaSqIn: { EMT: 3.356, PVC40: 3.291, PVC80: 2.874, RMC: 3.408 } },
  { tradeSize: '2-1/2"', internalAreaSqIn: { EMT: 5.858, PVC40: 4.695, PVC80: 4.119, RMC: 4.866 } },
  { tradeSize: '3"', internalAreaSqIn: { EMT: 8.846, PVC40: 7.268, PVC80: 6.442, RMC: 7.499 } },
  { tradeSize: '4"', internalAreaSqIn: { EMT: 14.753, PVC40: 12.554, PVC80: 11.258, RMC: 12.882 } },
];

export interface VoltageDropInput {
  material: "copper" | "aluminum";
  phase: "dc" | "single" | "three";
  voltage: number;
  currentAmps: number;
  oneWayLengthFt: number;
  awg: string;
  maxAllowedDropPercent: number;
}

export interface VoltageDropResult {
  voltageDropVolts: number;
  voltageDropPercent: number;
  voltageAtLoad: number;
  passesTarget: boolean;
  recommendedAwg: string;
  ampacity75C: number;
  ampacityOk: boolean;
}

export function calculateVoltageDrop(input: VoltageDropInput): VoltageDropResult {
  const spec = AWG_SPECS.find((s) => s.awg === input.awg) ?? AWG_SPECS[1];
  const K = input.material === "copper" ? 12.9 : 21.2;
  const phaseFactor = input.phase === "three" ? Math.sqrt(3) : 2;

  const computeDropForSpec = (s: AwgSpec) => {
    const vDrop = (phaseFactor * K * input.currentAmps * input.oneWayLengthFt) / s.circularMils;
    const pct = input.voltage > 0 ? (vDrop / input.voltage) * 100 : 0;
    return { vDrop, pct };
  };

  const { vDrop, pct } = computeDropForSpec(spec);
  const ampacity75C =
    input.material === "copper" ? spec.cu75A : (spec.al75A ?? spec.cu75A);

  // Recommend smallest wire satisfying BOTH max voltage drop % AND 75°C ampacity
  const recommended =
    AWG_SPECS.find((s) => {
      const amp = input.material === "copper" ? s.cu75A : s.al75A;
      if (amp === null || amp < input.currentAmps) return false;
      return computeDropForSpec(s).pct <= input.maxAllowedDropPercent;
    }) ?? AWG_SPECS[AWG_SPECS.length - 1];

  return {
    voltageDropVolts: vDrop,
    voltageDropPercent: pct,
    voltageAtLoad: Math.max(0, input.voltage - vDrop),
    passesTarget: pct <= input.maxAllowedDropPercent,
    recommendedAwg: recommended.awg,
    ampacity75C,
    ampacityOk: input.currentAmps <= ampacity75C,
  };
}

export function getNecMaxFillPercent(totalConductors: number): number {
  if (totalConductors <= 0) return 40;
  if (totalConductors === 1) return 53;
  if (totalConductors === 2) return 31;
  return 40;
}

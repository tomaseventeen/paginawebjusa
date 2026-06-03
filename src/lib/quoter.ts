export type ServiceType = "estacion-total" | "gnss" | "fotogrametria" | "lidar";
export type ProjectType =
  | "construccion"
  | "carretera"
  | "catastro"
  | "mineria"
  | "agricultura"
  | "otro";
export type SurfaceUnit = "m2" | "hectareas" | "kilometros";
export type VegetationLevel = "ninguna" | "baja" | "media" | "densa";
export type AccessibilityLevel = "facil" | "media" | "dificil";
export type UrgencyLevel = "normal" | "prioritaria";

export interface QuoterInput {
  service: ServiceType;
  projectType: ProjectType;
  surface: number;
  surfaceUnit: SurfaceUnit;
  vegetation: VegetationLevel;
  accessibility: AccessibilityLevel;
  urgency: UrgencyLevel;
}

export interface QuoterResult {
  minPrice: number;
  maxPrice: number;
  estimatedDays: number;
  complexity: "Baja" | "Media" | "Alta" | "Muy Alta";
  complexityScore: number;
}

/** Fórmula configurable de estimación */
export const QUOTER_CONFIG = {
  baseRates: {
    "estacion-total": 12,
    gnss: 8,
    fotogrametria: 18,
    lidar: 35,
  } as Record<ServiceType, number>,
  projectMultipliers: {
    construccion: 1.0,
    carretera: 1.15,
    catastro: 0.95,
    mineria: 1.25,
    agricultura: 0.9,
    otro: 1.05,
  } as Record<ProjectType, number>,
  vegetationMultipliers: {
    ninguna: 1.0,
    baja: 1.08,
    media: 1.2,
    densa: 1.45,
  } as Record<VegetationLevel, number>,
  accessibilityMultipliers: {
    facil: 1.0,
    media: 1.12,
    dificil: 1.3,
  } as Record<AccessibilityLevel, number>,
  urgencyMultipliers: {
    normal: 1.0,
    prioritaria: 1.25,
  } as Record<UrgencyLevel, number>,
  surfaceToHectares: {
    m2: 0.0001,
    hectareas: 1,
    kilometros: 100,
  } as Record<SurfaceUnit, number>,
  minHectares: 0.5,
  daysPerHectare: {
    "estacion-total": 0.8,
    gnss: 0.5,
    fotogrametria: 0.35,
    lidar: 0.25,
  } as Record<ServiceType, number>,
  rangeSpread: 0.18,
};

function getComplexity(score: number): QuoterResult["complexity"] {
  if (score < 35) return "Baja";
  if (score < 55) return "Media";
  if (score < 75) return "Alta";
  return "Muy Alta";
}

export function calculateQuote(input: QuoterInput): QuoterResult {
  const hectares = Math.max(
    input.surface * QUOTER_CONFIG.surfaceToHectares[input.surfaceUnit],
    QUOTER_CONFIG.minHectares
  );

  const base =
    QUOTER_CONFIG.baseRates[input.service] *
    hectares *
    QUOTER_CONFIG.projectMultipliers[input.projectType] *
    QUOTER_CONFIG.vegetationMultipliers[input.vegetation] *
    QUOTER_CONFIG.accessibilityMultipliers[input.accessibility] *
    QUOTER_CONFIG.urgencyMultipliers[input.urgency];

  const spread = base * QUOTER_CONFIG.rangeSpread;
  const minPrice = Math.round(base - spread);
  const maxPrice = Math.round(base + spread);

  const estimatedDays = Math.max(
    2,
    Math.ceil(hectares * QUOTER_CONFIG.daysPerHectare[input.service])
  );

  let complexityScore = 30;
  complexityScore += input.vegetation === "densa" ? 25 : input.vegetation === "media" ? 15 : 5;
  complexityScore += input.accessibility === "dificil" ? 20 : input.accessibility === "media" ? 10 : 0;
  complexityScore += input.service === "lidar" ? 20 : input.service === "fotogrametria" ? 10 : 0;
  complexityScore += input.urgency === "prioritaria" ? 10 : 0;
  complexityScore += hectares > 50 ? 15 : hectares > 10 ? 8 : 0;

  return {
    minPrice,
    maxPrice,
    estimatedDays,
    complexity: getComplexity(complexityScore),
    complexityScore: Math.min(100, complexityScore),
  };
}

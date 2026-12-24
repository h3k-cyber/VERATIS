export interface CategoryScore {
  category: string;
  score: number;
  weight: number; // e.g. 0.25 for 25%
}

export interface Finding {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  status: 'open' | 'resolved';
}

export interface AssessmentResult {
  categoryScores: CategoryScore[];
  coveragePercentage: number;
  findings: Finding[];
}

export interface ScoreReport {
  overallScore: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  isEligibleForBadge: boolean;
  eligibilityReasons: string[];
}

// Category Weights per requirements
export const CATEGORY_WEIGHTS = {
  identityAndAccess: 0.25,
  dataProtection: 0.20,
  applicationSecurity: 0.20,
  infrastructureConfig: 0.15,
  softwareMaintenance: 0.10,
  monitoringAndRemediation: 0.10,
};

export function calculateSecurityScore(result: AssessmentResult): ScoreReport {
  let overallScore = 0;

  // Calculate weighted score
  for (const cs of result.categoryScores) {
    overallScore += cs.score * cs.weight;
  }

  overallScore = Math.round(overallScore);

  // Grade Boundaries
  let grade: 'A' | 'B' | 'C' | 'D' | 'F' = 'F';
  if (overallScore >= 90) grade = 'A';
  else if (overallScore >= 80) grade = 'B';
  else if (overallScore >= 70) grade = 'C';
  else if (overallScore >= 50) grade = 'D';
  else grade = 'F';

  // Check Eligibility Requirements
  const eligibilityReasons: string[] = [];

  // Minimum score of 80
  if (overallScore < 80) {
    eligibilityReasons.push(`Overall score (${overallScore}) is below minimum threshold of 80.`);
  }

  // Minimum assessment coverage of 90%
  if (result.coveragePercentage < 90) {
    eligibilityReasons.push(`Assessment coverage (${result.coveragePercentage}%) is below minimum threshold of 90%.`);
  }

  // No unresolved confirmed critical or high severity findings
  const openCriticalOrHigh = result.findings.filter(
    (f) => f.status === 'open' && (f.severity === 'critical' || f.severity === 'high')
  );

  if (openCriticalOrHigh.length > 0) {
    eligibilityReasons.push(`There are ${openCriticalOrHigh.length} open Critical or High severity findings.`);
  }

  const isEligibleForBadge = eligibilityReasons.length === 0;

  return {
    overallScore,
    grade,
    isEligibleForBadge,
    eligibilityReasons,
  };
}

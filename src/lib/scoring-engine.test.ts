import { describe, it, expect } from 'vitest';
import { calculateSecurityScore, AssessmentResult } from './scoring-engine';

describe('Security Scoring Engine', () => {
  const baseResult: AssessmentResult = {
    categoryScores: [
      { category: 'identityAndAccess', score: 95, weight: 0.25 },
      { category: 'dataProtection', score: 90, weight: 0.20 },
      { category: 'applicationSecurity', score: 92, weight: 0.20 },
      { category: 'infrastructureConfig', score: 90, weight: 0.15 },
      { category: 'softwareMaintenance', score: 90, weight: 0.10 },
      { category: 'monitoringAndRemediation', score: 90, weight: 0.10 },
    ],
    coveragePercentage: 95,
    findings: [],
  };

  it('calculates Grade A and badge eligibility correctly', () => {
    const report = calculateSecurityScore(baseResult);
    expect(report.grade).toBe('A');
    expect(report.isEligibleForBadge).toBe(true);
    expect(report.eligibilityReasons).toHaveLength(0);
  });

  it('rejects eligibility for scores below 80', () => {
    const lowResult = {
      ...baseResult,
      categoryScores: baseResult.categoryScores.map(cs => ({ ...cs, score: 70 })),
    };
    const report = calculateSecurityScore(lowResult);
    expect(report.isEligibleForBadge).toBe(false);
    expect(report.eligibilityReasons.some(r => r.includes('Overall score'))).toBe(true);
  });

  it('rejects eligibility for open critical or high findings', () => {
    const criticalResult = {
      ...baseResult,
      findings: [{ severity: 'critical' as const, status: 'open' as const }],
    };
    const report = calculateSecurityScore(criticalResult);
    expect(report.isEligibleForBadge).toBe(false);
    expect(report.eligibilityReasons.some(r => r.includes('Critical or High'))).toBe(true);
  });

  it('rejects eligibility for coverage below 90%', () => {
    const lowCoverageResult = {
      ...baseResult,
      coveragePercentage: 85,
    };
    const report = calculateSecurityScore(lowCoverageResult);
    expect(report.isEligibleForBadge).toBe(false);
    expect(report.eligibilityReasons.some(r => r.includes('Assessment coverage'))).toBe(true);
  });
});

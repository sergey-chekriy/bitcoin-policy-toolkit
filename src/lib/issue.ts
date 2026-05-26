import type { PolicyIssue, Severity } from './types.js';

export const issue = (
  code: string,
  severity: Severity,
  title: string,
  details: string,
  recommendation?: string
): PolicyIssue => ({ code, severity, title, details, ...(recommendation ? { recommendation } : {}) });

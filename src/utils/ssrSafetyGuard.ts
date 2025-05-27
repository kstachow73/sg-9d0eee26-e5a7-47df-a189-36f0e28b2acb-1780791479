
export class SSRSafetyGuard {
  private static violations: Array<{
    file: string;
    line: number;
    issue: string;
    severity: 'error' | 'warning';
  }> = [];

  static checkWindowUsage(code: string, filePath: string): boolean {
    const lines = code.split('\n');
    let hasViolations = false;

    lines.forEach((line, index) => {
      const windowUsage = /(?:window|document|navigator|localStorage|sessionStorage)\./.test(line);
      const hasGuard = /typeof\s+window\s*!==\s*['"]undefined['"]/.test(line);
      const inUseEffect = /useEffect\s*\(/.test(line);
      
      if (windowUsage && !hasGuard && !inUseEffect) {
        this.violations.push({
          file: filePath,
          line: index + 1,
          issue: `Unsafe browser API usage: ${line.trim()}`,
          severity: 'error'
        });
        hasViolations = true;
      }
    });

    return !hasViolations;
  }

  static getViolations() {
    return this.violations;
  }

  static clearViolations() {
    this.violations = [];
  }

  static generateReport(): string {
    if (this.violations.length === 0) {
      return "✅ No SSR safety violations detected.";
    }

    let report = "🚨 SSR SAFETY VIOLATIONS DETECTED:\n\n";
    this.violations.forEach(violation => {
      report += `${violation.severity.toUpperCase()}: ${violation.file}:${violation.line}\n`;
      report += `  Issue: ${violation.issue}\n\n`;
    });

    return report;
  }
}

export const ssrSafeWindow = {
  get: (callback: () => any, fallback: any = null) => {
    if (typeof window !== 'undefined') {
      return callback();
    }
    return fallback;
  },
  
  check: (callback: () => void) => {
    if (typeof window !== 'undefined') {
      callback();
    }
  }
};

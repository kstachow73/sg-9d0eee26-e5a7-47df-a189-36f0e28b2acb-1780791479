
export interface SSRUnsafePattern {
  pattern: RegExp;
  description: string;
  severity: 'error' | 'warning';
}

export const SSR_UNSAFE_PATTERNS: SSRUnsafePattern[] = [
  {
    pattern: /(?<!typeof\s+)window\./g,
    description: 'Direct window object access without SSR guard',
    severity: 'error'
  },
  {
    pattern: /(?<!typeof\s+)document\./g,
    description: 'Direct document object access without SSR guard',
    severity: 'error'
  },
  {
    pattern: /(?<!typeof\s+)navigator\./g,
    description: 'Direct navigator object access without SSR guard',
    severity: 'warning'
  },
  {
    pattern: /localStorage\./g,
    description: 'Direct localStorage access without SSR guard',
    severity: 'error'
  },
  {
    pattern: /sessionStorage\./g,
    description: 'Direct sessionStorage access without SSR guard',
    severity: 'error'
  },
  {
    pattern: /location\.href/g,
    description: 'Direct location.href access without SSR guard',
    severity: 'error'
  }
];

export interface SSRSafetyResult {
  isSSRSafe: boolean;
  violations: Array<{
    line: number;
    column: number;
    pattern: SSRUnsafePattern;
    code: string;
  }>;
}

export function scanForSSRUnsafeCode(code: string, filename: string): SSRSafetyResult {
  const lines = code.split('\n');
  const violations: SSRSafetyResult['violations'] = [];

  lines.forEach((line, lineIndex) => {
    SSR_UNSAFE_PATTERNS.forEach((pattern) => {
      const matches = Array.from(line.matchAll(pattern.pattern));
      matches.forEach((match) => {
        // Skip if it's in a comment
        if (line.trim().startsWith('//') || line.trim().startsWith('*')) {
          return;
        }

        // Skip if it's already wrapped in a typeof check
        const beforeMatch = line.substring(0, match.index);
        if (beforeMatch.includes('typeof window !== "undefined"') || 
            beforeMatch.includes("typeof window !== 'undefined'") ||
            beforeMatch.includes('typeof document !== "undefined"') ||
            beforeMatch.includes("typeof document !== 'undefined'")) {
          return;
        }

        // Skip if it's in a useEffect hook
        if (beforeMatch.includes('useEffect(')) {
          return;
        }

        violations.push({
          line: lineIndex + 1,
          column: match.index || 0,
          pattern,
          code: line.trim()
        });
      });
    });
  });

  return {
    isSSRSafe: violations.length === 0,
    violations
  };
}

export function generateSSRSafetyReport(results: Array<{ filename: string; result: SSRSafetyResult }>): string {
  const errorFiles = results.filter(r => r.result.violations.some(v => v.pattern.severity === 'error'));
  const warningFiles = results.filter(r => r.result.violations.some(v => v.pattern.severity === 'warning'));

  let report = '🔍 SSR Safety Watchdog Report\n';
  report += '================================\n\n';

  if (errorFiles.length === 0 && warningFiles.length === 0) {
    report += '✅ All files are SSR-safe!\n';
    return report;
  }

  if (errorFiles.length > 0) {
    report += '❌ CRITICAL SSR ISSUES FOUND:\n';
    errorFiles.forEach(({ filename, result }) => {
      report += `\n📄 ${filename}:\n`;
      result.violations
        .filter(v => v.pattern.severity === 'error')
        .forEach(violation => {
          report += `  Line ${violation.line}: ${violation.pattern.description}\n`;
          report += `    Code: ${violation.code}\n`;
        });
    });
    report += '\n';
  }

  if (warningFiles.length > 0) {
    report += '⚠️  SSR WARNINGS:\n';
    warningFiles.forEach(({ filename, result }) => {
      report += `\n📄 ${filename}:\n`;
      result.violations
        .filter(v => v.pattern.severity === 'warning')
        .forEach(violation => {
          report += `  Line ${violation.line}: ${violation.pattern.description}\n`;
          report += `    Code: ${violation.code}\n`;
        });
    });
  }

  report += '\n💡 RECOMMENDED FIXES:\n';
  report += '- Wrap browser APIs in: if (typeof window !== "undefined") { ... }\n';
  report += '- Move browser API calls to useEffect hooks\n';
  report += '- Use dynamic imports with { ssr: false } for client-only components\n';

  return report;
}

export function isComponentSSRSafe(componentCode: string, componentName: string): boolean {
  const result = scanForSSRUnsafeCode(componentCode, componentName);
  return result.isSSRSafe;
}

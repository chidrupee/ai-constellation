import React from 'react';

// Matches: numbers with optional % $ M B k , decimals (e.g. $71.7M, 408%, 4.21M, 1.25M)
const NUMBER_REGEX = /(\$[\d,]+(?:\.\d+)?[MBKk%]?|[\d,]+(?:\.\d+)?(?:[MBKk]|\s*(?:million|billion|thousand))?%?(?:\s*(?:MAU|users|accounts|k))?)/g;

// Key business phrases to highlight
const KEY_PHRASES = [
  'Asia-Pacific', 'APAC', 'North America', 'Europe', 'Latin America',
  'year-over-year', 'quarter-over-quarter', 'compound monthly growth rate', 'CMGR',
  'Enterprise', 'SMB', 'Consumer', 'Small Business', 'Mid-Market',
  'critical churn risk', 'churn risk', 'high adoption', 'low risk',
  'Q1', 'Q2', 'Q3', 'Q4',
  'strong', 'remarkable', 'stark', 'significant', 'consistently',
  'highest', 'lowest', 'led', 'surged', 'expanded', 'grew', 'increase', 'decrease', 'declined',
  'positive', 'negative', 'upward', 'downward',
];

// Sort by length descending so longer phrases match first
const SORTED_PHRASES = [...KEY_PHRASES].sort((a, b) => b.length - a.length);

/**
 * Returns an array of React nodes with numbers and key phrases highlighted.
 */
export function highlightNarrative(text, isDark) {
  if (!text) return null;

  // Build a combined regex: numbers OR key phrases (escaped)
  const escapedPhrases = SORTED_PHRASES.map((p) =>
    p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  );
  const combined = new RegExp(
    `(${NUMBER_REGEX.source}|${escapedPhrases.join('|')})`,
    'gi'
  );

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = combined.exec(text)) !== null) {
    const start = match.index;
    const end = start + match[0].length;

    // Push plain text before this match
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start));
    }

    const token = match[0];
    const isNumber = /^[\$\d]/.test(token) || /[\d]/.test(token);

    parts.push(
      <span
        key={start}
        style={{
          fontWeight: 700,
          color: isNumber
            ? (isDark ? '#7eb8f7' : '#1a5fa8')   // blue for numbers
            : (isDark ? '#f0b060' : '#9a4a00'),   // amber for key phrases
          background: isNumber
            ? (isDark ? 'rgba(126,184,247,0.1)' : 'rgba(26,95,168,0.08)')
            : (isDark ? 'rgba(240,176,96,0.1)' : 'rgba(154,74,0,0.07)'),
          borderRadius: '3px',
          padding: '0 2px',
        }}
      >
        {token}
      </span>
    );

    lastIndex = end;
  }

  // Remaining plain text
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

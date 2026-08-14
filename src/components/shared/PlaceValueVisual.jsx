// src/components/shared/PlaceValueVisual.jsx
import React from 'react';
import { PLACE_NAMES, PLACE_SHORT, PLACE_VALUES, formatNumber } from '../../data/questionBank.js';

export default function PlaceValueVisual({ type, data, compact = false }) {
  if (!data) return null;

  // 1. Five-column Place Value Chart
  if (type === 'chart' && data.digits) {
    const { digits, highlightIndex = -1, number } = data;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: '100%', maxWidth: 460, margin: '0 auto' }}>
        {number && !compact && (
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', color: 'var(--gold)' }}>
            {formatNumber(number)}
          </div>
        )}
        <div style={{ display: 'flex', gap: 4, width: '100%' }}>
          {PLACE_NAMES.map((name, i) => {
            const isHighlighted = i === highlightIndex;
            return (
              <div
                key={i}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  padding: '6px 2px',
                  borderRadius: '12px',
                  background: isHighlighted ? 'rgba(251, 176, 59, 0.22)' : 'rgba(255, 255, 255, 0.06)',
                  border: `1.5px solid ${isHighlighted ? '#fbbf24' : 'rgba(255, 255, 255, 0.12)'}`,
                  transition: 'var(--transition-fast)',
                }}
              >
                <span style={{ fontSize: '0.68rem', color: isHighlighted ? '#fbbf24' : 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
                  {PLACE_SHORT[i]}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.45rem', color: isHighlighted ? '#fff' : 'rgba(255,255,255,0.9)', margin: '2px 0' }}>
                  {digits[i] !== undefined ? digits[i] : '-'}
                </span>
                <span style={{ fontSize: '0.58rem', color: isHighlighted ? '#fcd34d' : 'rgba(255,255,255,0.4)', textAlign: 'center', lineHeight: 1.1 }}>
                  {name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Expanded Form Breakdown Visual
  if (type === 'expanded' && data.terms) {
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '8px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)' }}>
        {data.terms.map((term, i) => (
          <React.Fragment key={i}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.15rem', color: '#fbbf24' }}>
              {formatNumber(term)}
            </span>
            {i < data.terms.length - 1 && (
              <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 800 }}>+</span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  // 3. Comparison Balance Visual
  if (type === 'compare') {
    const { numA, numB, numbers } = data;
    if (numbers && numbers.length > 0) {
      return (
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {numbers.map((n, i) => (
            <div key={i} style={{ padding: '6px 12px', background: 'rgba(255,255,255,0.08)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.15)', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: '#fff' }}>
              {formatNumber(n)}
            </div>
          ))}
        </div>
      );
    }
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, padding: '10px 16px', background: 'rgba(255,255,255,0.06)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.14)' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.35rem', color: '#60a5fa' }}>
          {formatNumber(numA)}
        </span>
        <span style={{ padding: '4px 12px', background: 'rgba(245, 158, 11, 0.25)', borderRadius: '8px', border: '1px dashed #f59e0b', color: '#fbbf24', fontWeight: 800, fontSize: '1.2rem' }}>
          ?
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.35rem', color: '#a78bfa' }}>
          {formatNumber(numB)}
        </span>
      </div>
    );
  }

  // 4. Number Line Rounding Visual
  if (type === 'numberLine' && data.number) {
    const { number, place = 1000 } = data;
    const lower = Math.floor(number / place) * place;
    const upper = lower + place;
    const mid   = lower + place / 2;
    const pct   = Math.max(0, Math.min(100, ((number - lower) / (upper - lower)) * 100));

    return (
      <div style={{ width: '100%', maxWidth: 440, padding: '10px 14px', background: 'rgba(255,255,255,0.05)', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.12)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontFamily: 'var(--font-display)', fontWeight: 700, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>
          <span>{formatNumber(lower)}</span>
          <span style={{ color: '#fbbf24' }}>Mid: {formatNumber(mid)}</span>
          <span>{formatNumber(upper)}</span>
        </div>
        <div style={{ position: 'relative', height: '10px', background: 'rgba(255,255,255,0.15)', borderRadius: '5px', margin: '14px 0' }}>
          {/* Halfway notch */}
          <div style={{ position: 'absolute', left: '50%', top: '-4px', bottom: '-4px', width: '2px', background: '#fbbf24' }} />
          {/* Target number pin */}
          <div style={{ position: 'absolute', left: `${pct}%`, top: '-18px', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-display)', fontWeight: 800, background: '#f59e0b', color: '#18181b', padding: '1px 6px', borderRadius: '6px', whiteSpace: 'nowrap' }}>
              📍 {formatNumber(number)}
            </span>
            <div style={{ width: 0, height: 0, borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: '4px solid #f59e0b' }} />
          </div>
        </div>
      </div>
    );
  }

  return null;
}

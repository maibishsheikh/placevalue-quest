// src/components/PlaceValueChart.jsx
// A 5-column place value chart: Ten Thousands, Thousands, Hundreds, Tens, Ones.
// Used by QuestionCard for the 'chart' visual (placeValueIdentify & digitValue
// question types) and by the Simulate stations.
import { PLACE_SHORT } from '../config/worlds.config.js';

const COL_W = 50, GAP = 10, START_X = 10, RECT_Y = 40, RECT_H = 60;

export default function PlaceValueChart({ digits = [0, 0, 0, 0, 0], highlightIndex = -1, mode = 'identify', animated = false }) {
  return (
    <svg
      viewBox="0 0 320 140"
      className={`place-value-chart${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Place value chart showing the digits ${digits.join('')}`}
    >
      {digits.map((d, i) => {
        const x = START_X + i * (COL_W + GAP);
        const isHi = i === highlightIndex;
        const showQuestionMark = isHi && mode === 'identify';
        const fill = isHi ? '#FFF9C4' : (i % 2 === 0 ? '#4A90D9' : '#5AA0E0');
        const stroke = isHi ? '#FFB300' : '#2E5C8A';
        const dash = isHi ? '6 4' : 'none';
        return (
          <g key={i}>
            <rect x={x} y={RECT_Y} width={COL_W} height={RECT_H} rx="10"
              fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={dash} />
            <text x={x + COL_W / 2} y={RECT_Y - 12} textAnchor="middle" className="diagram-label">
              {PLACE_SHORT[i]}
            </text>
            <text x={x + COL_W / 2} y={RECT_Y + RECT_H / 2 + 8} textAnchor="middle" className="diagram-num">
              {showQuestionMark ? '?' : d}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

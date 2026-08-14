// src/features/play/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import PlaceValueChart from '../../components/PlaceValueChart.jsx';

function formatOption(opt) {
  return typeof opt === 'number' ? opt.toLocaleString('en-US') : opt;
}

/**
 * Renders a single question card with topic badge, visual aid,
 * question text, option grid, optional hint, and mascot row.
 */
export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const { type, questionText, visual, mixedVisual, options, correctAnswer, explanation,
    digits, highlightIndex, chartMode, numberA, numberB } = question;

  const topicLabel = type.replace(/([A-Z])/g, ' $1').trim().toLowerCase();
  const effectiveVisual = visual === 'mixed' ? mixedVisual : visual;

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {effectiveVisual === 'chart' && (
        <div className="question-visual">
          <PlaceValueChart digits={digits} highlightIndex={highlightIndex} mode={chartMode || 'identify'} animated />
        </div>
      )}
      {effectiveVisual === 'compare' && (
        <div className="question-visual">
          <div className="number-sentence">
            <span className="ns-num">{formatOption(numberA)}</span>
            <span className="ns-blank">?</span>
            <span className="ns-num">{formatOption(numberB)}</span>
          </div>
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button key={String(opt)} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
              {formatOption(opt)}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.9rem',
          color: 'rgba(255,255,255,0.8)',
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 16 }}>
        <span className="mascot" aria-hidden="true">🦉</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? "Brilliant! You've got your place values! 🎉"
              : "Keep trying — check the place value chart! 💪"
            : "Think about where each digit sits…"}
        </div>
      </div>
    </div>
  );
}

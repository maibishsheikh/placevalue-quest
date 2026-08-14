// src/components/quiz/QuestionRenderer.jsx
import React from 'react';
import './QuestionRenderer.css';
import PlaceValueVisual from '../shared/PlaceValueVisual.jsx';

const OPT_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

// Helper to highlight numbers, places, and math keywords
function renderCatchyQuestion(text) {
  if (!text) return null;

  // Regex to split on key phrases: 5-digit/4-digit numbers, place value names, math symbols
  const regex = /(\b\d{1,3}(?:,\d{3})+\b|\b\d+\b(?:×|x)?|\bTen Thousands\b|\bThousands\b|\bHundreds\b|\bTens\b|\bOnes\b|\bexpanded form\b|\bstandard form\b|\bnearest (?:ten|hundred|thousand|ten thousand)\b|\b10×\b|\b100×\b|\b1,000×\b|\b10,000×\b)/gi;

  const parts = text.split(regex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const lower = part.toLowerCase();
    // Check if it's a formatted number
    if (/^\d{1,3}(?:,\d{3})+$/.test(part) || (/^\d+$/.test(part) && part.length > 2)) {
      return (
        <span key={idx} className="qr-highlight-number">
          {part}
        </span>
      );
    }
    // Check if it's a place value keyword
    if (
      lower.includes('ten thousand') ||
      lower.includes('thousand') ||
      lower.includes('hundred') ||
      lower.includes('ten') ||
      lower.includes('one') ||
      lower.includes('expanded') ||
      lower.includes('standard') ||
      lower.includes('nearest')
    ) {
      return (
        <span key={idx} className="qr-highlight-keyword">
          {part}
        </span>
      );
    }
    // Check if it's a multiplier
    if (lower.includes('10×') || lower.includes('100×') || lower.includes('1,000×') || lower.includes('10,000×')) {
      return (
        <span key={idx} className="qr-highlight-multiplier">
          {part}
        </span>
      );
    }

    return part;
  });
}

export default function QuestionRenderer({
  question,
  onAnswer,
  hintsShown,
  showHint,
  onHint,
  isLocked,
  onPrev,
  onNext,
  canPrev,
}) {
  if (!question) return null;

  const { category, questionText, options, visual, visualData, hint1, hint2 } = question;
  const categoryTag = category || 'PLACE VALUE QUEST';

  return (
    <div className="qr-wrap glass-card">
      {/* Top category badge tag */}
      <div className="qr-category-badge">
        <span className="cat-icon">✨</span> {categoryTag}
      </div>

      {/* Catchy, Bolder, Highlighted Question Text */}
      <div className="qr-question">
        {renderCatchyQuestion(questionText)}
      </div>

      {/* Visual aid if available */}
      {visual && visualData && (
        <div className="qr-visual">
          <PlaceValueVisual type={visual} data={visualData} compact={false} />
        </div>
      )}

      {/* Options grid with vibrant Letter Badges */}
      <div className={`qr-options ${options?.length === 2 || options?.length === 3 ? 'compact-cols' : 'four-cols'}`}>
        {options?.map((opt, i) => (
          <button
            key={i}
            className="qr-option"
            onClick={() => !isLocked && onAnswer(opt)}
            disabled={isLocked}
            aria-label={`Option ${OPT_LETTERS[i]}: ${opt}`}
          >
            <span className="qr-opt-letter">{OPT_LETTERS[i]}</span>
            <span className="qr-opt-text">{opt}</span>
          </button>
        ))}
      </div>

      {/* Hint display */}
      {showHint === 1 && hint1 && (
        <div className="qr-hint anim-slide-up">
          <span className="hint-icon">💡</span>
          <span>{hint1}</span>
        </div>
      )}
      {showHint === 2 && hint2 && (
        <div className="qr-hint anim-slide-up">
          <span className="hint-icon">🔑</span>
          <span>{hint2}</span>
        </div>
      )}

      {/* Bottom Action Row */}
      <div className="qr-actions-row">
        {hintsShown < 2 && onHint ? (
          <button className="hint-btn" onClick={onHint} aria-label="Show hint">
            💡 Hint {hintsShown + 1}
          </button>
        ) : <div />}

        <div className="qr-nav-btns">
          {onPrev && (
            <button
              className="btn-outline qr-nav-btn"
              onClick={onPrev}
              disabled={!canPrev}
              aria-label="Previous question"
            >
              ← Prev
            </button>
          )}
          {onNext && (
            <button
              className="btn-primary qr-nav-btn"
              onClick={onNext}
              aria-label="Next question"
            >
              Next →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
